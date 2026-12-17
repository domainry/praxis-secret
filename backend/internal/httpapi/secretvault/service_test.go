package secretvault

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"github.com/domainry/praxis-identity-sdk/serviceidentity"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
	handlers "github.com/domainry/praxis-secret/internal/handlers/secretvault"
)

var serviceTestNow = time.Unix(1_700_000_000, 0).UTC()

func TestServiceUseVerifiesExactApplicationGrantAndReturnsOnlyRawSecret(t *testing.T) {
	verifier := &serviceVerifierStub{principal: validApplicationPrincipal()}
	secret := []byte("provider-token-value")
	application := newServiceTestApplication(t, verifier, secret)
	response := performServiceUse(application.handler, validUseBody(), func(request *http.Request) {})
	if response.Code != http.StatusOK || response.Body.String() != string(secret) {
		t.Fatalf("status=%d body=%q", response.Code, response.Body.String())
	}
	if response.Header().Get("Content-Type") != "application/octet-stream" ||
		response.Header().Get("Cache-Control") != "no-store, no-transform" ||
		response.Header().Get("Access-Control-Allow-Origin") != "" ||
		response.Header().Get("Content-Length") != "20" {
		t.Fatalf("headers=%v", response.Header())
	}
	if verifier.token != "short-service-token" || verifier.audience != domain.SecretAudience ||
		verifier.grant.Resource != "secret_value" || verifier.grant.Action != "use" || !verifier.now.Equal(serviceTestNow) {
		t.Fatalf("verification token=%q audience=%q grant=%+v now=%s", verifier.token, verifier.audience, verifier.grant, verifier.now)
	}
	if len(application.auditor.events) != 0 {
		t.Fatalf("successful use emitted rejection events: %#v", application.auditor.events)
	}
	if application.workspaces.calls != 1 || application.workspaces.scope != (domain.UseScope{
		TenantID: "tenant-a", UserID: "user-a", RuntimeID: "runtime-a", WorkspaceID: "workspace-a",
		GrantID: "grant-a", SecretID: "secret-a", ApplicationKey: domain.GatewayApplication, Audience: domain.SecretAudience,
		RouteKey: "route-a", RouteRevision: "route-revision-a", ConnectionKey: "connection-a",
		ConnectionRevision: "connection-revision-a", Purpose: domain.NativeModelPurpose,
		AuthorizationRevision: "revision-a", EvaluatedAt: serviceTestNow,
	}) {
		t.Fatalf("workspace authorization calls=%d scope=%+v", application.workspaces.calls, application.workspaces.scope)
	}
}

func TestServiceUseRejectsBrowserAndSelfDeclaredIdentityHeadersBeforeVerification(t *testing.T) {
	tests := map[string]func(*http.Request){
		"origin":       func(request *http.Request) { request.Header.Set("Origin", "https://console.example.com") },
		"cookie":       func(request *http.Request) { request.Header.Set("Cookie", "session=value") },
		"tenant":       func(request *http.Request) { request.Header.Set("X-Tenant-ID", "tenant-b") },
		"forwarded":    func(request *http.Request) { request.Header.Set("Forwarded", "host=evil.example") },
		"wrong accept": func(request *http.Request) { request.Header.Set("Accept", "application/json") },
	}
	for name, configure := range tests {
		t.Run(name, func(t *testing.T) {
			verifier := &serviceVerifierStub{principal: validApplicationPrincipal()}
			handler := newServiceTestHandler(t, verifier, []byte("provider-token-value"))
			response := performServiceUse(handler, validUseBody(), configure)
			if response.Code != http.StatusBadRequest || verifier.calls != 0 || strings.Contains(response.Body.String(), "provider-token-value") {
				t.Fatalf("status=%d verifier_calls=%d body=%q", response.Code, verifier.calls, response.Body.String())
			}
		})
	}
	verifier := &serviceVerifierStub{principal: validApplicationPrincipal()}
	handler := newServiceTestHandler(t, verifier, []byte("provider-token-value"))
	response := performServiceUse(handler, validUseBody(), func(request *http.Request) {
		request.Header.Add("Authorization", "Bearer second-token")
	})
	if response.Code != http.StatusUnauthorized || response.Header().Get("WWW-Authenticate") != "Bearer" || verifier.calls != 0 {
		t.Fatalf("duplicate authorization status=%d headers=%v verifier_calls=%d", response.Code, response.Header(), verifier.calls)
	}
}

