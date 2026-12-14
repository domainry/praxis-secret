package secretvault

import (
	"bytes"
	"context"
	"errors"
	"fmt"
	"strconv"
	"strings"
	"testing"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/service/secretsmanager"
	awstypes "github.com/aws/aws-sdk-go-v2/service/secretsmanager/types"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
)

const (
	testAWSSecretsManagerKMSARN = "arn:aws:kms:us-east-1:000000000000:key/12345678-1234-1234-1234-1234567890ab"
	testAWSSecretSuffix         = "AbC123"
)

type fakeAWSSecretsManagerBroker struct {
	client     *fakeAWSSecretsManagerClient
	provisions []AWSSecretsManagerProvisionSession
	accesses   []AWSSecretsManagerAccessSession
	err        error
}

func (broker *fakeAWSSecretsManagerBroker) Provision(_ context.Context, session AWSSecretsManagerProvisionSession) (AWSSecretsManagerAPI, error) {
	broker.provisions = append(broker.provisions, session)
	return broker.client, broker.err
}

func (broker *fakeAWSSecretsManagerBroker) Access(_ context.Context, session AWSSecretsManagerAccessSession) (AWSSecretsManagerAPI, error) {
	broker.accesses = append(broker.accesses, session)
	return broker.client, broker.err
}

type fakeAWSSecretsManagerClient struct {
	createInput    *secretsmanager.CreateSecretInput
	createOutput   *secretsmanager.CreateSecretOutput
	createErr      error
	putInput       *secretsmanager.PutSecretValueInput
	putOutput      *secretsmanager.PutSecretValueOutput
	putErr         error
	describeInputs []*secretsmanager.DescribeSecretInput
	description    *secretsmanager.DescribeSecretOutput
	describeErr    error
	getInputs      []*secretsmanager.GetSecretValueInput
	getOutput      *secretsmanager.GetSecretValueOutput
	getErr         error
	deleteInput    *secretsmanager.DeleteSecretInput
	deleteOutput   *secretsmanager.DeleteSecretOutput
	deleteErr      error
}

func (client *fakeAWSSecretsManagerClient) PutSecretValue(
	_ context.Context,
	input *secretsmanager.PutSecretValueInput,
	_ ...func(*secretsmanager.Options),
) (*secretsmanager.PutSecretValueOutput, error) {
	client.putInput = &secretsmanager.PutSecretValueInput{
		SecretId: aws.String(aws.ToString(input.SecretId)), ClientRequestToken: aws.String(aws.ToString(input.ClientRequestToken)),
		SecretBinary: append([]byte(nil), input.SecretBinary...), SecretString: input.SecretString,
	}
	if client.putOutput == nil && client.putErr == nil {
		name := ""
		if client.description != nil {
			name = aws.ToString(client.description.Name)
		}
		client.putOutput = &secretsmanager.PutSecretValueOutput{
			ARN: aws.String(aws.ToString(input.SecretId)), Name: aws.String(name), VersionId: aws.String(aws.ToString(input.ClientRequestToken)),
		}
		client.getOutput = &secretsmanager.GetSecretValueOutput{
			ARN: aws.String(aws.ToString(input.SecretId)), Name: aws.String(name), VersionId: aws.String(aws.ToString(input.ClientRequestToken)),
			SecretBinary: append([]byte(nil), input.SecretBinary...),
		}
	}
	return client.putOutput, client.putErr
}

func (client *fakeAWSSecretsManagerClient) CreateSecret(
	_ context.Context,
	input *secretsmanager.CreateSecretInput,
	_ ...func(*secretsmanager.Options),
) (*secretsmanager.CreateSecretOutput, error) {
	client.createInput = cloneCreateSecretInput(input)
	if client.createOutput == nil && client.createErr == nil {
		arn := "arn:aws:secretsmanager:us-east-1:000000000000:secret:" + aws.ToString(input.Name) + "-" + testAWSSecretSuffix
		client.createOutput = &secretsmanager.CreateSecretOutput{
			ARN: aws.String(arn), Name: aws.String(aws.ToString(input.Name)), VersionId: aws.String(aws.ToString(input.ClientRequestToken)),
		}
		client.description = &secretsmanager.DescribeSecretOutput{
			ARN: aws.String(arn), Name: aws.String(aws.ToString(input.Name)), KmsKeyId: aws.String(aws.ToString(input.KmsKeyId)), Tags: cloneAWSTags(input.Tags),
		}
		client.getOutput = &secretsmanager.GetSecretValueOutput{
			ARN: aws.String(arn), Name: aws.String(aws.ToString(input.Name)), VersionId: aws.String(aws.ToString(input.ClientRequestToken)),
			SecretBinary: append([]byte(nil), input.SecretBinary...),
		}
	}
	return client.createOutput, client.createErr
}

