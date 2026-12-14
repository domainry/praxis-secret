package secretvault

import (
	"context"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"encoding/binary"
	"errors"
	"regexp"
	"sort"
	"strconv"
	"strings"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/service/secretsmanager"
	awstypes "github.com/aws/aws-sdk-go-v2/service/secretsmanager/types"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
)

const (
	AWSSecretsManagerBackend = "aws_secrets_manager"

	awsTenantScopeTag = "prx_tenant"
	awsOwnerTypeTag   = "prx_owner_type"
	awsOwnerScopeTag  = "prx_owner"
	awsSecretScopeTag = "prx_secret"

	awsEnvelopeMagic          = "PRXENV2\x00"
	awsMaximumSecretBytes     = 64 << 10
	awsMaximumNonceBytes      = 64
	awsMaximumKeyVersionBytes = 191
)

var (
	awsPartitionPattern = regexp.MustCompile(`^(aws|aws-cn|aws-us-gov)$`)
	awsRegionPattern    = regexp.MustCompile(`^[a-z]{2}(-gov)?-[a-z]+-[0-9]$`)
	awsAccountPattern   = regexp.MustCompile(`^[0-9]{12}$`)
	awsScopePattern     = regexp.MustCompile(`^[A-Za-z0-9_-]{43}$`)
	awsVersionPattern   = regexp.MustCompile(`^[A-Za-z0-9_-]{32,64}$`)
	awsARNSuffixPattern = regexp.MustCompile(`^[A-Za-z0-9]{6}$`)
	awsKMSARNPattern    = regexp.MustCompile(`^arn:(aws|aws-cn|aws-us-gov):kms:([a-z0-9-]{1,32}):([0-9]{12}):key/[0-9a-fA-F-]{36}$`)

	ErrAWSSecretsManagerStore = errors.New("AWS Secrets Manager value store failed")
)

type AWSSecretsManagerAPI interface {
	CreateSecret(context.Context, *secretsmanager.CreateSecretInput, ...func(*secretsmanager.Options)) (*secretsmanager.CreateSecretOutput, error)
	PutSecretValue(context.Context, *secretsmanager.PutSecretValueInput, ...func(*secretsmanager.Options)) (*secretsmanager.PutSecretValueOutput, error)
	DescribeSecret(context.Context, *secretsmanager.DescribeSecretInput, ...func(*secretsmanager.Options)) (*secretsmanager.DescribeSecretOutput, error)
	GetSecretValue(context.Context, *secretsmanager.GetSecretValueInput, ...func(*secretsmanager.Options)) (*secretsmanager.GetSecretValueOutput, error)
	DeleteSecret(context.Context, *secretsmanager.DeleteSecretInput, ...func(*secretsmanager.Options)) (*secretsmanager.DeleteSecretOutput, error)
}

type AWSSecretsManagerSessionScope struct {
	TenantScope string
	OwnerType   string
	OwnerScope  string
	SecretScope string
}

func (value AWSSecretsManagerSessionScope) Validate() error {
	if !awsScopePattern.MatchString(value.TenantScope) || !awsScopePattern.MatchString(value.OwnerScope) ||
		!awsScopePattern.MatchString(value.SecretScope) ||
		value.OwnerType != string(domain.OwnerUser) && value.OwnerType != string(domain.OwnerTenant) {
		return domain.ErrInvalid
	}
	return nil
}

func (value AWSSecretsManagerSessionScope) Tags() map[string]string {
	return map[string]string{
		awsTenantScopeTag: value.TenantScope,
		awsOwnerTypeTag:   value.OwnerType,
		awsOwnerScopeTag:  value.OwnerScope,
		awsSecretScopeTag: value.SecretScope,
	}
}

type AWSSecretsManagerProvisionSession struct {
	Name       string
	ARNPattern string
	KMSKeyARN  string
	Scope      AWSSecretsManagerSessionScope
}

type AWSSecretsManagerAccessPurpose string