func TestServiceUseRejectsWrongVerifiedPrincipalAndNeverReflectsToken(t *testing.T) {
	tests := map[string]func(*serviceidentity.Principal){
		"tenant missing": func(value *serviceidentity.Principal) { value.TenantID = "" },
		"wrong application": func(value *serviceidentity.Principal) {
			value.ApplicationKey = "other-service"
		},
		"wrong subject":      func(value *serviceidentity.Principal) { value.Subject = "service:other-service" },
		"wrong audience":     func(value *serviceidentity.Principal) { value.Audience = "other-resource" },
		"revision missing":   func(value *serviceidentity.Principal) { value.AuthorizationRevision = "" },
		"credential missing": func(value *serviceidentity.Principal) { value.WorkloadKeyID = "" },
		"assurance missing":  func(value *serviceidentity.Principal) { value.Assurance = "" },
		"extra grant": func(value *serviceidentity.Principal) {
			value.Grants = append(value.Grants, serviceidentity.Grant{Resource: "secret", Action: "manage"})
		},
		"expired": func(value *serviceidentity.Principal) { value.ExpiresAt = serviceTestNow },
		"excessive token life": func(value *serviceidentity.Principal) {
			value.ExpiresAt = serviceTestNow.Add(6 * time.Minute)
		},
	}
	for name, mutate := range tests {
		t.Run(name, func(t *testing.T) {
			principal := validApplicationPrincipal()
			mutate(&principal)
			handler := newServiceTestHandler(t, &serviceVerifierStub{principal: principal}, []byte("provider-token-value"))
			response := performServiceUse(handler, validUseBody(), func(request *http.Request) {})
			if response.Code != http.StatusForbidden || strings.Contains(response.Body.String(), "short-service-token") {
				t.Fatalf("status=%d body=%q", response.Code, response.Body.String())
			}
		})
	}
	verifierError := errors.New("token short-service-token contained secret provider-token-value")
	handler := newServiceTestHandler(t, &serviceVerifierStub{err: verifierError}, []byte("provider-token-value"))
	response := performServiceUse(handler, validUseBody(), func(request *http.Request) {})
	if response.Code != http.StatusUnauthorized || strings.Contains(response.Body.String(), "short-service-token") || strings.Contains(response.Body.String(), "provider-token-value") {
		t.Fatalf("status=%d body=%q", response.Code, response.Body.String())
	}
}

func TestServiceUseRequiresStrictBoundedJSON(t *testing.T) {
	tests := map[string]string{
		"unknown":  `{"user_id":"user-a","runtime_id":"runtime-a","workspace_id":"workspace-a","grant_id":"grant-a","secret_id":"secret-a","route_key":"route-a","route_revision":"route-revision-a","connection_key":"connection-a","connection_revision":"connection-revision-a","purpose":"native_model_provider","tenant_id":"tenant-b"}`,
		"trailing": validUseBody() + `{}`,
		"empty":    ``,
	}
	for name, body := range tests {
		t.Run(name, func(t *testing.T) {
			handler := newServiceTestHandler(t, &serviceVerifierStub{principal: validApplicationPrincipal()}, []byte("provider-token-value"))
			response := performServiceUse(handler, body, func(request *http.Request) {})
			if response.Code != http.StatusBadRequest || strings.Contains(response.Body.String(), "provider-token-value") {
				t.Fatalf("status=%d body=%q", response.Code, response.Body.String())
			}
		})
	}
}