func (client *fakeAWSSecretsManagerClient) DescribeSecret(
	_ context.Context,
	input *secretsmanager.DescribeSecretInput,
	_ ...func(*secretsmanager.Options),
) (*secretsmanager.DescribeSecretOutput, error) {
	client.describeInputs = append(client.describeInputs, &secretsmanager.DescribeSecretInput{SecretId: aws.String(aws.ToString(input.SecretId))})
	return client.description, client.describeErr
}

func (client *fakeAWSSecretsManagerClient) GetSecretValue(
	_ context.Context,
	input *secretsmanager.GetSecretValueInput,
	_ ...func(*secretsmanager.Options),
) (*secretsmanager.GetSecretValueOutput, error) {
	client.getInputs = append(client.getInputs, &secretsmanager.GetSecretValueInput{
		SecretId: aws.String(aws.ToString(input.SecretId)), VersionId: aws.String(aws.ToString(input.VersionId)),
	})
	return client.getOutput, client.getErr
}

func (client *fakeAWSSecretsManagerClient) DeleteSecret(
	_ context.Context,
	input *secretsmanager.DeleteSecretInput,
	_ ...func(*secretsmanager.Options),
) (*secretsmanager.DeleteSecretOutput, error) {
	force := aws.ToBool(input.ForceDeleteWithoutRecovery)
	client.deleteInput = &secretsmanager.DeleteSecretInput{SecretId: aws.String(aws.ToString(input.SecretId)), ForceDeleteWithoutRecovery: &force}
	return client.deleteOutput, client.deleteErr
}

func TestAWSSecretsManagerStoreUsesOnlyOpaqueScopeAndExactARN(t *testing.T) {
	client := &fakeAWSSecretsManagerClient{}
	broker := &fakeAWSSecretsManagerBroker{client: client}
	store := newTestAWSSecretsManagerStore(t, broker)
	if formatted := fmt.Sprintf("%v %#v", store, store); formatted != "[REDACTED] [REDACTED]" {
		t.Fatalf("AWS scope key leaked through formatting: %q", formatted)
	}
	key := testAWSValueKey()
	envelope := testAWSEnvelope("kms-v1")

	reference, stored, err := store.storeReconciled(t.Context(), key, envelope)
	if err != nil || stored.Validate() != nil || !bytes.Equal(stored.Ciphertext, envelope.Ciphertext) || reference.KeyVersion != envelope.KeyVersion {
		t.Fatalf("reference=%v stored=%+v err=%v", reference, stored, err)
	}
	arn, versionID, err := parseAWSValueLocator(reference.Locator)
	if err != nil || versionID == "" || !strings.HasSuffix(arn, "-"+testAWSSecretSuffix) {
		t.Fatalf("locator=%s version=%s err=%v", reference, versionID, err)
	}
	if len(broker.provisions) != 1 || len(broker.accesses) != 1 || broker.accesses[0].ARN != arn ||
		broker.accesses[0].Purpose != AWSSecretsManagerReadPurpose || broker.provisions[0].ARNPattern == arn {
		t.Fatalf("provisions=%+v accesses=%+v", broker.provisions, broker.accesses)
	}
	for _, value := range []string{broker.provisions[0].Name, broker.provisions[0].ARNPattern, strings.Join(tagValues(client.createInput.Tags), " ")} {
		for _, sensitive := range []string{key.TenantID, key.OwnerUserID, key.SecretID, key.MutationFingerprint} {
			if strings.Contains(value, sensitive) {
				t.Fatalf("AWS scope leaked %q in %q", sensitive, value)
			}
		}
	}
	if aws.ToString(client.createInput.KmsKeyId) != testAWSSecretsManagerKMSARN || client.createInput.SecretString != nil ||
		client.createInput.CrossAccountPrimaryARN != nil || len(client.createInput.AddReplicaRegions) != 0 ||
		len(client.createInput.SecretBinary) == 0 || len(client.createInput.Tags) != 4 {
		t.Fatalf("unsafe create input: %+v", client.createInput)
	}
	loaded, err := store.Load(t.Context(), valueKeyWithoutMutation(key), reference)
	if err != nil || loaded.KeyVersion != envelope.KeyVersion || len(broker.accesses) != 2 || broker.accesses[1].ARN != arn {
		t.Fatalf("loaded=%+v accesses=%+v err=%v", loaded, broker.accesses, err)
	}
}

