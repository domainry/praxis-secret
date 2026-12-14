package composition

import (
	"os"
	"path/filepath"
	"testing"

	"github.com/domainry/praxis-secret/internal/composition/databasehost"
	bindings "github.com/domainry/praxis-secret/internal/runtimebindings/secretvault"
)

const (
	testSecretsManagerBootstrapRole = "arn:aws:iam::000000000000:role/praxis-secret-bootstrap"
	testSecretsManagerAccessRole    = "arn:aws:iam::000000000000:role/praxis-secret-values"
	testSecretsManagerKMSKey        = "arn:aws:kms:us-east-1:000000000000:key/12345678-1234-1234-1234-1234567890ab"
)

func TestSecretValueStoreConfigurationDefaultsToEncryptedDatabaseAndRejectsPartialAWS(t *testing.T) {
	clearSecretValueStoreEnvironment(t)
	configuration, err := secretValueStoreConfigFromEnvironment(true, t.TempDir(), filepath.Join(t.TempDir(), "idempotency.key"))
	if err != nil || configuration.Backend != bindings.EncryptedDatabaseBackend {
		t.Fatalf("configuration=%+v err=%v", configuration, err)
	}
	t.Setenv("PRAXIS_SECRET_VALUE_STORE", "unknown")
	if _, err := secretValueStoreConfigFromEnvironment(true, t.TempDir(), filepath.Join(t.TempDir(), "idempotency.key")); err == nil {
		t.Fatal("unknown value store accepted")
	}
	t.Setenv("PRAXIS_SECRET_VALUE_STORE", bindings.AWSSecretsManagerBackend)
	if _, err := secretValueStoreConfigFromEnvironment(true, t.TempDir(), filepath.Join(t.TempDir(), "idempotency.key")); err == nil {
		t.Fatal("partial AWS value store configuration accepted")
	}
}

func TestSecretValueStoreConfigurationRequiresIndependentScopeKey(t *testing.T) {
	clearSecretValueStoreEnvironment(t)
	directory := t.TempDir()
	fingerprintPath := filepath.Join(directory, "idempotency.key")
	configureAWSSecretValueStore(t, filepath.Join(directory, "token"), fingerprintPath)
	if _, err := secretValueStoreConfigFromEnvironment(true, directory, fingerprintPath); err == nil {
		t.Fatal("AWS scope key reused idempotency key")
	}
	t.Setenv("PRAXIS_SECRET_AWS_SCOPE_KEY_FILE", filepath.Join(directory, "scope.key"))
	configuration, err := secretValueStoreConfigFromEnvironment(true, directory, fingerprintPath)
	if err != nil || configuration.Backend != bindings.AWSSecretsManagerBackend {
		t.Fatalf("configuration=%+v err=%v", configuration, err)
	}
}

func TestSecretValueStoreConfigurationRequiresExplicitAWSResourceModeAndExactMapPairing(t *testing.T) {
	clearSecretValueStoreEnvironment(t)
	directory := t.TempDir()
	fingerprintPath := filepath.Join(directory, "idempotency.key")
	configureAWSSecretValueStore(t, filepath.Join(directory, "token"), filepath.Join(directory, "scope.key"))
	t.Setenv("PRAXIS_SECRET_AWS_SECRETS_MANAGER_RESOURCE_MODE", "")
	if _, err := secretValueStoreConfigFromEnvironment(true, directory, fingerprintPath); err == nil {
		t.Fatal("implicit AWS resource mode accepted")
	}
	t.Setenv("PRAXIS_SECRET_AWS_SECRETS_MANAGER_RESOURCE_MODE", string(bindings.AWSSecretsManagerPreprovisionedResourceMode))
	if _, err := secretValueStoreConfigFromEnvironment(true, directory, fingerprintPath); err == nil {
		t.Fatal("preprovisioned mode without resource map accepted")
	}
	mapPath := filepath.Join(directory, "resources.json")
	t.Setenv("PRAXIS_SECRET_AWS_SECRETS_MANAGER_RESOURCE_MAP_FILE", mapPath)
	configuration, err := secretValueStoreConfigFromEnvironment(true, directory, fingerprintPath)
	if err != nil || configuration.ResourceMode != bindings.AWSSecretsManagerPreprovisionedResourceMode || configuration.ResourceMapFile != mapPath {
		t.Fatalf("configuration=%+v err=%v", configuration, err)
	}
	t.Setenv("PRAXIS_SECRET_AWS_SECRETS_MANAGER_RESOURCE_MODE", string(bindings.AWSSecretsManagerManagedResourceMode))
	if _, err := secretValueStoreConfigFromEnvironment(true, directory, fingerprintPath); err == nil {
		t.Fatal("managed mode with resource map accepted")
	}
}