func TestServiceUseAuditsAnonymousShapeAuthorizationAndAuthenticationRejections(t *testing.T) {
	tests := []struct {
		name      string
		verifier  *serviceVerifierStub
		configure func(*http.Request)
		reason    domain.ServiceSecurityReason
		status    int
	}{
		{
			name: "request shape", verifier: &serviceVerifierStub{principal: validApplicationPrincipal()},
			configure: func(request *http.Request) { request.Header.Set("Cookie", "session=attacker-value") },
			reason:    domain.ServiceRejectRequestShape, status: http.StatusBadRequest,
		},
		{
			name: "wrong method", verifier: &serviceVerifierStub{principal: validApplicationPrincipal()},
			configure: func(request *http.Request) { request.Method = http.MethodDelete },
			reason:    domain.ServiceRejectRequestShape, status: http.StatusBadRequest,
		},
		{
			name: "authorization", verifier: &serviceVerifierStub{principal: validApplicationPrincipal()},
			configure: func(request *http.Request) { request.Header.Del("Authorization") },
			reason:    domain.ServiceRejectAuthorization, status: http.StatusUnauthorized,
		},
		{
			name: "authentication", verifier: &serviceVerifierStub{err: errors.New("short-service-token provider-token-value")},
			configure: func(*http.Request) {}, reason: domain.ServiceRejectAuthentication, status: http.StatusUnauthorized,
		},
	}
	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			application := newServiceTestApplication(t, test.verifier, []byte("provider-token-value"))
			response := performServiceUse(application.handler, validUseBody(), test.configure)
			if response.Code != test.status {
				t.Fatalf("status=%d body=%q", response.Code, response.Body.String())
			}
			assertServiceSecurityEvent(t, application.auditor, test.reason, "", "", "")
		})
	}
}

func TestServiceUseAuditsOnlyStructurallyTrustedPrincipalScope(t *testing.T) {
	t.Run("valid principal malformed body", func(t *testing.T) {
		application := newServiceTestApplication(t, &serviceVerifierStub{principal: validApplicationPrincipal()}, []byte("provider-token-value"))
		response := performServiceUse(application.handler, `{`, func(*http.Request) {})
		if response.Code != http.StatusBadRequest {
			t.Fatalf("status=%d body=%q", response.Code, response.Body.String())
		}
		assertServiceSecurityEvent(
			t, application.auditor, domain.ServiceRejectRequestBody,
			"tenant-a", domain.GatewayApplication, "revision-a",
		)
	})

	t.Run("verified but unauthorized application", func(t *testing.T) {
		principal := validApplicationPrincipal()
		principal.ApplicationKey = "other-service"
		principal.Subject = "service:other-service"
		application := newServiceTestApplication(t, &serviceVerifierStub{principal: principal}, []byte("provider-token-value"))
		response := performServiceUse(application.handler, validUseBody(), func(*http.Request) {})
		if response.Code != http.StatusForbidden {
			t.Fatalf("status=%d body=%q", response.Code, response.Body.String())
		}
		assertServiceSecurityEvent(
			t, application.auditor, domain.ServiceRejectPrincipalScope,
			"tenant-a", "other-service", "revision-a",
		)
	})

	t.Run("malformed verified scope stays anonymous", func(t *testing.T) {
		principal := validApplicationPrincipal()
		principal.TenantID = "tenant with spaces"
		application := newServiceTestApplication(t, &serviceVerifierStub{principal: principal}, []byte("provider-token-value"))
		response := performServiceUse(application.handler, validUseBody(), func(*http.Request) {})
		if response.Code != http.StatusForbidden {
			t.Fatalf("status=%d body=%q", response.Code, response.Body.String())
		}
		assertServiceSecurityEvent(t, application.auditor, domain.ServiceRejectPrincipalScope, "", "", "")
	})
}

