package secretvault

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"net"
	"net/http"
	"net/netip"
	"net/url"
	"strings"
	"testing"
	"time"

	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
)

var controlWorkspaceTestNow = time.Date(2026, time.December, 10, 11, 0, 0, 0, time.UTC)

func TestControlWorkspaceClientUsesTenantTokenAndExactBinding(t *testing.T) {
	tokens := &controlWorkspaceTokenSourceStub{token: validControlWorkspaceToken()}
	client := testControlWorkspaceClient(tokens, controlRoundTripFunc(func(request *http.Request) (*http.Response, error) {
		if request.Method != http.MethodPost || request.URL.Path != controlWorkspaceResolutionPath ||
			request.Header.Get("Authorization") != "Bearer service-token-value" ||
			request.Header.Get("Content-Type") != "application/json" || request.Header.Get("Accept") != "application/json" {
			t.Fatalf("request=%s headers=%v", request.URL.String(), request.Header)
		}
		content, err := io.ReadAll(request.Body)
		if err != nil {
			t.Fatal(err)
		}
		var payload map[string]any
		if json.Unmarshal(content, &payload) != nil || payload["user_id"] != "user-a" ||
			payload["runtime_id"] != "runtime-a" || payload["workspace_id"] != "workspace-a" {
			t.Fatalf("payload=%s", content)
		}
		if _, exists := payload["tenant_id"]; exists {
			t.Fatalf("payload contains tenant: %s", content)
		}
		return controlWorkspaceHTTPResponse(http.StatusOK, `{"tenant_id":"tenant-a","user_id":"user-a","runtime_id":"runtime-a","workspace_id":"workspace-a"}`), nil
	}))
	scope := validRuntimeWorkspaceAuthorization()
	if err := client.Authorize(t.Context(), scope); err != nil {
		t.Fatal(err)
	}
	if tokens.calls != 1 || tokens.tenantID != "tenant-a" {
		t.Fatalf("token calls=%d tenant=%q", tokens.calls, tokens.tenantID)
	}
}

func TestControlWorkspaceClientRejectsMismatchedAndAmbiguousResponses(t *testing.T) {
	responses := map[string]string{
		"tenant":    `{"tenant_id":"tenant-b","user_id":"user-a","runtime_id":"runtime-a","workspace_id":"workspace-a"}`,
		"user":      `{"tenant_id":"tenant-a","user_id":"user-b","runtime_id":"runtime-a","workspace_id":"workspace-a"}`,
		"runtime":   `{"tenant_id":"tenant-a","user_id":"user-a","runtime_id":"runtime-b","workspace_id":"workspace-a"}`,
		"workspace": `{"tenant_id":"tenant-a","user_id":"user-a","runtime_id":"runtime-a","workspace_id":"workspace-b"}`,
		"unknown":   `{"tenant_id":"tenant-a","user_id":"user-a","runtime_id":"runtime-a","workspace_id":"workspace-a","secret":"provider-token"}`,
		"duplicate": `{"tenant_id":"tenant-a","tenant_id":"tenant-b","user_id":"user-a","runtime_id":"runtime-a","workspace_id":"workspace-a"}`,
	}
	for name, body := range responses {
		t.Run(name, func(t *testing.T) {
			client := testControlWorkspaceClient(
				&controlWorkspaceTokenSourceStub{token: validControlWorkspaceToken()},
				controlRoundTripFunc(func(*http.Request) (*http.Response, error) {
					return controlWorkspaceHTTPResponse(http.StatusOK, body), nil
				}),
			)
			if err := client.Authorize(t.Context(), validRuntimeWorkspaceAuthorization()); !errors.Is(err, ErrControlWorkspace) || strings.Contains(err.Error(), "provider-token") {
				t.Fatalf("error=%v", err)
			}
		})
	}
}