const (
	AWSSecretsManagerManagedResourceMode        AWSSecretsManagerResourceMode = "managed"
	AWSSecretsManagerPreprovisionedResourceMode AWSSecretsManagerResourceMode = "preprovisioned"

	AWSSecretsManagerWritePurpose  AWSSecretsManagerAccessPurpose = "write"
	AWSSecretsManagerReadPurpose   AWSSecretsManagerAccessPurpose = "read"
	AWSSecretsManagerDeletePurpose AWSSecretsManagerAccessPurpose = "delete"
)

type AWSSecretsManagerResourceMode string

type AWSSecretsManagerAccessSession struct {
	ARN       string
	KMSKeyARN string
	Purpose   AWSSecretsManagerAccessPurpose
	Scope     AWSSecretsManagerSessionScope
}

type AWSSecretsManagerSessionBroker interface {
	Provision(context.Context, AWSSecretsManagerProvisionSession) (AWSSecretsManagerAPI, error)
	Access(context.Context, AWSSecretsManagerAccessSession) (AWSSecretsManagerAPI, error)
}

type AWSSecretsManagerStoreConfig struct {
	Partition               string
	Region                  string
	AccountID               string
	KMSKeyARN               string
	ScopeKey                []byte
	ResourceMode            AWSSecretsManagerResourceMode
	PreprovisionedResources map[string]string
}

type AWSSecretsManagerStore struct {
	broker    AWSSecretsManagerSessionBroker
	partition string
	region    string
	accountID string
	kmsKeyARN string
	scopeKey  []byte
	mode      AWSSecretsManagerResourceMode
	resources map[string]string
}

func NewAWSSecretsManagerStore(
	broker AWSSecretsManagerSessionBroker,
	configuration AWSSecretsManagerStoreConfig,
) (*AWSSecretsManagerStore, error) {
	configuration.Partition = strings.TrimSpace(configuration.Partition)
	configuration.Region = strings.TrimSpace(configuration.Region)
	configuration.AccountID = strings.TrimSpace(configuration.AccountID)
	configuration.KMSKeyARN = strings.TrimSpace(configuration.KMSKeyARN)
	kmsMatch := awsKMSARNPattern.FindStringSubmatch(configuration.KMSKeyARN)
	if broker == nil || !awsPartitionPattern.MatchString(configuration.Partition) ||
		!awsRegionPattern.MatchString(configuration.Region) || !awsAccountPattern.MatchString(configuration.AccountID) ||
		kmsMatch == nil || kmsMatch[1] != configuration.Partition || kmsMatch[2] != configuration.Region ||
		kmsMatch[3] != configuration.AccountID || len(configuration.ScopeKey) != 32 {
		return nil, errors.New("AWS Secrets Manager value store configuration is invalid")
	}
	resources := make(map[string]string, len(configuration.PreprovisionedResources))
	switch configuration.ResourceMode {
	case AWSSecretsManagerManagedResourceMode:
		if len(configuration.PreprovisionedResources) != 0 {
			return nil, errors.New("AWS Secrets Manager value store configuration is invalid")
		}
	case AWSSecretsManagerPreprovisionedResourceMode:
		if len(configuration.PreprovisionedResources) == 0 {
			return nil, errors.New("AWS Secrets Manager value store configuration is invalid")
		}
		for name, arn := range configuration.PreprovisionedResources {
			if !validPraxisAWSSecretName(name) {
				return nil, errors.New("AWS Secrets Manager value store configuration is invalid")
			}
			prefix := "arn:" + configuration.Partition + ":secretsmanager:" + configuration.Region + ":" + configuration.AccountID + ":secret:" + name + "-"
			if !strings.HasPrefix(arn, prefix) || len(arn) != len(prefix)+6 || !awsARNSuffixPattern.MatchString(arn[len(prefix):]) {
				return nil, errors.New("AWS Secrets Manager value store configuration is invalid")
			}
			resources[name] = arn
		}
	default:
		return nil, errors.New("AWS Secrets Manager value store configuration is invalid")
	}
	return &AWSSecretsManagerStore{
		broker: broker, partition: configuration.Partition, region: configuration.Region,
		accountID: configuration.AccountID, kmsKeyARN: configuration.KMSKeyARN,
		scopeKey: append([]byte(nil), configuration.ScopeKey...), mode: configuration.ResourceMode, resources: resources,
	}, nil
}

