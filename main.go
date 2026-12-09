package main

import (
	"context"
	"errors"
	"log/slog"
	"net"
	"net/http"
	"os"
	"os/signal"
	"path/filepath"
	"strings"
	"syscall"
	"time"

	identitysdk "github.com/domainry/domainry-identity-sdk"
	identitybrowser "github.com/domainry/domainry-identity-sdk/browsergateway"
	"github.com/domainry/praxis-identity/serviceidentity"
	"github.com/domainry/praxis-secret/internal/composition/databasehost"
	"github.com/domainry/praxis-secret/internal/composition/identityclient"
	"github.com/domainry/praxis-secret/internal/composition/keymaterial"
	"github.com/domainry/praxis-secret/internal/composition/serviceprincipal"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
	"github.com/domainry/praxis-secret/internal/httpapi"
	"github.com/domainry/praxis-secret/internal/httpapi/browseridentity"
	"github.com/domainry/praxis-secret/internal/httpapi/frontendmodule"
	secrethttp "github.com/domainry/praxis-secret/internal/httpapi/secretvault"
	bindings "github.com/domainry/praxis-secret/internal/runtimebindings/secretvault"
)

const servicePort = "31942"

func main() {
	if err := run(); err != nil {
		slog.Error("praxis-secret stopped", "error", err)
		os.Exit(1)
	}
}

