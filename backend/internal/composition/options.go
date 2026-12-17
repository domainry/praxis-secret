package composition

import (
	"os"
	"path/filepath"
	"strings"

	"github.com/domainry/praxis-secret/internal/composition/databasehost"
	"github.com/domainry/praxis-secret/internal/composition/identityclient"
	"github.com/domainry/praxis-secret/internal/composition/serviceprincipal"
)

type Options struct {
	GitHubClientID, GitHubClientSecret string
	Database                           databasehost.Config
	Identity                           identityclient.Config
	ServicePrincipal                   serviceprincipal.Config
	BindHost                           string
	DataDirectory                      string
	FingerprintKeyFile                 string
	WorkloadKeyID                      string
	WorkloadPrivateKeyFile             string
	ControlEndpoint                    string
	DevelopmentControlHost             string
	ManagementOrigins                  string
	valueStore                         secretValueStoreConfig
	keyProvider                        keyProviderConfig
}

func LoadOptions() (Options, error) {
	database, err := databasehost.ConfigFromEnvironment()
	if err != nil {
		return Options{}, err
	}
	identity, err := identityclient.ConfigFromEnvironment()
	if err != nil {
		return Options{}, err
	}
	servicePrincipal, err := serviceprincipal.ConfigFromEnvironment()
	if err != nil {
		return Options{}, err
	}
	dataDirectory := environment("PRAXIS_SECRET_DATA_DIRECTORY", "data")
	fingerprintKeyFile := environment("PRAXIS_SECRET_FINGERPRINT_KEY_FILE", filepath.Join(dataDirectory, "idempotency.key"))
	valueStore, err := secretValueStoreConfigFromEnvironment(identity.Development, dataDirectory, fingerprintKeyFile)
	if err != nil {
		return Options{}, err
	}
	keyProvider, err := keyProviderConfigFromEnvironment(identity.Development, dataDirectory)
	if err != nil {
		return Options{}, err
	}
	return Options{
		Database: database, Identity: identity, ServicePrincipal: servicePrincipal,
		BindHost:               environment("PRAXIS_SECRET_BIND_HOST", "0.0.0.0"),
		DataDirectory:          dataDirectory,
		FingerprintKeyFile:     fingerprintKeyFile,
		WorkloadKeyID:          environment("PRAXIS_SECRET_WORKLOAD_KEY_ID", ""),
		WorkloadPrivateKeyFile: environment("PRAXIS_SECRET_WORKLOAD_PRIVATE_KEY_FILE", ""),
		ControlEndpoint:        environment("PRAXIS_CONTROL_SERVICE_ENDPOINT", ""),
		DevelopmentControlHost: environment("PRAXIS_SECRET_DEVELOPMENT_CONTROL_HOST", ""),
		GitHubClientID:         environment("PRAXIS_GITHUB_CLIENT_ID", ""), GitHubClientSecret: environment("PRAXIS_GITHUB_CLIENT_SECRET", ""),
		ManagementOrigins: environment("PRAXIS_SECRET_MANAGEMENT_ALLOWED_ORIGINS", ""),
		valueStore:        valueStore,
		keyProvider:       keyProvider,
	}, nil
}

func environment(name, fallback string) string {
	value := strings.TrimSpace(os.Getenv(name))
	if value == "" {
		return fallback
	}
	return value
}
