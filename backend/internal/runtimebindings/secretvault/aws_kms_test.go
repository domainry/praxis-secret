package secretvault

import (
	"bytes"
	"context"
	"errors"
	"reflect"
	"testing"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/service/kms"
	"github.com/aws/aws-sdk-go-v2/service/kms/types"
)

const testKMSKeyARN = "arn:aws:kms:us-east-1:000000000000:key/12345678-1234-1234-1234-1234567890ab"

type fakeKMSClient struct {
	generateInput  *kms.GenerateDataKeyInput
	generateOutput *kms.GenerateDataKeyOutput
	generateError  error
	decryptInput   *kms.DecryptInput
	decryptOutput  *kms.DecryptOutput
	decryptError   error
}

func (client *fakeKMSClient) GenerateDataKey(
	_ context.Context,
	input *kms.GenerateDataKeyInput,
	_ ...func(*kms.Options),
) (*kms.GenerateDataKeyOutput, error) {
	client.generateInput = input
	return client.generateOutput, client.generateError
}

func (client *fakeKMSClient) Decrypt(
	_ context.Context,
	input *kms.DecryptInput,
	_ ...func(*kms.Options),
) (*kms.DecryptOutput, error) {
	client.decryptInput = input
	return client.decryptOutput, client.decryptError
}

func TestAWSKMSProviderUsesExactKeyAndHashedEncryptionContext(t *testing.T) {
	generatedPlaintext := bytes.Repeat([]byte{7}, dataKeyBytes)
	decryptedPlaintext := bytes.Repeat([]byte{7}, dataKeyBytes)
	client := &fakeKMSClient{
		generateOutput: &kms.GenerateDataKeyOutput{
			KeyId: aws.String(testKMSKeyARN), Plaintext: generatedPlaintext, CiphertextBlob: []byte("kms-encrypted-data-key"),
		},
		decryptOutput: &kms.DecryptOutput{
			KeyId: aws.String(testKMSKeyARN), Plaintext: decryptedPlaintext,
			EncryptionAlgorithm: types.EncryptionAlgorithmSpecSymmetricDefault,
		},
	}
	provider, err := NewAWSKMSKeyEncryptionProvider(client, "kms-v1", map[string]string{"kms-v1": testKMSKeyARN})
	if err != nil {
		t.Fatal(err)
	}
	keyContext := KeyContext{TenantID: "tenant-sensitive-id", SecretID: "secret-sensitive-id", Version: 3}
	dataKey, err := provider.GenerateDataKey(t.Context(), keyContext)
	if err != nil || len(dataKey.Plaintext) != dataKeyBytes || dataKey.KeyVersion != "kms-v1" ||
		!bytes.Equal(dataKey.Ciphertext, []byte("kms-encrypted-data-key")) {
		t.Fatalf("generated key=%v err=%v", dataKey, err)
	}
	if client.generateInput == nil || aws.ToString(client.generateInput.KeyId) != testKMSKeyARN ||
		client.generateInput.KeySpec != types.DataKeySpecAes256 || len(client.generateInput.GrantTokens) != 0 {
		t.Fatalf("generate input=%+v", client.generateInput)
	}
	wantContext := kmsEncryptionContext(keyContext, "kms-v1")
	if !reflect.DeepEqual(client.generateInput.EncryptionContext, wantContext) {
		t.Fatalf("generate context=%v want=%v", client.generateInput.EncryptionContext, wantContext)
	}
	for _, leaked := range []string{keyContext.TenantID, keyContext.SecretID} {
		for key, value := range client.generateInput.EncryptionContext {
			if key == leaked || value == leaked {
				t.Fatalf("raw identifier leaked into KMS context: %s=%s", key, value)
			}
		}
	}
	if !allZero(generatedPlaintext) {
		t.Fatal("KMS generate response plaintext was not cleared")
	}

	plaintext, err := provider.DecryptDataKey(t.Context(), keyContext, dataKey.KeyVersion, dataKey.Ciphertext)
	if err != nil || !bytes.Equal(plaintext, bytes.Repeat([]byte{7}, dataKeyBytes)) {
		t.Fatalf("decrypted key=%v err=%v", DataKey{Plaintext: plaintext}, err)
	}
	if client.decryptInput == nil || aws.ToString(client.decryptInput.KeyId) != testKMSKeyARN ||
		client.decryptInput.EncryptionAlgorithm != types.EncryptionAlgorithmSpecSymmetricDefault ||
		!reflect.DeepEqual(client.decryptInput.EncryptionContext, wantContext) || len(client.decryptInput.GrantTokens) != 0 {
		t.Fatalf("decrypt input=%+v", client.decryptInput)
	}
	if !allZero(decryptedPlaintext) {
		t.Fatal("KMS decrypt response plaintext was not cleared")
	}
	erase(plaintext)
	dataKey.Destroy()
}