func TestControlWorkspaceClientRejectsInvalidTokenBeforeNetwork(t *testing.T) {
	tests := map[string]controlWorkspaceToken{
		"empty":      {},
		"expired":    {bearer: "service-token-value", expiresAt: controlWorkspaceTestNow},
		"long lived": {bearer: "service-token-value", expiresAt: controlWorkspaceTestNow.Add(maximumControlTokenLifetime + time.Second)},
		"injection":  {bearer: "service-token-value\r\nX-Evil: true", expiresAt: controlWorkspaceTestNow.Add(time.Minute)},
	}
	for name, token := range tests {
		t.Run(name, func(t *testing.T) {
			networkCalls := 0
			client := testControlWorkspaceClient(&controlWorkspaceTokenSourceStub{token: token}, controlRoundTripFunc(func(*http.Request) (*http.Response, error) {
				networkCalls++
				return nil, errors.New("network must not be called")
			}))
			if err := client.Authorize(t.Context(), validRuntimeWorkspaceAuthorization()); !errors.Is(err, ErrControlWorkspace) || networkCalls != 0 {
				t.Fatalf("network_calls=%d error=%v", networkCalls, err)
			}
		})
	}
}

func TestNewControlWorkspaceClientRejectsUnsafeEndpoints(t *testing.T) {
	tokens := &controlWorkspaceTokenSourceStub{}
	valid, err := newControlWorkspaceClient(
		t.Context(), ControlWorkspaceClientConfig{Endpoint: "https://control.internal:31900"}, tokens,
		&controlWorkspaceResolverStub{addresses: []netip.Addr{netip.MustParseAddr("10.0.0.10")}}, controlWorkspaceDialerStub{},
	)
	if err != nil {
		t.Fatal(err)
	}
	valid.CloseIdleConnections()

	tests := map[string]struct {
		config    ControlWorkspaceClientConfig
		addresses []netip.Addr
	}{
		"production http":     {config: ControlWorkspaceClientConfig{Endpoint: "http://control.internal:31900"}, addresses: []netip.Addr{netip.MustParseAddr("10.0.0.10")}},
		"path":                {config: ControlWorkspaceClientConfig{Endpoint: "https://control.internal:31900/base"}, addresses: []netip.Addr{netip.MustParseAddr("10.0.0.10")}},
		"userinfo":            {config: ControlWorkspaceClientConfig{Endpoint: "https://user:secret@control.internal:31900"}, addresses: []netip.Addr{netip.MustParseAddr("10.0.0.10")}},
		"loopback production": {config: ControlWorkspaceClientConfig{Endpoint: "https://control.internal:31900"}, addresses: []netip.Addr{netip.MustParseAddr("127.0.0.1")}},
		"metadata":            {config: ControlWorkspaceClientConfig{Endpoint: "https://control.internal:31900"}, addresses: []netip.Addr{netip.MustParseAddr("169.254.169.254")}},
		"azure fabric":        {config: ControlWorkspaceClientConfig{Endpoint: "https://control.internal:31900"}, addresses: []netip.Addr{netip.MustParseAddr("168.63.129.16")}},
		"well-known nat64":    {config: ControlWorkspaceClientConfig{Endpoint: "https://control.internal:31900"}, addresses: []netip.Addr{netip.MustParseAddr("64:ff9b::a9fe:a9fe")}},
		"local-use nat64":     {config: ControlWorkspaceClientConfig{Endpoint: "https://control.internal:31900"}, addresses: []netip.Addr{netip.MustParseAddr("64:ff9b:1::a9fe:a9fe")}},
		"aws ipv6 metadata":   {config: ControlWorkspaceClientConfig{Endpoint: "https://control.internal:31900"}, addresses: []netip.Addr{netip.MustParseAddr("fd00:ec2::254")}},
		"gcp ipv6 metadata":   {config: ControlWorkspaceClientConfig{Endpoint: "https://control.internal:31900"}, addresses: []netip.Addr{netip.MustParseAddr("fd20:ce::254")}},
	}
	for name, test := range tests {
		t.Run(name, func(t *testing.T) {
			_, err := newControlWorkspaceClient(
				t.Context(), test.config, tokens,
				&controlWorkspaceResolverStub{addresses: test.addresses}, controlWorkspaceDialerStub{},
			)
			if !errors.Is(err, ErrControlWorkspace) || strings.Contains(err.Error(), test.config.Endpoint) {
				t.Fatalf("error=%v", err)
			}
		})
	}
}

