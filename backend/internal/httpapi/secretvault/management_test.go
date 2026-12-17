package secretvault

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/http/httptest"
	"net/url"
	"strings"
	"testing"
	"time"

	identitysdk "github.com/domainry/domainry-identity-sdk"
	protocol "github.com/domainry/praxis-protocol/go/v9"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
	handlers "github.com/domainry/praxis-secret/internal/handlers/secretvault"
)

const managementTestOrigin = "https://console.example.com"

func TestManagementPoliciesSeparateUserAndTenantOwnership(t *testing.T) {
	policies, err := buildEndpointPolicies([]string{managementTestOrigin})
	if err != nil || len(policies) != 14 || validateEndpointPolicies(policies) != nil {
		t.Fatalf("policies=%#v", policies)
	}
	seen := map[string]bool{}
	expectedVersionPolicies := map[string]bool{
		"user_secret.rotate": true, "user_secret.revoke": true, "user_secret.grant_revoke": true,
		"tenant_secret.rotate": true, "tenant_secret.revoke": true, "tenant_secret.grant_revoke": true,
	}
	for _, policy := range policies {
		seen[policy.ID] = true
		if policy.OwnerType == domain.OwnerUser && policy.Capability != domain.CapabilityManageOwn ||
			policy.OwnerType == domain.OwnerTenant && policy.Capability != domain.CapabilityManageTenant ||
			policy.CredentialMode != protocol.ManagementCredentialBearerOnly || policy.CSRF != protocol.ManagementCSRFNotApplicableBearerOnly {
			t.Fatalf("policy=%#v", policy)
		}
		if policy.Kind != protocol.ManagementEndpointRead && !policy.CORS.RequireOrigin {
			t.Fatalf("mutation policy does not require Origin: %#v", policy)
		}
		if policy.ExpectedVersionRequired != expectedVersionPolicies[policy.ID] {
			t.Fatalf("policy %q expected_version_required=%t", policy.ID, policy.ExpectedVersionRequired)
		}
		if strings.HasSuffix(policy.ID, ".create") {
			foundSecret := false
			for _, field := range policy.Body.Fields {
				foundSecret = foundSecret || field.JSONPointer == "/secret_value" && field.Kind == protocol.ManagementContentSecret && field.Required == (policy.OwnerType == domain.OwnerUser)
			}
			if !foundSecret {
				t.Fatalf("create policy does not declare secret_value as Secret: %#v", policy)
			}
		}
	}
	for _, id := range []string{
		"user_secret.list", "user_secret.create", "user_secret.rotate", "user_secret.revoke", "user_secret.grants.list", "user_secret.grant", "user_secret.grant_revoke",
		"tenant_secret.list", "tenant_secret.create", "tenant_secret.rotate", "tenant_secret.revoke", "tenant_secret.grants.list", "tenant_secret.grant", "tenant_secret.grant_revoke",
	} {
		if !seen[id] {
			t.Fatalf("missing policy %q", id)
		}
	}
}

func TestManagementCreateDerivesOwnerFromPrincipalAndNeverReturnsSecret(t *testing.T) {
	application := newManagementTestApplication(t, domain.CapabilityManageOwn, domain.CapabilityManageTenant)
	secret := []byte("provider-token-value")
	user := performManagementCreate(application.handler, ManagementBasePath+"/user-secrets", "user-request", secret, func(*http.Request) {})
	if user.Code != http.StatusCreated || application.capabilities.lastCreated.Metadata.Owner.Type != domain.OwnerUser ||
		application.capabilities.lastCreated.Metadata.Owner.TenantID != "tenant-a" ||
		application.capabilities.lastCreated.Metadata.Owner.UserID != "user-a" {
		t.Fatalf("status=%d record=%#v body=%q", user.Code, application.capabilities.lastCreated, user.Body.String())
	}
	assertManagementResponseIsLowSensitivity(t, user, secret)
	if application.authorization.facts["owner_user_id"] != "user-a" {
		t.Fatal("missing authenticated owner")
	}

	tenant := performManagementCreate(application.handler, ManagementBasePath+"/tenant-secrets", "tenant-request", secret, func(*http.Request) {})
	if tenant.Code != http.StatusCreated || application.capabilities.lastCreated.Metadata.Owner.Type != domain.OwnerTenant ||
		application.capabilities.lastCreated.Metadata.Owner.TenantID != "tenant-a" ||
		application.capabilities.lastCreated.Metadata.Owner.UserID != "" {
		t.Fatalf("status=%d record=%#v body=%q", tenant.Code, application.capabilities.lastCreated, tenant.Body.String())
	}
	assertManagementResponseIsLowSensitivity(t, tenant, secret)
	if _, ok := application.authorization.facts["owner_user_id"]; ok {
		t.Fatal("personal owner on tenant operation")
	}
	if application.authorization.calls != 2 || application.rateLimiter.calls != 2 {
		t.Fatalf("authorization_calls=%d rate_calls=%d", application.authorization.calls, application.rateLimiter.calls)
	}
}

func TestManagementLifecycleKeepsUserAndTenantOwnerCapabilitiesSeparate(t *testing.T) {
	application := newManagementTestApplication(t, domain.CapabilityManageOwn, domain.CapabilityManageTenant)
	created := performManagementCreate(application.handler, ManagementBasePath+"/user-secrets", "create-request", []byte("first-secret"), func(*http.Request) {})
	if created.Code != http.StatusCreated {
		t.Fatalf("create status=%d body=%q", created.Code, created.Body.String())
	}
	if created.Header().Get("ETag") != `"1"` || created.Header().Get("Access-Control-Expose-Headers") != "ETag, Idempotency-Replayed" {
		t.Fatalf("create headers=%v", created.Header())
	}
	secretID := application.capabilities.metadata.SecretID
	rotateBody, _ := json.Marshal(rotateRequest{SecretValue: []byte("second-secret")})
	rotated := performManagementVersionedMutation(
		application.handler, ManagementBasePath+"/user-secrets/"+secretID+"/rotate", "rotate-request", string(rotateBody),
		1,
	)
	if rotated.Code != http.StatusOK || rotated.Header().Get("ETag") != `"2"` || application.capabilities.metadata.Version != 2 || strings.Contains(rotated.Body.String(), "second-secret") {
		t.Fatalf("rotate status=%d metadata=%#v body=%q", rotated.Code, application.capabilities.metadata, rotated.Body.String())
	}

	tenantAttempt := performManagementVersionedMutation(
		application.handler, ManagementBasePath+"/tenant-secrets/"+secretID+"/rotate", "tenant-rotate-request", string(rotateBody),
		1,
	)
	if tenantAttempt.Code != http.StatusForbidden || application.capabilities.metadata.Version != 2 {
		t.Fatalf("tenant attempt status=%d metadata=%#v body=%q", tenantAttempt.Code, application.capabilities.metadata, tenantAttempt.Body.String())
	}

	revokeBody, _ := json.Marshal(revokeRequest{Reason: "Credential retired"})
	revoked := performManagementVersionedMutation(
		application.handler, ManagementBasePath+"/user-secrets/"+secretID+"/revoke", "revoke-request", string(revokeBody),
		2,
	)
	if revoked.Code != http.StatusOK || revoked.Header().Get("ETag") != `"3"` || application.capabilities.metadata.Status != domain.StatusRevoked || application.capabilities.metadata.Version != 3 {
		t.Fatalf("revoke status=%d metadata=%#v body=%q", revoked.Code, application.capabilities.metadata, revoked.Body.String())
	}

	userList := performManagementList(application.handler, ManagementBasePath+"/user-secrets")
	tenantList := performManagementList(application.handler, ManagementBasePath+"/tenant-secrets")
	if userList.Code != http.StatusOK || !strings.Contains(userList.Body.String(), secretID) ||
		tenantList.Code != http.StatusOK || strings.Contains(tenantList.Body.String(), secretID) {
		t.Fatalf("user status=%d body=%q tenant status=%d body=%q", userList.Code, userList.Body.String(), tenantList.Code, tenantList.Body.String())
	}
}

