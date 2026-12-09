package secretvault

import (
	"testing"
	"time"
)

func TestServiceSecurityEventAcceptsAnonymousOrCompleteVerifiedAttribution(t *testing.T) {
	now := time.Unix(10, 0).UTC()
	base := ServiceSecurityEvent{
		EventID: "event_a", Event: ServiceSecurityEventRejected,
		EndpointPolicy: ServiceUseEndpointPolicy, Method: ServiceUseMethod,
		Reason: ServiceRejectAuthentication, OccurredAt: now,
	}
	if err := base.Validate(); err != nil {
		t.Fatalf("anonymous event rejected: %v", err)
	}
	authenticated := base
	authenticated.TenantID = "tenant-a"
	authenticated.ApplicationKey = GatewayApplication
	authenticated.AuthorizationRevision = "revision-a"
	if err := authenticated.Validate(); err != nil {
		t.Fatalf("authenticated event rejected: %v", err)
	}
	for name, mutate := range map[string]func(*ServiceSecurityEvent){
		"application without tenant": func(event *ServiceSecurityEvent) { event.ApplicationKey = GatewayApplication },
		"revision without tenant":    func(event *ServiceSecurityEvent) { event.AuthorizationRevision = "revision-a" },
		"tenant without application": func(event *ServiceSecurityEvent) { event.TenantID = "tenant-a" },
		"unknown reason":             func(event *ServiceSecurityEvent) { event.Reason = "raw_provider_error" },
		"attacker reason":            func(event *ServiceSecurityEvent) { event.Reason = "token:value" },
		"wrong endpoint":             func(event *ServiceSecurityEvent) { event.EndpointPolicy = "secret.manage" },
		"wrong method":               func(event *ServiceSecurityEvent) { event.Method = "GET" },
	} {
		t.Run(name, func(t *testing.T) {
			candidate := base
			mutate(&candidate)
			if err := candidate.Validate(); err == nil {
				t.Fatalf("invalid event accepted: %#v", candidate)
			}
		})
	}
}
