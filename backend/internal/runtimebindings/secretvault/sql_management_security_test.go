package secretvault

import (
	"context"
	"reflect"
	"strings"
	"sync"
	"testing"
	"time"

	ormdialect "github.com/domainry/domainry-orm/dialect"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
)

func TestSQLManagementSecurityAuditStoresOnlyLowSensitivityFields(t *testing.T) {
	_, repository := newSQLiteService(t)
	event := domain.ManagementSecurityEvent{
		EventID: strings.Repeat("a", 64), Event: domain.ManagementSecurityEventRejected,
		TenantID: "tenant-a", UserID: "user-a", AuthorizationRevision: "revision-a",
		EndpointPolicy: "tenant_secret.create", Method: "POST", Reason: domain.ManagementRejectCORS,
		OriginDigest: strings.Repeat("b", 64), OccurredAt: time.Unix(10, 0).UTC(),
	}
	if err := repository.RecordManagementSecurityEvent(t.Context(), event); err != nil {
		t.Fatal(err)
	}
	if err := repository.RecordManagementSecurityEvent(t.Context(), event); err != nil {
		t.Fatalf("idempotent event replay failed: %v", err)
	}
	var count int
	if err := repository.database.QueryRowContext(t.Context(),
		"SELECT COUNT(*) FROM praxis_secret_management_security_events WHERE tenant_id = ? AND event_id = ?", event.TenantID, event.EventID,
	).Scan(&count); err != nil {
		t.Fatal(err)
	}
	if count != 1 {
		t.Fatalf("event count = %d", count)
	}
	assertSQLiteColumnsExclude(t, repository, managementSecurityTable, []string{
		"token", "credential", "secret_value", "prompt", "output", "request_body", "response_body", "cookie", "ip", "email",
	})
}

func TestManagementSecurityInsertBindsCompleteLowSensitivityEventAcrossDialects(t *testing.T) {
	event := domain.ManagementSecurityEvent{
		EventID: strings.Repeat("a", 64), Event: domain.ManagementSecurityEventRejected,
		TenantID: "tenant-a", UserID: "user-a", AuthorizationRevision: "revision-a",
		EndpointPolicy: "tenant_secret.create", Method: "POST", Reason: domain.ManagementRejectBusinessConflict,
		OriginDigest: strings.Repeat("b", 64), OccurredAt: time.Unix(10, 0).UTC(),
	}
	expected := []any{
		event.EventID, event.Event, event.TenantID, event.UserID, event.AuthorizationRevision,
		event.EndpointPolicy, string(event.Method), string(event.Reason), event.OriginDigest, event.OccurredAt.UnixMilli(),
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
			statement, arguments, err := buildManagementSecurityEventInsert(renderer, event)
			if err != nil {
				t.Fatal(err)
			}
			if !reflect.DeepEqual(arguments, expected) {
				t.Fatalf("arguments=%#v expected=%#v", arguments, expected)
			}
			assertQueryShape(
				t, statement, fixture.placeholder,
				managementSecurityTable, "tenant_id", "user_id", "authorization_revision", "endpoint_policy", "reason", "origin_digest", "occurred_at_ms",
			)
			for _, value := range []string{"tenant-a", "user-a", "revision-a", strings.Repeat("b", 64)} {
				if strings.Contains(statement, value) {
					t.Fatalf("statement interpolated %q: %s", value, statement)
				}
			}
		})
	}
}

func TestPostgresManagementRateLimiterScopesAndSerializesRequests(t *testing.T) {
	_, repository := newPostgresGrantService(t)
	request := validManagementRateLimitRequest("tenant-a", "user-a", "tenant_secret.create")
	request.MaximumRequests = 2
	for attempt := 0; attempt < 2; attempt++ {
		decision, err := repository.AllowManagementRequest(t.Context(), request)
		if err != nil || !decision.Allowed {
			t.Fatalf("allowed attempt %d decision=%#v error=%v", attempt, decision, err)
		}
	}
	decision, err := repository.AllowManagementRequest(t.Context(), request)
	if err != nil || decision.Allowed || decision.RetryAfter <= 0 || decision.RetryAfter > time.Minute {
		t.Fatalf("limited decision=%#v error=%v", decision, err)
	}
	for _, independent := range []domain.ManagementRateLimitRequest{
		validManagementRateLimitRequest("tenant-b", "user-a", "tenant_secret.create"),
		validManagementRateLimitRequest("tenant-a", "user-b", "tenant_secret.create"),
		validManagementRateLimitRequest("tenant-a", "user-a", "tenant_secret.rotate"),
	} {
		independent.MaximumRequests = 1
		if decision, err := repository.AllowManagementRequest(t.Context(), independent); err != nil || !decision.Allowed {
			t.Fatalf("independent scope %#v decision=%#v error=%v", independent, decision, err)
		}
	}

	concurrent := validManagementRateLimitRequest("tenant-c", "user-c", "user_secret.rotate")
	concurrent.MaximumRequests = 3
	const contenders = 20
	results := make(chan struct {
		decision domain.ManagementRateLimitDecision
		err      error
	}, contenders)
	var wait sync.WaitGroup
	for index := 0; index < contenders; index++ {
		wait.Add(1)
		go func() {
			defer wait.Done()
			value, allowErr := repository.AllowManagementRequest(context.Background(), concurrent)
			results <- struct {
				decision domain.ManagementRateLimitDecision
				err      error
			}{decision: value, err: allowErr}
		}()
	}
	wait.Wait()
	close(results)
	allowed, limited := 0, 0
	for result := range results {
		if result.err != nil {
			t.Fatalf("concurrent rate limit error=%v", result.err)
		}
		if result.decision.Allowed {
			allowed++
		} else {
			limited++
		}
	}
	if allowed != 3 || limited != contenders-3 {
		t.Fatalf("allowed=%d limited=%d", allowed, limited)
	}
	var sensitive int
	if err := repository.database.QueryRowContext(t.Context(), `SELECT count(*) FROM information_schema.columns
        WHERE table_schema = current_schema() AND table_name = $1 AND column_name ~ '(token|secret|credential|body|origin|cookie|ip|email)'`, managementRateLimitTable).Scan(&sensitive); err != nil || sensitive != 0 {
		t.Fatalf("sensitive columns=%d err=%v", sensitive, err)
	}
}