func TestManagementIssuesOnlyPendingTenantScopedUseGrant(t *testing.T) {
	application := newManagementTestApplication(t, domain.CapabilityManageOwn, domain.CapabilityManageTenant)
	created := performManagementCreate(
		application.handler, ManagementBasePath+"/user-secrets", "create-request", []byte("provider-token"), func(*http.Request) {},
	)
	if created.Code != http.StatusCreated {
		t.Fatalf("create status=%d body=%q", created.Code, created.Body.String())
	}
	secretID := application.capabilities.metadata.SecretID
	body, _ := json.Marshal(issueUseGrantRequest{
		RouteKey: "route-a", RouteRevision: "route-revision-a", ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a", Purpose: domain.NativeModelPurpose, ExpiresInSeconds: 3600,
	})
	issued := performManagementMutation(
		application.handler, ManagementBasePath+"/user-secrets/"+secretID+"/use-grants", "grant-request", string(body),
	)
	if issued.Code != http.StatusCreated || issued.Header().Get("ETag") != `"1"` || application.capabilities.grantCalls != 1 ||
		application.capabilities.grant.TenantID != "tenant-a" ||
		application.capabilities.grant.Owner.Type != domain.OwnerUser ||
		!strings.Contains(issued.Body.String(), `"status":"pending_activation"`) {
		t.Fatalf("status=%d grant=%+v body=%q", issued.Code, application.capabilities.grant, issued.Body.String())
	}
	for _, forbidden := range []string{"provider-token", "tenant-a", "user-a", "authorization_revision", "secret_value"} {
		if strings.Contains(issued.Body.String(), forbidden) {
			t.Fatalf("grant response contains %q: %s", forbidden, issued.Body.String())
		}
	}

	tenantPath := performManagementMutation(
		application.handler, ManagementBasePath+"/tenant-secrets/"+secretID+"/use-grants", "tenant-grant-request", string(body),
	)
	if tenantPath.Code != http.StatusForbidden || application.capabilities.grantCalls != 1 {
		t.Fatalf("tenant route granted user-private secret: status=%d calls=%d body=%q",
			tenantPath.Code, application.capabilities.grantCalls, tenantPath.Body.String())
	}
}

func TestManagementListsOnlyOwnedUseGrantsWithSecretBoundCursor(t *testing.T) {
	application := newManagementTestApplication(t, domain.CapabilityManageOwn, domain.CapabilityManageTenant)
	created := performManagementCreate(
		application.handler, ManagementBasePath+"/user-secrets", "create-request", []byte("provider-token"), func(*http.Request) {},
	)
	if created.Code != http.StatusCreated {
		t.Fatalf("create status=%d body=%q", created.Code, created.Body.String())
	}
	secretID := application.capabilities.metadata.SecretID
	application.capabilities.managedGrants = []domain.ManagedUseGrant{
		managementGrant(application.capabilities.metadata, "grant-a", managementTestNow),
		managementGrant(application.capabilities.metadata, "grant-b", managementTestNow),
		managementGrant(application.capabilities.metadata, "grant-c", managementTestNow.Add(-time.Millisecond)),
	}
	response := performManagementList(application.handler, ManagementBasePath+"/user-secrets/"+secretID+"/use-grants?limit=1")
	var first useGrantListResponse
	if response.Code != http.StatusOK || json.Unmarshal(response.Body.Bytes(), &first) != nil || len(first.Items) != 1 ||
		first.Items[0].GrantID != "grant-a" || first.Items[0].Status != "pending_activation" || first.NextCursor == "" ||
		application.capabilities.useGrantListQuery.TenantID != "tenant-a" ||
		application.capabilities.useGrantListQuery.Owner.UserID != "user-a" {
		t.Fatalf("status=%d page=%+v query=%+v body=%q", response.Code, first, application.capabilities.useGrantListQuery, response.Body.String())
	}
	for _, forbidden := range []string{"provider-token", "tenant-a", "user-a", "authorization_revision", "secret_value"} {
		if strings.Contains(response.Body.String(), forbidden) {
			t.Fatalf("grant list contains %q: %s", forbidden, response.Body.String())
		}
	}

	otherSecret := "secret-other"
	response = performManagementList(
		application.handler,
		ManagementBasePath+"/user-secrets/"+otherSecret+"/use-grants?limit=1&cursor="+url.QueryEscape(first.NextCursor),
	)
	if response.Code != http.StatusBadRequest || application.capabilities.listGrantCalls != 1 {
		t.Fatalf("cross-secret cursor status=%d calls=%d body=%q", response.Code, application.capabilities.listGrantCalls, response.Body.String())
	}
	response = performManagementList(
		application.handler,
		ManagementBasePath+"/tenant-secrets/"+secretID+"/use-grants?limit=1&cursor="+url.QueryEscape(first.NextCursor),
	)
	if response.Code != http.StatusBadRequest || application.capabilities.listGrantCalls != 1 {
		t.Fatalf("cross-owner cursor status=%d calls=%d body=%q", response.Code, application.capabilities.listGrantCalls, response.Body.String())
	}
}