func TestAWSSecretsManagerPreprovisionedStoreUsesMappedExactARNWithoutCreatingOrDeletingResource(t *testing.T) {
	key := testAWSValueKey()
	managed := newTestAWSSecretsManagerStore(t, &fakeAWSSecretsManagerBroker{client: &fakeAWSSecretsManagerClient{}})
	scope, err := managed.sessionScope(key)
	if err != nil {
		t.Fatal(err)
	}
	name := managed.secretName(scope, key.Version)
	arn := strings.TrimSuffix(managed.secretARNPattern(name), "??????") + testAWSSecretSuffix
	client := &fakeAWSSecretsManagerClient{description: &secretsmanager.DescribeSecretOutput{
		ARN: aws.String(arn), Name: aws.String(name), KmsKeyId: aws.String(testAWSSecretsManagerKMSARN), Tags: awsSecretTags(scope),
	}}
	broker := &fakeAWSSecretsManagerBroker{client: client}
	store := newTestAWSSecretsManagerStoreWithMode(t, broker, AWSSecretsManagerPreprovisionedResourceMode, map[string]string{name: arn})

	reference, stored, err := store.storeReconciled(t.Context(), key, testAWSEnvelope("kms-v1"))
	if err != nil || stored.KeyVersion != "kms-v1" || client.createInput != nil || client.putInput == nil ||
		aws.ToString(client.putInput.SecretId) != arn || client.putInput.SecretString != nil || len(broker.provisions) != 0 ||
		len(broker.accesses) != 2 || broker.accesses[0].Purpose != AWSSecretsManagerWritePurpose ||
		broker.accesses[1].Purpose != AWSSecretsManagerReadPurpose {
		t.Fatalf("reference=%v stored=%+v put=%+v provisions=%+v accesses=%+v err=%v", reference, stored, client.putInput, broker.provisions, broker.accesses, err)
	}
	before := len(broker.accesses)
	if err := store.Delete(t.Context(), key, reference); !errors.Is(err, domain.ErrForbidden) || client.deleteInput != nil || len(broker.accesses) != before {
		t.Fatalf("preprovisioned resource was deleted: delete=%+v accesses=%+v err=%v", client.deleteInput, broker.accesses, err)
	}
	if store.deleteStoredValueOnRollback() {
		t.Fatal("preprovisioned customer resource marked rollback-deletable")
	}
}

func TestAWSSecretsManagerPreprovisionedStoreRejectsMissingOrMismatchedMappingBeforeAWS(t *testing.T) {
	key := testAWSValueKey()
	managed := newTestAWSSecretsManagerStore(t, &fakeAWSSecretsManagerBroker{client: &fakeAWSSecretsManagerClient{}})
	scope, err := managed.sessionScope(key)
	if err != nil {
		t.Fatal(err)
	}
	name := managed.secretName(scope, key.Version)
	arn := strings.TrimSuffix(managed.secretARNPattern(name), "??????") + testAWSSecretSuffix
	client := &fakeAWSSecretsManagerClient{}
	broker := &fakeAWSSecretsManagerBroker{client: client}
	store := newTestAWSSecretsManagerStoreWithMode(t, broker, AWSSecretsManagerPreprovisionedResourceMode, map[string]string{
		strings.Replace(name, "/v3", "/v4", 1): strings.Replace(arn, "/v3", "/v4", 1),
	})
	if _, _, err := store.storeReconciled(t.Context(), key, testAWSEnvelope("kms-v1")); !errors.Is(err, ErrAWSSecretsManagerStore) ||
		len(broker.provisions) != 0 || len(broker.accesses) != 0 {
		t.Fatalf("missing mapping reached AWS: provisions=%+v accesses=%+v err=%v", broker.provisions, broker.accesses, err)
	}
	if _, err := NewAWSSecretsManagerStore(broker, AWSSecretsManagerStoreConfig{
		Partition: "aws", Region: "us-east-1", AccountID: "000000000000", KMSKeyARN: testAWSSecretsManagerKMSARN,
		ScopeKey: bytes.Repeat([]byte{7}, 32), ResourceMode: AWSSecretsManagerPreprovisionedResourceMode,
		PreprovisionedResources: map[string]string{name: strings.Replace(arn, "000000000000", "111111111111", 1)},
	}); err == nil {
		t.Fatal("cross-account preprovisioned ARN accepted")
	}
}

