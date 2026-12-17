package composition

import (
	"context"
	"errors"
	"log/slog"
	"net"
	"net/http"
	"os/signal"
	"syscall"
	"time"

	identitysdk "github.com/domainry/domainry-identity-sdk"
	identitybrowser "github.com/domainry/domainry-identity-sdk/browsergateway"
	"github.com/domainry/praxis-identity-sdk/serviceidentity"
	"github.com/domainry/praxis-secret/internal/composition/databasehost"
	"github.com/domainry/praxis-secret/internal/composition/identityclient"
	"github.com/domainry/praxis-secret/internal/composition/keymaterial"
	monitoringcomposition "github.com/domainry/praxis-secret/internal/composition/secretmonitoring"
	"github.com/domainry/praxis-secret/internal/composition/serviceprincipal"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
	"github.com/domainry/praxis-secret/internal/httpapi"
	"github.com/domainry/praxis-secret/internal/observability"
	"github.com/domainry/praxis-secret/internal/httpapi/browseridentity"
	"github.com/domainry/praxis-secret/internal/httpapi/frontendmodule"
	monitoringhttp "github.com/domainry/praxis-secret/internal/httpapi/secretmonitoring"
	secrethttp "github.com/domainry/praxis-secret/internal/httpapi/secretvault"
	"github.com/domainry/praxis-secret/internal/httpapi/systemhealth"
	monitoringruntime "github.com/domainry/praxis-secret/internal/runtimebindings/secretmonitoring"
	bindings "github.com/domainry/praxis-secret/internal/runtimebindings/secretvault"
)

const servicePort = "31942"

func Run(options Options) error {
	startupContext, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()
	identityConfig := options.Identity
	host, err := databasehost.Open(startupContext, options.Database)
	if err != nil {
		return err
	}
	defer host.Close()
	migrations, err := databasehost.NewMigrationCoordinator(host)
	if err != nil {
		return err
	}
	allowDevelopmentCreate := identityConfig.Development
	valueStore, err := openSecretValueStore(startupContext, options.valueStore, host, migrations)
	if err != nil {
		return err
	}
	monitoringRecorder := monitoringruntime.NewRecorder()
	observedValueStore, err := bindings.ObserveSecretValueStore(valueStore, monitoringRecorder)
	if err != nil {
		return err
	}
	sqlRepository, err := bindings.NewSQLRepository(host.Database(), host.Profile(), host.Renderer(), observedValueStore)
	if err != nil {
		return err
	}
	repository, err := monitoringcomposition.ObserveRepository(sqlRepository, monitoringRecorder)
	if err != nil {
		return err
	}
	if err := repository.Prepare(startupContext, migrations); err != nil {
		return err
	}

	fingerprintKey, err := keymaterial.LoadOrCreate(options.FingerprintKeyFile, allowDevelopmentCreate)
	if err != nil {
		return err
	}
	defer erase(fingerprintKey)
	keyProvider, err := keyEncryptionProvider(startupContext, allowDevelopmentCreate, options.keyProvider, fingerprintKey)
	if err != nil {
		return err
	}
	kmsConfigured := options.keyProvider.Provider == awsKMSKeyProvider || options.keyProvider.Provider == vaultTransitKeyProvider
	if kmsConfigured {
		keyProvider, err = monitoringcomposition.ObserveKMS(keyProvider, monitoringRecorder)
		if err != nil {
			return err
		}
	}
	envelopeProtector, err := bindings.NewEnvelopeProtector(keyProvider)
	if err != nil {
		return err
	}
	protector, err := monitoringcomposition.ObserveProtector(envelopeProtector, monitoringRecorder)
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
		KeyID:           options.WorkloadKeyID,
		PrivateKeyFile:  options.WorkloadPrivateKeyFile,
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
		Endpoint: options.ControlEndpoint, Development: identityConfig.Development,
		DevelopmentHost: options.DevelopmentControlHost,
	}, serviceIdentity)
	if err != nil {
		return err
	}
	defer workspaceAuthorizer.CloseIdleConnections()
	clock := bindings.SystemClock{}
	ids := bindings.RandomIDGenerator{}
	capabilities := &secretVaultCapabilities{
		repository: repository, protector: protector, fingerprinter: fingerprinter,
		ids: ids, clock: clock, authorizer: workspaceAuthorizer,
	}
	allowedOrigins, err := secrethttp.ParseAllowedOrigins(options.ManagementOrigins, identityConfig.Development)
	if err != nil {
		return err
	}
	managementHandler, err := secrethttp.NewManagement(secrethttp.ManagementDependencies{
		GitHub:        secrethttp.GitHubApp{ClientID: options.GitHubClientID, ClientSecret: options.GitHubClientSecret},
		Authenticator: identity.Authenticator(), Authorization: identity.Authorization(),
		Operations: managementOperations{capabilities: capabilities}, Clock: clock,
		Auditor: repository, RateLimiter: repository, AllowedOrigins: allowedOrigins, Development: identityConfig.Development,
	})
	if err != nil {
		return err
	}
	defer identity.Close(context.Background())
	servicePrincipalVerifier, err := serviceprincipal.Open(options.ServicePrincipal)
	if err != nil {
		return err
	}
	var valueProbe func(context.Context) error
	if dbStore, ok := valueStore.(*bindings.EncryptedDatabaseStore); ok {
		valueProbe = dbStore.ProbeRead
	}
	monitoringProviders, err := monitoringruntime.NewProviderFactory(
		monitoringRecorder,
		monitoringruntime.Configuration{KMSConfigured: kmsConfigured, ValueProbe: valueProbe},
	)
	if err != nil {
		return err
	}
	monitoringHandler, err := monitoringhttp.NewRoutes(servicePrincipalVerifier, monitoringProviders)
	if err != nil {
		return err
	}
	serviceHandler, err := secrethttp.NewService(secrethttp.ServiceDependencies{
		Verifier: servicePrincipalVerifier, Operations: serviceOperations{capabilities: capabilities},
		IDs: ids, Clock: clock, Auditor: repository,
	})
	if err != nil {
		return err
	}
	permissionUsageHandler, err := secrethttp.NewPermissionUsageRoutes(servicePrincipalVerifier, identityConfig.CatalogTenantID)
	if err != nil {
		return err
	}
	frontendHandler, err := frontendmodule.NewRoutes()
	if err != nil {
		return err
	}
	healthHandler := systemhealth.NewHealthHandler(func(ctx context.Context) error {
		if repository == nil || protector == nil || fingerprinter == nil || identity.Authenticator() == nil ||
			identity.Authorization() == nil || servicePrincipalVerifier == nil || workspaceAuthorizer == nil {
			return errors.New("secret application unavailable")
		}
		if valueProbe != nil {
			return valueProbe(ctx)
		}
		return host.Database().PingContext(ctx)
	})
	root, err := httpapi.NewRouter(httpapi.RouterDependencies{
		Health: healthHandler, Monitoring: monitoringHandler, Management: managementHandler,
		BrowserIdentity: browserHandler, FrontendModule: frontendHandler, Service: serviceHandler,
		PermissionUsages: permissionUsageHandler,
	})
	if err != nil {
		return err
	}
	server := &http.Server{
		Addr:              net.JoinHostPort(options.BindHost, servicePort),
		Handler:           observability.WrapHTTP("praxis-secret", root),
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

func erase(value []byte) {
	for index := range value {
		value[index] = 0
	}
}