func TestManagementRevokesOnlyOwnedUseGrantAndReturnsNoScopeOrCredential(t *testing.T) {
	application := newManagementTestApplication(t, domain.CapabilityManageOwn, domain.CapabilityManageTenant)
	created := performManagementCreate(
		application.handler, ManagementBasePath+"/user-secrets", "create-request", []byte("provider-token"), func(*http.Request) {},
	)
	if created.Code != http.StatusCreated {
		t.Fatalf("create status=%d body=%q", created.Code, created.Body.String())
	}
	secretID := application.capabilities.metadata.SecretID
	grantBody, _ := json.Marshal(issueUseGrantRequest{
		RouteKey: "route-a", RouteRevision: "route-revision-a", ConnectionKey: "connection-a",
		ConnectionRevision: "connection-revision-a", Purpose: domain.NativeModelPurpose, ExpiresInSeconds: 3600,
	})
	issued := performManagementMutation(
		application.handler, ManagementBasePath+"/user-secrets/"+secretID+"/use-grants", "grant-request", string(grantBody),
	)
	if issued.Code != http.StatusCreated {
		t.Fatalf("issue status=%d body=%q", issued.Code, issued.Body.String())
	}
	grantID := application.capabilities.grant.GrantID
	revoked := performManagementVersionedMutation(
		application.handler, ManagementBasePath+"/user-secrets/"+secretID+"/use-grants/"+grantID+"/revoke",
		"grant-revoke-request", `{"reason":"route retired"}`, 1,
	)
	if revoked.Code != http.StatusOK || revoked.Header().Get("ETag") != `"2"` || application.capabilities.revokeGrantCalls != 1 ||
		application.capabilities.revocation.GrantID != grantID ||
		!strings.Contains(revoked.Body.String(), `"status":"revoked"`) {
		t.Fatalf("status=%d revocation=%+v body=%q", revoked.Code, application.capabilities.revocation, revoked.Body.String())
	}
	for _, forbidden := range []string{
		"provider-token", "tenant-a", "user-a", "route-a", "route-revision-a", "connection-a", "authorization_revision", "secret_value",
	} {
		if strings.Contains(revoked.Body.String(), forbidden) {
			t.Fatalf("revocation response contains %q: %s", forbidden, revoked.Body.String())
		}
	}
	wrongOwnerPath := performManagementVersionedMutation(
		application.handler, ManagementBasePath+"/tenant-secrets/"+secretID+"/use-grants/"+grantID+"/revoke",
		"wrong-owner-revoke", `{"reason":"not allowed"}`, 1,
	)
	if wrongOwnerPath.Code != http.StatusForbidden || application.capabilities.revokeGrantCalls != 1 {
		t.Fatalf("wrong owner status=%d calls=%d body=%q", wrongOwnerPath.Code, application.capabilities.revokeGrantCalls, wrongOwnerPath.Body.String())
	}
	markup := performManagementVersionedMutation(
		application.handler, ManagementBasePath+"/user-secrets/"+secretID+"/use-grants/"+grantID+"/revoke",
		"markup-revoke", `{"reason":"<script>alert(1)</script>"}`, 1,
	)
	if markup.Code != http.StatusBadRequest || application.capabilities.revokeGrantCalls != 1 {
		t.Fatalf("markup status=%d calls=%d body=%q", markup.Code, application.capabilities.revokeGrantCalls, markup.Body.String())
	}
}

func TestManagementRejectsCrossTenantSelfReportMarkupAndAmbiguousCredentials(t *testing.T) {
	tests := map[string]struct {
		body      string
		configure func(*http.Request)
		status    int
	}{
		"self declared tenant": {
			body:      `{"name":"Provider credential","kind":"provider_api_key","secret_value":"c2VjcmV0LXZhbHVlLXh5eg==","tenant_id":"tenant-b"}`,
			configure: func(*http.Request) {}, status: http.StatusBadRequest,
		},
		"markup name": {
			body:      `{"name":"<img src=x>","kind":"provider_api_key","secret_value":"c2VjcmV0LXZhbHVlLXh5eg=="}`,
			configure: func(*http.Request) {}, status: http.StatusBadRequest,
		},
		"tenant header": {
			body:      validManagementCreateBody([]byte("secret-value-xyz")),
			configure: func(request *http.Request) { request.Header.Set("X-Tenant-ID", "tenant-b") }, status: http.StatusBadRequest,
		},
		"duplicate bearer": {
			body:      validManagementCreateBody([]byte("secret-value-xyz")),
			configure: func(request *http.Request) { request.Header.Add("Authorization", "Bearer second-token") }, status: http.StatusUnauthorized,
		},
		"ambient cookie": {
			body:      validManagementCreateBody([]byte("secret-value-xyz")),
			configure: func(request *http.Request) { request.Header.Set("Cookie", "session=ambient") }, status: http.StatusUnauthorized,
		},
		"origin suffix": {
			body:      validManagementCreateBody([]byte("secret-value-xyz")),
			configure: func(request *http.Request) { request.Header.Set("Origin", managementTestOrigin+".evil.test") }, status: http.StatusForbidden,
		},
	}
	for name, test := range tests {
		t.Run(name, func(t *testing.T) {
			application := newManagementTestApplication(t, domain.CapabilityManageOwn)
			request := newManagementRequest(ManagementBasePath+"/user-secrets", "request-a", test.body)
			test.configure(request)
			response := httptest.NewRecorder()
			application.handler.ServeHTTP(response, request)
			if response.Code != test.status || strings.Contains(response.Body.String(), "secret-value-xyz") || strings.Contains(response.Body.String(), "tenant-b") {
				t.Fatalf("status=%d body=%q", response.Code, response.Body.String())
			}
			if application.capabilities.createCalls != 0 {
				t.Fatalf("rejected request reached Create: %d", application.capabilities.createCalls)
			}
		})
	}
}

