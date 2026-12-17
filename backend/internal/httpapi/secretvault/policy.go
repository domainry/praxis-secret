package secretvault

import (
	"errors"
	"net/http"
	"strings"

	protocol "github.com/domainry/praxis-protocol/go/v9"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
)

const (
	ManagementBasePath     = "/api/secret-management/v1"
	readRequestsPerMinute  = int64(120)
	writeRequestsPerMinute = int64(30)
	managementMinimumACR   = "identity.authenticated"
)

type EndpointPolicy struct {
	protocol.ManagementEndpointSecurityPolicy
	Capability     domain.Capability
	OwnerType      domain.OwnerType
	RateLimitScope string
}

var managementEndpointPolicyTemplates = []EndpointPolicy{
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
	permission := string(capability)
	separator := strings.LastIndexByte(permission, '.')
	write := method == http.MethodPost
	protocolMethod := protocol.ManagementMethodGet
	kind := protocol.ManagementEndpointRead
	idempotency := protocol.ManagementIdempotencyNotApplicable
	rateLimit := readRequestsPerMinute
	allowedQueries := []string{"cursor", "limit"}
	body := protocol.ManagementBodyPolicy{DTOPolicyID: id + ".v1"}
	if write {
		protocolMethod = protocol.ManagementMethodPost
		kind = protocol.ManagementEndpointWrite
		idempotency = protocol.ManagementIdempotencyRequired
		rateLimit = writeRequestsPerMinute
		allowedQueries = []string{}
		contentType := "application/json"
		body = protocol.ManagementBodyPolicy{
			MaximumBytes: uint64(bodyLimit), ContentType: &contentType, StrictJSON: true,
			DTOPolicyID: id + ".v1", Fields: managementFields(id, uint64(bodyLimit)),
		}
	}
	return EndpointPolicy{
		ManagementEndpointSecurityPolicy: protocol.ManagementEndpointSecurityPolicy{
			ContractVersion: protocol.ManagementEndpointSecurityContractVersion,
			ID:              id, Kind: kind, Method: protocolMethod, PathPattern: path, Audience: domain.SecretAudience,
			ExactPermission:        protocol.ManagementPermission{Resource: permission[:separator], Action: permission[separator+1:]},
			Assurance:              protocol.ManagementAssurancePolicy{MinimumACR: managementMinimumACR, ReauthorizationRequired: write},
			CredentialMode:         protocol.ManagementCredentialBearerOnly,
			CORS:                   protocol.ManagementCORSPolicy{Mode: protocol.ManagementCORSExactOrigins, RequireOrigin: write},
			CSRF:                   protocol.ManagementCSRFNotApplicableBearerOnly,
			AllowedQueryParameters: allowedQueries, Body: body, Idempotency: idempotency,
			ExpectedVersionRequired: expectedVersionRequired(id),
			RateLimit:               protocol.ManagementRateLimitPolicy{MaximumRequests: uint64(rateLimit), WindowSeconds: 60},
			Audit:                   protocol.ManagementAuditPolicy{SuccessEvent: id + ".succeeded", RejectionEvent: "secret.management.rejected"},
		},
		Capability: capability, OwnerType: ownerType, RateLimitScope: domain.ManagementRateLimitScopeTenantUserEndpoint,
	}
}

func expectedVersionRequired(id string) bool {
	return strings.HasSuffix(id, ".rotate") || strings.HasSuffix(id, ".revoke") || strings.HasSuffix(id, ".grant_revoke")
}

