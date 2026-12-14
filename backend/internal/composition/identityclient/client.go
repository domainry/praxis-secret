package identityclient

import (
	"context"
	"crypto/tls"
	"errors"
	"net"
	"net/http"
	"net/netip"
	"net/url"
	"os"
	"strconv"
	"strings"
	"time"

	identitysdk "github.com/domainry/domainry-identity-sdk"
	identityprincipal "github.com/domainry/domainry-identity-sdk/authorization/principal"
	identitybrowser "github.com/domainry/domainry-identity-sdk/browsergateway"
	identityremote "github.com/domainry/domainry-identity-sdk/remote"
	"github.com/domainry/praxis-identity-sdk/serviceidentity"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
	secrethttp "github.com/domainry/praxis-secret/internal/httpapi/secretvault"
)

const (
	permissionSourceOwner                   = secrethttp.PermissionSourceOwner
	developmentBrowserApplicationCredential = "praxis-secret-local-browser-credential-2026"
)

var (
	carrierGradeNAT     = netip.MustParsePrefix("100.64.0.0/10")
	wellKnownNAT64      = netip.MustParsePrefix("64:ff9b::/96")
	localUseNAT64       = netip.MustParsePrefix("64:ff9b:1::/48")
	azureFabricAddress  = netip.MustParseAddr("168.63.129.16")
	awsIPv6MetadataAddr = netip.MustParseAddr("fd00:ec2::254")
	gcpIPv6MetadataAddr = netip.MustParseAddr("fd20:ce::254")
)

type Config struct {
	Endpoint              string
	Issuer                string
	Audience              string
	BrowserCredential     string
	BrowserCredentialFile string
	CatalogTenantID       string
	Development           bool
	DevelopmentHost       string
}

func ConfigFromEnvironment() (Config, error) {
	development, err := parseBooleanEnvironment("PRAXIS_SECRET_DEVELOPMENT")
	if err != nil {
		return Config{}, err
	}
	config := Config{
		Endpoint:        strings.TrimSpace(os.Getenv("IDENTITY_ENDPOINT")),
		Issuer:          strings.TrimSpace(os.Getenv("IDENTITY_ISSUER")),
		Audience:        strings.TrimSpace(os.Getenv("IDENTITY_AUDIENCE")),
		CatalogTenantID: strings.TrimSpace(os.Getenv("PRAXIS_IDENTITY_CATALOG_TENANT_ID")),
		Development:     development,
		DevelopmentHost: strings.TrimSpace(os.Getenv("PRAXIS_SECRET_DEVELOPMENT_IDENTITY_HOST")),
	}
	config.BrowserCredential = strings.TrimSpace(os.Getenv("IDENTITY_BROWSER_APPLICATION_CREDENTIAL"))
	config.BrowserCredentialFile = strings.TrimSpace(os.Getenv("IDENTITY_BROWSER_APPLICATION_CREDENTIAL_FILE"))
	if config.BrowserCredential == "" && config.BrowserCredentialFile == "" && development {
		config.BrowserCredential = developmentBrowserApplicationCredential
	}
	if strings.TrimSpace(os.Getenv("IDENTITY_SERVICE_ACCESS_TOKEN")) != "" {
		return Config{}, errors.New("praxis-secret forbids static Identity service credentials")
	}
	if strings.TrimSpace(os.Getenv("IDENTITY_TENANT_ID")) != "" {
		return Config{}, errors.New("praxis-secret requires a global Identity application binding")
	}
	if err := config.Validate(); err != nil {
		return Config{}, err
	}
	return config, nil
}

func (config Config) Validate() error {
	directCredential := strings.TrimSpace(config.BrowserCredential)
	fileCredential := strings.TrimSpace(config.BrowserCredentialFile)
	if strings.TrimSpace(config.Endpoint) == "" || strings.TrimSpace(config.Issuer) == "" ||
		strings.TrimSpace(config.Audience) != domain.SecretAudience || strings.TrimSpace(config.CatalogTenantID) == "" || directCredential == "" && fileCredential == "" {
		return errors.New("Identity endpoint, issuer, exact secret audience, permission catalog tenant, and browser application credential are required")
	}
	if directCredential != "" && fileCredential != "" {
		return errors.New("Secret browser Identity credential must have exactly one source")
	}
	_, err := validatedEndpoint(config.Endpoint, config.Development, config.DevelopmentHost)
	return err
}

type Client struct {
	binding       identitysdk.Binding
	authenticator identitysdk.PrincipalAuthenticator
	authorization identitysdk.Authorization
}