func TestManagementAuditsHandlerBodyAndBusinessRejectionsWithoutSensitiveInputs(t *testing.T) {
	t.Run("request body", func(t *testing.T) {
		application := newManagementTestApplication(t, domain.CapabilityManageOwn)
		body := `{"name":"Provider credential","kind":"provider_api_key","secret_value":"cHJvdmlkZXItdG9rZW4tdmFsdWU=","tenant_id":"tenant-b"}`
		response := performManagementCreate(
			application.handler, ManagementBasePath+"/user-secrets", "request-a", []byte("unused"),
			func(request *http.Request) {
				request.Body = io.NopCloser(strings.NewReader(body))
				request.ContentLength = int64(len(body))
			},
		)
		if response.Code != http.StatusBadRequest || application.capabilities.createCalls != 0 {
			t.Fatalf("status=%d calls=%d body=%q", response.Code, application.capabilities.createCalls, response.Body.String())
		}
		event := assertManagementSecurityEvent(
			t, application.auditor, domain.ManagementRejectRequestBody,
			"user_secret.create", domain.RequestMethodPost,
		)
		stored := strings.Join([]string{
			event.EventID, event.Event, event.TenantID, event.UserID, event.AuthorizationRevision,
			event.EndpointPolicy, string(event.Method), string(event.Reason), event.OriginDigest,
		}, "|")
		for _, forbidden := range []string{"provider-token-value", "tenant-b", body, "secret_value"} {
			if strings.Contains(stored, forbidden) {
				t.Fatalf("management security event persisted %q: %#v", forbidden, event)
			}
		}
	})

	for _, test := range []struct {
		name       string
		err        error
		status     int
		publicCode string
		reason     domain.ManagementSecurityReason
	}{
		{name: "not found", err: domain.ErrNotFound, status: http.StatusNotFound, publicCode: "not_found", reason: domain.ManagementRejectBusinessNotFound},
		{name: "conflict", err: domain.ErrConflict, status: http.StatusConflict, publicCode: "conflict", reason: domain.ManagementRejectBusinessConflict},
		{name: "invalid", err: domain.ErrInvalid, status: http.StatusBadRequest, publicCode: "invalid_request", reason: domain.ManagementRejectBusinessInvalid},
		{name: "dependency", err: errors.New("database-secret provider-token-value"), status: http.StatusServiceUnavailable, publicCode: "unavailable", reason: domain.ManagementRejectDependencyUnavailable},
	} {
		t.Run(test.name, func(t *testing.T) {
			application := newManagementTestApplication(t, domain.CapabilityManageOwn)
			application.capabilities.listErr = test.err
			response := performManagementList(application.handler, ManagementBasePath+"/user-secrets")
			if response.Code != test.status || !strings.Contains(response.Body.String(), `"code":"secret.`+test.publicCode+`"`) {
				t.Fatalf("status=%d body=%q", response.Code, response.Body.String())
			}
			if test.reason == domain.ManagementRejectRequestTarget {
				if len(application.auditor.events) != 1 || application.auditor.events[0].Reason != test.reason ||
					application.auditor.events[0].EndpointPolicy != "user_secret.list" || application.auditor.events[0].Method != domain.RequestMethodGet {
					t.Fatalf("management security events=%#v", application.auditor.events)
				}
			} else {
				assertManagementSecurityEvent(
					t, application.auditor, test.reason,
					"user_secret.list", domain.RequestMethodGet,
				)
			}
		})
	}
}

func TestManagementListUsesOpaqueOwnerBoundKeysetPagination(t *testing.T) {
	metadata := func(secretID string, createdAt time.Time) domain.Metadata {
		return domain.Metadata{
			SecretID: secretID, TenantID: "tenant-a",
			Owner: domain.Owner{Type: domain.OwnerUser, TenantID: "tenant-a", UserID: "user-a"},
			Name:  "Provider " + secretID, Kind: "provider_api_key", Status: domain.StatusActive,
			Version: 1, KeyVersion: "key-a", CreatedAt: createdAt, UpdatedAt: createdAt, LastRotatedAt: createdAt,
		}
	}
	application := newManagementTestApplication(t, domain.CapabilityManageOwn, domain.CapabilityManageTenant)
	application.capabilities.items = []domain.Metadata{
		metadata("secret-a", managementTestNow),
		metadata("secret-b", managementTestNow),
		metadata("secret-c", managementTestNow.Add(-time.Millisecond)),
	}
	response := performManagementList(application.handler, ManagementBasePath+"/user-secrets?limit=1")
	var first metadataListResponse
	if response.Code != http.StatusOK || json.Unmarshal(response.Body.Bytes(), &first) != nil ||
		len(first.Items) != 1 || first.Items[0].SecretID != "secret-a" || first.NextCursor == "" ||
		application.capabilities.listQuery.Limit != 2 {
		t.Fatalf("status=%d page=%+v query=%+v body=%q", response.Code, first, application.capabilities.listQuery, response.Body.String())
	}
	response = performManagementList(
		application.handler,
		ManagementBasePath+"/user-secrets?limit=1&cursor="+url.QueryEscape(first.NextCursor),
	)
	var second metadataListResponse
	if response.Code != http.StatusOK || json.Unmarshal(response.Body.Bytes(), &second) != nil ||
		len(second.Items) != 1 || second.Items[0].SecretID != "secret-b" || second.NextCursor == "" ||
		application.capabilities.listQuery.AfterSecretID != "secret-a" ||
		!application.capabilities.listQuery.AfterCreatedAt.Equal(managementTestNow) {
		t.Fatalf("status=%d page=%+v query=%+v body=%q", response.Code, second, application.capabilities.listQuery, response.Body.String())
	}

	crossOwner := newManagementTestApplication(t, domain.CapabilityManageOwn, domain.CapabilityManageTenant)
	response = performManagementList(
		crossOwner.handler,
		ManagementBasePath+"/tenant-secrets?limit=1&cursor="+url.QueryEscape(first.NextCursor),
	)
	if response.Code != http.StatusBadRequest || crossOwner.capabilities.listCalls != 0 {
		t.Fatalf("cross-owner cursor status=%d list_calls=%d body=%q", response.Code, crossOwner.capabilities.listCalls, response.Body.String())
	}
	assertManagementSecurityEvent(
		t, crossOwner.auditor, domain.ManagementRejectPagination,
		"tenant_secret.list", domain.RequestMethodGet,
	)
}

func TestManagementListRejectsAmbiguousOrUnboundedPaginationBeforeStorage(t *testing.T) {
	for name, test := range map[string]struct {
		rawQuery string
		reason   domain.ManagementSecurityReason
	}{
		"unknown key":    {rawQuery: "offset=1", reason: domain.ManagementRejectRequestTarget},
		"repeated limit": {rawQuery: "limit=1&limit=2", reason: domain.ManagementRejectRequestTarget},
		"empty limit":    {rawQuery: "limit=", reason: domain.ManagementRejectPagination},
		"empty cursor":   {rawQuery: "cursor=", reason: domain.ManagementRejectPagination},
		"oversized":      {rawQuery: "limit=201", reason: domain.ManagementRejectPagination},
		"invalid cursor": {rawQuery: "cursor=not-base64!", reason: domain.ManagementRejectPagination},
	} {
		t.Run(name, func(t *testing.T) {
			application := newManagementTestApplication(t, domain.CapabilityManageOwn)
			response := performManagementList(application.handler, ManagementBasePath+"/user-secrets?"+test.rawQuery)
			if response.Code != http.StatusBadRequest || application.capabilities.listCalls != 0 ||
				strings.Contains(response.Body.String(), test.rawQuery) {
				t.Fatalf("status=%d list_calls=%d body=%q", response.Code, application.capabilities.listCalls, response.Body.String())
			}
			if test.reason == domain.ManagementRejectRequestTarget {
				if len(application.auditor.events) != 1 || application.auditor.events[0].Reason != test.reason ||
					application.auditor.events[0].EndpointPolicy != "user_secret.list" || application.auditor.events[0].Method != domain.RequestMethodGet {
					t.Fatalf("management security events=%#v", application.auditor.events)
				}
			} else {
				assertManagementSecurityEvent(
					t, application.auditor, test.reason,
					"user_secret.list", domain.RequestMethodGet,
				)
			}
		})
	}
}

