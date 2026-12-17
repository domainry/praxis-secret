package secretvault

import (
	"context"
	"errors"
	"math"
	"net/http"
	"net/url"
	"sort"
	"strconv"
	"strings"
	"time"

	identitysdk "github.com/domainry/domainry-identity-sdk"
	identityhttp "github.com/domainry/domainry-identity-sdk/httpmiddleware"
	protocol "github.com/domainry/praxis-protocol/go/v9"
	"github.com/domainry/praxis-protocol/go/v9/managementhttp"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
)

type ManagementSecurityAuditor interface {
	RecordManagementSecurityEvent(context.Context, domain.ManagementSecurityEvent) error
}

type ManagementRateLimiter interface {
	AllowManagementRequest(context.Context, domain.ManagementRateLimitRequest) (domain.ManagementRateLimitDecision, error)
}

type ManagementDependencies struct {
	GitHub         GitHubApp
	Authenticator  identitysdk.PrincipalAuthenticator
	Authorization  identitysdk.Authorization
	Operations     ManagementOperations
	Clock          TimeSource
	Auditor        ManagementSecurityAuditor
	RateLimiter    ManagementRateLimiter
	AllowedOrigins []string
	Development    bool
}

type managementHandler struct {
	github        GitHubApp
	transport     http.Handler
	security      *identityhttp.Middleware
	authorization identitysdk.Authorization
	operations    ManagementOperations
	clock         TimeSource
	auditor       ManagementSecurityAuditor
	rateLimiter   ManagementRateLimiter
}

func NewManagement(dependencies ManagementDependencies) (http.Handler, error) {
	if dependencies.Authenticator == nil || dependencies.Authorization == nil || dependencies.Operations == nil || dependencies.Clock == nil ||
		dependencies.Auditor == nil || dependencies.RateLimiter == nil {
		return nil, errors.New("secret management dependencies are required")
	}
	allowedOriginSet := make(map[string]struct{}, len(dependencies.AllowedOrigins))
	for _, raw := range dependencies.AllowedOrigins {
		origin, err := canonicalOrigin(raw, dependencies.Development)
		if err != nil {
			return nil, err
		}
		allowedOriginSet[origin] = struct{}{}
	}
	if len(allowedOriginSet) == 0 {
		return nil, errors.New("secret management origins are required")
	}
	allowedOrigins := make([]string, 0, len(allowedOriginSet))
	for origin := range allowedOriginSet {
		allowedOrigins = append(allowedOrigins, origin)
	}
	sort.Strings(allowedOrigins)
	policies, err := buildEndpointPolicies(allowedOrigins)
	if err != nil {
		return nil, err
	}
	handler := &managementHandler{
		github:        dependencies.GitHub,
		authorization: dependencies.Authorization,
		operations:    dependencies.Operations, clock: dependencies.Clock,
		auditor: dependencies.Auditor, rateLimiter: dependencies.RateLimiter,
	}
	security, err := identityhttp.New(dependencies.Authenticator, identityhttp.WithErrorWriter(handler.identityError))
	if err != nil {
		return nil, err
	}
	handler.security = security
	securityPolicies := make([]protocol.ManagementEndpointSecurityPolicy, len(policies))
	for index, policy := range policies {
		securityPolicies[index] = policy.ManagementEndpointSecurityPolicy
	}
	registry, err := managementhttp.New(managementhttp.Config{
		Policies: securityPolicies,
		Observe:  handler.observeTransportRejection,
		Principal: func(ctx context.Context) managementhttp.PrincipalFacts {
			principal, ok := identitysdk.PrincipalFromContext(ctx)
			if !ok {
				return managementhttp.PrincipalFacts{}
			}
			return managementhttp.PrincipalFacts{
				TenantID: principal.TenantID, UserID: principal.UserID, AuthorizationRevision: principal.AuthorizationRevision,
			}
		},
		Reject: writeTransportRejection,
	})
	if err != nil {
		return nil, err
	}
	for _, policy := range policies {
		endpoint, err := handler.endpoint(policy)
		if err != nil {
			return nil, err
		}
		if policy.Assurance.ReauthorizationRequired {
			endpoint = handler.requireReauthorization(policy, endpoint)
		}
		endpoint = handler.enforceRateLimit(policy, endpoint)
		endpoint = handler.requireCapability(policy, endpoint)
		endpoint = handler.requirePasswordChanged(endpoint)
		endpoint = security.Authenticate(endpoint)
		endpoint = handler.withPolicy(policy, endpoint)
		if err := registry.Handle(policy.ID, endpoint); err != nil {
			return nil, err
		}
	}
	handler.transport, err = registry.Handler()
	if err != nil {
		return nil, err
	}
	return handler, nil
}

