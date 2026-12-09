package secretvault

import "time"

const ManagementSecurityEventRejected = "secret.management.request_rejected"

type ManagementSecurityReason string

const (
	ManagementRejectOriginRequired             ManagementSecurityReason = "origin_required"
	ManagementRejectOriginAmbiguous            ManagementSecurityReason = "origin_ambiguous"
	ManagementRejectCORS                       ManagementSecurityReason = "cors_denied"
	ManagementRejectPreflightInvalid           ManagementSecurityReason = "preflight_invalid"
	ManagementRejectPreflightRoute             ManagementSecurityReason = "preflight_route_denied"
	ManagementRejectPreflightHeaders           ManagementSecurityReason = "preflight_headers_denied"
	ManagementRejectRequestTarget              ManagementSecurityReason = "request_target_invalid"
	ManagementRejectAuthorizationHeader        ManagementSecurityReason = "authorization_header_invalid"
	ManagementRejectIdentityHeader             ManagementSecurityReason = "identity_header_forbidden"
	ManagementRejectIdempotencyKey             ManagementSecurityReason = "idempotency_key_invalid"
	ManagementRejectIdempotencyKeyForbidden    ManagementSecurityReason = "idempotency_key_forbidden"
	ManagementRejectContentContract            ManagementSecurityReason = "content_contract_invalid"
	ManagementRejectBodyForbidden              ManagementSecurityReason = "body_forbidden"
	ManagementRejectPrincipalMissing           ManagementSecurityReason = "principal_missing"
	ManagementRejectPasswordChangeRequired     ManagementSecurityReason = "password_change_required"
	ManagementRejectAuthorizationDenied        ManagementSecurityReason = "authorization_denied"
	ManagementRejectRateLimitPrincipalMissing  ManagementSecurityReason = "rate_limit_principal_missing"
	ManagementRejectRateLimitUnavailable       ManagementSecurityReason = "rate_limit_unavailable"
	ManagementRejectRateLimited                ManagementSecurityReason = "rate_limited"
	ManagementRejectReauthorizationUnavailable ManagementSecurityReason = "reauthorization_unavailable"
	ManagementRejectReauthorizationFailed      ManagementSecurityReason = "reauthorization_failed"
	ManagementRejectReauthorizationDenied      ManagementSecurityReason = "reauthorization_denied"
	ManagementRejectReauthorizationInvalid     ManagementSecurityReason = "reauthorization_invalid"
	ManagementRejectAuthentication             ManagementSecurityReason = "authentication_failed"
	ManagementRejectAuthenticationForbidden    ManagementSecurityReason = "authentication_forbidden"
	ManagementRejectAuthenticationUnavailable  ManagementSecurityReason = "authentication_unavailable"
	ManagementRejectRequestBody                ManagementSecurityReason = "request_body_invalid"
	ManagementRejectPagination                 ManagementSecurityReason = "pagination_invalid"
	ManagementRejectTextField                  ManagementSecurityReason = "text_field_invalid"
	ManagementRejectSecretValue                ManagementSecurityReason = "secret_value_invalid"
	ManagementRejectSecretRotation             ManagementSecurityReason = "secret_rotation_invalid"
	ManagementRejectSecretRevocation           ManagementSecurityReason = "secret_revocation_invalid"
	ManagementRejectUseGrant                   ManagementSecurityReason = "use_grant_invalid"
	ManagementRejectUseGrantRevocation         ManagementSecurityReason = "use_grant_revocation_invalid"
	ManagementRejectBusinessForbidden          ManagementSecurityReason = "business_forbidden"
	ManagementRejectBusinessNotFound           ManagementSecurityReason = "business_not_found"
	ManagementRejectBusinessConflict           ManagementSecurityReason = "business_conflict"
	ManagementRejectBusinessInvalid            ManagementSecurityReason = "business_invalid"
	ManagementRejectDependencyUnavailable      ManagementSecurityReason = "dependency_unavailable"
)

type ManagementSecurityEvent struct {
	EventID               string
	Event                 string
	TenantID              string
	UserID                string
	AuthorizationRevision string
	EndpointPolicy        string
	Method                string
	Reason                ManagementSecurityReason
	OriginDigest          string
	OccurredAt            time.Time
}

func (event ManagementSecurityEvent) Validate() error {
	if !validHexDigest(event.EventID) || event.Event != ManagementSecurityEventRejected ||
		!identifierPattern.MatchString(event.EndpointPolicy) || !validManagementSecurityReason(event.Reason) ||
		!validManagementMethod(event.Method) || event.OriginDigest != "" && !validHexDigest(event.OriginDigest) || event.OccurredAt.IsZero() {
		return ErrInvalid
	}
	if event.TenantID == "" {
		if event.UserID != "" || event.AuthorizationRevision != "" {
			return ErrInvalid
		}
		return nil
	}
	if !identifierPattern.MatchString(event.TenantID) || !identifierPattern.MatchString(event.UserID) ||
		!identifierPattern.MatchString(event.AuthorizationRevision) {
		return ErrInvalid
	}
	return nil
}

func validManagementSecurityReason(reason ManagementSecurityReason) bool {
	switch reason {
	case ManagementRejectOriginRequired,
		ManagementRejectOriginAmbiguous,
		ManagementRejectCORS,
		ManagementRejectPreflightInvalid,
		ManagementRejectPreflightRoute,
		ManagementRejectPreflightHeaders,
		ManagementRejectRequestTarget,
		ManagementRejectAuthorizationHeader,
		ManagementRejectIdentityHeader,
		ManagementRejectIdempotencyKey,
		ManagementRejectIdempotencyKeyForbidden,
		ManagementRejectContentContract,
		ManagementRejectBodyForbidden,
		ManagementRejectPrincipalMissing,
		ManagementRejectPasswordChangeRequired,
		ManagementRejectAuthorizationDenied,
		ManagementRejectRateLimitPrincipalMissing,
		ManagementRejectRateLimitUnavailable,
		ManagementRejectRateLimited,
		ManagementRejectReauthorizationUnavailable,
		ManagementRejectReauthorizationFailed,
		ManagementRejectReauthorizationDenied,
		ManagementRejectReauthorizationInvalid,
		ManagementRejectAuthentication,
		ManagementRejectAuthenticationForbidden,
		ManagementRejectAuthenticationUnavailable,
		ManagementRejectRequestBody,
		ManagementRejectPagination,
		ManagementRejectTextField,
		ManagementRejectSecretValue,
		ManagementRejectSecretRotation,
		ManagementRejectSecretRevocation,
		ManagementRejectUseGrant,
		ManagementRejectUseGrantRevocation,
		ManagementRejectBusinessForbidden,
		ManagementRejectBusinessNotFound,
		ManagementRejectBusinessConflict,
		ManagementRejectBusinessInvalid,
		ManagementRejectDependencyUnavailable:
		return true
	default:
		return false
	}
}

func validHexDigest(value string) bool {
	if len(value) != 64 {
		return false
	}
	for _, character := range value {
		if character < '0' || character > '9' && character < 'a' || character > 'f' {
			return false
		}
	}
	return true
}

func validManagementMethod(value string) bool {
	switch value {
	case "GET", "POST", "HEAD", "OPTIONS":
		return true
	default:
		return false
	}
}