func (store *AWSSecretsManagerStore) Backend() string { return AWSSecretsManagerBackend }

func (store *AWSSecretsManagerStore) String() string   { return "[REDACTED]" }
func (store *AWSSecretsManagerStore) GoString() string { return "[REDACTED]" }

func (store *AWSSecretsManagerStore) deleteStoredValueOnRollback() bool {
	return store != nil && store.mode == AWSSecretsManagerManagedResourceMode
}

func (store *AWSSecretsManagerStore) Store(
	ctx context.Context,
	key ValueKey,
	envelope domain.Envelope,
) (ValueStoreReference, error) {
	reference, _, err := store.storeReconciled(ctx, key, envelope)
	return reference, err
}

func (store *AWSSecretsManagerStore) storeReconciled(
	ctx context.Context,
	key ValueKey,
	envelope domain.Envelope,
) (ValueStoreReference, domain.Envelope, error) {
	if store == nil || store.broker == nil || key.Validate() != nil || key.MutationFingerprint == "" || envelope.Validate() != nil {
		return ValueStoreReference{}, domain.Envelope{}, domain.ErrInvalid
	}
	scope, err := store.sessionScope(key)
	if err != nil {
		return ValueStoreReference{}, domain.Envelope{}, err
	}
	name := store.secretName(scope, key.Version)
	content, err := encodeAWSEnvelope(envelope, key.MutationFingerprint)
	if err != nil {
		return ValueStoreReference{}, domain.Envelope{}, err
	}
	defer erase(content)
	versionID := store.scopeDigest("version", key.TenantID, key.SecretID, strconv.FormatInt(key.Version, 10))
	if store.mode == AWSSecretsManagerPreprovisionedResourceMode {
		return store.storePreprovisioned(ctx, key, scope, name, versionID, content)
	}
	arnPattern := store.secretARNPattern(name)
	provision := AWSSecretsManagerProvisionSession{Name: name, ARNPattern: arnPattern, KMSKeyARN: store.kmsKeyARN, Scope: scope}
	client, err := store.broker.Provision(ctx, provision)
	if err != nil || client == nil {
		return ValueStoreReference{}, domain.Envelope{}, ErrAWSSecretsManagerStore
	}
	created, createErr := client.CreateSecret(ctx, &secretsmanager.CreateSecretInput{
		Name: aws.String(name), ClientRequestToken: aws.String(versionID), KmsKeyId: aws.String(store.kmsKeyARN),
		SecretBinary: content, Tags: awsSecretTags(scope),
	})
	var arn string
	if createErr == nil {
		if created == nil || aws.ToString(created.Name) != name || aws.ToString(created.VersionId) != versionID ||
			!store.validSecretARN(aws.ToString(created.ARN), name) || len(created.ReplicationStatus) != 0 {
			return ValueStoreReference{}, domain.Envelope{}, ErrAWSSecretsManagerStore
		}
		arn = aws.ToString(created.ARN)
	} else {
		var exists *awstypes.ResourceExistsException
		if !errors.As(createErr, &exists) {
			return ValueStoreReference{}, domain.Envelope{}, ErrAWSSecretsManagerStore
		}
		description, describeErr := client.DescribeSecret(ctx, &secretsmanager.DescribeSecretInput{SecretId: aws.String(name)})
		if describeErr != nil || !store.validDescription(description, name, scope) {
			return ValueStoreReference{}, domain.Envelope{}, ErrAWSSecretsManagerStore
		}
		arn = aws.ToString(description.ARN)
	}
	storedEnvelope, storedMutationFingerprint, err := store.loadExact(ctx, key, scope, arn, versionID)
	if err != nil {
		return ValueStoreReference{}, domain.Envelope{}, err
	}
	if !hmac.Equal([]byte(storedMutationFingerprint), []byte(key.MutationFingerprint)) {
		return ValueStoreReference{}, domain.Envelope{}, domain.ErrConflict
	}
	reference := ValueStoreReference{
		Backend: AWSSecretsManagerBackend, Locator: awsValueLocator(arn, versionID), KeyVersion: storedEnvelope.KeyVersion,
	}
	return reference, storedEnvelope, nil
}