func TestServiceUseAuditsStableBusinessRejectionWithoutSensitiveInputs(t *testing.T) {
	application := newServiceTestApplication(t, &serviceVerifierStub{principal: validApplicationPrincipal()}, []byte("provider-token-value"))
	application.capabilities.err = domain.ErrNotFound
	response := performServiceUse(application.handler, validUseBody(), func(*http.Request) {})
	if response.Code != http.StatusNotFound || !strings.Contains(response.Body.String(), `"code":"secret.not_found"`) {
		t.Fatalf("status=%d body=%q", response.Code, response.Body.String())
	}
	assertServiceSecurityEvent(
		t, application.auditor, domain.ServiceRejectSecretNotFound,
		"tenant-a", domain.GatewayApplication, "revision-a",
	)
	event := application.auditor.events[0]
	stored := strings.Join([]string{
		event.EventID, event.Event, event.TenantID, event.ApplicationKey, event.AuthorizationRevision,
		event.EndpointPolicy, string(event.Method), string(event.Reason),
	}, "|")
	for _, forbidden := range []string{
		"short-service-token", "provider-token-value", "secret-a", "grant-a", "route-a", "connection-a", validUseBody(),
	} {
		if strings.Contains(stored, forbidden) {
			t.Fatalf("security event persisted sensitive input %q: %#v", forbidden, event)
		}
	}
}

func TestServiceUseRejectsUnboundWorkspaceBeforeLoadingSecret(t *testing.T) {
	application := newServiceTestApplication(t, &serviceVerifierStub{principal: validApplicationPrincipal()}, []byte("provider-token-value"))
	application.workspaces.err = errors.New("control unavailable")
	response := performServiceUse(application.handler, validUseBody(), func(*http.Request) {})
	if response.Code != http.StatusForbidden || application.capabilities.calls != 0 || strings.Contains(response.Body.String(), "control unavailable") {
		t.Fatalf("status=%d capability_calls=%d body=%q", response.Code, application.capabilities.calls, response.Body.String())
	}
}

func TestServiceUseAuditFailureDoesNotChangeOrLeakDenial(t *testing.T) {
	application := newServiceTestApplication(t, &serviceVerifierStub{principal: validApplicationPrincipal()}, []byte("provider-token-value"))
	application.auditor.err = errors.New("short-service-token provider-token-value database-secret")
	response := performServiceUse(application.handler, `{`, func(*http.Request) {})
	if response.Code != http.StatusBadRequest || !strings.Contains(response.Body.String(), `"code":"secret.invalid_request"`) {
		t.Fatalf("status=%d body=%q", response.Code, response.Body.String())
	}
	for _, forbidden := range []string{"short-service-token", "provider-token-value", "database-secret"} {
		if strings.Contains(response.Body.String(), forbidden) {
			t.Fatalf("audit failure leaked %q: %s", forbidden, response.Body.String())
		}
	}
}

func TestServiceRejectionReasonMapsOnlyStableDomainCategories(t *testing.T) {
	tests := []struct {
		err    error
		reason domain.ServiceSecurityReason
	}{
		{err: domain.ErrForbidden, reason: domain.ServiceRejectGrantScope},
		{err: domain.ErrNotFound, reason: domain.ServiceRejectSecretNotFound},
		{err: domain.ErrInvalid, reason: domain.ServiceRejectGrantStateConflict},
		{err: domain.ErrConflict, reason: domain.ServiceRejectGrantStateConflict},
		{err: errors.New("provider-token-value"), reason: domain.ServiceRejectDependencyUnavailable},
	}
	for _, test := range tests {
		if got := serviceRejectionReason(test.err); got != test.reason {
			t.Fatalf("error=%v reason=%q expected=%q", test.err, got, test.reason)
		}
	}
}

func newServiceTestHandler(t *testing.T, verifier *serviceVerifierStub, secret []byte) http.Handler {
	return newServiceTestApplication(t, verifier, secret).handler
}

type serviceTestApplication struct {
	handler      http.Handler
	capabilities *serviceUseCapabilitiesStub
	workspaces   *serviceWorkspaceAuthorizerStub
	auditor      *serviceSecurityAuditStub
}

