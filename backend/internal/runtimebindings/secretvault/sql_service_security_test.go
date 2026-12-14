package secretvault

import (
	"reflect"
	"strings"
	"testing"
	"time"

	ormdialect "github.com/domainry/domainry-orm/dialect"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
)

func TestSQLServiceSecurityAuditStoresOnlyLowSensitivityFields(t *testing.T) {
	_, repository := newSQLiteService(t)
	event := validServiceSecurityEvent()
	if err := repository.RecordServiceSecurityEvent(t.Context(), event); err != nil {
		t.Fatal(err)
	}
	if err := repository.RecordServiceSecurityEvent(t.Context(), event); err != nil {
		t.Fatalf("idempotent event replay failed: %v", err)
	}
	var count int
	if err := repository.database.QueryRowContext(
		t.Context(),
		"SELECT COUNT(*) FROM praxis_secret_service_security_events WHERE tenant_id = ? AND event_id = ?",
		event.TenantID,
		event.EventID,
	).Scan(&count); err != nil {
		t.Fatal(err)
	}
	if count != 1 {
		t.Fatalf("event count=%d", count)
	}
	assertSQLiteColumnsExclude(t, repository, serviceSecurityTable, []string{
		"token", "credential", "secret_value", "prompt", "output", "request_body", "response_body", "cookie", "ip", "email",
		"secret_id", "grant_id", "route_key", "connection_key", "origin",
	})
}

func TestServiceSecurityInsertBindsCompleteLowSensitivityEventAcrossDialects(t *testing.T) {
	event := validServiceSecurityEvent()
	expected := []any{
		event.EventID, event.Event, event.TenantID, event.ApplicationKey, event.AuthorizationRevision,
		event.EndpointPolicy, string(event.Method), string(event.Reason), event.OccurredAt.UnixMilli(),
	}
	for _, fixture := range []struct {
		name        string
		dialect     string
		schema      string
		placeholder string
	}{
		{name: "sqlite", dialect: "sqlite", placeholder: "?"},
		{name: "postgres", dialect: "postgres", schema: "secret", placeholder: "$1"},
		{name: "mysql", dialect: "mysql", placeholder: "?"},
	} {
		t.Run(fixture.name, func(t *testing.T) {
			renderer, err := ormdialect.ParseRenderer(fixture.dialect, fixture.schema, "")
			if err != nil {
				t.Fatal(err)
			}
			statement, arguments, err := buildServiceSecurityEventInsert(renderer, event)
			if err != nil {
				t.Fatal(err)
			}
			if !reflect.DeepEqual(arguments, expected) {
				t.Fatalf("arguments=%#v expected=%#v", arguments, expected)
			}
			for _, required := range []string{
				serviceSecurityTable, fixture.placeholder, "tenant_id", "application_key", "authorization_revision",
				"endpoint_policy", "reason", "occurred_at_ms",
			} {
				if !strings.Contains(statement, required) {
					t.Fatalf("statement missing %q: %s", required, statement)
				}
			}
			for _, value := range []string{"tenant-a", domain.GatewayApplication, "revision-a"} {
				if strings.Contains(statement, value) {
					t.Fatalf("statement interpolated %q: %s", value, statement)
				}
			}
		})
	}
}

func validServiceSecurityEvent() domain.ServiceSecurityEvent {
	return domain.ServiceSecurityEvent{
		EventID: "event_a", Event: domain.ServiceSecurityEventRejected,
		TenantID: "tenant-a", ApplicationKey: domain.GatewayApplication, AuthorizationRevision: "revision-a",
		EndpointPolicy: domain.ServiceUseEndpointPolicy, Method: domain.ServiceUseMethod,
		Reason: domain.ServiceRejectGrantScope, OccurredAt: time.Unix(10, 0).UTC(),
	}
}