func Open(ctx context.Context, config Config) (*Client, error) {
	if ctx == nil || config.Validate() != nil {
		return nil, errors.New("Identity client configuration is invalid")
	}
	endpoint, err := validatedEndpoint(config.Endpoint, config.Development, config.DevelopmentHost)
	if err != nil {
		return nil, err
	}
	httpClient, err := hardenedHTTPClient(endpoint, config.Development, config.DevelopmentHost)
	if err != nil {
		return nil, err
	}
	factory := identityremote.NewFactory(identityremote.Config{
		Endpoint: endpoint.String(), Issuer: strings.TrimSpace(config.Issuer), Audience: domain.SecretAudience,
		BrowserApplicationCredential:     strings.TrimSpace(config.BrowserCredential),
		BrowserApplicationCredentialFile: strings.TrimSpace(config.BrowserCredentialFile),
		HTTPClient:                       httpClient, UserAgent: "praxis-secret", RequestTimeout: 10 * time.Second,
	})
	binding, err := factory.Open(ctx, identitysdk.ApplicationRef{ApplicationKey: identitysdk.ApplicationKey(domain.SecretAudience)})
	if err != nil {
		return nil, err
	}
	closeOnError := func() { _ = binding.Close(context.Background()) }
	global, ok := binding.(identitysdk.GlobalApplicationBinding)
	if !ok || !global.IsGlobalApplication() {
		closeOnError()
		return nil, errors.New("Identity binding is not global")
	}
	authenticator, err := identityprincipal.NewAuthenticator(binding, identityprincipal.Options{MaxCacheTTL: time.Minute})
	if err != nil {
		closeOnError()
		return nil, err
	}
	return &Client{
		binding: binding, authenticator: authenticator, authorization: binding.Authorization(),
	}, nil
}

func (client *Client) Authenticator() identitysdk.PrincipalAuthenticator {
	if client == nil {
		return nil
	}
	return client.authenticator
}

func (client *Client) Authorization() identitysdk.Authorization {
	if client == nil {
		return nil
	}
	return client.authorization
}

func (client *Client) BrowserGateway(config identitybrowser.Config) (*identitybrowser.Gateway, error) {
	if client == nil || client.binding == nil || config.ApplicationKey != identitysdk.ApplicationKey(domain.SecretAudience) {
		return nil, errors.New("Secret browser Identity gateway is invalid")
	}
	return identitybrowser.New(client.binding, config)
}

func (client *Client) Close(ctx context.Context) error {
	if client == nil || client.binding == nil {
		return nil
	}
	return client.binding.Close(ctx)
}

func ReconcilePermissions(ctx context.Context, workload *serviceidentity.Client, tenantID string) error {
	if ctx == nil || workload == nil || strings.TrimSpace(tenantID) == "" {
		return errors.New("Identity permission catalog workload is unavailable")
	}
	snapshot, err := workload.PermissionSourceSnapshot(ctx, tenantID, permissionSourceOwner)
	if err != nil {
		return err
	}
	request, err := identitysdk.NewPermissionReconcileRequest(permissionSourceOwner, snapshot.SnapshotHash, permissionDefinitions())
	if err != nil {
		return err
	}
	receipt, err := workload.ReconcilePermissionCatalog(ctx, tenantID, request)
	if err != nil {
		return err
	}
	return receipt.ValidateFor(request)
}

func permissionDefinitions() []identitysdk.PermissionDefinition {
	return secrethttp.PermissionDefinitions()
}

func validatedEndpoint(raw string, development bool, developmentHost string) (*url.URL, error) {
	endpoint, err := url.Parse(strings.TrimSpace(raw))
	if err != nil || endpoint.Host == "" || endpoint.User != nil || endpoint.RawQuery != "" || endpoint.Fragment != "" || endpoint.RawPath != "" || endpoint.Path != "" && endpoint.Path != "/" {
		return nil, errors.New("Identity endpoint is invalid")
	}
	host := strings.ToLower(strings.TrimSuffix(endpoint.Hostname(), "."))
	configuredDevelopmentHost := normalizeDevelopmentHost(developmentHost)
	if host == "" || developmentHost != "" && configuredDevelopmentHost == "" ||
		!development && configuredDevelopmentHost != "" {
		return nil, errors.New("Identity endpoint host is invalid")
	}
	scheme := strings.ToLower(endpoint.Scheme)
	loopbackHost := host == "localhost" || host == "127.0.0.1" || host == "::1"
	developmentHTTP := development && scheme == "http" && (loopbackHost || host == configuredDevelopmentHost)
	if scheme != "https" && !developmentHTTP {
		return nil, errors.New("Identity endpoint must use HTTPS")
	}
	if loopbackHost && !development {
		return nil, errors.New("loopback Identity endpoint requires development mode")
	}
	port := endpoint.Port()
	if port == "" {
		if scheme == "https" {
			port = "443"
		} else {
			port = "80"
		}
	}
	parsedPort, err := strconv.ParseUint(port, 10, 16)
	if err != nil || parsedPort == 0 {
		return nil, errors.New("Identity endpoint port is invalid")
	}
	endpoint.Scheme = scheme
	endpoint.Host = net.JoinHostPort(host, port)
	endpoint.Path = ""
	return endpoint, nil
}