func (handler *managementHandler) ServeHTTP(response http.ResponseWriter, request *http.Request) {
	handler.transport.ServeHTTP(response, request)
}

func (handler *managementHandler) endpoint(policy EndpointPolicy) (http.Handler, error) {
	var endpoint http.HandlerFunc
	switch {
	case strings.HasSuffix(policy.ID, ".grants.list"):
		endpoint = handler.listUseGrants
	case strings.HasSuffix(policy.ID, ".list"):
		endpoint = handler.list
	case strings.HasSuffix(policy.ID, ".create"):
		endpoint = handler.create
	case strings.HasSuffix(policy.ID, ".rotate"):
		endpoint = handler.rotate
	case strings.HasSuffix(policy.ID, ".grant_revoke"):
		endpoint = handler.revokeUseGrant
	case strings.HasSuffix(policy.ID, ".revoke"):
		endpoint = handler.revoke
	case strings.HasSuffix(policy.ID, ".grant"):
		endpoint = handler.issueUseGrant
	default:
		return nil, errors.New("management endpoint policy has no handler")
	}
	return endpoint, nil
}

type createRequest struct {
	Code        string `json:"github_code,omitempty"`
	Verifier    string `json:"github_verifier,omitempty"`
	Name        string `json:"name"`
	Kind        string `json:"kind"`
	SecretValue []byte `json:"secret_value,omitempty"`
}

type rotateRequest struct {
	RenewManaged []string `json:"renew_managed,omitempty"`
	SecretValue  []byte   `json:"secret_value"`
}

type revokeRequest struct {
	Reason string `json:"reason"`
}

type issueUseGrantRequest struct {
	AutoRenew          bool   `json:"auto_renew,omitempty"`
	RouteKey           string `json:"route_key"`
	RouteRevision      string `json:"route_revision"`
	ConnectionKey      string `json:"connection_key"`
	ConnectionRevision string `json:"connection_revision"`
	Purpose            string `json:"purpose"`
	ExpiresInSeconds   int64  `json:"expires_in_seconds"`
}

type revokeUseGrantRequest struct {
	Reason string `json:"reason"`
}

type useGrantResponse struct {
	GrantID            string    `json:"grant_id"`
	Revision           int64     `json:"revision"`
	SecretID           string    `json:"secret_id"`
	RouteKey           string    `json:"route_key"`
	RouteRevision      string    `json:"route_revision"`
	ConnectionKey      string    `json:"connection_key"`
	ConnectionRevision string    `json:"connection_revision"`
	Purpose            string    `json:"purpose"`
	Status             string    `json:"status"`
	ExpiresAt          time.Time `json:"expires_at"`
}

type managedUseGrantResponse struct {
	RenewalFailed      bool       `json:"renewal_failed,omitempty"`
	AutoRenew          bool       `json:"auto_renew,omitempty"`
	GrantID            string     `json:"grant_id"`
	Revision           int64      `json:"revision"`
	SecretID           string     `json:"secret_id"`
	SecretVersion      int64      `json:"secret_version"`
	RouteKey           string     `json:"route_key"`
	RouteRevision      string     `json:"route_revision"`
	ConnectionKey      string     `json:"connection_key"`
	ConnectionRevision string     `json:"connection_revision"`
	Purpose            string     `json:"purpose"`
	Status             string     `json:"status"`
	IssuedAt           time.Time  `json:"issued_at"`
	ExpiresAt          time.Time  `json:"expires_at"`
	RevokedAt          *time.Time `json:"revoked_at,omitempty"`
}

type useGrantListResponse struct {
	Items      []managedUseGrantResponse `json:"items"`
	NextCursor string                    `json:"next_cursor,omitempty"`
}