func TestManagementRateLimitQueriesBindCompleteScopeAcrossDialects(t *testing.T) {
	request := validManagementRateLimitRequest("tenant-a", "user-a", "tenant_secret.create")
	now := time.Date(2026, time.December, 8, 0, 0, 10, 0, time.UTC)
	for _, fixture := range []struct {
		name        string
		dialect     string
		placeholder string
	}{
		{name: "sqlite", dialect: "sqlite", placeholder: "?"},
		{name: "postgres", dialect: "postgres", placeholder: "$1"},
		{name: "mysql", dialect: "mysql", placeholder: "?"},
	} {
		t.Run(fixture.name, func(t *testing.T) {
			renderer, err := ormdialect.ParseRenderer(fixture.dialect, "", "")
			if err != nil {
				t.Fatal(err)
			}
			selectStatement, selectArguments, err := buildManagementRateLimitBucketSelect(renderer, request)
			if err != nil {
				t.Fatal(err)
			}
			normalizedSelect := strings.NewReplacer("`", "", "\"", "").Replace(selectStatement)
			for _, predicate := range []string{"tenant_id = ", "user_id = ", "endpoint_policy = "} {
				if !strings.Contains(normalizedSelect, predicate) {
					t.Fatalf("select missing %q: %s", predicate, selectStatement)
				}
			}
			if !strings.Contains(normalizedSelect, "tenant_id = "+fixture.placeholder) ||
				strings.Contains(selectStatement, request.TenantID) || strings.Contains(selectStatement, request.UserID) ||
				strings.Contains(selectStatement, request.EndpointPolicy) ||
				!reflect.DeepEqual(selectArguments, []any{request.TenantID, request.UserID, request.EndpointPolicy}) {
				t.Fatalf("select=%s arguments=%#v", selectStatement, selectArguments)
			}
			updateStatement, updateArguments, err := buildManagementRateLimitBucketAdvance(renderer, request, 7, now.Truncate(time.Minute), 8, now)
			if err != nil {
				t.Fatal(err)
			}
			for _, value := range []string{request.TenantID, request.UserID, request.EndpointPolicy} {
				if strings.Contains(updateStatement, value) {
					t.Fatalf("update embeds scope value %q: %s", value, updateStatement)
				}
			}
			wantArguments := []any{now.Truncate(time.Minute).UnixMilli(), int64(8), int64(8), now.UnixMilli(), request.TenantID, request.UserID, request.EndpointPolicy, int64(7)}
			if !reflect.DeepEqual(updateArguments, wantArguments) {
				t.Fatalf("update=%s arguments=%#v", updateStatement, updateArguments)
			}
		})
	}
}

func validManagementRateLimitRequest(tenantID, userID, endpoint string) domain.ManagementRateLimitRequest {
	return domain.ManagementRateLimitRequest{
		TenantID: tenantID, UserID: userID, EndpointPolicy: endpoint,
		Scope: domain.ManagementRateLimitScopeTenantUserEndpoint, MaximumRequests: 100, WindowSeconds: 60,
	}
}

func assertSQLiteColumnsExclude(t *testing.T, repository *SQLRepository, table string, forbidden []string) {
	t.Helper()
	rows, err := repository.database.QueryContext(t.Context(), "PRAGMA table_info("+table+")")
	if err != nil {
		t.Fatal(err)
	}
	defer rows.Close()
	for rows.Next() {
		var ordinal, notNull, primaryKey int
		var name, kind string
		var defaultValue any
		if err := rows.Scan(&ordinal, &name, &kind, &notNull, &defaultValue, &primaryKey); err != nil {
			t.Fatal(err)
		}
		for _, fragment := range forbidden {
			if strings.Contains(strings.ToLower(name), fragment) {
				t.Fatalf("%s contains forbidden column %q", table, name)
			}
		}
	}
	if err := rows.Err(); err != nil {
		t.Fatal(err)
	}
}
