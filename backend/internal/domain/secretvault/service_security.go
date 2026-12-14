package secretvault

import "time"

const (
	ServiceSecurityEventRejected = "secret.service.request_rejected"
	ServiceUseEndpointPolicy     = "secret.use"
	ServiceUseMethod             = RequestMethodPost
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

func (reason ServiceSecurityReason) IsValid() bool {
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

type ServiceSecurityEvent struct {
	EventID               string
	Event                 string
	TenantID              string
	ApplicationKey        string
	AuthorizationRevision string
	EndpointPolicy        string
	Method                RequestMethod
	Reason                ServiceSecurityReason
	OccurredAt            time.Time
}

func (event ServiceSecurityEvent) HasValidEnvelope() bool {
	return Identifier(event.EventID).IsValid() &&
		event.Event == ServiceSecurityEventRejected &&
		!event.OccurredAt.IsZero()
}

func (event ServiceSecurityEvent) HasValidPolicy() bool {
	return event.EndpointPolicy == ServiceUseEndpointPolicy &&
		event.Method == ServiceUseMethod &&
		event.Reason.IsValid()
}

func (event ServiceSecurityEvent) IsAnonymous() bool {
	return event.TenantID == "" && event.ApplicationKey == "" && event.AuthorizationRevision == ""
}

func (event ServiceSecurityEvent) IsAuthenticated() bool {
	return Identifier(event.TenantID).IsValid() &&
		Identifier(event.ApplicationKey).IsValid() &&
		Identifier(event.AuthorizationRevision).IsValid()
}

func (event ServiceSecurityEvent) Validate() error {
	if !event.HasValidEnvelope() || !event.HasValidPolicy() {
		return ErrInvalid
	}
	if !event.IsAnonymous() && !event.IsAuthenticated() {
		return ErrInvalid
	}
	return nil
}