type useGrantRevocationResponse struct {
	GrantID   string    `json:"grant_id"`
	SecretID  string    `json:"secret_id"`
	Revision  int64     `json:"revision"`
	Status    string    `json:"status"`
	RevokedAt time.Time `json:"revoked_at"`
}

type grantExample struct {
	Purpose    string `json:"purpose"`
	Connection string `json:"connection"`
	Route      string `json:"route"`
}
type impactDTO struct {
	Count      int            `json:"count"`
	Expiring   int            `json:"expiring"`
	Failed     int            `json:"failed"`
	Stale      int            `json:"stale"`
	NextExpiry *time.Time     `json:"next_expiry,omitempty"`
	Examples   []grantExample `json:"examples"`
}
type metadataResponse struct {
	Impact        *impactDTO       `json:"impact,omitempty"`
	SecretID      string           `json:"secret_id"`
	OwnerType     domain.OwnerType `json:"owner_type"`
	Name          string           `json:"name"`
	Kind          string           `json:"kind"`
	Status        domain.Status    `json:"status"`
	Version       int64            `json:"version"`
	CreatedAt     time.Time        `json:"created_at"`
	UpdatedAt     time.Time        `json:"updated_at"`
	LastRotatedAt time.Time        `json:"last_rotated_at"`
}

type metadataListResponse struct {
	Items      []metadataResponse `json:"items"`
	NextCursor string             `json:"next_cursor,omitempty"`
}

func (handler *managementHandler) list(response http.ResponseWriter, request *http.Request) {
	policy := endpointPolicyFromContext(request.Context())
	pageRequest, err := metadataPageRequest(request, policy.OwnerType)
	if err != nil {
		handler.reject(response, request, http.StatusBadRequest, "invalid_request", domain.ManagementRejectPagination)
		return
	}
	principal, err := handler.managementPrincipal(request, policy)
	if err != nil {
		handler.writeManagementError(response, request, err)
		return
	}
	page, err := handler.operations.List(request.Context(), principal, pageRequest)
	if err != nil {
		handler.writeManagementError(response, request, err)
		return
	}
	next, err := encodeMetadataCursor(page.Next, policy.OwnerType)
	if err != nil {
		handler.reject(response, request, http.StatusServiceUnavailable, "unavailable", domain.ManagementRejectDependencyUnavailable)
		return
	}
	output := make([]metadataResponse, len(page.Items))
	for index, item := range page.Items {
		output[index] = metadataDTO(item)
		if impact, ok := page.Review.BySecret[item.SecretID]; ok {
			info := &impactDTO{Count: impact.Count, Expiring: impact.Expiring, Failed: impact.Failed, Stale: impact.Stale}
			if !impact.NextExpiry.IsZero() {
				info.NextExpiry = &impact.NextExpiry
			}
			for _, c := range impact.Examples {
				info.Examples = append(info.Examples, grantExample{c.Purpose, c.ConnectionKey, c.RouteKey})
			}
			output[index].Impact = info
		}
	}
	response.Header().Set("Praxis-Grant-Warnings", strconv.Itoa(page.Review.Warnings))
	result := metadataListResponse{Items: output, NextCursor: next}
	if policy.OwnerType == domain.OwnerTenant && handler.github.ClientSecret != "" {
		response.Header().Set("Praxis-GitHub-Client-ID", handler.github.ClientID)
	}
	writeManagementJSON(response, http.StatusOK, result)
}

func metadataPageRequest(request *http.Request, ownerType domain.OwnerType) (MetadataPageRequest, error) {
	limit, cursor, err := metadataPaginationQuery(request)
	if err != nil {
		return MetadataPageRequest{}, err
	}
	after, err := decodeMetadataCursor(cursor, ownerType)
	if err != nil {
		return MetadataPageRequest{}, domain.ErrInvalid
	}
	return MetadataPageRequest{Limit: limit, After: after}, nil
}

func metadataPaginationQuery(request *http.Request) (int, string, error) {
	return paginationQuery(request, maximumMetadataPageSize)
}

