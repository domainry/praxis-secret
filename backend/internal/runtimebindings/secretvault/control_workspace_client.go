package secretvault

import (
	"bytes"
	"context"
	"crypto/tls"
	"encoding/json"
	"errors"
	"io"
	"mime"
	"net"
	"net/http"
	"net/netip"
	"net/url"
	"strconv"
	"strings"
	"time"

	"github.com/domainry/praxis-identity-sdk/serviceidentity"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
)

const (
	controlWorkspaceAudience        = "praxis-control"
	controlWorkspaceResolutionPath  = "/api/control-service/v1/runtime-workspaces/resolve"
	controlRepositoryResolutionPath = "/api/control-service/v1/repositories/resolve"
	maximumControlWorkspaceBytes    = 4 << 10
	maximumControlTokenBytes        = 16 << 10
	maximumControlTokenLifetime     = 5 * time.Minute
)

var (
	controlWorkspaceGrant  = serviceidentity.Grant{Resource: "runtime_workspace", Action: "resolve"}
	controlRepositoryGrant = serviceidentity.Grant{Resource: "repository", Action: "resolve"}
	controlCGNATPrefix     = netip.MustParsePrefix("100.64.0.0/10")
	controlNAT64Prefix     = netip.MustParsePrefix("64:ff9b::/96")
	controlLocalNAT64      = netip.MustParsePrefix("64:ff9b:1::/48")
	controlAzureFabric     = netip.MustParseAddr("168.63.129.16")
	controlAWSMetadataV6   = netip.MustParseAddr("fd00:ec2::254")
	controlGCPMetadataV6   = netip.MustParseAddr("fd20:ce::254")
	ErrControlWorkspace    = errors.New("Control Workspace authorization is unavailable")
)

type ControlWorkspaceClientConfig struct {
	Endpoint        string
	Development     bool
	DevelopmentHost string
}

type ControlWorkspaceClient struct {
	endpoint         *url.URL
	tokens           controlWorkspaceTokenSource
	repositoryTokens controlWorkspaceTokenSource
	client           *http.Client
	now              func() time.Time
}

type controlWorkspaceToken struct {
	bearer    string
	expiresAt time.Time
}

type controlWorkspaceTokenSource interface {
	Token(context.Context, string) (controlWorkspaceToken, error)
}

type praxisControlWorkspaceTokenSource struct {
	client *serviceidentity.Client
	grant  serviceidentity.Grant
}

func (source praxisControlWorkspaceTokenSource) Token(ctx context.Context, tenantID string) (controlWorkspaceToken, error) {
	if source.client == nil || ctx == nil || !domain.ValidIdentifier(tenantID) {
		return controlWorkspaceToken{}, ErrControlWorkspace
	}
	token, err := source.client.Token(ctx, tenantID, controlWorkspaceAudience, []serviceidentity.Grant{source.grant})
	if err != nil {
		return controlWorkspaceToken{}, ErrControlWorkspace
	}
	return controlWorkspaceToken{bearer: token.Bearer(), expiresAt: token.ExpiresAt()}, nil
}

type controlWorkspaceRequest struct {
	UserID      string `json:"user_id"`
	RuntimeID   string `json:"runtime_id"`
	WorkspaceID string `json:"workspace_id"`
}

type controlWorkspaceResponse struct {
	TenantID    string `json:"tenant_id"`
	UserID      string `json:"user_id"`
	RuntimeID   string `json:"runtime_id"`
	WorkspaceID string `json:"workspace_id"`
}

type controlRepositoryRequest struct {
	UserID              string `json:"user_id"`
	RuntimeID           string `json:"runtime_id"`
	WorkspaceID         string `json:"workspace_id"`
	RepositoryBindingID string `json:"repository_binding_id"`
	BindingRevision     string `json:"binding_revision"`
	Operation           string `json:"operation"`
}

type controlRepositoryResponse struct {
	TenantID            string `json:"tenant_id"`
	UserID              string `json:"user_id"`
	RuntimeID           string `json:"runtime_id"`
	WorkspaceID         string `json:"workspace_id"`
	RepositoryBindingID string `json:"repository_binding_id"`
	BindingRevision     string `json:"binding_revision"`
	Access              string `json:"access"`
	Provider            string `json:"provider"`
	UpstreamOrigin      string `json:"upstream_origin"`
	RepositoryPath      string `json:"repository_path"`
	ConnectionID        string `json:"connection_id"`
	ConnectionRevision  string `json:"connection_revision"`
	CredentialSecretID  string `json:"credential_secret_id"`
	CredentialGrantID   string `json:"credential_grant_id"`
}

type controlWorkspaceResolver interface {
	LookupNetIP(context.Context, string, string) ([]netip.Addr, error)
}

type controlWorkspaceDialer interface {
	DialContext(context.Context, string, string) (net.Conn, error)
}