func TestAWSKMSProviderRejectsAliasesUnknownVersionsAndUntrustedResponses(t *testing.T) {
	client := &fakeKMSClient{}
	invalidKeys := []map[string]string{
		{"kms-v1": "alias/praxis-secret"},
		{"kms-v1": "arn:aws:kms:us-east-1:000000000000:alias/praxis-secret"},
		{"kms-v1": testKMSKeyARN, "kms-v2": testKMSKeyARN},
		{"kms-v1": testKMSKeyARN, " kms-v1 ": "arn:aws:kms:us-east-1:000000000000:key/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa"},
		{"kms-v1": " " + testKMSKeyARN},
	}
	for _, keys := range invalidKeys {
		if _, err := NewAWSKMSKeyEncryptionProvider(client, "kms-v1", keys); !errors.Is(err, ErrProtection) {
			t.Fatalf("invalid KMS key set accepted: %v", keys)
		}
	}

	provider, err := NewAWSKMSKeyEncryptionProvider(client, "kms-v1", map[string]string{"kms-v1": testKMSKeyARN})
	if err != nil {
		t.Fatal(err)
	}
	keyContext := KeyContext{TenantID: "tenant-a", SecretID: "secret-a", Version: 1}
	if _, err := provider.DecryptDataKey(t.Context(), keyContext, "kms-unknown", []byte("ciphertext")); !errors.Is(err, ErrProtection) || client.decryptInput != nil {
		t.Fatalf("unknown key version reached KMS: %v", err)
	}

	wrongKeyPlaintext := bytes.Repeat([]byte{9}, dataKeyBytes)
	client.generateOutput = &kms.GenerateDataKeyOutput{
		KeyId:     aws.String("arn:aws:kms:us-east-1:000000000000:key/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa"),
		Plaintext: wrongKeyPlaintext, CiphertextBlob: []byte("ciphertext"),
	}
	if _, err := provider.GenerateDataKey(t.Context(), keyContext); !errors.Is(err, ErrProtection) {
		t.Fatalf("wrong KMS key response accepted: %v", err)
	}
	if !allZero(wrongKeyPlaintext) {
		t.Fatal("rejected KMS plaintext was not cleared")
	}

	shortPlaintext := bytes.Repeat([]byte{4}, dataKeyBytes-1)
	client.generateOutput = &kms.GenerateDataKeyOutput{
		KeyId: aws.String(testKMSKeyARN), Plaintext: shortPlaintext, CiphertextBlob: []byte("ciphertext"),
	}
	if _, err := provider.GenerateDataKey(t.Context(), keyContext); !errors.Is(err, ErrProtection) {
		t.Fatalf("short KMS data key accepted: %v", err)
	}
	if !allZero(shortPlaintext) {
		t.Fatal("invalid KMS data key was not cleared")
	}

	wrongAlgorithmPlaintext := bytes.Repeat([]byte{3}, dataKeyBytes)
	client.decryptOutput = &kms.DecryptOutput{
		KeyId: aws.String(testKMSKeyARN), Plaintext: wrongAlgorithmPlaintext,
		EncryptionAlgorithm: types.EncryptionAlgorithmSpecRsaesOaepSha256,
	}
	if _, err := provider.DecryptDataKey(t.Context(), keyContext, "kms-v1", []byte("ciphertext")); !errors.Is(err, ErrProtection) {
		t.Fatalf("wrong KMS algorithm accepted: %v", err)
	}
	if !allZero(wrongAlgorithmPlaintext) {
		t.Fatal("wrong-algorithm KMS plaintext was not cleared")
	}

	errorPlaintext := bytes.Repeat([]byte{5}, dataKeyBytes)
	client.generateOutput = &kms.GenerateDataKeyOutput{Plaintext: errorPlaintext}
	client.generateError = errors.New("provider credential token must not escape")
	if _, err := provider.GenerateDataKey(t.Context(), keyContext); err != ErrProtection {
		t.Fatalf("raw provider error escaped: %v", err)
	}
	if !allZero(errorPlaintext) {
		t.Fatal("KMS plaintext returned with an error was not cleared")
	}
}

func TestKMSContextChangesAcrossEveryScopeDimension(t *testing.T) {
	base := KeyContext{TenantID: "tenant-a", SecretID: "secret-a", Version: 1}
	baseContext := kmsEncryptionContext(base, "kms-v1")
	tests := []struct {
		name       string
		keyContext KeyContext
		keyVersion string
	}{
		{name: "tenant", keyContext: KeyContext{TenantID: "tenant-b", SecretID: "secret-a", Version: 1}, keyVersion: "kms-v1"},
		{name: "secret", keyContext: KeyContext{TenantID: "tenant-a", SecretID: "secret-b", Version: 1}, keyVersion: "kms-v1"},
		{name: "version", keyContext: KeyContext{TenantID: "tenant-a", SecretID: "secret-a", Version: 2}, keyVersion: "kms-v1"},
		{name: "key version", keyContext: base, keyVersion: "kms-v2"},
	}
	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			if reflect.DeepEqual(baseContext, kmsEncryptionContext(test.keyContext, test.keyVersion)) {
				t.Fatal("KMS encryption context did not bind scope dimension")
			}
		})
	}
}

func allZero(value []byte) bool {
	for _, item := range value {
		if item != 0 {
			return false
		}
	}
	return true
}