func TestManagementAuditFailureDoesNotChangeOrLeakDenial(t *testing.T) {
	application := newManagementTestApplication(t, domain.CapabilityManageOwn)
	application.capabilities.listErr = errors.New("database-secret provider-token-value")
	application.auditor.err = errors.New("audit-token audit-database-secret")
	response := performManagementList(application.handler, ManagementBasePath+"/user-secrets")
	if response.Code != http.StatusServiceUnavailable || !strings.Contains(response.Body.String(), `"code":"secret.unavailable"`) {
		t.Fatalf("status=%d body=%q", response.Code, response.Body.String())
	}
	for _, forbidden := range []string{"database-secret", "provider-token-value", "audit-token"} {
		if strings.Contains(response.Body.String(), forbidden) {
			t.Fatalf("audit failure leaked %q: %s", forbidden, response.Body.String())
		}
	}
}

func TestManagementAuthorizationOrderingAndExactOnlineDecision(t *testing.T) {
	missingCapability := newManagementTestApplication(t)
	response := performManagementCreate(missingCapability.handler, ManagementBasePath+"/user-secrets", "request-a", []byte("secret"), func(*http.Request) {})
	if response.Code != http.StatusForbidden || missingCapability.rateLimiter.calls != 0 || missingCapability.authorization.calls != 0 {
		t.Fatalf("missing capability status=%d rate=%d auth=%d", response.Code, missingCapability.rateLimiter.calls, missingCapability.authorization.calls)
	}

	mismatch := newManagementTestApplication(t, domain.CapabilityManageOwn)
	mismatch.authorization.mutate = func(decision *identitysdk.AccessDecision) { decision.UserID = "user-b" }
	response = performManagementCreate(mismatch.handler, ManagementBasePath+"/user-secrets", "request-b", []byte("secret"), func(*http.Request) {})
	if response.Code != http.StatusServiceUnavailable || mismatch.rateLimiter.calls != 1 || mismatch.authorization.calls != 1 || mismatch.capabilities.createCalls != 0 {
		t.Fatalf("mismatch status=%d rate=%d auth=%d creates=%d", response.Code, mismatch.rateLimiter.calls, mismatch.authorization.calls, mismatch.capabilities.createCalls)
	}

	password := newManagementTestApplication(t, domain.CapabilityManageOwn)
	password.authenticator.principal.MustChangePassword = true
	response = performManagementCreate(password.handler, ManagementBasePath+"/user-secrets", "request-c", []byte("secret"), func(*http.Request) {})
	if response.Code != http.StatusForbidden || password.rateLimiter.calls != 0 || password.authorization.calls != 0 {
		t.Fatalf("password status=%d rate=%d auth=%d", response.Code, password.rateLimiter.calls, password.authorization.calls)
	}
}

func TestManagementCORSPreflightRequiresExactRouteAndHeaders(t *testing.T) {
	application := newManagementTestApplication(t, domain.CapabilityManageOwn)
	request := httptest.NewRequest(http.MethodOptions, ManagementBasePath+"/user-secrets", nil)
	request.Header.Set("Origin", managementTestOrigin)
	request.Header.Set("Access-Control-Request-Method", http.MethodPost)
	request.Header.Set("Access-Control-Request-Headers", "Authorization, Content-Type, Idempotency-Key")
	response := httptest.NewRecorder()
	application.handler.ServeHTTP(response, request)
	if response.Code != http.StatusNoContent || response.Header().Get("Access-Control-Allow-Origin") != managementTestOrigin ||
		response.Header().Get("Access-Control-Allow-Credentials") != "" {
		t.Fatalf("status=%d headers=%v body=%q", response.Code, response.Header(), response.Body.String())
	}
	request = httptest.NewRequest(http.MethodOptions, ManagementBasePath+"/user-secrets/secret-a/rotate", nil)
	request.Header.Set("Origin", managementTestOrigin)
	request.Header.Set("Access-Control-Request-Method", http.MethodPost)
	request.Header.Set("Access-Control-Request-Headers", "Authorization, Content-Type, Idempotency-Key, If-Match")
	response = httptest.NewRecorder()
	application.handler.ServeHTTP(response, request)
	if response.Code != http.StatusNoContent ||
		response.Header().Get("Access-Control-Allow-Headers") != "Authorization, Content-Type, Idempotency-Key, If-Match" {
		t.Fatalf("versioned status=%d headers=%v body=%q", response.Code, response.Header(), response.Body.String())
	}
	request = httptest.NewRequest(http.MethodOptions, ManagementBasePath+"/unknown", nil)
	request.Header.Set("Origin", managementTestOrigin)
	request.Header.Set("Access-Control-Request-Method", http.MethodPost)
	request.Header.Set("Access-Control-Request-Headers", "Authorization, X-Tenant-ID")
	response = httptest.NewRecorder()
	application.handler.ServeHTTP(response, request)
	if response.Code != http.StatusForbidden || response.Header().Get("Access-Control-Allow-Origin") != "" {
		t.Fatalf("status=%d headers=%v", response.Code, response.Header())
	}
}

func TestManagementStrongETagParsingRejectsAmbiguousVersions(t *testing.T) {
	for _, test := range []struct {
		name   string
		values []string
		want   int64
		valid  bool
	}{
		{name: "valid", values: []string{`"12"`}, want: 12, valid: true},
		{name: "weak", values: []string{`W/"12"`}},
		{name: "unquoted", values: []string{"12"}},
		{name: "leading zero", values: []string{`"012"`}},
		{name: "zero", values: []string{`"0"`}},
		{name: "overflow on increment", values: []string{`"9223372036854775807"`}},
		{name: "duplicate", values: []string{`"1"`, `"1"`}},
	} {
		t.Run(test.name, func(t *testing.T) {
			request := httptest.NewRequest(http.MethodPost, "/", nil)
			for _, value := range test.values {
				request.Header.Add("If-Match", value)
			}
			got, err := expectedRevision(request)
			if test.valid && (err != nil || got != test.want) {
				t.Fatalf("revision=%d error=%v", got, err)
			}
			if !test.valid && !errors.Is(err, domain.ErrInvalid) {
				t.Fatalf("revision=%d error=%v", got, err)
			}
		})
	}
}

type managementTestApplication struct {
	handler       http.Handler
	authenticator *managementAuthenticatorStub
	authorization *managementAuthorizationStub
	capabilities  *managementCapabilitiesStub
	rateLimiter   *managementRateLimitStub
	auditor       *managementAuditStub
}

