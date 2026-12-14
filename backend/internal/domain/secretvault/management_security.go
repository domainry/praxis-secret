package secretvault

import (
	"regexp"
	"time"
)

const ManagementSecurityEventRejected = "secret.management.request_rejected"

var hexDigestPattern = regexp.MustCompile(`^[0-9a-f]{64}$`)

type HexDigest string

func (value HexDigest) IsValid() bool {
	return hexDigestPattern.MatchString(string(value))
}

type RequestMethod string

const (
	RequestMethodGet     RequestMethod = "GET"
	RequestMethodPost    RequestMethod = "POST"
	RequestMethodHead    RequestMethod = "HEAD"
	RequestMethodOptions RequestMethod = "OPTIONS"
)

func ParseRequestMethod(value string) (RequestMethod, error) {
	method := RequestMethod(value)
	if !method.IsValid() {
		return "", ErrInvalid
	}
	return method, nil
}

func (method RequestMethod) IsValid() bool {
	switch method {
	case RequestMethodGet, RequestMethodPost, RequestMethodHead, RequestMethodOptions:
		return true
	default:
		return false
	}
}

func (method RequestMethod) Validate() error {
	if !method.IsValid() {
		return ErrInvalid
	}
	return nil
}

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

func (reason ManagementSecurityReason) IsValid() bool {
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

type ManagementSecurityEvent struct {
	EventID               string
	Event                 string
	TenantID              string
	UserID                string
	AuthorizationRevision string
	EndpointPolicy        string
	Method                RequestMethod
	Reason                ManagementSecurityReason
	OriginDigest          string
	OccurredAt            time.Time
}

func (event ManagementSecurityEvent) HasValidEnvelope() bool {
	return HexDigest(event.EventID).IsValid() &&
		event.Event == ManagementSecurityEventRejected &&
		!event.OccurredAt.IsZero()
}

func (event ManagementSecurityEvent) HasValidPolicy() bool {
	return Identifier(event.EndpointPolicy).IsValid() &&
		event.Reason.IsValid() &&
		event.Method.IsValid()
}

func (event ManagementSecurityEvent) HasValidOriginDigest() bool {
	return event.OriginDigest == "" || HexDigest(event.OriginDigest).IsValid()
}

func (event ManagementSecurityEvent) IsAnonymous() bool {
	return event.TenantID == "" && event.UserID == "" && event.AuthorizationRevision == ""
}

func (event ManagementSecurityEvent) IsAuthenticated() bool {
	return Identifier(event.TenantID).IsValid() &&
		Identifier(event.UserID).IsValid() &&
		Identifier(event.AuthorizationRevision).IsValid()
}

func (event ManagementSecurityEvent) Validate() error {
	if !event.HasValidEnvelope() || !event.HasValidPolicy() || !event.HasValidOriginDigest() {
		return ErrInvalid
	}
	if !event.IsAnonymous() && !event.IsAuthenticated() {
		return ErrInvalid
	}
	return nil
}