func TestOpenAWSSecretValueStoreUsesWebIdentityAuthorityWithoutAmbientCredentials(t *testing.T) {
	clearSecretValueStoreEnvironment(t)
	directory := t.TempDir()
	tokenFile := filepath.Join(directory, "token")
	if err := os.WriteFile(tokenFile, []byte("projected-web-identity-token\n"), 0o600); err != nil {
		t.Fatal(err)
	}
	fingerprintPath := filepath.Join(directory, "idempotency.key")
	scopePath := filepath.Join(directory, "scope.key")
	configureAWSSecretValueStore(t, tokenFile, scopePath)
	t.Setenv("AWS_ACCESS_KEY_ID", "ambient-key-must-not-be-used")
	t.Setenv("AWS_SECRET_ACCESS_KEY", "ambient-secret-must-not-be-used")
	t.Setenv("AWS_ENDPOINT_URL", "https://attacker.invalid")
	configuration, err := secretValueStoreConfigFromEnvironment(true, directory, fingerprintPath)
	if err != nil {
		t.Fatal(err)
	}
	host, err := databasehost.Open(t.Context(), databasehost.Config{Driver: "sqlite", SQLitePath: filepath.Join(directory, "praxis.db")})
	if err != nil {
		t.Fatal(err)
	}
	defer host.Close()
	migrations, err := databasehost.NewMigrationCoordinator(host)
	if err != nil {
		t.Fatal(err)
	}
	store, err := openSecretValueStore(t.Context(), configuration, host, migrations)
	if err != nil {
		t.Fatal(err)
	}
	if _, ok := store.(*bindings.AWSSecretsManagerStore); !ok {
		t.Fatalf("unexpected value store %T", store)
	}
	information, err := os.Stat(scopePath)
	if err != nil || information.Mode().Perm() != 0o600 {
		t.Fatalf("scope key mode=%v err=%v", information, err)
	}
}

func configureAWSSecretValueStore(t *testing.T, tokenFile string, scopeKeyFile string) {
	t.Helper()
	t.Setenv("PRAXIS_SECRET_VALUE_STORE", bindings.AWSSecretsManagerBackend)
	t.Setenv("PRAXIS_SECRET_AWS_REGION", "us-east-1")
	t.Setenv("PRAXIS_SECRET_AWS_SECRETS_MANAGER_BOOTSTRAP_ROLE_ARN", testSecretsManagerBootstrapRole)
	t.Setenv("PRAXIS_SECRET_AWS_SECRETS_MANAGER_ACCESS_ROLE_ARN", testSecretsManagerAccessRole)
	t.Setenv("PRAXIS_SECRET_AWS_WEB_IDENTITY_TOKEN_FILE", tokenFile)
	t.Setenv("PRAXIS_SECRET_AWS_SECRETS_MANAGER_KMS_KEY_ARN", testSecretsManagerKMSKey)
	t.Setenv("PRAXIS_SECRET_AWS_SCOPE_KEY_FILE", scopeKeyFile)
	t.Setenv("PRAXIS_SECRET_AWS_SECRETS_MANAGER_RESOURCE_MODE", string(bindings.AWSSecretsManagerManagedResourceMode))
}

func clearSecretValueStoreEnvironment(t *testing.T) {
	t.Helper()
	for _, name := range []string{
		"PRAXIS_SECRET_VALUE_STORE",
		"PRAXIS_SECRET_AWS_REGION",
		"PRAXIS_SECRET_AWS_SECRETS_MANAGER_BOOTSTRAP_ROLE_ARN",
		"PRAXIS_SECRET_AWS_SECRETS_MANAGER_ACCESS_ROLE_ARN",
		"PRAXIS_SECRET_AWS_WEB_IDENTITY_TOKEN_FILE",
		"PRAXIS_SECRET_AWS_SECRETS_MANAGER_KMS_KEY_ARN",
		"PRAXIS_SECRET_AWS_SCOPE_KEY_FILE",
		"PRAXIS_SECRET_AWS_SECRETS_MANAGER_RESOURCE_MODE",
		"PRAXIS_SECRET_AWS_SECRETS_MANAGER_RESOURCE_MAP_FILE",
		"PRAXIS_SECRET_KEK_FILE",
	} {
		t.Setenv(name, "")
	}
}