func newServiceTestApplication(t *testing.T, verifier *serviceVerifierStub, secret []byte) *serviceTestApplication {
	t.Helper()
	metadata := domain.Metadata{
		SecretID: "secret-a", TenantID: "tenant-a", Owner: domain.Owner{Type: domain.OwnerTenant, TenantID: "tenant-a"},
		Name: "Provider credential", Kind: "model_provider", Status: domain.StatusActive, Version: 1, KeyVersion: "key-a",
		CreatedAt: serviceTestNow.Add(-time.Hour), UpdatedAt: serviceTestNow.Add(-time.Hour), LastRotatedAt: serviceTestNow.Add(-time.Hour),
	}
	grant := domain.UseGrant{
		GrantID: "grant-a", TenantID: "tenant-a", SecretID: "secret-a", Owner: metadata.Owner, SecretVersion: 1,
		ApplicationKey: domain.GatewayApplication, Audience: domain.SecretAudience, RouteKey: "route-a", RouteRevision: "route-revision-a", ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a",
		Purpose: domain.NativeModelPurpose, AuthorizationRevision: "revision-a", Active: true,
		IssuedAt: serviceTestNow.Add(-time.Minute), ExpiresAt: serviceTestNow.Add(time.Minute),
	}
	capabilities := &serviceUseCapabilitiesStub{record: handlers.UseRecord{
		Record: domain.Record{Metadata: metadata, Envelope: domain.Envelope{
			Ciphertext: []byte("ciphertext"), Nonce: []byte("nonce"), EncryptedDataKey: []byte("encrypted-key"), KeyVersion: "key-a",
		}}, Grant: grant,
	}}
	workspaces := &serviceWorkspaceAuthorizerStub{}
	auditor := &serviceSecurityAuditStub{}
	operations := serviceTestOperations{capabilities: &serviceHandlerTestCapabilities{
		serviceUseCapabilitiesStub: capabilities, authorizer: workspaces,
		protector: serviceProtectorStub{secret: secret}, ids: serviceIDGenerator{}, clock: serviceClock{},
	}}
	handler, err := NewService(ServiceDependencies{
		Verifier: verifier, Operations: operations, IDs: serviceIDGenerator{}, Clock: serviceClock{}, Auditor: auditor,
	})
	if err != nil {
		t.Fatal(err)
	}
	return &serviceTestApplication{handler: handler, capabilities: capabilities, workspaces: workspaces, auditor: auditor}
}

func assertServiceSecurityEvent(
	t *testing.T,
	auditor *serviceSecurityAuditStub,
	reason domain.ServiceSecurityReason,
	tenantID string,
	applicationKey string,
	authorizationRevision string,
) {
	t.Helper()
	if len(auditor.events) != 1 {
		t.Fatalf("security events=%#v", auditor.events)
	}
	event := auditor.events[0]
	if event.Validate() != nil || event.Event != domain.ServiceSecurityEventRejected ||
		event.EndpointPolicy != domain.ServiceUseEndpointPolicy || event.Method != domain.ServiceUseMethod ||
		event.Reason != reason || event.TenantID != tenantID || event.ApplicationKey != applicationKey ||
		event.AuthorizationRevision != authorizationRevision || !event.OccurredAt.Equal(serviceTestNow) {
		t.Fatalf("security event=%#v", event)
	}
}

func performServiceUse(handler http.Handler, body string, configure func(*http.Request)) *httptest.ResponseRecorder {
	request := httptest.NewRequest(http.MethodPost, ServiceUsePath, bytes.NewBufferString(body))
	request.Header.Set("Authorization", "Bearer short-service-token")
	request.Header.Set("Content-Type", "application/json")
	request.Header.Set("Accept", "application/octet-stream")
	configure(request)
	response := httptest.NewRecorder()
	handler.ServeHTTP(response, request)
	return response
}

func validUseBody() string {
	value, _ := json.Marshal(useRequest{
		UserID: "user-a", RuntimeID: "runtime-a", WorkspaceID: "workspace-a",
		GrantID: "grant-a", SecretID: "secret-a", RouteKey: "route-a", RouteRevision: "route-revision-a", ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a", Purpose: domain.NativeModelPurpose,
	})
	return string(value)
}