func (store *AWSSecretsManagerStore) storePreprovisioned(
	ctx context.Context,
	key ValueKey,
	scope AWSSecretsManagerSessionScope,
	name string,
	versionID string,
	content []byte,
) (ValueStoreReference, domain.Envelope, error) {
	arn, exists := store.resources[name]
	if !exists || !store.validSecretARN(arn, name) {
		return ValueStoreReference{}, domain.Envelope{}, ErrAWSSecretsManagerStore
	}
	client, err := store.broker.Access(ctx, AWSSecretsManagerAccessSession{
		ARN: arn, KMSKeyARN: store.kmsKeyARN, Purpose: AWSSecretsManagerWritePurpose, Scope: scope,
	})
	if err != nil || client == nil {
		return ValueStoreReference{}, domain.Envelope{}, ErrAWSSecretsManagerStore
	}
	description, err := client.DescribeSecret(ctx, &secretsmanager.DescribeSecretInput{SecretId: aws.String(arn)})
	if err != nil || !store.validDescription(description, name, scope) {
		return ValueStoreReference{}, domain.Envelope{}, ErrAWSSecretsManagerStore
	}
	written, writeErr := client.PutSecretValue(ctx, &secretsmanager.PutSecretValueInput{
		SecretId: aws.String(arn), ClientRequestToken: aws.String(versionID), SecretBinary: content,
	})
	if writeErr == nil && (written == nil || aws.ToString(written.ARN) != arn || aws.ToString(written.Name) != name ||
		aws.ToString(written.VersionId) != versionID) {
		return ValueStoreReference{}, domain.Envelope{}, ErrAWSSecretsManagerStore
	}
	storedEnvelope, storedMutationFingerprint, loadErr := store.loadExact(ctx, key, scope, arn, versionID)
	if loadErr != nil {
		return ValueStoreReference{}, domain.Envelope{}, ErrAWSSecretsManagerStore
	}
	if !hmac.Equal([]byte(storedMutationFingerprint), []byte(key.MutationFingerprint)) {
		return ValueStoreReference{}, domain.Envelope{}, domain.ErrConflict
	}
	return ValueStoreReference{
		Backend: AWSSecretsManagerBackend, Locator: awsValueLocator(arn, versionID), KeyVersion: storedEnvelope.KeyVersion,
	}, storedEnvelope, nil
}

func (store *AWSSecretsManagerStore) Load(
	ctx context.Context,
	key ValueKey,
	reference ValueStoreReference,
) (domain.Envelope, error) {
	if store == nil || store.broker == nil || key.Validate() != nil || reference.Validate() != nil ||
		reference.Backend != AWSSecretsManagerBackend {
		return domain.Envelope{}, domain.ErrForbidden
	}
	arn, versionID, err := parseAWSValueLocator(reference.Locator)
	if err != nil {
		return domain.Envelope{}, domain.ErrForbidden
	}
	scope, err := store.sessionScope(key)
	name := store.secretName(scope, key.Version)
	if err != nil || !store.allowedResource(name, arn) {
		return domain.Envelope{}, domain.ErrForbidden
	}
	envelope, _, err := store.loadExact(ctx, key, scope, arn, versionID)
	if err != nil {
		return domain.Envelope{}, err
	}
	if envelope.KeyVersion != reference.KeyVersion {
		return domain.Envelope{}, domain.ErrForbidden
	}
	return envelope, nil
}