func paginationQuery(request *http.Request, maximum int) (int, string, error) {
	values, err := url.ParseQuery(request.URL.RawQuery)
	if err != nil {
		return 0, "", domain.ErrInvalid
	}
	for key, entries := range values {
		if key != "limit" && key != "cursor" || len(entries) != 1 || strings.TrimSpace(entries[0]) == "" {
			return 0, "", domain.ErrInvalid
		}
	}
	limit := 0
	if entries, exists := values["limit"]; exists {
		parsed, err := strconv.ParseUint(strings.TrimSpace(entries[0]), 10, 16)
		if err != nil || parsed == 0 || parsed > uint64(maximum) {
			return 0, "", domain.ErrInvalid
		}
		limit = int(parsed)
	}
	cursor := ""
	if entries, exists := values["cursor"]; exists {
		cursor = strings.TrimSpace(entries[0])
	}
	return limit, cursor, nil
}

func (handler *managementHandler) listUseGrants(response http.ResponseWriter, request *http.Request) {
	policy := endpointPolicyFromContext(request.Context())
	secretID := strings.TrimSpace(request.PathValue("secretID"))
	if !domain.ValidIdentifier(secretID) {
		handler.reject(response, request, http.StatusBadRequest, "invalid_request", domain.ManagementRejectPagination)
		return
	}
	limit, cursor, err := paginationQuery(request, maximumUseGrantPageSize)
	if err != nil {
		handler.reject(response, request, http.StatusBadRequest, "invalid_request", domain.ManagementRejectPagination)
		return
	}
	after, err := decodeUseGrantCursor(cursor, policy.OwnerType, secretID)
	if err != nil {
		handler.reject(response, request, http.StatusBadRequest, "invalid_request", domain.ManagementRejectPagination)
		return
	}
	principal, err := handler.managementPrincipal(request, policy)
	if err != nil {
		handler.writeManagementError(response, request, err)
		return
	}
	page, err := handler.operations.ListUseGrants(
		request.Context(), principal, secretID,
		UseGrantPageRequest{Limit: limit, After: after},
	)
	if err != nil {
		handler.writeManagementError(response, request, err)
		return
	}
	next, err := encodeUseGrantCursor(page.Next, policy.OwnerType, secretID)
	if err != nil {
		handler.reject(response, request, http.StatusServiceUnavailable, "unavailable", domain.ManagementRejectDependencyUnavailable)
		return
	}
	now := handler.clock.Now().UTC()
	items := make([]managedUseGrantResponse, len(page.Items))
	for index, grant := range page.Items {
		items[index] = managedUseGrantDTO(grant, now)
	}
	writeManagementJSON(response, http.StatusOK, useGrantListResponse{Items: items, NextCursor: next})
}

func (handler *managementHandler) create(response http.ResponseWriter, request *http.Request) {
	policy := endpointPolicyFromContext(request.Context())
	var input createRequest
	if err := managementhttp.DecodeStrictJSON(request, policy.ManagementEndpointSecurityPolicy, &input); err != nil {
		erase(input.SecretValue)
		handler.reject(response, request, http.StatusBadRequest, "invalid_request", domain.ManagementRejectRequestBody)
		return
	}
	principal, err := handler.managementPrincipal(request, policy)
	if err != nil {
		erase(input.SecretValue)
		handler.writeManagementError(response, request, err)
		return
	}
	if input.Code != "" || input.Verifier != "" {
		if policy.OwnerType != domain.OwnerTenant || input.Kind != "bearer_token" || input.SecretValue != nil {
			erase(input.SecretValue)
			handler.reject(response, request, http.StatusBadRequest, "invalid_request", domain.ManagementRejectRequestBody)
			return
		}
		input.SecretValue, err = handler.github.exchange(request.Context(), request.Header.Get("Origin"), githubCode{input.Code, input.Verifier})
		if err != nil {
			handler.reject(response, request, http.StatusUnprocessableEntity, "github_authorization_failed", domain.ManagementRejectSecretValue)
			return
		}
	}
	defer erase(input.SecretValue)
	value, err := domain.NewSecretValue(input.SecretValue)
	if err != nil {
		handler.reject(response, request, http.StatusBadRequest, "invalid_request", domain.ManagementRejectSecretValue)
		return
	}
	defer value.Destroy()
	owner := domain.Owner{Type: policy.OwnerType}
	if policy.OwnerType == domain.OwnerUser {
		owner.UserID = principal.SubjectID
	}
	metadata, replayed, err := handler.operations.Create(
		request.Context(), CreateCommand{
			Principal: principal, Owner: owner, Name: input.Name, Kind: input.Kind, Value: value,
			IdempotencyKey: strings.TrimSpace(request.Header.Get("Idempotency-Key")),
		},
	)
	handler.writeMutationResult(response, request, http.StatusCreated, metadata, replayed, err)
}