func run() error {
	startupContext, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()
	databaseConfig, err := databasehost.ConfigFromEnvironment()
	if err != nil {
		return err
	}
	identityConfig, err := identityclient.ConfigFromEnvironment()
	if err != nil {
		return err
	}
	host, err := databasehost.Open(startupContext, databaseConfig)
	if err != nil {
		return err
	}
	defer host.Close()
	migrations, err := databasehost.NewMigrationCoordinator(host)
	if err != nil {
		return err
	}
	dataDirectory := environment("PRAXIS_SECRET_DATA_DIRECTORY", "data")
	allowDevelopmentCreate := identityConfig.Development
	fingerprintKeyFile := environment("PRAXIS_SECRET_FINGERPRINT_KEY_FILE", filepath.Join(dataDirectory, "idempotency.key"))
	valueStoreConfig, err := secretValueStoreConfigFromEnvironment(allowDevelopmentCreate, dataDirectory, fingerprintKeyFile)
	if err != nil {
		return err
	}
	valueStore, err := openSecretValueStore(startupContext, valueStoreConfig, host, migrations)
	if err != nil {
		return err
	}
	repository, err := bindings.NewSQLRepository(host.Database(), host.Profile(), host.Renderer(), valueStore)
	if err != nil {
		return err
	}
	if err := repository.Prepare(startupContext, migrations); err != nil {
		return err
	}

	fingerprintKey, err := keymaterial.LoadOrCreate(fingerprintKeyFile, allowDevelopmentCreate)
	if err != nil {
		return err
	}
	defer erase(fingerprintKey)
	keyProvider, err := keyEncryptionProvider(startupContext, allowDevelopmentCreate, dataDirectory, fingerprintKey)
	if err != nil {
		return err
	}
	protector, err := bindings.NewEnvelopeProtector(keyProvider)
	if err != nil {
		return err
	}
	fingerprinter, err := bindings.NewHMACFingerprinter(fingerprintKey)
	if err != nil {
		return err
	}
	identity, err := identityclient.Open(startupContext, identityConfig)
	if err != nil {
		return err
	}
	browserGateway, err := identity.BrowserGateway(identitybrowser.Config{
		AllowGlobalApplication: true,
		ApplicationKey:         identitysdk.ApplicationKey(domain.SecretAudience),
		Cookie: identitybrowser.CookieConfig{
			Name: "praxis_secret_identity_refresh", Path: browseridentity.BasePath, Secure: !identityConfig.Development, SameSite: http.SameSiteLaxMode,
		},
	})
	if err != nil {
		return err
	}
	browserHandler, err := browseridentity.NewRoutes(browserGateway)
	if err != nil {
		return err
	}
	serviceIdentity, err := serviceidentity.NewClient(serviceidentity.ClientConfig{
		Endpoint: identityConfig.Endpoint, ApplicationKey: domain.SecretAudience,
		KeyID:           strings.TrimSpace(os.Getenv("PRAXIS_SECRET_WORKLOAD_KEY_ID")),
		PrivateKeyFile:  strings.TrimSpace(os.Getenv("PRAXIS_SECRET_WORKLOAD_PRIVATE_KEY_FILE")),
		Development:     identityConfig.Development,
		DevelopmentHost: identityConfig.DevelopmentHost,
	})
	if err != nil {
		return err
	}
	if err := identityclient.ReconcilePermissions(startupContext, serviceIdentity, identityConfig.CatalogTenantID); err != nil {
		return err
	}
	workspaceAuthorizer, err := bindings.NewControlWorkspaceClient(startupContext, bindings.ControlWorkspaceClientConfig{
		Endpoint: strings.TrimSpace(os.Getenv("PRAXIS_CONTROL_SERVICE_ENDPOINT")), Development: identityConfig.Development,
		DevelopmentHost: strings.TrimSpace(os.Getenv("PRAXIS_SECRET_DEVELOPMENT_CONTROL_HOST")),
	}, serviceIdentity)
	if err != nil {
		return err
	}
	defer workspaceAuthorizer.CloseIdleConnections()
	clock := bindings.SystemClock{}
	ids := bindings.RandomIDGenerator{}
	allowedOrigins, err := secrethttp.ParseAllowedOrigins(os.Getenv("PRAXIS_SECRET_MANAGEMENT_ALLOWED_ORIGINS"), identityConfig.Development)
	if err != nil {
		return err
	}
	managementHandler, err := secrethttp.NewManagement(secrethttp.ManagementDependencies{
		Authenticator: identity.Authenticator(), Authorization: identity.Authorization(), Capabilities: repository,
		Protector: protector, Fingerprinter: fingerprinter, IDs: ids, Clock: clock,
		Auditor: repository, RateLimiter: repository, AllowedOrigins: allowedOrigins, Development: identityConfig.Development,
	})
	if err != nil {
		return err
	}
	defer identity.Close(context.Background())
	servicePrincipalConfig, err := serviceprincipal.ConfigFromEnvironment()
	if err != nil {
		return err
	}
	servicePrincipalVerifier, err := serviceprincipal.Open(servicePrincipalConfig)
	if err != nil {
		return err
	}
	serviceHandler, err := secrethttp.NewService(secrethttp.ServiceDependencies{
		Verifier: servicePrincipalVerifier, Capabilities: repository, Workspaces: workspaceAuthorizer,
		Protector: protector, IDs: ids, Clock: clock, Auditor: repository,
	})
	if err != nil {
		return err
	}
	frontendHandler, err := frontendmodule.NewRoutes()
	if err != nil {
		return err
	}
	healthHandler := httpapi.NewHealthHandler(func(ctx context.Context) error {
		if repository == nil || protector == nil || fingerprinter == nil || identity.Authenticator() == nil ||
			identity.Authorization() == nil || servicePrincipalVerifier == nil || workspaceAuthorizer == nil {
			return errors.New("secret application unavailable")
		}
		return host.Database().PingContext(ctx)
	})
	root := http.NewServeMux()
	root.Handle("/live", healthHandler)
	root.Handle("/ready", healthHandler)
	root.Handle(secrethttp.ManagementBasePath+"/", managementHandler)
	root.Handle(browseridentity.BasePath+"/", browserHandler)
	root.Handle(secrethttp.ServiceUsePath, serviceHandler)
	root.Handle(frontendmodule.ModuleBasePath+"/", frontendHandler)
	hostName := environment("PRAXIS_SECRET_BIND_HOST", "0.0.0.0")
	server := &http.Server{
		Addr:              net.JoinHostPort(hostName, servicePort),
		Handler:           root,
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       10 * time.Second,
		WriteTimeout:      10 * time.Second,
		IdleTimeout:       60 * time.Second,
	}

	shutdownContext, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)
	defer stop()
	go func() {
		<-shutdownContext.Done()
		context, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancel()
		_ = server.Shutdown(context)
	}()

	slog.Info("praxis-secret listening", "address", server.Addr)
	if err := server.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
		return err
	}
	return nil
}

func environment(name, fallback string) string {
	value := strings.TrimSpace(os.Getenv(name))
	if value == "" {
		return fallback
	}
	return value
}

func erase(value []byte) {
	for index := range value {
		value[index] = 0
	}
}