func (store *AWSSecretsManagerStore) Delete(
	ctx context.Context,
	key ValueKey,
	reference ValueStoreReference,
) error {
	if store == nil || store.broker == nil || key.Validate() != nil || key.MutationFingerprint == "" ||
		reference.Validate() != nil || reference.Backend != AWSSecretsManagerBackend {
		return domain.ErrForbidden
	}
	arn, _, err := parseAWSValueLocator(reference.Locator)
	if err != nil {
		return domain.ErrForbidden
	}
	scope, err := store.sessionScope(key)
	name := store.secretName(scope, key.Version)
	if err != nil || !store.allowedResource(name, arn) {
		return domain.ErrForbidden
	}
	if store.mode == AWSSecretsManagerPreprovisionedResourceMode {
		return domain.ErrForbidden
	}
	client, err := store.broker.Access(ctx, AWSSecretsManagerAccessSession{
		ARN: arn, KMSKeyARN: store.kmsKeyARN, Purpose: AWSSecretsManagerDeletePurpose, Scope: scope,
	})
	if err != nil || client == nil {
		return ErrAWSSecretsManagerStore
	}
	description, err := client.DescribeSecret(ctx, &secretsmanager.DescribeSecretInput{SecretId: aws.String(arn)})
	if err != nil || !store.validDescription(description, store.secretName(scope, key.Version), scope) {
		return ErrAWSSecretsManagerStore
	}
	force := true
	deleted, err := client.DeleteSecret(ctx, &secretsmanager.DeleteSecretInput{
		SecretId: aws.String(arn), ForceDeleteWithoutRecovery: &force,
	})
	if err != nil || deleted == nil || aws.ToString(deleted.ARN) != arn {
		return ErrAWSSecretsManagerStore
	}
	return nil
}

func (store *AWSSecretsManagerStore) allowedResource(name string, arn string) bool {
	if !store.validSecretARN(arn, name) {
		return false
	}
	if store.mode == AWSSecretsManagerPreprovisionedResourceMode {
		mapped, exists := store.resources[name]
		return exists && hmac.Equal([]byte(mapped), []byte(arn))
	}
	return store.mode == AWSSecretsManagerManagedResourceMode
}

func (store *AWSSecretsManagerStore) loadExact(
	ctx context.Context,
	key ValueKey,
	scope AWSSecretsManagerSessionScope,
	arn string,
	versionID string,
) (domain.Envelope, string, error) {
	client, err := store.broker.Access(ctx, AWSSecretsManagerAccessSession{
		ARN: arn, KMSKeyARN: store.kmsKeyARN, Purpose: AWSSecretsManagerReadPurpose, Scope: scope,
	})
	if err != nil || client == nil {
		return domain.Envelope{}, "", ErrAWSSecretsManagerStore
	}
	description, err := client.DescribeSecret(ctx, &secretsmanager.DescribeSecretInput{SecretId: aws.String(arn)})
	if err != nil || !store.validDescription(description, store.secretName(scope, key.Version), scope) {
		return domain.Envelope{}, "", ErrAWSSecretsManagerStore
	}
	value, err := client.GetSecretValue(ctx, &secretsmanager.GetSecretValueInput{
		SecretId: aws.String(arn), VersionId: aws.String(versionID),
	})
	if err != nil || value == nil || aws.ToString(value.ARN) != arn || aws.ToString(value.Name) != store.secretName(scope, key.Version) ||
		aws.ToString(value.VersionId) != versionID || value.SecretString != nil || len(value.SecretBinary) == 0 {
		return domain.Envelope{}, "", ErrAWSSecretsManagerStore
	}
	content := append([]byte(nil), value.SecretBinary...)
	defer erase(content)
	envelope, mutationFingerprint, err := decodeAWSEnvelope(content)
	if err != nil {
		return domain.Envelope{}, "", ErrAWSSecretsManagerStore
	}
	return envelope, mutationFingerprint, nil
}

func (store *AWSSecretsManagerStore) sessionScope(key ValueKey) (AWSSecretsManagerSessionScope, error) {
	if store == nil || len(store.scopeKey) != 32 || key.Validate() != nil {
		return AWSSecretsManagerSessionScope{}, domain.ErrInvalid
	}
	ownerFields := []string{key.TenantID, key.OwnerType}
	if key.OwnerType == string(domain.OwnerUser) {
		ownerFields = append(ownerFields, key.OwnerUserID)
	} else {
		ownerFields = append(ownerFields, "tenant-owned")
	}
	value := AWSSecretsManagerSessionScope{
		TenantScope: store.scopeDigest("tenant", key.TenantID),
		OwnerType:   key.OwnerType,
		OwnerScope:  store.scopeDigest("owner", ownerFields...),
		SecretScope: store.scopeDigest("secret", key.TenantID, key.SecretID, strconv.FormatInt(key.Version, 10)),
	}
	if value.Validate() != nil {
		return AWSSecretsManagerSessionScope{}, domain.ErrInvalid
	}
	return value, nil
}

