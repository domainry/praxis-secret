package composition

import (
	"context"
	"errors"
	"os"
	"path/filepath"
	"strings"

	"github.com/domainry/praxis-secret/internal/composition/awssecretsmanager"
	"github.com/domainry/praxis-secret/internal/composition/databasehost"
	"github.com/domainry/praxis-secret/internal/composition/keymaterial"
	bindings "github.com/domainry/praxis-secret/internal/runtimebindings/secretvault"
)

type secretValueStoreConfig struct {
	Backend          string
	Development      bool
	Region           string
	BootstrapRoleARN string
	AccessRoleARN    string
	TokenFile        string
	KMSKeyARN        string
	ScopeKeyFile     string
	ResourceMode     bindings.AWSSecretsManagerResourceMode
	ResourceMapFile  string
}

func secretValueStoreConfigFromEnvironment(
	development bool,
	dataDirectory string,
	fingerprintKeyFile string,
) (secretValueStoreConfig, error) {
	configuration := secretValueStoreConfig{
		Backend:     strings.ToLower(environment("PRAXIS_SECRET_VALUE_STORE", bindings.EncryptedDatabaseBackend)),
		Development: development,
	}
	switch configuration.Backend {
	case bindings.EncryptedDatabaseBackend:
		return configuration, nil
	case bindings.AWSSecretsManagerBackend:
		configuration.Region = strings.TrimSpace(os.Getenv("PRAXIS_SECRET_AWS_REGION"))
		configuration.BootstrapRoleARN = strings.TrimSpace(os.Getenv("PRAXIS_SECRET_AWS_SECRETS_MANAGER_BOOTSTRAP_ROLE_ARN"))
		configuration.AccessRoleARN = strings.TrimSpace(os.Getenv("PRAXIS_SECRET_AWS_SECRETS_MANAGER_ACCESS_ROLE_ARN"))
		configuration.TokenFile = strings.TrimSpace(os.Getenv("PRAXIS_SECRET_AWS_WEB_IDENTITY_TOKEN_FILE"))
		configuration.KMSKeyARN = strings.TrimSpace(os.Getenv("PRAXIS_SECRET_AWS_SECRETS_MANAGER_KMS_KEY_ARN"))
		configuration.ResourceMode = bindings.AWSSecretsManagerResourceMode(strings.ToLower(strings.TrimSpace(
			os.Getenv("PRAXIS_SECRET_AWS_SECRETS_MANAGER_RESOURCE_MODE"),
		)))
		configuration.ResourceMapFile = strings.TrimSpace(os.Getenv("PRAXIS_SECRET_AWS_SECRETS_MANAGER_RESOURCE_MAP_FILE"))
		configuration.ScopeKeyFile = environment(
			"PRAXIS_SECRET_AWS_SCOPE_KEY_FILE",
			filepath.Join(dataDirectory, "aws-storage-scope.key"),
		)
		if configuration.Region == "" || configuration.BootstrapRoleARN == "" || configuration.AccessRoleARN == "" ||
			configuration.TokenFile == "" || configuration.KMSKeyARN == "" || configuration.ScopeKeyFile == "" {
			return secretValueStoreConfig{}, errors.New("AWS Secrets Manager value store configuration is incomplete")
		}
		switch configuration.ResourceMode {
		case bindings.AWSSecretsManagerManagedResourceMode:
			if configuration.ResourceMapFile != "" {
				return secretValueStoreConfig{}, errors.New("managed AWS Secrets Manager mode cannot use a resource map")
			}
		case bindings.AWSSecretsManagerPreprovisionedResourceMode:
			if configuration.ResourceMapFile == "" {
				return secretValueStoreConfig{}, errors.New("preprovisioned AWS Secrets Manager mode requires a resource map")
			}
		default:
			return secretValueStoreConfig{}, errors.New("AWS Secrets Manager resource mode is invalid")
		}
		localKEKFile := environment("PRAXIS_SECRET_KEK_FILE", filepath.Join(dataDirectory, "envelope.key"))
		if sameConfiguredPath(configuration.ScopeKeyFile, fingerprintKeyFile) ||
			sameConfiguredPath(configuration.ScopeKeyFile, localKEKFile) {
			return secretValueStoreConfig{}, errors.New("AWS storage scope key must be independent from encryption and idempotency keys")
		}
		return configuration, nil
	default:
		return secretValueStoreConfig{}, errors.New("unsupported secret value store")
	}
}

func openSecretValueStore(
	ctx context.Context,
	configuration secretValueStoreConfig,
	host *databasehost.Host,
	migrations *databasehost.MigrationCoordinator,
) (bindings.SecretValueStore, error) {
	if ctx == nil || host == nil || migrations == nil {
		return nil, errors.New("secret value store composition is invalid")
	}
	switch configuration.Backend {
	case bindings.EncryptedDatabaseBackend:
		store, err := bindings.NewEncryptedDatabaseStore(host.Database(), host.Profile(), host.Renderer())
		if err != nil {
			return nil, err
		}
		if err := store.Prepare(ctx, migrations); err != nil {
			return nil, err
		}
		return store, nil
	case bindings.AWSSecretsManagerBackend:
		scopeKey, err := keymaterial.LoadOrCreate(configuration.ScopeKeyFile, configuration.Development)
		if err != nil {
			return nil, err
		}
		defer erase(scopeKey)
		broker, err := awssecretsmanager.NewBroker(awssecretsmanager.Config{
			Region:           configuration.Region,
			BootstrapRoleARN: configuration.BootstrapRoleARN,
			AccessRoleARN:    configuration.AccessRoleARN,
			TokenFile:        configuration.TokenFile,
		})
		if err != nil {
			return nil, err
		}
		authority := broker.Authority()
		var resources map[string]string
		if configuration.ResourceMode == bindings.AWSSecretsManagerPreprovisionedResourceMode {
			resources, err = awssecretsmanager.LoadPreprovisionedResources(configuration.ResourceMapFile)
			if err != nil {
				return nil, err
			}
		}
		return bindings.NewAWSSecretsManagerStore(broker, bindings.AWSSecretsManagerStoreConfig{
			Partition:               authority.Partition,
			Region:                  authority.Region,
			AccountID:               authority.AccountID,
			KMSKeyARN:               configuration.KMSKeyARN,
			ScopeKey:                scopeKey,
			ResourceMode:            configuration.ResourceMode,
			PreprovisionedResources: resources,
		})
	default:
		return nil, errors.New("unsupported secret value store")
	}
}

func sameConfiguredPath(left string, right string) bool {
	leftAbsolute, leftErr := filepath.Abs(strings.TrimSpace(left))
	rightAbsolute, rightErr := filepath.Abs(strings.TrimSpace(right))
	return leftErr == nil && rightErr == nil && filepath.Clean(leftAbsolute) == filepath.Clean(rightAbsolute)
}