func hardenedHTTPClient(endpoint *url.URL, development bool, developmentHost string) (*http.Client, error) {
	if endpoint == nil {
		return nil, errors.New("Identity endpoint is required")
	}
	host := endpoint.Hostname()
	port := endpoint.Port()
	configuredDevelopmentHost := normalizeDevelopmentHost(developmentHost)
	developmentServiceHost := development && configuredDevelopmentHost != "" && host == configuredDevelopmentHost
	resolver := net.DefaultResolver
	dialer := &net.Dialer{Timeout: 5 * time.Second, KeepAlive: 30 * time.Second}
	dialContext := func(ctx context.Context, network, address string) (net.Conn, error) {
		if network != "tcp" && network != "tcp4" && network != "tcp6" {
			return nil, errors.New("Identity transport network is forbidden")
		}
		addressHost, addressPort, err := net.SplitHostPort(address)
		if err != nil || !strings.EqualFold(strings.TrimSuffix(addressHost, "."), host) || addressPort != port {
			return nil, errors.New("Identity transport destination changed")
		}
		addresses, err := resolveAddresses(ctx, resolver, host)
		if err != nil {
			return nil, errors.New("resolve Identity endpoint")
		}
		for _, resolved := range addresses {
			if !allowedIdentityAddress(resolved, development, host, developmentServiceHost) {
				continue
			}
			connection, dialErr := dialer.DialContext(ctx, network, net.JoinHostPort(resolved.String(), port))
			if dialErr == nil {
				return connection, nil
			}
		}
		return nil, errors.New("Identity endpoint has no allowed address")
	}
	transport := &http.Transport{
		Proxy: nil, DialContext: dialContext, ForceAttemptHTTP2: true,
		MaxIdleConns: 20, MaxIdleConnsPerHost: 10, MaxConnsPerHost: 20,
		IdleConnTimeout: 60 * time.Second, TLSHandshakeTimeout: 5 * time.Second,
		ResponseHeaderTimeout: 10 * time.Second,
		TLSClientConfig:       &tls.Config{MinVersion: tls.VersionTLS12},
	}
	return &http.Client{
		Transport: transport, Timeout: 10 * time.Second,
		CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse },
	}, nil
}

func resolveAddresses(ctx context.Context, resolver *net.Resolver, host string) ([]netip.Addr, error) {
	if address, err := netip.ParseAddr(host); err == nil {
		return []netip.Addr{address.Unmap()}, nil
	}
	addresses, err := resolver.LookupNetIP(ctx, "ip", host)
	if err != nil {
		return nil, err
	}
	result := make([]netip.Addr, 0, len(addresses))
	for _, address := range addresses {
		result = append(result, address.Unmap())
	}
	return result, nil
}

func allowedIdentityAddress(address netip.Addr, development bool, configuredHost string, developmentServiceHost bool) bool {
	address = address.Unmap()
	if !address.IsValid() || address.IsUnspecified() || address.IsMulticast() || address.IsLinkLocalMulticast() ||
		address.IsLinkLocalUnicast() || carrierGradeNAT.Contains(address) || wellKnownNAT64.Contains(address) ||
		localUseNAT64.Contains(address) || address == azureFabricAddress ||
		address == awsIPv6MetadataAddr || address == gcpIPv6MetadataAddr {
		return false
	}
	loopbackHost := configuredHost == "localhost" || configuredHost == "127.0.0.1" || configuredHost == "::1"
	if development && loopbackHost {
		return address.IsLoopback()
	}
	if developmentServiceHost {
		return address.IsPrivate()
	}
	return !address.IsLoopback()
}

func normalizeDevelopmentHost(raw string) string {
	host := strings.ToLower(strings.TrimSuffix(strings.TrimSpace(raw), "."))
	if host == "" || len(host) > 253 || net.ParseIP(host) != nil || host == "localhost" {
		return ""
	}
	for _, label := range strings.Split(host, ".") {
		if label == "" || len(label) > 63 || label[0] == '-' || label[len(label)-1] == '-' {
			return ""
		}
		for _, character := range label {
			if character >= 'a' && character <= 'z' || character >= '0' && character <= '9' || character == '-' {
				continue
			}
			return ""
		}
	}
	return host
}

func parseBooleanEnvironment(name string) (bool, error) {
	value := strings.TrimSpace(os.Getenv(name))
	if value == "" || value == "false" {
		return false, nil
	}
	if value == "true" {
		return true, nil
	}
	return false, errors.New(name + " must be true or false")
}