func newManagementTestApplication(t *testing.T, capabilities ...domain.Capability) *managementTestApplication {
	t.Helper()
	authenticator := &managementAuthenticatorStub{principal: managementIdentityPrincipal(capabilities...)}
	authorization := &managementAuthorizationStub{}
	business := &managementCapabilitiesStub{}
	rateLimiter := &managementRateLimitStub{decision: domain.ManagementRateLimitDecision{Allowed: true}}
	auditor := &managementAuditStub{}
	handler, err := NewManagement(ManagementDependencies{
		Authenticator: authenticator, Authorization: authorization, Operations: newManagementTestOperations(business),
		Clock: managementClock{}, Auditor: auditor, RateLimiter: rateLimiter,
		AllowedOrigins: []string{managementTestOrigin},
	})
	if err != nil {
		t.Fatal(err)
	}
	return &managementTestApplication{
		handler: handler, authenticator: authenticator, authorization: authorization,
		capabilities: business, rateLimiter: rateLimiter, auditor: auditor,
	}
}

func managementIdentityPrincipal(capabilities ...domain.Capability) identitysdk.Principal {
	grants := make([]identitysdk.FunctionGrant, len(capabilities))
	policies := make([]identitysdk.DataPolicy, len(capabilities))
	for index, capability := range capabilities {
		value := string(capability)
		separator := strings.LastIndexByte(value, '.')
		resource, action := value[:separator], value[separator+1:]
		grants[index] = identitysdk.FunctionGrant{Resource: identitysdk.ResourceType(resource), Action: identitysdk.Action(action), Effect: identitysdk.EffectAllow}
		policies[index] = identitysdk.DataPolicy{Resource: identitysdk.ResourceType(resource), Action: identitysdk.Action(action), Effect: identitysdk.EffectAllow}
	}
	bundle := &identitysdk.AccessBundle{
		AuthorizationRevision: "revision-a", ExpiresAt: managementTestNow.Add(time.Hour),
		Subject: identitysdk.Subject{TenantID: "tenant-a", SubjectID: "user-a"}, FunctionGrants: grants, DataPolicies: policies,
	}
	return identitysdk.Principal{
		Known: true, TenantID: "tenant-a", UserID: "user-a", AuthorizationRevision: "revision-a", AccessBundle: bundle,
	}
}

var managementTestNow = time.Date(2026, 12, 8, 16, 0, 0, 0, time.UTC)

func performManagementCreate(handler http.Handler, path, key string, secret []byte, configure func(*http.Request)) *httptest.ResponseRecorder {
	request := newManagementRequest(path, key, validManagementCreateBody(secret))
	configure(request)
	response := httptest.NewRecorder()
	handler.ServeHTTP(response, request)
	return response
}

func performManagementMutation(handler http.Handler, path, key, body string) *httptest.ResponseRecorder {
	request := newManagementRequest(path, key, body)
	response := httptest.NewRecorder()
	handler.ServeHTTP(response, request)
	return response
}

func performManagementVersionedMutation(handler http.Handler, path, key, body string, expectedRevision int64) *httptest.ResponseRecorder {
	request := newManagementRequest(path, key, body)
	request.Header.Set("If-Match", revisionETag(expectedRevision))
	response := httptest.NewRecorder()
	handler.ServeHTTP(response, request)
	return response
}

func performManagementList(handler http.Handler, path string) *httptest.ResponseRecorder {
	request := httptest.NewRequest(http.MethodGet, path, nil)
	request.Header.Set("Authorization", "Bearer human-access-token")
	response := httptest.NewRecorder()
	handler.ServeHTTP(response, request)
	return response
}

func newManagementRequest(path, key, body string) *http.Request {
	request := httptest.NewRequest(http.MethodPost, path, bytes.NewBufferString(body))
	request.Header.Set("Authorization", "Bearer human-access-token")
	request.Header.Set("Origin", managementTestOrigin)
	request.Header.Set("Content-Type", "application/json")
	request.Header.Set("Idempotency-Key", key)
	return request
}

func validManagementCreateBody(secret []byte) string {
	value, _ := json.Marshal(createRequest{Name: "Provider credential", Kind: "provider_api_key", SecretValue: secret})
	return string(value)
}

func assertManagementResponseIsLowSensitivity(t *testing.T, response *httptest.ResponseRecorder, secret []byte) {
	t.Helper()
	body := response.Body.String()
	for _, forbidden := range []string{string(secret), "tenant-a", "user-a", "key-a", "authorization_revision", "secret_value"} {
		if strings.Contains(body, forbidden) {
			t.Fatalf("response contains %q: %s", forbidden, body)
		}
	}
	if response.Header().Get("Access-Control-Allow-Origin") != managementTestOrigin ||
		response.Header().Get("Access-Control-Allow-Credentials") != "" || response.Header().Get("Content-Security-Policy") == "" {
		t.Fatalf("headers=%v", response.Header())
	}
}

type managementAuthenticatorStub struct {
	principal identitysdk.Principal
	calls     int
}

func (stub *managementAuthenticatorStub) Authenticate(_ context.Context, token string) (identitysdk.Principal, error) {
	stub.calls++
	if token != "human-access-token" {
		return identitysdk.Principal{}, errors.New("invalid token")
	}
	return stub.principal, nil
}

type managementAuthorizationStub struct {
	facts  identitysdk.ResourceFacts
	calls  int
	mutate func(*identitysdk.AccessDecision)
}

func (stub *managementAuthorizationStub) ResolveAccess(context.Context, identitysdk.AccessBundleRequest) (identitysdk.AccessBundle, error) {
	return identitysdk.AccessBundle{}, errors.New("unexpected resolve")
}

func (stub *managementAuthorizationStub) Reauthorize(_ context.Context, request identitysdk.DecisionRequest) (identitysdk.AccessDecision, error) {
	stub.calls++
	stub.facts = request.Facts
	decision := identitysdk.AccessDecision{
		UserID: request.Identity.Principal.UserID, ObjectKey: request.Access.ObjectKey, Action: request.Access.Action,
		Allowed: true, AuthorizationRevision: request.Identity.Principal.AuthorizationRevision,
	}
	if stub.mutate != nil {
		stub.mutate(&decision)
	}
	return decision, nil
}

type managementCapabilitiesStub struct {
	createCalls       int
	grantCalls        int
	revokeGrantCalls  int
	lastCreated       domain.Record
	metadata          domain.Metadata
	grant             domain.PendingUseGrant
	managedGrant      domain.ManagedUseGrant
	managedGrants     []domain.ManagedUseGrant
	revocation        domain.UseGrantRevocation
	listErr           error
	items             []domain.Metadata
	listCalls         int
	listQuery         handlers.ListQuery
	listGrantCalls    int
	useGrantListQuery handlers.UseGrantListQuery
}

func (stub *managementCapabilitiesStub) Create(_ context.Context, record domain.Record, _ handlers.Mutation) (domain.Metadata, bool, error) {
	stub.createCalls++
	stub.lastCreated = record
	stub.metadata = record.Metadata
	return record.Metadata, false, nil
}