func testControlWorkspaceClient(tokens controlWorkspaceTokenSource, roundTripper http.RoundTripper) *ControlWorkspaceClient {
	endpoint, _ := url.Parse("https://control.internal:31900")
	return &ControlWorkspaceClient{
		endpoint: endpoint, tokens: tokens, client: &http.Client{Transport: roundTripper},
		now: func() time.Time { return controlWorkspaceTestNow },
	}
}

func validRuntimeWorkspaceAuthorization() domain.UseScope {
	return domain.UseScope{
		TenantID: "tenant-a", UserID: "user-a", RuntimeID: "runtime-a", WorkspaceID: "workspace-a",
		GrantID: "grant-a", SecretID: "secret-a", ApplicationKey: domain.GatewayApplication, Audience: domain.SecretAudience,
		RouteKey: "route-a", RouteRevision: "route-revision-a", ConnectionKey: "connection-a",
		ConnectionRevision: "connection-revision-a", Purpose: domain.NativeModelPurpose,
		AuthorizationRevision: "revision-a", EvaluatedAt: controlWorkspaceTestNow,
	}
}

func validControlWorkspaceToken() controlWorkspaceToken {
	return controlWorkspaceToken{bearer: "service-token-value", expiresAt: controlWorkspaceTestNow.Add(time.Minute)}
}

func controlWorkspaceHTTPResponse(status int, body string) *http.Response {
	return &http.Response{
		StatusCode: status, Header: http.Header{"Content-Type": []string{"application/json"}},
		Body: io.NopCloser(strings.NewReader(body)), ContentLength: int64(len(body)),
	}
}

type controlWorkspaceTokenSourceStub struct {
	token    controlWorkspaceToken
	err      error
	tenantID string
	calls    int
}

func (stub *controlWorkspaceTokenSourceStub) Token(_ context.Context, tenantID string) (controlWorkspaceToken, error) {
	stub.calls++
	stub.tenantID = tenantID
	return stub.token, stub.err
}

type controlRoundTripFunc func(*http.Request) (*http.Response, error)

func (function controlRoundTripFunc) RoundTrip(request *http.Request) (*http.Response, error) {
	return function(request)
}

type controlWorkspaceResolverStub struct {
	addresses []netip.Addr
	err       error
}

func (stub *controlWorkspaceResolverStub) LookupNetIP(context.Context, string, string) ([]netip.Addr, error) {
	return append([]netip.Addr(nil), stub.addresses...), stub.err
}

type controlWorkspaceDialerStub struct{}

func (controlWorkspaceDialerStub) DialContext(context.Context, string, string) (net.Conn, error) {
	return nil, errors.New("dial reached")
}

func TestControlWorkspaceRepositoryResolution(t *testing.T) {
	const response = `{"tenant_id":"tenant-a","user_id":"user-a","runtime_id":"runtime-a","workspace_id":"workspace-a","repository_binding_id":"route-a","binding_revision":"route-revision-a","access":"read","provider":"gitea","upstream_origin":"https://git.example.com","repository_path":"org/project","connection_id":"connection-a","connection_revision":"connection-revision-a","credential_secret_id":"secret-a","credential_grant_id":"grant-a"}`
	for name, body := range map[string]string{"valid": response, "wrong grant": strings.Replace(response, "grant-a", "grant-b", 1), "unknown": strings.TrimSuffix(response, "}") + `,"unexpected":true}`} {
		t.Run(name, func(t *testing.T) {
			tokens := &controlWorkspaceTokenSourceStub{token: validControlWorkspaceToken()}
			client := testControlWorkspaceClient(tokens, controlRoundTripFunc(func(r *http.Request) (*http.Response, error) {
				if r.URL.Path != controlRepositoryResolutionPath {
					t.Fatal(r.URL.Path)
				}
				return controlWorkspaceHTTPResponse(http.StatusOK, body), nil
			}))
			client.repositoryTokens = tokens
			if err := client.authorizeRepository(t.Context(), validRuntimeWorkspaceAuthorization()); (err == nil) != (name == "valid") {
				t.Fatalf("authorization error = %v", err)
			}
		})
	}
}
