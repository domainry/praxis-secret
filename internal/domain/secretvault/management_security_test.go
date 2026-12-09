package secretvault

import (
	"strings"
	"testing"
	"time"
)

func TestManagementSecurityEventAcceptsOnlyClosedReasonsAndCompleteAttribution(t *testing.T) {
	base := ManagementSecurityEvent{
		EventID: strings.Repeat("a", 64), Event: ManagementSecurityEventRejected,
		EndpointPolicy: "user_secret.create", Method: "POST",
		Reason: ManagementRejectRequestBody, OccurredAt: time.Unix(10, 0).UTC(),
	}
	if err := base.Validate(); err != nil {
		t.Fatalf("anonymous event rejected: %v", err)
	}
	authenticated := base
	authenticated.TenantID = "tenant-a"
	authenticated.UserID = "user-a"
	authenticated.AuthorizationRevision = "revision-a"
	if err := authenticated.Validate(); err != nil {
		t.Fatalf("authenticated event rejected: %v", err)
	}
	for name, mutate := range map[string]func(*ManagementSecurityEvent){
		"user without tenant": func(event *ManagementSecurityEvent) { event.UserID = "user-a" },
		"revision without tenant": func(event *ManagementSecurityEvent) {
			event.AuthorizationRevision = "revision-a"
		},
		"tenant without user": func(event *ManagementSecurityEvent) { event.TenantID = "tenant-a" },
		"unknown reason":      func(event *ManagementSecurityEvent) { event.Reason = "raw_database_error" },
		"attacker reason":     func(event *ManagementSecurityEvent) { event.Reason = "token:value" },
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