func (handler *managementHandler) rotate(response http.ResponseWriter, request *http.Request) {
	policy := endpointPolicyFromContext(request.Context())
	var input rotateRequest
	if err := managementhttp.DecodeStrictJSON(request, policy.ManagementEndpointSecurityPolicy, &input); err != nil {
		erase(input.SecretValue)
		handler.reject(response, request, http.StatusBadRequest, "invalid_request", domain.ManagementRejectRequestBody)
		return
	}
	defer erase(input.SecretValue)
	expectedVersion, versionErr := expectedRevision(request)
	value, err := domain.NewSecretValue(input.SecretValue)
	if err != nil || versionErr != nil || !validIdentifier(request.PathValue("secretID")) {
		handler.reject(response, request, http.StatusBadRequest, "invalid_request", domain.ManagementRejectSecretRotation)
		return
	}
	defer value.Destroy()
	principal, err := handler.managementPrincipal(request, policy)
	if err != nil {
		handler.writeManagementError(response, request, err)
		return
	}
	metadata, replayed, err := handler.operations.Rotate(
		request.Context(), RotateCommand{
			RenewManaged: input.RenewManaged,
			Principal:    principal, SecretID: request.PathValue("secretID"), ExpectedVersion: expectedVersion,
			Value: value, IdempotencyKey: strings.TrimSpace(request.Header.Get("Idempotency-Key")),
		},
	)
	handler.writeMutationResult(response, request, http.StatusOK, metadata, replayed, err)
}

func (handler *managementHandler) revoke(response http.ResponseWriter, request *http.Request) {
	policy := endpointPolicyFromContext(request.Context())
	var input revokeRequest
	if err := managementhttp.DecodeStrictJSON(request, policy.ManagementEndpointSecurityPolicy, &input); err != nil {
		handler.reject(response, request, http.StatusBadRequest, "invalid_request", domain.ManagementRejectRequestBody)
		return
	}
	expectedVersion, versionErr := expectedRevision(request)
	if versionErr != nil || !validIdentifier(request.PathValue("secretID")) {
		handler.reject(response, request, http.StatusBadRequest, "invalid_request", domain.ManagementRejectSecretRevocation)
		return
	}
	principal, err := handler.managementPrincipal(request, policy)
	if err != nil {
		handler.writeManagementError(response, request, err)
		return
	}
	metadata, replayed, err := handler.operations.Revoke(
		request.Context(), RevokeCommand{
			Principal: principal, SecretID: request.PathValue("secretID"), ExpectedVersion: expectedVersion,
			Reason: input.Reason, IdempotencyKey: strings.TrimSpace(request.Header.Get("Idempotency-Key")),
		},
	)
	handler.writeMutationResult(response, request, http.StatusOK, metadata, replayed, err)
}