func (store *AWSSecretsManagerStore) scopeDigest(label string, fields ...string) string {
	mac := hmac.New(sha256.New, store.scopeKey)
	writeLengthPrefixed(mac, []byte("praxis-secret-aws-storage-scope-v1"))
	writeLengthPrefixed(mac, []byte(label))
	for _, field := range fields {
		writeLengthPrefixed(mac, []byte(field))
	}
	return base64.RawURLEncoding.EncodeToString(mac.Sum(nil))
}

func (store *AWSSecretsManagerStore) secretName(scope AWSSecretsManagerSessionScope, version int64) string {
	return "praxis/" + scope.TenantScope + "/" + scope.OwnerType + "/" + scope.OwnerScope + "/" + scope.SecretScope + "/v" + strconv.FormatInt(version, 10)
}

func (store *AWSSecretsManagerStore) secretARNPattern(name string) string {
	return "arn:" + store.partition + ":secretsmanager:" + store.region + ":" + store.accountID + ":secret:" + name + "-??????"
}

func (store *AWSSecretsManagerStore) validSecretARN(value string, name string) bool {
	prefix := "arn:" + store.partition + ":secretsmanager:" + store.region + ":" + store.accountID + ":secret:" + name + "-"
	return strings.HasPrefix(value, prefix) && len(value) == len(prefix)+6 && awsARNSuffixPattern.MatchString(value[len(prefix):])
}

func validPraxisAWSSecretName(value string) bool {
	parts := strings.Split(value, "/")
	if len(parts) != 6 || parts[0] != "praxis" || !awsScopePattern.MatchString(parts[1]) ||
		(parts[2] != string(domain.OwnerUser) && parts[2] != string(domain.OwnerTenant)) ||
		!awsScopePattern.MatchString(parts[3]) || !awsScopePattern.MatchString(parts[4]) ||
		!strings.HasPrefix(parts[5], "v") {
		return false
	}
	version, err := strconv.ParseInt(strings.TrimPrefix(parts[5], "v"), 10, 64)
	return err == nil && version > 0 && parts[5] == "v"+strconv.FormatInt(version, 10)
}

func (store *AWSSecretsManagerStore) validDescription(
	value *secretsmanager.DescribeSecretOutput,
	name string,
	scope AWSSecretsManagerSessionScope,
) bool {
	if value == nil || aws.ToString(value.Name) != name || !store.validSecretARN(aws.ToString(value.ARN), name) ||
		aws.ToString(value.KmsKeyId) != store.kmsKeyARN || value.DeletedDate != nil || value.CrossAccountPrimary != nil ||
		len(value.CrossAccountReplicas) != 0 || value.OwningService != nil || value.PrimaryRegion != nil ||
		!awsTagsMatch(value.Tags, scope) {
		return false
	}
	return true
}

func awsSecretTags(scope AWSSecretsManagerSessionScope) []awstypes.Tag {
	values := scope.Tags()
	keys := make([]string, 0, len(values))
	for key := range values {
		keys = append(keys, key)
	}
	sort.Strings(keys)
	result := make([]awstypes.Tag, 0, len(keys))
	for _, key := range keys {
		result = append(result, awstypes.Tag{Key: aws.String(key), Value: aws.String(values[key])})
	}
	return result
}

func awsTagsMatch(tags []awstypes.Tag, scope AWSSecretsManagerSessionScope) bool {
	expected := scope.Tags()
	actual := make(map[string]string, len(tags))
	for _, tag := range tags {
		key, value := aws.ToString(tag.Key), aws.ToString(tag.Value)
		if key == "" || tag.Value == nil {
			return false
		}
		if _, duplicate := actual[key]; duplicate {
			return false
		}
		actual[key] = value
	}
	for key, value := range expected {
		if actual[key] != value {
			return false
		}
	}
	if len(actual) != len(expected) {
		return false
	}
	return true
}