func TestAWSSecretsManagerStoreRecoversCreatedResourceAndKeepsOriginalEnvelope(t *testing.T) {
	key := testAWSValueKey()
	original := testAWSEnvelope("kms-original")
	content, err := encodeAWSEnvelope(original, key.MutationFingerprint)
	if err != nil {
		t.Fatal(err)
	}
	client := &fakeAWSSecretsManagerClient{createErr: &awstypes.ResourceExistsException{}}
	broker := &fakeAWSSecretsManagerBroker{client: client}
	store := newTestAWSSecretsManagerStore(t, broker)
	scope, err := store.sessionScope(key)
	if err != nil {
		t.Fatal(err)
	}
	name := store.secretName(scope, key.Version)
	arn := strings.TrimSuffix(store.secretARNPattern(name), "??????") + testAWSSecretSuffix
	client.description = &secretsmanager.DescribeSecretOutput{
		ARN: aws.String(arn), Name: aws.String(name), KmsKeyId: aws.String(testAWSSecretsManagerKMSARN), Tags: awsSecretTags(scope),
	}
	client.getOutput = &secretsmanager.GetSecretValueOutput{
		ARN: aws.String(arn), Name: aws.String(name), VersionId: aws.String(testAWSVersionID(store, key)), SecretBinary: content,
	}

	reference, stored, err := store.storeReconciled(t.Context(), key, testAWSEnvelope("kms-new"))
	if err != nil || stored.KeyVersion != original.KeyVersion || reference.KeyVersion != original.KeyVersion || len(broker.accesses) != 1 {
		t.Fatalf("reference=%v stored=%+v accesses=%+v err=%v", reference, stored, broker.accesses, err)
	}
}

func TestAWSSecretsManagerStoreRejectsChangedMutationAndScopeWithoutLeakingDependencyErrors(t *testing.T) {
	key := testAWSValueKey()
	client := &fakeAWSSecretsManagerClient{createErr: &awstypes.ResourceExistsException{}}
	broker := &fakeAWSSecretsManagerBroker{client: client}
	store := newTestAWSSecretsManagerStore(t, broker)
	originalScope, err := store.sessionScope(key)
	if err != nil {
		t.Fatal(err)
	}
	name := store.secretName(originalScope, key.Version)
	arn := strings.TrimSuffix(store.secretARNPattern(name), "??????") + testAWSSecretSuffix
	client.description = &secretsmanager.DescribeSecretOutput{
		ARN: aws.String(arn), Name: aws.String(name), KmsKeyId: aws.String(testAWSSecretsManagerKMSARN), Tags: awsSecretTags(originalScope),
	}
	original := testAWSEnvelope("kms-original")
	content, err := encodeAWSEnvelope(original, key.MutationFingerprint)
	if err != nil {
		t.Fatal(err)
	}
	client.getOutput = &secretsmanager.GetSecretValueOutput{
		ARN: aws.String(arn), Name: aws.String(name), VersionId: aws.String(testAWSVersionID(store, key)), SecretBinary: content,
	}
	changed := key
	changed.MutationFingerprint = "changed-fingerprint"
	if _, _, err := store.storeReconciled(t.Context(), changed, testAWSEnvelope("kms-v1")); !errors.Is(err, domain.ErrConflict) || len(broker.accesses) != 1 {
		t.Fatalf("changed mutation escaped reconciliation: accesses=%+v err=%v", broker.accesses, err)
	}

	client.createErr = errors.New("upstream leaked credential token-sensitive")
	client.description = nil
	if _, _, err := store.storeReconciled(t.Context(), key, testAWSEnvelope("kms-v1")); !errors.Is(err, ErrAWSSecretsManagerStore) || strings.Contains(err.Error(), "token-sensitive") {
		t.Fatalf("dependency error escaped: %v", err)
	}

	validClient := &fakeAWSSecretsManagerClient{}
	validBroker := &fakeAWSSecretsManagerBroker{client: validClient}
	validStore := newTestAWSSecretsManagerStore(t, validBroker)
	reference, _, err := validStore.storeReconciled(t.Context(), key, testAWSEnvelope("kms-v1"))
	if err != nil {
		t.Fatal(err)
	}
	for name, mutate := range map[string]func(*ValueKey){
		"tenant":  func(value *ValueKey) { value.TenantID = "tenant-other" },
		"owner":   func(value *ValueKey) { value.OwnerUserID = "user-other" },
		"secret":  func(value *ValueKey) { value.SecretID = "secret-other" },
		"version": func(value *ValueKey) { value.Version++ },
	} {
		t.Run(name, func(t *testing.T) {
			wrong := valueKeyWithoutMutation(key)
			mutate(&wrong)
			before := len(validBroker.accesses)
			if _, err := validStore.Load(t.Context(), wrong, reference); !errors.Is(err, domain.ErrForbidden) || len(validBroker.accesses) != before {
				t.Fatalf("wrong scope reached AWS: accesses=%d err=%v", len(validBroker.accesses), err)
			}
		})
	}
}