func (stub *managementCapabilitiesStub) List(_ context.Context, query handlers.ListQuery) ([]domain.Metadata, error) {
	stub.listCalls++
	stub.listQuery = query
	if stub.listErr != nil {
		return nil, stub.listErr
	}
	source := stub.items
	if len(source) == 0 && stub.metadata.SecretID != "" {
		source = []domain.Metadata{stub.metadata}
	}
	items := make([]domain.Metadata, 0, query.Limit)
	for _, metadata := range source {
		if metadata.TenantID != query.TenantID || metadata.Owner.Type != query.OwnerType || metadata.Owner.UserID != query.OwnerUserID {
			continue
		}
		if !query.AfterCreatedAt.IsZero() &&
			(metadata.CreatedAt.After(query.AfterCreatedAt) || metadata.CreatedAt.Equal(query.AfterCreatedAt) && metadata.SecretID <= query.AfterSecretID) {
			continue
		}
		items = append(items, metadata)
		if len(items) == query.Limit {
			break
		}
	}
	return items, nil
}

func (stub *managementCapabilitiesStub) Metadata(_ context.Context, tenantID, secretID string) (domain.Metadata, error) {
	if stub.metadata.TenantID != tenantID || stub.metadata.SecretID != secretID {
		return domain.Metadata{}, domain.ErrNotFound
	}
	return stub.metadata, nil
}

func (stub *managementCapabilitiesStub) Rotate(_ context.Context, record domain.Record, _ int64, _ handlers.Mutation) (domain.Metadata, bool, error) {
	stub.metadata = record.Metadata
	return record.Metadata, false, nil
}

func (stub *managementCapabilitiesStub) Revoke(_ context.Context, metadata domain.Metadata, _ int64, _ string, _ handlers.Mutation) (domain.Metadata, bool, error) {
	stub.metadata = metadata
	return metadata, false, nil
}

func (stub *managementCapabilitiesStub) IssueUseGrant(_ context.Context, grant domain.PendingUseGrant, _ handlers.Mutation) (domain.PendingUseGrant, bool, error) {
	stub.grantCalls++
	stub.grant = grant
	stub.managedGrant = domain.ManagedUseGrant{
		GrantID: grant.GrantID, Revision: grant.Revision, TenantID: grant.TenantID, SecretID: grant.SecretID, Owner: grant.Owner,
		SecretVersion: grant.SecretVersion, ApplicationKey: grant.ApplicationKey, Audience: grant.Audience,
		RouteKey: grant.RouteKey, RouteRevision: grant.RouteRevision, ConnectionKey: grant.ConnectionKey,
		ConnectionRevision: grant.ConnectionRevision, Purpose: grant.Purpose, IssuedAt: grant.IssuedAt, ExpiresAt: grant.ExpiresAt,
	}
	return grant, false, nil
}

func (stub *managementCapabilitiesStub) ManagedUseGrant(_ context.Context, tenantID, secretID, grantID string) (domain.ManagedUseGrant, error) {
	if stub.managedGrant.TenantID != tenantID || stub.managedGrant.SecretID != secretID || stub.managedGrant.GrantID != grantID {
		return domain.ManagedUseGrant{}, domain.ErrNotFound
	}
	return stub.managedGrant, nil
}

func (stub *managementCapabilitiesStub) ListUseGrants(_ context.Context, query handlers.UseGrantListQuery) ([]domain.ManagedUseGrant, error) {
	stub.listGrantCalls++
	stub.useGrantListQuery = query
	items := make([]domain.ManagedUseGrant, 0, query.Limit)
	for _, grant := range stub.managedGrants {
		if grant.TenantID != query.TenantID || grant.SecretID != query.SecretID || grant.Owner != query.Owner {
			continue
		}
		if !query.AfterIssuedAt.IsZero() &&
			(grant.IssuedAt.After(query.AfterIssuedAt) || grant.IssuedAt.Equal(query.AfterIssuedAt) && grant.GrantID <= query.AfterGrantID) {
			continue
		}
		items = append(items, grant)
		if len(items) == query.Limit {
			break
		}
	}
	return items, nil
}

func managementGrant(metadata domain.Metadata, grantID string, issuedAt time.Time) domain.ManagedUseGrant {
	return domain.ManagedUseGrant{
		GrantID: grantID, Revision: 1, TenantID: metadata.TenantID, SecretID: metadata.SecretID, Owner: metadata.Owner,
		SecretVersion: metadata.Version, ApplicationKey: domain.GatewayApplication, Audience: domain.SecretAudience,
		RouteKey: "route-a", RouteRevision: "route-revision-a", ConnectionKey: "connection-a",
		ConnectionRevision: "connection-revision-a", Purpose: domain.NativeModelPurpose,
		IssuedAt: issuedAt, ExpiresAt: issuedAt.Add(time.Hour),
	}
}

func (stub *managementCapabilitiesStub) RevokeUseGrant(
	_ context.Context,
	_ domain.ManagedUseGrant,
	revocation domain.UseGrantRevocation,
	_ string,
	_ handlers.Mutation,
) (domain.UseGrantRevocation, bool, error) {
	stub.revokeGrantCalls++
	stub.revocation = revocation
	stub.managedGrant.Active = false
	stub.managedGrant.Revision = revocation.Revision
	stub.managedGrant.RevokedAt = revocation.RevokedAt
	return revocation, false, nil
}

type managementProtectorStub struct{}

func (managementProtectorStub) Seal(context.Context, handlers.ProtectionBinding, domain.SecretValue) (domain.Envelope, error) {
	return domain.Envelope{
		Ciphertext: []byte("ciphertext"), Nonce: []byte("nonce"), EncryptedDataKey: []byte("encrypted-key"), KeyVersion: "key-a",
	}, nil
}

func (managementProtectorStub) Open(context.Context, handlers.ProtectionBinding, domain.Envelope) (domain.SecretValue, error) {
	return domain.SecretValue{}, errors.New("unexpected open")
}

type managementFingerprinterStub struct{}

func (managementFingerprinterStub) Fingerprint(string, ...[]byte) (string, error) {
	return "fingerprint-a", nil
}

type managementIDGenerator struct{ next int }

func (ids *managementIDGenerator) NewID(prefix string) (string, error) {
	ids.next++
	return prefix + "-" + string(rune('a'+ids.next)), nil
}

type managementClock struct{}

func (managementClock) Now() time.Time { return managementTestNow }

type managementRateLimitStub struct {
	decision domain.ManagementRateLimitDecision
	calls    int
}

func (stub *managementRateLimitStub) AllowManagementRequest(_ context.Context, _ domain.ManagementRateLimitRequest) (domain.ManagementRateLimitDecision, error) {
	stub.calls++
	return stub.decision, nil
}