func (handler *managementHandler) issueUseGrant(response http.ResponseWriter, request *http.Request) {
	policy := endpointPolicyFromContext(request.Context())
	var input issueUseGrantRequest
	if err := managementhttp.DecodeStrictJSON(request, policy.ManagementEndpointSecurityPolicy, &input); err != nil {
		handler.reject(response, request, http.StatusBadRequest, "invalid_request", domain.ManagementRejectRequestBody)
		return
	}
	if !validIdentifier(request.PathValue("secretID")) || input.ExpiresInSeconds < 1 ||
		input.ExpiresInSeconds > int64(domain.MaxUseGrantTTL/time.Second) {
		handler.reject(response, request, http.StatusBadRequest, "invalid_request", domain.ManagementRejectUseGrant)
		return
	}
	principal, err := handler.managementPrincipal(request, policy)
	if err != nil {
		handler.writeManagementError(response, request, err)
		return
	}
	grant, replayed, err := handler.operations.IssueUseGrant(
		request.Context(), IssueUseGrantCommand{
			AutoRenew: input.AutoRenew,
			Principal: principal, SecretID: request.PathValue("secretID"), RouteKey: input.RouteKey, RouteRevision: input.RouteRevision,
			ConnectionKey: input.ConnectionKey, ConnectionRevision: input.ConnectionRevision, Purpose: input.Purpose,
			TTL:            time.Duration(input.ExpiresInSeconds) * time.Second,
			IdempotencyKey: strings.TrimSpace(request.Header.Get("Idempotency-Key")),
		},
	)
	if err != nil {
		handler.writeManagementError(response, request, err)
		return
	}
	status := http.StatusCreated
	if replayed {
		response.Header().Set("Idempotency-Replayed", "true")
		status = http.StatusOK
	}
	writeManagementJSON(response, status, useGrantResponse{
		GrantID: grant.GrantID, Revision: grant.Revision, SecretID: grant.SecretID, RouteKey: grant.RouteKey, RouteRevision: grant.RouteRevision,
		ConnectionKey: grant.ConnectionKey, ConnectionRevision: grant.ConnectionRevision, Purpose: grant.Purpose,
		Status: "pending_activation", ExpiresAt: grant.ExpiresAt.UTC(),
	}, grant.Revision)
}

func (handler *managementHandler) revokeUseGrant(response http.ResponseWriter, request *http.Request) {
	policy := endpointPolicyFromContext(request.Context())
	var input revokeUseGrantRequest
	if err := managementhttp.DecodeStrictJSON(request, policy.ManagementEndpointSecurityPolicy, &input); err != nil {
		handler.reject(response, request, http.StatusBadRequest, "invalid_request", domain.ManagementRejectRequestBody)
		return
	}
	if !validIdentifier(request.PathValue("secretID")) || !validIdentifier(request.PathValue("grantID")) {
		handler.reject(response, request, http.StatusBadRequest, "invalid_request", domain.ManagementRejectUseGrantRevocation)
		return
	}
	expectedVersion, err := expectedRevision(request)
	if err != nil {
		handler.reject(response, request, http.StatusBadRequest, "invalid_request", domain.ManagementRejectUseGrantRevocation)
		return
	}
	principal, err := handler.managementPrincipal(request, policy)
	if err != nil {
		handler.writeManagementError(response, request, err)
		return
	}
	revocation, replayed, err := handler.operations.RevokeUseGrant(
		request.Context(), RevokeUseGrantCommand{
			Principal: principal, SecretID: request.PathValue("secretID"), GrantID: request.PathValue("grantID"),
			ExpectedRevision: expectedVersion, Reason: input.Reason,
			IdempotencyKey: strings.TrimSpace(request.Header.Get("Idempotency-Key")),
		},
	)
	if err != nil {
		handler.writeManagementError(response, request, err)
		return
	}
	if replayed {
		response.Header().Set("Idempotency-Replayed", "true")
	}
	writeManagementJSON(response, http.StatusOK, useGrantRevocationResponse{
		GrantID: revocation.GrantID, SecretID: revocation.SecretID, Revision: revocation.Revision,
		Status: "revoked", RevokedAt: revocation.RevokedAt.UTC(),
	}, revocation.Revision)
}

func (handler *managementHandler) managementPrincipal(request *http.Request, policy EndpointPolicy) (domain.Principal, error) {
	principal, ok := identitysdk.PrincipalFromContext(request.Context())
	now := handler.clock.Now().UTC()
	if !ok || !principal.Known || principal.AccessBundle == nil || !principal.HasPermission(string(policy.Capability)) ||
		principal.AccessBundle.ExpiresAt.IsZero() || !principal.AccessBundle.ExpiresAt.After(now) ||
		string(principal.AccessBundle.AuthorizationRevision) != principal.AuthorizationRevision ||
		string(principal.AccessBundle.Subject.TenantID) != principal.TenantID ||
		string(principal.AccessBundle.Subject.SubjectID) != principal.UserID {
		return domain.Principal{}, domain.ErrForbidden
	}
	value := domain.Principal{
		Type: domain.PrincipalHuman, TenantID: principal.TenantID, SubjectID: principal.UserID,
		Audience: domain.SecretAudience, AuthorizationRevision: principal.AuthorizationRevision,
		Capabilities: []domain.Capability{policy.Capability}, IssuedAt: now, ExpiresAt: principal.AccessBundle.ExpiresAt.UTC(),
	}
	if value.Validate() != nil {
		return domain.Principal{}, domain.ErrForbidden
	}
	return value, nil
}