func NewControlWorkspaceClient(
	ctx context.Context,
	config ControlWorkspaceClientConfig,
	identity *serviceidentity.Client,
) (*ControlWorkspaceClient, error) {
	if identity == nil {
		return nil, ErrControlWorkspace
	}
	client, err := newControlWorkspaceClient(
		ctx, config, praxisControlWorkspaceTokenSource{client: identity, grant: controlWorkspaceGrant}, net.DefaultResolver,
		&net.Dialer{Timeout: 5 * time.Second, KeepAlive: 30 * time.Second},
	)
	if err == nil {
		client.repositoryTokens = praxisControlWorkspaceTokenSource{client: identity, grant: controlRepositoryGrant}
	}
	return client, err
}

func newControlWorkspaceClient(
	ctx context.Context,
	config ControlWorkspaceClientConfig,
	tokens controlWorkspaceTokenSource,
	resolver controlWorkspaceResolver,
	dialer controlWorkspaceDialer,
) (*ControlWorkspaceClient, error) {
	if ctx == nil || tokens == nil || resolver == nil || dialer == nil {
		return nil, ErrControlWorkspace
	}
	endpoint, host, port, err := resolveControlWorkspaceEndpoint(config)
	if err != nil {
		return nil, ErrControlWorkspace
	}
	addresses, err := resolver.LookupNetIP(ctx, "ip", host)
	if err != nil || len(addresses) == 0 {
		return nil, ErrControlWorkspace
	}
	developmentServiceHost := config.Development && host == normalizeControlDevelopmentHost(config.DevelopmentHost)
	pinned := make([]netip.Addr, 0, len(addresses))
	seen := make(map[netip.Addr]struct{}, len(addresses))
	for _, address := range addresses {
		address = address.Unmap()
		if !allowedControlWorkspaceAddress(address, config.Development, developmentServiceHost) {
			return nil, ErrControlWorkspace
		}
		if _, exists := seen[address]; !exists {
			seen[address] = struct{}{}
			pinned = append(pinned, address)
		}
	}
	transport := &http.Transport{
		Proxy: nil,
		DialContext: (&controlWorkspacePinnedDialer{
			host: host, port: port, addresses: pinned, dialer: dialer,
		}).DialContext,
		ForceAttemptHTTP2:      true,
		DisableCompression:     true,
		MaxIdleConns:           16,
		MaxIdleConnsPerHost:    8,
		MaxConnsPerHost:        16,
		IdleConnTimeout:        60 * time.Second,
		TLSHandshakeTimeout:    5 * time.Second,
		ResponseHeaderTimeout:  10 * time.Second,
		ExpectContinueTimeout:  time.Second,
		MaxResponseHeaderBytes: 16 << 10,
		TLSClientConfig:        &tls.Config{MinVersion: tls.VersionTLS12},
	}
	return &ControlWorkspaceClient{
		endpoint:         endpoint,
		tokens:           tokens,
		repositoryTokens: tokens,
		client: &http.Client{
			Transport: transport,
			Timeout:   15 * time.Second,
			CheckRedirect: func(*http.Request, []*http.Request) error {
				return http.ErrUseLastResponse
			},
		},
		now: time.Now,
	}, nil
}

func (client *ControlWorkspaceClient) CloseIdleConnections() {
	if client != nil && client.client != nil {
		client.client.CloseIdleConnections()
	}
}

func (client *ControlWorkspaceClient) Authorize(
	ctx context.Context,
	scope domain.UseScope,
) error {
	if client == nil || client.endpoint == nil || client.client == nil || client.now == nil || ctx == nil || scope.Validate() != nil {
		return ErrControlWorkspace
	}
	switch scope.Purpose {
	case domain.GitDiscoveryPurpose, domain.ModelDiscoveryPurpose:
		// Discovery precedes workspace creation. The purpose determines the
		// allowed caller and LoadForUse checks the exact origin-bound grant.
		return nil
	case domain.NativeModelPurpose:
		return client.authorizeWorkspace(ctx, scope)
	case domain.GitRepositoryPurpose:
		return client.authorizeRepository(ctx, scope)
	default:
		return ErrControlWorkspace
	}
}

func (client *ControlWorkspaceClient) authorizeWorkspace(ctx context.Context, scope domain.UseScope) error {
	if client.tokens == nil {
		return ErrControlWorkspace
	}
	payload, err := json.Marshal(controlWorkspaceRequest{
		UserID: scope.UserID, RuntimeID: scope.RuntimeID, WorkspaceID: scope.WorkspaceID,
	})
	if err != nil {
		return ErrControlWorkspace
	}
	defer clear(payload)
	var result controlWorkspaceResponse
	if client.callControl(ctx, scope.TenantID, controlWorkspaceResolutionPath, client.tokens, payload, &result) != nil ||
		result.TenantID != scope.TenantID || result.UserID != scope.UserID || result.RuntimeID != scope.RuntimeID || result.WorkspaceID != scope.WorkspaceID {
		return ErrControlWorkspace
	}
	return nil
}