type managementAuditStub struct {
	events []domain.ManagementSecurityEvent
	err    error
}

func (stub *managementAuditStub) RecordManagementSecurityEvent(_ context.Context, event domain.ManagementSecurityEvent) error {
	stub.events = append(stub.events, event)
	return stub.err
}

func assertManagementSecurityEvent(
	t *testing.T,
	auditor *managementAuditStub,
	reason domain.ManagementSecurityReason,
	endpointPolicy string,
	method domain.RequestMethod,
) domain.ManagementSecurityEvent {
	t.Helper()
	if len(auditor.events) != 1 {
		t.Fatalf("management security events=%#v", auditor.events)
	}
	event := auditor.events[0]
	if event.Validate() != nil || event.Event != domain.ManagementSecurityEventRejected ||
		event.TenantID != "tenant-a" || event.UserID != "user-a" || event.AuthorizationRevision != "revision-a" ||
		event.EndpointPolicy != endpointPolicy || event.Method != method || event.Reason != reason ||
		!event.OccurredAt.Equal(managementTestNow) {
		t.Fatalf("management security event=%#v", event)
	}
	return event
}

func TestConsoleQuickConnectionGrant(t *testing.T) {
	for _, tc := range []struct{ kind, purpose, application string }{
		{"bearer_token", domain.GitRepositoryPurpose, domain.GitBrokerApplication},
		{"bearer_token", domain.GitDiscoveryPurpose, domain.ControlApplication},
		{"provider_api_key", domain.NativeModelPurpose, domain.GatewayApplication},
	} {
		t.Run(tc.kind, func(t *testing.T) {
			const path = "/api/secret-management/v1/tenant-secrets"
			body, _ := json.Marshal(createRequest{Name: "connection-main", Kind: tc.kind, SecretValue: []byte("test-token")})
			denied := newManagementTestApplication(t, domain.CapabilityManageOwn)
			if r := performManagementMutation(denied.handler, path, "deny-create", string(body)); r.Code != http.StatusForbidden {
				t.Fatalf("personal permission returned %d", r.Code)
			}
			app := newManagementTestApplication(t, domain.CapabilityManageTenant)
			r := performManagementMutation(app.handler, path, "quick-create", string(body))
			var created struct {
				ID string `json:"secret_id"`
			}
			if r.Code != http.StatusCreated || json.Unmarshal(r.Body.Bytes(), &created) != nil || created.ID == "" {
				t.Fatalf("create %d %s", r.Code, r.Body)
			}
			revision := "sha256:" + strings.Repeat("a", 64)
			body, _ = json.Marshal(issueUseGrantRequest{
				RouteKey: "connection-main", RouteRevision: revision, ConnectionKey: "connection-main",
				ConnectionRevision: revision, Purpose: tc.purpose, ExpiresInSeconds: 86400, AutoRenew: true,
			})
			r = performManagementMutation(app.handler, path+"/"+created.ID+"/use-grants", "quick-grant", string(body))
			var issued struct {
				ID string `json:"grant_id"`
			}
			grant := app.capabilities.grant
			if r.Code != http.StatusCreated || json.Unmarshal(r.Body.Bytes(), &issued) != nil || issued.ID == "" ||
				!grant.AutoRenew || grant.ApplicationKey != tc.application || grant.Owner.Type != domain.OwnerTenant || grant.SecretID != created.ID {
				t.Fatalf("grant %d %s", r.Code, r.Body)
			}
		})
	}
}

type githubExchangeStub func(*http.Request) (*http.Response, error)

func (f githubExchangeStub) RoundTrip(r *http.Request) (*http.Response, error) { return f(r) }

func TestGitHubExchange(t *testing.T) {
	app := newManagementTestApplication(t, domain.CapabilityManageTenant, domain.CapabilityManageOwn)
	h := app.handler.(*managementHandler)
	const path = ManagementBasePath + "/tenant-secrets"
	verifier := strings.Repeat("X", 43)
	calls := 0
	h.github = GitHubApp{ClientID: "public-id", ClientSecret: "private-secret", transport: githubExchangeStub(func(r *http.Request) (*http.Response, error) {
		calls++
		if r.URL.String() != "https://github.com/login/oauth/access_token" || r.Method != "POST" || r.FormValue("code_verifier") != verifier || r.FormValue("redirect_uri") != managementTestOrigin+"/" || r.FormValue("client_secret") != "private-secret" {
			t.Fatal("invalid github request")
		}
		body := `{"token_type":"bearer","scope":"repo","access_token":"sensitive-token"}`
		if r.FormValue("code") == "consumed" {
			body = `{"error":"bad_verification_code"}`
		}
		return &http.Response{StatusCode: 200, Body: io.NopCloser(strings.NewReader(body))}, nil
	})}
	listed := performManagementList(app.handler, path+"?limit=1")
	config := listed.Header().Get("Praxis-GitHub-Client-ID")
	if strings.Contains(listed.Body.String(), "public-id") {
		t.Fatal("unexpected metadata field")
	}
	if !strings.Contains(config, "public-id") || strings.Contains(config, "private-secret") {
		t.Fatal(config)
	}
	for _, tc := range []struct {
		path, code, pkce string
		status           int
	}{
		{ManagementBasePath + "/user-secrets", "accepted", verifier, 400}, {path, "accepted", "short", 422}, {path, "consumed", verifier, 422}, {path, "accepted", verifier, 201},
	} {
		body, _ := json.Marshal(createRequest{Name: "github-example", Kind: "bearer_token", Code: tc.code, Verifier: tc.pkce})
		res := performManagementMutation(app.handler, tc.path, "github-"+tc.code+tc.pkce, string(body))
		if res.Code != tc.status {
			t.Fatal(tc.status, res.Code, res.Body.String())
		}
		assertManagementResponseIsLowSensitivity(t, res, []byte("sensitive-token"))
	}
	if calls != 2 {
		t.Fatal(calls)
	}
}

func TestRotationReviewedGrantTransport(t *testing.T) {
	app := newManagementTestApplication(t, domain.CapabilityManageTenant)
	created := performManagementCreate(app.handler, ManagementBasePath+"/tenant-secrets", "create-review", []byte("token"), func(*http.Request) {})
	if created.Code != 201 {
		t.Fatal(created.Code)
	}
	body, _ := json.Marshal(rotateRequest{SecretValue: []byte("second"), RenewManaged: []string{"grant-a", "grant-b"}})
	rotated := performManagementVersionedMutation(app.handler, ManagementBasePath+"/tenant-secrets/"+app.capabilities.metadata.SecretID+"/rotate", "rotate-review", string(body), 1)
	if rotated.Code != 200 {
		t.Fatal(rotated.Code, rotated.Body)
	}
}