func awsValueLocator(arn string, versionID string) string { return arn + "#" + versionID }

func parseAWSValueLocator(value string) (string, string, error) {
	separator := strings.LastIndexByte(value, '#')
	if separator < 1 || separator == len(value)-1 || strings.Contains(value[:separator], "#") ||
		!awsVersionPattern.MatchString(value[separator+1:]) {
		return "", "", domain.ErrInvalid
	}
	return value[:separator], value[separator+1:], nil
}

func encodeAWSEnvelope(envelope domain.Envelope, mutationFingerprint string) ([]byte, error) {
	if envelope.Validate() != nil || !keyContextIdentifierPattern.MatchString(mutationFingerprint) ||
		len(envelope.KeyVersion) > awsMaximumKeyVersionBytes || len(envelope.Nonce) > awsMaximumNonceBytes ||
		len(envelope.EncryptedDataKey) > maxEncryptedDataKeyLen || len(envelope.Ciphertext) > domain.MaxSecretValueBytes+64 {
		return nil, domain.ErrInvalid
	}
	total := len(awsEnvelopeMagic) + 20 + len(mutationFingerprint) + len(envelope.KeyVersion) + len(envelope.Nonce) +
		len(envelope.EncryptedDataKey) + len(envelope.Ciphertext)
	if total > awsMaximumSecretBytes {
		return nil, domain.ErrInvalid
	}
	result := make([]byte, len(awsEnvelopeMagic)+20, total)
	copy(result, awsEnvelopeMagic)
	offset := len(awsEnvelopeMagic)
	for _, length := range []int{len(mutationFingerprint), len(envelope.KeyVersion), len(envelope.Nonce), len(envelope.EncryptedDataKey), len(envelope.Ciphertext)} {
		binary.BigEndian.PutUint32(result[offset:offset+4], uint32(length))
		offset += 4
	}
	result = append(result, mutationFingerprint...)
	result = append(result, envelope.KeyVersion...)
	result = append(result, envelope.Nonce...)
	result = append(result, envelope.EncryptedDataKey...)
	result = append(result, envelope.Ciphertext...)
	return result, nil
}

func decodeAWSEnvelope(content []byte) (domain.Envelope, string, error) {
	if len(content) < len(awsEnvelopeMagic)+20 || len(content) > awsMaximumSecretBytes || string(content[:len(awsEnvelopeMagic)]) != awsEnvelopeMagic {
		return domain.Envelope{}, "", domain.ErrInvalid
	}
	offset := len(awsEnvelopeMagic)
	lengths := make([]int, 5)
	for index := range lengths {
		lengths[index] = int(binary.BigEndian.Uint32(content[offset : offset+4]))
		offset += 4
	}
	if lengths[0] < 1 || lengths[0] > 191 || lengths[1] < 1 || lengths[1] > awsMaximumKeyVersionBytes ||
		lengths[2] < 1 || lengths[2] > awsMaximumNonceBytes || lengths[3] < 1 || lengths[3] > maxEncryptedDataKeyLen ||
		lengths[4] < 1 || lengths[4] > domain.MaxSecretValueBytes+64 {
		return domain.Envelope{}, "", domain.ErrInvalid
	}
	total := offset
	for _, length := range lengths {
		total += length
	}
	if total != len(content) {
		return domain.Envelope{}, "", domain.ErrInvalid
	}
	next := func(length int) []byte {
		value := append([]byte(nil), content[offset:offset+length]...)
		offset += length
		return value
	}
	mutationFingerprint := string(next(lengths[0]))
	envelope := domain.Envelope{
		KeyVersion: string(next(lengths[1])),
		Nonce:      next(lengths[2]), EncryptedDataKey: next(lengths[3]), Ciphertext: next(lengths[4]),
	}
	if !keyContextIdentifierPattern.MatchString(mutationFingerprint) || envelope.Validate() != nil {
		return domain.Envelope{}, "", domain.ErrInvalid
	}
	return envelope, mutationFingerprint, nil
}
