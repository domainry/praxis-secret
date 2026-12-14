package composition

import (
	"os"
	"path/filepath"
	"testing"

	bindings "github.com/domainry/praxis-secret/internal/runtimebindings/secretvault"
)

func TestDecodeKeyARNsRejectsDuplicateTrailingAndNonObjectConfiguration(t *testing.T) {
	valid := `{"kms-v1":"arn:aws:kms:us-east-1:000000000000:key/12345678-1234-1234-1234-1234567890ab"}`
	keys, err := decodeKeyARNs(valid)
	if err != nil || len(keys) != 1 || keys["kms-v1"] == "" {
		t.Fatalf("keys=%v err=%v", keys, err)
	}
	for _, content := range []string{
		`{}`,
		`[]`,
		valid + ` {}`,
		`{"kms-v1":"first","kms-v1":"second"}`,
		`{"kms-v1":"first"," kms-v1 ":"second"}`,
		`{"kms-v1":" arn:aws:kms:us-east-1:000000000000:key/12345678-1234-1234-1234-1234567890ab"}`,
		`{"kms-v1":{"arn":"nested"}}`,
	} {
		if _, err := decodeKeyARNs(content); err == nil {
			t.Fatalf("invalid mapping accepted: %s", content)
		}
	}
}

func TestProductionRejectsMissingAndLocalKeyProvider(t *testing.T) {
	t.Setenv("PRAXIS_SECRET_KEY_PROVIDER", "")
	configuration, err := keyProviderConfigFromEnvironment(false, t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	if _, err := keyEncryptionProvider(t.Context(), false, configuration, []byte("fingerprint")); err == nil {
		t.Fatal("production started without a key provider")
	}
	t.Setenv("PRAXIS_SECRET_KEY_PROVIDER", localKeyProvider)
	configuration, err = keyProviderConfigFromEnvironment(false, t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	if _, err := keyEncryptionProvider(t.Context(), false, configuration, []byte("fingerprint")); err == nil {
		t.Fatal("production accepted local key provider")
	}
}

func TestProductionBuildsAWSKMSProviderOnlyFromPraxisWebIdentityConfiguration(t *testing.T) {
	tokenFile := filepath.Join(t.TempDir(), "web-identity-token")
	if err := os.WriteFile(tokenFile, []byte("projected-token"), 0o600); err != nil {
		t.Fatal(err)
	}
	t.Setenv("AWS_ACCESS_KEY_ID", "ambient-key-must-not-be-used")
	t.Setenv("AWS_SECRET_ACCESS_KEY", "ambient-secret-must-not-be-used")
	t.Setenv("AWS_ENDPOINT_URL", "https://attacker.invalid")
	t.Setenv("PRAXIS_SECRET_KEY_PROVIDER", awsKMSKeyProvider)
	t.Setenv("PRAXIS_SECRET_AWS_REGION", "us-east-1")
	t.Setenv("PRAXIS_SECRET_AWS_ROLE_ARN", "arn:aws:iam::000000000000:role/praxis-secret")
	t.Setenv("PRAXIS_SECRET_AWS_WEB_IDENTITY_TOKEN_FILE", tokenFile)
	t.Setenv("PRAXIS_SECRET_KMS_ACTIVE_KEY_VERSION", "kms-v1")
	t.Setenv("PRAXIS_SECRET_KMS_KEYS_JSON", `{"kms-v1":"arn:aws:kms:us-east-1:000000000000:key/12345678-1234-1234-1234-1234567890ab"}`)
	configuration, err := keyProviderConfigFromEnvironment(false, t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	provider, err := keyEncryptionProvider(t.Context(), false, configuration, make([]byte, 32))
	if err != nil {
		t.Fatal(err)
	}
	if _, ok := provider.(*bindings.AWSKMSKeyEncryptionProvider); !ok {
		t.Fatalf("unexpected production key provider %T", provider)
	}
}

func TestProductionBuildsVaultTransitProviderAndRejectsInsecureHTTP(t *testing.T) {
	tokenFile := filepath.Join(t.TempDir(), "vault-token")
	if err := os.WriteFile(tokenFile, []byte("vault-prod-token\n"), 0o600); err != nil {
		t.Fatal(err)
	}
	t.Setenv("PRAXIS_SECRET_KEY_PROVIDER", vaultTransitKeyProvider)
	t.Setenv("PRAXIS_SECRET_VAULT_ADDR", "https://vault.internal:8200")
	t.Setenv("PRAXIS_SECRET_VAULT_TOKEN_FILE", tokenFile)
	t.Setenv("PRAXIS_SECRET_VAULT_TOKEN", "")
	t.Setenv("PRAXIS_SECRET_VAULT_TRANSIT_MOUNT", "transit")
	t.Setenv("PRAXIS_SECRET_VAULT_TRANSIT_KEY", "praxis-secret-root")

	configuration, err := keyProviderConfigFromEnvironment(false, t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	provider, err := keyEncryptionProvider(t.Context(), false, configuration, make([]byte, 32))
	if err != nil {
		t.Fatal(err)
	}
	if _, ok := provider.(*bindings.VaultTransitKeyWrapper); !ok {
		t.Fatalf("unexpected production key provider %T", provider)
	}

	t.Setenv("PRAXIS_SECRET_VAULT_ADDR", "http://127.0.0.1:8200")
	insecureConfig, err := keyProviderConfigFromEnvironment(false, t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	if _, err := keyEncryptionProvider(t.Context(), false, insecureConfig, make([]byte, 32)); err == nil {
		t.Fatal("production accepted HTTP Vault address")
	}
}
