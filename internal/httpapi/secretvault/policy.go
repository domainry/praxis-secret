package secretvault

import (
	"errors"
	"net/http"
	"slices"
	"strings"

	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
)

const (
	ManagementBasePath       = "/api/secret-management/v1"
	CredentialModeBearerOnly = "bearer_only"
	CSRFModeBearerOnly       = "not_applicable_bearer_only"
	readRequestsPerMinute    = int64(120)
	writeRequestsPerMinute   = int64(30)
)

type EndpointPolicy struct {
	ID                     string
	Method                 string
	Path                   string
	Capability             domain.Capability
	OwnerType              domain.OwnerType
	AccessObject           string
	AccessAction           string
	BodyLimit              int64
	JSONBody               bool
	Pagination             bool
	Write                  bool
	IdempotencyRequired    bool
	Reauthorization        bool
	CredentialMode         string
	CSRFMode               string
	RateLimitScope         string
	RateLimitRequests      int64
	RateLimitWindowSeconds int64
}

var managementEndpointPolicies = []EndpointPolicy{
	managementPolicy("user_secret.list", http.MethodGet, ManagementBasePath+"/user-secrets", domain.CapabilityManageOwn, domain.OwnerUser, 0),
	managementPolicy("user_secret.create", http.MethodPost, ManagementBasePath+"/user-secrets", domain.CapabilityManageOwn, domain.OwnerUser, 96<<10),
	managementPolicy("user_secret.rotate", http.MethodPost, ManagementBasePath+"/user-secrets/{secretID}/rotate", domain.CapabilityManageOwn, domain.OwnerUser, 96<<10),
	managementPolicy("user_secret.revoke", http.MethodPost, ManagementBasePath+"/user-secrets/{secretID}/revoke", domain.CapabilityManageOwn, domain.OwnerUser, 4<<10),
	managementPolicy("user_secret.grants.list", http.MethodGet, ManagementBasePath+"/user-secrets/{secretID}/use-grants", domain.CapabilityManageOwn, domain.OwnerUser, 0),
	managementPolicy("user_secret.grant", http.MethodPost, ManagementBasePath+"/user-secrets/{secretID}/use-grants", domain.CapabilityManageOwn, domain.OwnerUser, 4<<10),
	managementPolicy("user_secret.grant_revoke", http.MethodPost, ManagementBasePath+"/user-secrets/{secretID}/use-grants/{grantID}/revoke", domain.CapabilityManageOwn, domain.OwnerUser, 4<<10),
	managementPolicy("tenant_secret.list", http.MethodGet, ManagementBasePath+"/tenant-secrets", domain.CapabilityManageTenant, domain.OwnerTenant, 0),
	managementPolicy("tenant_secret.create", http.MethodPost, ManagementBasePath+"/tenant-secrets", domain.CapabilityManageTenant, domain.OwnerTenant, 96<<10),
	managementPolicy("tenant_secret.rotate", http.MethodPost, ManagementBasePath+"/tenant-secrets/{secretID}/rotate", domain.CapabilityManageTenant, domain.OwnerTenant, 96<<10),
	managementPolicy("tenant_secret.revoke", http.MethodPost, ManagementBasePath+"/tenant-secrets/{secretID}/revoke", domain.CapabilityManageTenant, domain.OwnerTenant, 4<<10),
	managementPolicy("tenant_secret.grants.list", http.MethodGet, ManagementBasePath+"/tenant-secrets/{secretID}/use-grants", domain.CapabilityManageTenant, domain.OwnerTenant, 0),
	managementPolicy("tenant_secret.grant", http.MethodPost, ManagementBasePath+"/tenant-secrets/{secretID}/use-grants", domain.CapabilityManageTenant, domain.OwnerTenant, 4<<10),
	managementPolicy("tenant_secret.grant_revoke", http.MethodPost, ManagementBasePath+"/tenant-secrets/{secretID}/use-grants/{grantID}/revoke", domain.CapabilityManageTenant, domain.OwnerTenant, 4<<10),
}

func managementPolicy(
	id string,
	method string,
	path string,
	capability domain.Capability,
	ownerType domain.OwnerType,
	bodyLimit int64,
) EndpointPolicy {
	value := string(capability)
	separator := strings.LastIndexByte(value, '.')
	write := method == http.MethodPost
	rateLimit := readRequestsPerMinute
	if write {
		rateLimit = writeRequestsPerMinute
	}
	return EndpointPolicy{
		ID: id, Method: method, Path: path, Capability: capability, OwnerType: ownerType,
		AccessObject: value[:separator], AccessAction: value[separator+1:],
		BodyLimit: bodyLimit, JSONBody: bodyLimit > 0, Pagination: method == http.MethodGet, Write: write,
		IdempotencyRequired: write, Reauthorization: write,
		CredentialMode: CredentialModeBearerOnly, CSRFMode: CSRFModeBearerOnly,
		RateLimitScope:    domain.ManagementRateLimitScopeTenantUserEndpoint,
		RateLimitRequests: rateLimit, RateLimitWindowSeconds: 60,
	}
}

func EndpointPolicies() []EndpointPolicy {
	return slices.Clone(managementEndpointPolicies)
}

func validateEndpointPolicies(values []EndpointPolicy) error {
	if len(values) == 0 {
		return errors.New("management endpoint policies are required")
	}
	ids, routes := map[string]struct{}{}, map[string]struct{}{}
	for _, value := range values {
		key := value.Method + " " + value.Path
		if !validIdentifier(value.ID) || value.Capability != domain.CapabilityManageOwn && value.Capability != domain.CapabilityManageTenant ||
			value.OwnerType != domain.OwnerUser && value.OwnerType != domain.OwnerTenant ||
			value.OwnerType == domain.OwnerUser && value.Capability != domain.CapabilityManageOwn ||
			value.OwnerType == domain.OwnerTenant && value.Capability != domain.CapabilityManageTenant ||
			value.AccessObject == "" || value.AccessAction != "manage" ||
			value.Method != http.MethodGet && value.Method != http.MethodPost || !strings.HasPrefix(value.Path, ManagementBasePath+"/") ||
			value.CredentialMode != CredentialModeBearerOnly || value.CSRFMode != CSRFModeBearerOnly ||
			(domain.ManagementRateLimitRequest{
				TenantID: "tenant-policy-validation", UserID: "user-policy-validation", EndpointPolicy: value.ID,
				Scope: value.RateLimitScope, MaximumRequests: value.RateLimitRequests, WindowSeconds: value.RateLimitWindowSeconds,
			}).Validate() != nil {
			return errors.New("management endpoint policy is invalid")
		}
		if _, duplicate := ids[value.ID]; duplicate {
			return errors.New("management endpoint policy ID is duplicated")
		}
		if _, duplicate := routes[key]; duplicate {
			return errors.New("management endpoint route is duplicated")
		}
		ids[value.ID], routes[key] = struct{}{}, struct{}{}
		if value.Write != (value.Method == http.MethodPost) || value.Write != value.IdempotencyRequired ||
			value.Write != value.Reauthorization || value.JSONBody != (value.BodyLimit > 0) {
			return errors.New("management endpoint write policy is incomplete")
		}
		if value.Pagination != (value.Method == http.MethodGet) {
			return errors.New("management endpoint pagination policy is incomplete")
		}
	}
	return nil
}