func managementFields(id string, bodyLimit uint64) []protocol.ManagementFieldPolicy {
	field := func(pointer string, kind protocol.ManagementContentKind, minimum, maximum uint64) protocol.ManagementFieldPolicy {
		return protocol.ManagementFieldPolicy{
			JSONPointer: pointer, Kind: kind, Required: minimum > 0, MinimumBytes: minimum, MaximumBytes: maximum,
		}
	}
	switch {
	case id == "user_secret.create":
		return []protocol.ManagementFieldPolicy{
			field("/name", protocol.ManagementContentPlainText, 1, 160),
			field("/kind", protocol.ManagementContentOpaqueID, 1, 64),
			field("/secret_value", protocol.ManagementContentSecret, 1, bodyLimit),
		}
	case id == "tenant_secret.create":
		return []protocol.ManagementFieldPolicy{
			field("/name", protocol.ManagementContentPlainText, 1, 160),
			field("/kind", protocol.ManagementContentOpaqueID, 1, 64),
			field("/secret_value", protocol.ManagementContentSecret, 0, bodyLimit),
			field("/github_code", protocol.ManagementContentSecret, 0, 128),
			field("/github_verifier", protocol.ManagementContentSecret, 0, 43),
		}
	case strings.HasSuffix(id, ".rotate"):
		return []protocol.ManagementFieldPolicy{field("/secret_value", protocol.ManagementContentSecret, 1, bodyLimit), field("/renew_managed/*", protocol.ManagementContentOpaqueID, 0, 191)}
	case strings.HasSuffix(id, ".grant_revoke"), strings.HasSuffix(id, ".revoke"):
		return []protocol.ManagementFieldPolicy{field("/reason", protocol.ManagementContentPlainText, 1, 256)}
	case strings.HasSuffix(id, ".grant"):
		purpose := field("/purpose", protocol.ManagementContentEnum, 1, 64)
		purpose.AllowedValues = []string{domain.ModelDiscoveryPurpose, domain.GitDiscoveryPurpose, domain.GitRepositoryPurpose, domain.NativeModelPurpose}
		return []protocol.ManagementFieldPolicy{
			field("/route_key", protocol.ManagementContentOpaqueID, 1, 191),
			field("/route_revision", protocol.ManagementContentOpaqueID, 1, 191),
			field("/connection_key", protocol.ManagementContentOpaqueID, 1, 191),
			field("/connection_revision", protocol.ManagementContentOpaqueID, 1, 191),
			purpose,
		}
	default:
		return []protocol.ManagementFieldPolicy{}
	}
}

func buildEndpointPolicies(origins []string) ([]EndpointPolicy, error) {
	values := cloneEndpointPolicies(managementEndpointPolicyTemplates)
	securityPolicies := make([]protocol.ManagementEndpointSecurityPolicy, len(values))
	for index := range values {
		values[index].CORS.AllowedOrigins = append([]string(nil), origins...)
		securityPolicies[index] = values[index].ManagementEndpointSecurityPolicy
	}
	if err := (protocol.ManagementSecurityAPISchema{Policies: securityPolicies}).Validate(); err != nil {
		return nil, errors.New("secret management endpoint security policies are invalid")
	}
	if err := validateEndpointPolicies(values); err != nil {
		return nil, err
	}
	return values, nil
}

func validateEndpointPolicies(values []EndpointPolicy) error {
	if len(values) != len(managementEndpointPolicyTemplates) {
		return errors.New("secret management endpoint policies are incomplete")
	}
	for _, value := range values {
		permission := value.ExactPermission.Resource + "." + value.ExactPermission.Action
		if value.Capability != domain.CapabilityManageOwn && value.Capability != domain.CapabilityManageTenant ||
			value.OwnerType != domain.OwnerUser && value.OwnerType != domain.OwnerTenant ||
			value.OwnerType == domain.OwnerUser && value.Capability != domain.CapabilityManageOwn ||
			value.OwnerType == domain.OwnerTenant && value.Capability != domain.CapabilityManageTenant ||
			permission != string(value.Capability) || value.Audience != domain.SecretAudience ||
			(domain.ManagementRateLimitRequest{
				TenantID: "tenant-policy-validation", UserID: "user-policy-validation", EndpointPolicy: value.ID,
				Scope: value.RateLimitScope, MaximumRequests: int64(value.RateLimit.MaximumRequests),
				WindowSeconds: int64(value.RateLimit.WindowSeconds),
			}).Validate() != nil {
			return errors.New("secret management endpoint policy is invalid")
		}
	}
	return nil
}

func cloneEndpointPolicies(source []EndpointPolicy) []EndpointPolicy {
	result := make([]EndpointPolicy, len(source))
	for index, policy := range source {
		policy.CORS.AllowedOrigins = append([]string(nil), policy.CORS.AllowedOrigins...)
		policy.AllowedQueryParameters = append([]string(nil), policy.AllowedQueryParameters...)
		policy.Body.Fields = append([]protocol.ManagementFieldPolicy(nil), policy.Body.Fields...)
		for fieldIndex := range policy.Body.Fields {
			field := &policy.Body.Fields[fieldIndex]
			field.AllowedValues = append([]string(nil), field.AllowedValues...)
		}
		result[index] = policy
	}
	return result
}
