package secretvault

import (
	"context"
	"crypto/sha256"
	"encoding/base64"
	"regexp"
	"strconv"
	"strings"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/service/kms"
	"github.com/aws/aws-sdk-go-v2/service/kms/types"
)

var kmsKeyARNPattern = regexp.MustCompile(`^arn:(aws|aws-cn|aws-us-gov):kms:[a-z0-9-]{1,32}:[0-9]{12}:key/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$`)

type AWSKMSClient interface {
	GenerateDataKey(context.Context, *kms.GenerateDataKeyInput, ...func(*kms.Options)) (*kms.GenerateDataKeyOutput, error)
	Decrypt(context.Context, *kms.DecryptInput, ...func(*kms.Options)) (*kms.DecryptOutput, error)
}

type AWSKMSKeyEncryptionProvider struct {
	client           AWSKMSClient
	activeKeyVersion string
	keyARNs          map[string]string
}

func NewAWSKMSKeyEncryptionProvider(
	client AWSKMSClient,
	activeKeyVersion string,
	keyARNs map[string]string,
) (*AWSKMSKeyEncryptionProvider, error) {
	activeKeyVersion = strings.TrimSpace(activeKeyVersion)
	if client == nil || !keyContextIdentifierPattern.MatchString(activeKeyVersion) || len(keyARNs) == 0 || len(keyARNs) > 8 {
		return nil, ErrProtection
	}
	copied := make(map[string]string, len(keyARNs))
	seenARNs := make(map[string]struct{}, len(keyARNs))
	for version, keyARN := range keyARNs {
		rawVersion, rawKeyARN := version, keyARN
		version = strings.TrimSpace(rawVersion)
		keyARN = strings.TrimSpace(rawKeyARN)
		if !keyContextIdentifierPattern.MatchString(version) || !kmsKeyARNPattern.MatchString(keyARN) {
			return nil, ErrProtection
		}
		if rawVersion != version || rawKeyARN != keyARN {
			return nil, ErrProtection
		}
		if _, duplicate := copied[version]; duplicate {
			return nil, ErrProtection
		}
		if _, duplicate := seenARNs[keyARN]; duplicate {
			return nil, ErrProtection
		}
		copied[version] = keyARN
		seenARNs[keyARN] = struct{}{}
	}
	if _, exists := copied[activeKeyVersion]; !exists {
		return nil, ErrProtection
	}
	return &AWSKMSKeyEncryptionProvider{client: client, activeKeyVersion: activeKeyVersion, keyARNs: copied}, nil
}

func (provider *AWSKMSKeyEncryptionProvider) GenerateDataKey(ctx context.Context, keyContext KeyContext) (DataKey, error) {
	if provider == nil || provider.client == nil || validateKeyContext(keyContext) != nil {
		return DataKey{}, ErrProtection
	}
	keyARN, exists := provider.keyARNs[provider.activeKeyVersion]
	if !exists {
		return DataKey{}, ErrProtection
	}
	output, err := provider.client.GenerateDataKey(ctx, &kms.GenerateDataKeyInput{
		KeyId:             aws.String(keyARN),
		KeySpec:           types.DataKeySpecAes256,
		EncryptionContext: kmsEncryptionContext(keyContext, provider.activeKeyVersion),
	})
	if output != nil {
		defer erase(output.Plaintext)
	}
	if err != nil || output == nil {
		return DataKey{}, ErrProtection
	}
	if output.KeyId == nil || *output.KeyId != keyARN || len(output.Plaintext) != dataKeyBytes ||
		len(output.CiphertextBlob) == 0 || len(output.CiphertextBlob) > maxEncryptedDataKeyLen ||
		len(output.CiphertextForRecipient) != 0 {
		return DataKey{}, ErrProtection
	}
	return DataKey{
		Plaintext:  append([]byte(nil), output.Plaintext...),
		Ciphertext: append([]byte(nil), output.CiphertextBlob...),
		KeyVersion: provider.activeKeyVersion,
	}, nil
}

func (provider *AWSKMSKeyEncryptionProvider) DecryptDataKey(
	ctx context.Context,
	keyContext KeyContext,
	keyVersion string,
	encrypted []byte,
) ([]byte, error) {
	if provider == nil || provider.client == nil || validateKeyContext(keyContext) != nil ||
		!keyContextIdentifierPattern.MatchString(keyVersion) || len(encrypted) == 0 || len(encrypted) > maxEncryptedDataKeyLen {
		return nil, ErrProtection
	}
	keyARN, exists := provider.keyARNs[keyVersion]
	if !exists {
		return nil, ErrProtection
	}
	output, err := provider.client.Decrypt(ctx, &kms.DecryptInput{
		CiphertextBlob:      append([]byte(nil), encrypted...),
		EncryptionAlgorithm: types.EncryptionAlgorithmSpecSymmetricDefault,
		EncryptionContext:   kmsEncryptionContext(keyContext, keyVersion),
		KeyId:               aws.String(keyARN),
	})
	if output != nil {
		defer erase(output.Plaintext)
	}
	if err != nil || output == nil {
		return nil, ErrProtection
	}
	if output.KeyId == nil || *output.KeyId != keyARN || output.EncryptionAlgorithm != types.EncryptionAlgorithmSpecSymmetricDefault ||
		len(output.Plaintext) != dataKeyBytes || len(output.CiphertextForRecipient) != 0 {
		return nil, ErrProtection
	}
	return append([]byte(nil), output.Plaintext...), nil
}

func kmsEncryptionContext(value KeyContext, keyVersion string) map[string]string {
	return map[string]string{
		"praxis_context_version": "secret-data-key-v1",
		"praxis_tenant_digest":   kmsContextDigest("tenant", value.TenantID),
		"praxis_secret_digest":   kmsContextDigest("secret", value.SecretID),
		"praxis_secret_version":  strconv.FormatInt(value.Version, 10),
		"praxis_key_version":     keyVersion,
	}
}

func kmsContextDigest(label, value string) string {
	digest := sha256.Sum256([]byte(label + "\x00" + value))
	return base64.RawURLEncoding.EncodeToString(digest[:])
}