func validApplicationPrincipal() serviceidentity.Principal {
	return serviceidentity.Principal{
		Issuer: "https://identity.example.com/runtime", Subject: "service:" + domain.GatewayApplication,
		TenantID: "tenant-a", ApplicationKey: domain.GatewayApplication, WorkloadKeyID: "credential-a",
		Audience: domain.SecretAudience, TokenID: "token-a", AuthorizationRevision: "revision-a",
		Grants:    []serviceidentity.Grant{{Resource: "secret_value", Action: "use"}},
		Assurance: serviceidentity.WorkloadKeyAssurance, IssuedAt: serviceTestNow.Add(-time.Minute), ExpiresAt: serviceTestNow.Add(time.Minute),
	}
}

type serviceVerifierStub struct {
	principal serviceidentity.Principal
	token     string
	audience  string
	grant     serviceidentity.Grant
	now       time.Time
	err       error
	calls     int
}

func (stub *serviceVerifierStub) Verify(token, audience string, grant serviceidentity.Grant, now time.Time) (serviceidentity.Principal, error) {
	stub.calls++
	stub.token = token
	stub.audience = audience
	stub.grant = grant
	stub.now = now
	return stub.principal, stub.err
}

type serviceUseCapabilitiesStub struct {
	record handlers.UseRecord
	err    error
	calls  int
}

type serviceWorkspaceAuthorizerStub struct {
	scope domain.UseScope
	err   error
	calls int
}

func (stub *serviceWorkspaceAuthorizerStub) Authorize(_ context.Context, scope domain.UseScope) error {
	stub.calls++
	stub.scope = scope
	return stub.err
}

func (stub *serviceUseCapabilitiesStub) LoadForUse(context.Context, domain.UseScope, domain.AuditEvent) (handlers.UseRecord, error) {
	stub.calls++
	if stub.err != nil {
		return handlers.UseRecord{}, stub.err
	}
	return stub.record, nil
}

type serviceSecurityAuditStub struct {
	events []domain.ServiceSecurityEvent
	err    error
}

func (stub *serviceSecurityAuditStub) RecordServiceSecurityEvent(_ context.Context, event domain.ServiceSecurityEvent) error {
	stub.events = append(stub.events, event)
	return stub.err
}

type serviceProtectorStub struct{ secret []byte }

func (stub serviceProtectorStub) Seal(context.Context, handlers.ProtectionBinding, domain.SecretValue) (domain.Envelope, error) {
	return domain.Envelope{}, errors.New("unexpected seal")
}

func (stub serviceProtectorStub) Open(context.Context, handlers.ProtectionBinding, domain.Envelope) (domain.SecretValue, error) {
	return domain.NewSecretValue(stub.secret)
}

type serviceIDGenerator struct{}

func (serviceIDGenerator) NewID(prefix string) (string, error) { return prefix + "-a", nil }

type serviceClock struct{}

func (serviceClock) Now() time.Time { return serviceTestNow }

func TestControlDiscoveryUseWithoutWorkspace(t *testing.T) {
	p := validApplicationPrincipal()
	p.ApplicationKey = domain.ControlApplication
	p.Subject = "service:" + p.ApplicationKey
	app := newServiceTestApplication(t, &serviceVerifierStub{principal: p}, []byte("discovery-pat-example"))
	grant := &app.capabilities.record.Grant
	grant.ApplicationKey = p.ApplicationKey
	grant.Purpose = domain.GitDiscoveryPurpose
	grant.RouteKey = grant.ConnectionKey
	grant.ConnectionRevision = "sha256:" + strings.Repeat("a", 64)
	grant.RouteRevision = grant.ConnectionRevision
	app.capabilities.record.Record.Metadata.Kind = "bearer_token"
	body, _ := json.Marshal(map[string]string{"user_id": "user-a", "grant_id": grant.GrantID, "secret_id": grant.SecretID,
		"route_key": grant.RouteKey, "connection_key": grant.ConnectionKey, "route_revision": grant.RouteRevision, "connection_revision": grant.ConnectionRevision, "purpose": grant.Purpose})
	r := performServiceUse(app.handler, string(body), func(*http.Request) {})
	if r.Code != 200 || r.Body.String() != "discovery-pat-example" {
		t.Fatal(r.Code)
	}
	if r := performServiceUse(app.handler, validUseBody(), func(*http.Request) {}); r.Code != 403 {
		t.Fatal(r.Code)
	}
}