func (client *ControlWorkspaceClient) authorizeRepository(ctx context.Context, scope domain.UseScope) error {
	if client.repositoryTokens == nil {
		return ErrControlWorkspace
	}
	payload, err := json.Marshal(controlRepositoryRequest{
		UserID: scope.UserID, RuntimeID: scope.RuntimeID, WorkspaceID: scope.WorkspaceID,
		RepositoryBindingID: scope.RouteKey, BindingRevision: scope.RouteRevision, Operation: "fetch",
	})
	if err != nil {
		return ErrControlWorkspace
	}
	defer clear(payload)
	var result controlRepositoryResponse
	if client.callControl(ctx, scope.TenantID, controlRepositoryResolutionPath, client.repositoryTokens, payload, &result) != nil ||
		result.TenantID != scope.TenantID || result.UserID != scope.UserID || result.RuntimeID != scope.RuntimeID ||
		result.WorkspaceID != scope.WorkspaceID || result.RepositoryBindingID != scope.RouteKey ||
		result.BindingRevision != scope.RouteRevision || result.ConnectionID != scope.ConnectionKey ||
		result.ConnectionRevision != scope.ConnectionRevision || result.CredentialSecretID != scope.SecretID ||
		result.CredentialGrantID != scope.GrantID {
		return ErrControlWorkspace
	}
	return nil
}

func (client *ControlWorkspaceClient) callControl(
	ctx context.Context,
	tenantID string,
	path string,
	tokens controlWorkspaceTokenSource,
	payload []byte,
	result any,
) error {
	token, err := tokens.Token(ctx, tenantID)
	if err != nil {
		return ErrControlWorkspace
	}
	now := client.now().UTC()
	bearer := token.bearer
	if len(bearer) < 16 || len(bearer) > maximumControlTokenBytes || strings.TrimSpace(bearer) != bearer ||
		!token.expiresAt.After(now) || token.expiresAt.After(now.Add(maximumControlTokenLifetime)) {
		return ErrControlWorkspace
	}
	for _, character := range []byte(bearer) {
		if character <= 0x20 || character >= 0x7f {
			return ErrControlWorkspace
		}
	}
	target := *client.endpoint
	target.Path = path
	request, err := http.NewRequestWithContext(ctx, http.MethodPost, target.String(), bytes.NewReader(payload))
	if err != nil {
		return ErrControlWorkspace
	}
	request.Header.Set("Authorization", "Bearer "+bearer)
	request.Header.Set("Content-Type", "application/json")
	request.Header.Set("Accept", "application/json")
	response, err := client.client.Do(request)
	if err != nil {
		return ErrControlWorkspace
	}
	defer response.Body.Close()
	content, err := io.ReadAll(io.LimitReader(response.Body, maximumControlWorkspaceBytes+1))
	if err != nil || len(content) == 0 || len(content) > maximumControlWorkspaceBytes ||
		response.StatusCode != http.StatusOK || response.Header.Get("Content-Encoding") != "" {
		clear(content)
		return ErrControlWorkspace
	}
	defer clear(content)
	mediaType, parameters, mediaErr := mime.ParseMediaType(response.Header.Get("Content-Type"))
	validParams := len(parameters) == 0 || (len(parameters) == 1 && strings.EqualFold(parameters["charset"], "utf-8"))
	if mediaErr != nil || mediaType != "application/json" || !validParams || rejectControlDuplicateJSONNames(content) != nil {
		return ErrControlWorkspace
	}
	decoder := json.NewDecoder(bytes.NewReader(content))
	decoder.DisallowUnknownFields()
	if decoder.Decode(result) != nil || decoder.Decode(&struct{}{}) != io.EOF {
		return ErrControlWorkspace
	}
	return nil
}