func TestAWSSecretsManagerStoreDeletesOnlyExactProvisionedResource(t *testing.T) {
	client := &fakeAWSSecretsManagerClient{}
	broker := &fakeAWSSecretsManagerBroker{client: client}
	store := newTestAWSSecretsManagerStore(t, broker)
	key := testAWSValueKey()
	reference, _, err := store.storeReconciled(t.Context(), key, testAWSEnvelope("kms-v1"))
	if err != nil {
		t.Fatal(err)
	}
	arn, _, _ := parseAWSValueLocator(reference.Locator)
	client.deleteOutput = &secretsmanager.DeleteSecretOutput{ARN: aws.String(arn)}
	if err := store.Delete(t.Context(), key, reference); err != nil || client.deleteInput == nil ||
		aws.ToString(client.deleteInput.SecretId) != arn || !aws.ToBool(client.deleteInput.ForceDeleteWithoutRecovery) ||
		broker.accesses[len(broker.accesses)-1].Purpose != AWSSecretsManagerDeletePurpose {
		t.Fatalf("delete=%+v accesses=%+v err=%v", client.deleteInput, broker.accesses, err)
	}
	wrong := key
	wrong.TenantID = "tenant-other"
	before := len(broker.accesses)
	if err := store.Delete(t.Context(), wrong, reference); !errors.Is(err, domain.ErrForbidden) || len(broker.accesses) != before {
		t.Fatalf("wrong-scope delete reached AWS: accesses=%d err=%v", len(broker.accesses), err)
	}
}

func TestAWSEnvelopeCodecRejectsMalformedOrOversizedContent(t *testing.T) {
	envelope := testAWSEnvelope("kms-v1")
	content, err := encodeAWSEnvelope(envelope, "mutation-fingerprint")
	if err != nil {
		t.Fatal(err)
	}
	decoded, mutationFingerprint, err := decodeAWSEnvelope(content)
	if err != nil || mutationFingerprint != "mutation-fingerprint" || !bytes.Equal(decoded.Ciphertext, envelope.Ciphertext) || decoded.KeyVersion != envelope.KeyVersion {
		t.Fatalf("decoded=%+v fingerprint=%q err=%v", decoded, mutationFingerprint, err)
	}
	for name, malformed := range map[string][]byte{
		"empty":       nil,
		"truncated":   content[:len(content)-1],
		"trailing":    append(append([]byte(nil), content...), 0),
		"wrong magic": append([]byte("BADENV1\x00"), content[len(awsEnvelopeMagic):]...),
		"oversized":   make([]byte, awsMaximumSecretBytes+1),
	} {
		t.Run(name, func(t *testing.T) {
			if _, _, err := decodeAWSEnvelope(malformed); err == nil {
				t.Fatal("malformed AWS envelope accepted")
			}
		})
	}
}