func (handler *managementHandler) writeMutationResult(
	response http.ResponseWriter,
	request *http.Request,
	createdStatus int,
	metadata domain.Metadata,
	replayed bool,
	err error,
) {
	if err != nil {
		handler.writeManagementError(response, request, err)
		return
	}
	if replayed {
		response.Header().Set("Idempotency-Replayed", "true")
		createdStatus = http.StatusOK
	}
	writeManagementJSON(response, createdStatus, metadataDTO(metadata), metadata.Version)
}

func (handler *managementHandler) writeManagementError(response http.ResponseWriter, request *http.Request, err error) {
	switch {
	case errors.Is(err, domain.ErrForbidden):
		handler.reject(response, request, http.StatusForbidden, "forbidden", domain.ManagementRejectBusinessForbidden)
	case errors.Is(err, domain.ErrNotFound):
		handler.reject(response, request, http.StatusNotFound, "not_found", domain.ManagementRejectBusinessNotFound)
	case errors.Is(err, domain.ErrConflict):
		handler.reject(response, request, http.StatusConflict, "conflict", domain.ManagementRejectBusinessConflict)
	case errors.Is(err, domain.ErrInvalid):
		handler.reject(response, request, http.StatusBadRequest, "invalid_request", domain.ManagementRejectBusinessInvalid)
	default:
		handler.reject(response, request, http.StatusServiceUnavailable, "unavailable", domain.ManagementRejectDependencyUnavailable)
	}
}

func metadataDTO(metadata domain.Metadata) metadataResponse {
	return metadataResponse{
		SecretID: metadata.SecretID, OwnerType: metadata.Owner.Type, Name: metadata.Name, Kind: metadata.Kind,
		Status: metadata.Status, Version: metadata.Version, CreatedAt: metadata.CreatedAt.UTC(),
		UpdatedAt: metadata.UpdatedAt.UTC(), LastRotatedAt: metadata.LastRotatedAt.UTC(),
	}
}

func managedUseGrantDTO(grant domain.ManagedUseGrant, now time.Time) managedUseGrantResponse {
	status := "pending_activation"
	switch {
	case !grant.RevokedAt.IsZero():
		status = "revoked"
	case !grant.ExpiresAt.After(now):
		status = "expired"
	case grant.Active:
		status = "active"
	}
	var revokedAt *time.Time
	if !grant.RevokedAt.IsZero() {
		value := grant.RevokedAt.UTC()
		revokedAt = &value
	}
	return managedUseGrantResponse{
		RenewalFailed: grant.RenewalFailed && status == "expired", AutoRenew: grant.AutoRenew, GrantID: grant.GrantID, Revision: grant.Revision, SecretID: grant.SecretID, SecretVersion: grant.SecretVersion,
		RouteKey: grant.RouteKey, RouteRevision: grant.RouteRevision,
		ConnectionKey: grant.ConnectionKey, ConnectionRevision: grant.ConnectionRevision,
		Purpose: grant.Purpose, Status: status, IssuedAt: grant.IssuedAt.UTC(), ExpiresAt: grant.ExpiresAt.UTC(), RevokedAt: revokedAt,
	}
}

func expectedRevision(request *http.Request) (int64, error) {
	values := request.Header.Values("If-Match")
	if len(values) != 1 {
		return 0, domain.ErrInvalid
	}
	raw := strings.TrimSpace(values[0])
	if len(raw) < 3 || raw[0] != '"' || raw[len(raw)-1] != '"' {
		return 0, domain.ErrInvalid
	}
	token := raw[1 : len(raw)-1]
	value, err := strconv.ParseInt(token, 10, 64)
	if err != nil || value < 1 || value == math.MaxInt64 || strconv.FormatInt(value, 10) != token {
		return 0, domain.ErrInvalid
	}
	return value, nil
}

func revisionETag(revision int64) string {
	return `"` + strconv.FormatInt(revision, 10) + `"`
}