func resolveControlWorkspaceEndpoint(config ControlWorkspaceClientConfig) (*url.URL, string, string, error) {
	parsed, err := url.Parse(strings.TrimSpace(config.Endpoint))
	if err != nil || parsed.Opaque != "" || parsed.User != nil || parsed.Host == "" || parsed.RawQuery != "" ||
		parsed.Fragment != "" || parsed.RawPath != "" || parsed.Path != "" && parsed.Path != "/" {
		return nil, "", "", ErrControlWorkspace
	}
	configuredDevelopmentHost := normalizeControlDevelopmentHost(config.DevelopmentHost)
	if config.DevelopmentHost != "" && configuredDevelopmentHost == "" || !config.Development && configuredDevelopmentHost != "" ||
		config.Development && parsed.Scheme != "http" || !config.Development && parsed.Scheme != "https" {
		return nil, "", "", ErrControlWorkspace
	}
	host := strings.ToLower(strings.TrimSuffix(parsed.Hostname(), "."))
	if !validControlWorkspaceHost(host) {
		return nil, "", "", ErrControlWorkspace
	}
	loopback := host == "localhost" || net.ParseIP(host) != nil && net.ParseIP(host).IsLoopback()
	if config.Development && !loopback && host != configuredDevelopmentHost {
		return nil, "", "", ErrControlWorkspace
	}
	port := parsed.Port()
	if port == "" {
		if config.Development {
			port = "80"
		} else {
			port = "443"
		}
	}
	portNumber, err := strconv.ParseUint(port, 10, 16)
	if err != nil || portNumber == 0 {
		return nil, "", "", ErrControlWorkspace
	}
	parsed.Host = net.JoinHostPort(host, port)
	parsed.Path = ""
	return parsed, host, port, nil
}

func validControlWorkspaceHost(host string) bool {
	if host == "" || len(host) > 253 {
		return false
	}
	if address, err := netip.ParseAddr(host); err == nil {
		return address.IsValid()
	}
	for _, label := range strings.Split(host, ".") {
		if label == "" || len(label) > 63 || label[0] == '-' || label[len(label)-1] == '-' {
			return false
		}
		for _, character := range label {
			if character >= 'a' && character <= 'z' || character >= '0' && character <= '9' || character == '-' {
				continue
			}
			return false
		}
	}
	return true
}

func normalizeControlDevelopmentHost(raw string) string {
	host := strings.ToLower(strings.TrimSuffix(strings.TrimSpace(raw), "."))
	if host == "" || net.ParseIP(host) != nil || !validControlWorkspaceHost(host) || host == "localhost" {
		return ""
	}
	return host
}

func allowedControlWorkspaceAddress(address netip.Addr, development, developmentServiceHost bool) bool {
	address = address.Unmap()
	if !address.IsValid() || address.IsUnspecified() || address.IsMulticast() || address.IsLinkLocalUnicast() ||
		address.IsLinkLocalMulticast() || controlCGNATPrefix.Contains(address) || controlNAT64Prefix.Contains(address) ||
		controlLocalNAT64.Contains(address) || address == controlAzureFabric ||
		address == controlAWSMetadataV6 || address == controlGCPMetadataV6 {
		return false
	}
	if development {
		return address.IsLoopback() || developmentServiceHost && address.IsPrivate()
	}
	return !address.IsLoopback()
}

type controlWorkspacePinnedDialer struct {
	host      string
	port      string
	addresses []netip.Addr
	dialer    controlWorkspaceDialer
}

func (dialer *controlWorkspacePinnedDialer) DialContext(ctx context.Context, network, address string) (net.Conn, error) {
	host, port, err := net.SplitHostPort(address)
	if dialer == nil || dialer.dialer == nil || err != nil || host != dialer.host || port != dialer.port ||
		(network != "tcp" && network != "tcp4" && network != "tcp6") || len(dialer.addresses) == 0 {
		return nil, ErrControlWorkspace
	}
	var last error
	for _, pinned := range dialer.addresses {
		connection, dialErr := dialer.dialer.DialContext(ctx, network, net.JoinHostPort(pinned.String(), dialer.port))
		if dialErr == nil {
			return connection, nil
		}
		last = dialErr
	}
	if last == nil {
		last = ErrControlWorkspace
	}
	return nil, last
}

func rejectControlDuplicateJSONNames(value []byte) error {
	decoder := json.NewDecoder(bytes.NewReader(value))
	var walk func() error
	walk = func() error {
		token, err := decoder.Token()
		if err != nil {
			return err
		}
		delimiter, compound := token.(json.Delim)
		if !compound {
			return nil
		}
		switch delimiter {
		case '{':
			seen := map[string]struct{}{}
			for decoder.More() {
				nameToken, err := decoder.Token()
				if err != nil {
					return err
				}
				name, valid := nameToken.(string)
				if !valid {
					return ErrControlWorkspace
				}
				if _, duplicate := seen[name]; duplicate {
					return ErrControlWorkspace
				}
				seen[name] = struct{}{}
				if err := walk(); err != nil {
					return err
				}
			}
			_, err = decoder.Token()
			return err
		case '[':
			for decoder.More() {
				if err := walk(); err != nil {
					return err
				}
			}
			_, err = decoder.Token()
			return err
		default:
			return ErrControlWorkspace
		}
	}
	if err := walk(); err != nil {
		return err
	}
	if _, err := decoder.Token(); !errors.Is(err, io.EOF) {
		return ErrControlWorkspace
	}
	return nil
}

func (*ControlWorkspaceClient) String() string   { return "[control-workspace-client]" }
func (*ControlWorkspaceClient) GoString() string { return "[control-workspace-client]" }