func TestAWSEnvelopeMaximumDomainValueFitsSecretBinaryLimit(t *testing.T) {
	envelope := domain.Envelope{
		Ciphertext:       make([]byte, domain.MaxSecretValueBytes+64),
		Nonce:            make([]byte, awsMaximumNonceBytes),
		EncryptedDataKey: make([]byte, maxEncryptedDataKeyLen),
		KeyVersion:       strings.Repeat("K", awsMaximumKeyVersionBytes),
	}
	content, err := encodeAWSEnvelope(envelope, strings.Repeat("F", 191))
	if err != nil || len(content) > awsMaximumSecretBytes {
		t.Fatalf("encoded bytes=%d err=%v", len(content), err)
	}
	tooLarge := envelope.Clone()
	tooLarge.Ciphertext = make([]byte, domain.MaxSecretValueBytes+65)
	if _, err := encodeAWSEnvelope(tooLarge, "fingerprint"); !errors.Is(err, domain.ErrInvalid) {
		t.Fatalf("oversized envelope accepted: %v", err)
	}
}

func newTestAWSSecretsManagerStore(t *testing.T, broker AWSSecretsManagerSessionBroker) *AWSSecretsManagerStore {
	return newTestAWSSecretsManagerStoreWithMode(t, broker, AWSSecretsManagerManagedResourceMode, nil)
}

func newTestAWSSecretsManagerStoreWithMode(
	t *testing.T,
	broker AWSSecretsManagerSessionBroker,
	mode AWSSecretsManagerResourceMode,
	resources map[string]string,
) *AWSSecretsManagerStore {
	t.Helper()
	store, err := NewAWSSecretsManagerStore(broker, AWSSecretsManagerStoreConfig{
		Partition: "aws", Region: "us-east-1", AccountID: "000000000000", KMSKeyARN: testAWSSecretsManagerKMSARN,
		ScopeKey: bytes.Repeat([]byte{7}, 32), ResourceMode: mode, PreprovisionedResources: resources,
	})
	if err != nil {
		t.Fatal(err)
	}
	return store
}

func testAWSValueKey() ValueKey {
	return ValueKey{
		TenantID: "tenant-sensitive", SecretID: "secret-sensitive", Version: 3,
		OwnerType: string(domain.OwnerUser), OwnerUserID: "user-sensitive", MutationFingerprint: "mutation-fingerprint",
	}
}

func valueKeyWithoutMutation(value ValueKey) ValueKey {
	value.MutationFingerprint = ""
	return value
}

func testAWSVersionID(store *AWSSecretsManagerStore, key ValueKey) string {
	return store.scopeDigest("version", key.TenantID, key.SecretID, strconv.FormatInt(key.Version, 10))
}

func testAWSEnvelope(keyVersion string) domain.Envelope {
	return domain.Envelope{
		Ciphertext: []byte("ciphertext-value"), Nonce: []byte("nonce-value"),
		EncryptedDataKey: []byte("encrypted-data-key"), KeyVersion: keyVersion,
	}
}

func cloneCreateSecretInput(input *secretsmanager.CreateSecretInput) *secretsmanager.CreateSecretInput {
	if input == nil {
		return nil
	}
	return &secretsmanager.CreateSecretInput{
		Name: aws.String(aws.ToString(input.Name)), ClientRequestToken: aws.String(aws.ToString(input.ClientRequestToken)),
		KmsKeyId: aws.String(aws.ToString(input.KmsKeyId)), SecretBinary: append([]byte(nil), input.SecretBinary...),
		SecretString: input.SecretString, CrossAccountPrimaryARN: input.CrossAccountPrimaryARN,
		AddReplicaRegions: append([]awstypes.ReplicaRegionType(nil), input.AddReplicaRegions...), Tags: cloneAWSTags(input.Tags),
	}
}

func cloneAWSTags(values []awstypes.Tag) []awstypes.Tag {
	result := make([]awstypes.Tag, 0, len(values))
	for _, value := range values {
		result = append(result, awstypes.Tag{Key: aws.String(aws.ToString(value.Key)), Value: aws.String(aws.ToString(value.Value))})
	}
	return result
}

func tagValues(values []awstypes.Tag) []string {
	result := make([]string, 0, len(values)*2)
	for _, value := range values {
		result = append(result, aws.ToString(value.Key), aws.ToString(value.Value))
	}
	return result
}
