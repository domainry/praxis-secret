package secretvault

import "time"

const (
	ServiceSecurityEventRejected = "secret.service.request_rejected"
	ServiceUseEndpointPolicy     = "secret.use"
	ServiceUseMethod             = "POST"
)

type ServiceSecurityReason string

const (
	ServiceRejectRequestShape          ServiceSecurityReason = "request_shape_invalid"
	ServiceRejectAuthorization         ServiceSecurityReason = "authorization_invalid"
	ServiceRejectAuthentication        ServiceSecurityReason = "authentication_failed"
	ServiceRejectPrincipalScope        ServiceSecurityReason = "principal_scope_denied"
	ServiceRejectRequestBody           ServiceSecurityReason = "request_body_invalid"
	ServiceRejectGrantScope            ServiceSecurityReason = "grant_scope_denied"
	ServiceRejectSecretNotFound        ServiceSecurityReason = "secret_not_found"
	ServiceRejectGrantStateConflict    ServiceSecurityReason = "grant_state_conflict"
	ServiceRejectDependencyUnavailable ServiceSecurityReason = "dependency_unavailable"
)

type ServiceSecurityEvent struct {
	EventID               string
	Event                 string
	TenantID              string
	ApplicationKey        string
	AuthorizationRevision string
	EndpointPolicy        string
	Method                string
	Reason                ServiceSecurityReason
	OccurredAt            time.Time
}

func (event ServiceSecurityEvent) Validate() error {
	if !identifierPattern.MatchString(event.EventID) || event.Event != ServiceSecurityEventRejected ||
		event.EndpointPolicy != ServiceUseEndpointPolicy || event.Method != ServiceUseMethod ||
		!validServiceSecurityReason(event.Reason) || event.OccurredAt.IsZero() {
		return ErrInvalid
	}
	if event.TenantID == "" {
		if event.ApplicationKey != "" || event.AuthorizationRevision != "" {
			return ErrInvalid
		}
		return nil
	}
	if !identifierPattern.MatchString(event.TenantID) || !identifierPattern.MatchString(event.ApplicationKey) ||
		!identifierPattern.MatchString(event.AuthorizationRevision) {
		return ErrInvalid
	}
	return nil
}

func validServiceSecurityReason(reason ServiceSecurityReason) bool {
	switch reason {
	case ServiceRejectRequestShape,
		ServiceRejectAuthorization,
		ServiceRejectAuthentication,
		ServiceRejectPrincipalScope,
		ServiceRejectRequestBody,
		ServiceRejectGrantScope,
		ServiceRejectSecretNotFound,
		ServiceRejectGrantStateConflict,
		ServiceRejectDependencyUnavailable:
		return true
	default:
		return false
	}
}
