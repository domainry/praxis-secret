package composition

import (
	"context"
	"crypto/hmac"
	"encoding/json"
	"errors"
	"io"
	"os"
	"path/filepath"
	"sort"
	"strings"

	"github.com/domainry/praxis-secret/internal/composition/awskms"
	"github.com/domainry/praxis-secret/internal/composition/keymaterial"
	bindings "github.com/domainry/praxis-secret/internal/runtimebindings/secretvault"
)

const (
	localKeyProvider        = "local"
	awsKMSKeyProvider       = "aws_kms"
	vaultTransitKeyProvider = "vault_transit"
)

type keyProviderConfig struct {
	Provider          string
	LocalKEKFile      string
	LocalKEKVersion   string
	KMSActiveVersion  string
	KMSKeysJSON       string
	AWSRegion         string
	AWSRoleARN        string
	AWSTokenFile      string
	VaultAddress      string
	VaultToken        string
	VaultTokenFile    string
	VaultTransitMount string
	VaultTransitKey   string
	VaultNamespace    string
}

func keyProviderConfigFromEnvironment(development bool, dataDirectory string) (keyProviderConfig, error) {
	configuration := keyProviderConfig{
		Provider:          strings.ToLower(environment("PRAXIS_SECRET_KEY_PROVIDER", "")),
		LocalKEKFile:      environment("PRAXIS_SECRET_KEK_FILE", filepath.Join(dataDirectory, "envelope.key")),
		LocalKEKVersion:   environment("PRAXIS_SECRET_KEK_VERSION", "local-kek-v1"),
		KMSActiveVersion:  environment("PRAXIS_SECRET_KMS_ACTIVE_KEY_VERSION", ""),
		KMSKeysJSON:       environment("PRAXIS_SECRET_KMS_KEYS_JSON", ""),
		AWSRegion:         environment("PRAXIS_SECRET_AWS_REGION", ""),
		AWSRoleARN:        environment("PRAXIS_SECRET_AWS_ROLE_ARN", ""),
		AWSTokenFile:      environment("PRAXIS_SECRET_AWS_WEB_IDENTITY_TOKEN_FILE", ""),
		VaultAddress:      environment("PRAXIS_SECRET_VAULT_ADDR", ""),
		VaultToken:        environment("PRAXIS_SECRET_VAULT_TOKEN", ""),
		VaultTokenFile:    environment("PRAXIS_SECRET_VAULT_TOKEN_FILE", ""),
		VaultTransitMount: environment("PRAXIS_SECRET_VAULT_TRANSIT_MOUNT", "transit"),
		VaultTransitKey:   environment("PRAXIS_SECRET_VAULT_TRANSIT_KEY", ""),
		VaultNamespace:    environment("PRAXIS_SECRET_VAULT_NAMESPACE", ""),
	}
	if configuration.Provider == "" && development {
		configuration.Provider = localKeyProvider
	}
	return configuration, nil
}

func keyEncryptionProvider(
	ctx context.Context,
	development bool,
	configuration keyProviderConfig,
	fingerprintKey []byte,
) (bindings.KeyEncryptionProvider, error) {
	switch configuration.Provider {
	case localKeyProvider:
		if !development {
			return nil, errors.New("local key encryption provider is restricted to development")
		}
		envelopeKey, err := keymaterial.LoadOrCreate(
			configuration.LocalKEKFile,
			true,
		)
		if err != nil {
			return nil, err
		}
		defer erase(envelopeKey)
		if hmac.Equal(envelopeKey, fingerprintKey) {
			return nil, errors.New("envelope and idempotency keys must be different")
		}
		keyVersion := configuration.LocalKEKVersion
		return bindings.NewLocalKeyEncryptionProvider(keyVersion, map[string][]byte{keyVersion: envelopeKey})
	case awsKMSKeyProvider:
		activeVersion := configuration.KMSActiveVersion
		keyARNs, err := decodeKeyARNs(configuration.KMSKeysJSON)
		if err != nil {
			return nil, err
		}
		orderedARNs := make([]string, 0, len(keyARNs))
		versions := make([]string, 0, len(keyARNs))
		for version := range keyARNs {
			versions = append(versions, version)
		}
		sort.Strings(versions)
		for _, version := range versions {
			orderedARNs = append(orderedARNs, keyARNs[version])
		}
		client, err := awskms.NewWebIdentityClient(ctx, awskms.WebIdentityConfig{
			Region:    configuration.AWSRegion,
			RoleARN:   configuration.AWSRoleARN,
			TokenFile: configuration.AWSTokenFile,
			KeyARNs:   orderedARNs,
		})
		if err != nil {
			return nil, err
		}
		return bindings.NewAWSKMSKeyEncryptionProvider(client, activeVersion, keyARNs)
	case vaultTransitKeyProvider:
		token, err := loadVaultToken(configuration.VaultTokenFile, configuration.VaultToken)
		if err != nil {
			return nil, err
		}
		return bindings.NewVaultTransitKeyWrapper(bindings.VaultTransitConfig{
			Address:           configuration.VaultAddress,
			Token:             token,
			MountPath:         configuration.VaultTransitMount,
			KeyName:           configuration.VaultTransitKey,
			Namespace:         configuration.VaultNamespace,
			AllowLoopbackHTTP: development,
		})
	default:
		return nil, errors.New("production key encryption provider is required")
	}
}

func loadVaultToken(tokenFile, inlineToken string) (string, error) {
	tokenFile = strings.TrimSpace(tokenFile)
	inlineToken = strings.TrimSpace(inlineToken)
	if tokenFile != "" {
		if inlineToken != "" {
			return "", errors.New("Vault Transit token file and inline token are mutually exclusive")
		}
		data, err := os.ReadFile(tokenFile)
		if err != nil {
			return "", errors.New("Vault Transit token file could not be read")
		}
		defer erase(data)
		token := strings.TrimSpace(string(data))
		if token == "" {
			return "", errors.New("Vault Transit token file is empty")
		}
		return token, nil
	}
	if inlineToken == "" {
		return "", errors.New("Vault Transit token is required")
	}
	return inlineToken, nil
}

func decodeKeyARNs(content string) (map[string]string, error) {
	if len(content) == 0 || len(content) > 16<<10 {
		return nil, errors.New("AWS KMS key mapping is invalid")
	}
	decoder := json.NewDecoder(strings.NewReader(content))
	opening, err := decoder.Token()
	if err != nil || opening != json.Delim('{') {
		return nil, errors.New("AWS KMS key mapping is invalid")
	}
	result := make(map[string]string)
	for decoder.More() {
		nameToken, err := decoder.Token()
		name, valid := nameToken.(string)
		if err != nil || !valid || name != strings.TrimSpace(name) || len(result) >= 8 {
			return nil, errors.New("AWS KMS key mapping is invalid")
		}
		if _, duplicate := result[name]; duplicate {
			return nil, errors.New("AWS KMS key mapping is invalid")
		}
		var keyARN string
		if err := decoder.Decode(&keyARN); err != nil {
			return nil, errors.New("AWS KMS key mapping is invalid")
		}
		if keyARN != strings.TrimSpace(keyARN) {
			return nil, errors.New("AWS KMS key mapping is invalid")
		}
		result[name] = keyARN
	}
	closing, err := decoder.Token()
	if err != nil || closing != json.Delim('}') || len(result) == 0 {
		return nil, errors.New("AWS KMS key mapping is invalid")
	}
	if token, err := decoder.Token(); err != io.EOF || token != nil {
		return nil, errors.New("AWS KMS key mapping is invalid")
	}
	return result, nil
}
