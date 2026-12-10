package secretvault

import (
	"reflect"
	"strings"
	"testing"
	"time"

	ormdialect "github.com/domainry/domainry-orm/dialect"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
	handlers "github.com/domainry/praxis-secret/internal/handlers/secretvault"
)

func TestScopedQueryContractsBuildForEverySupportedDialect(t *testing.T) {
	tests := []struct {
		name        string
		dialect     string
		schema      string
		placeholder string
	}{
		{name: "sqlite", dialect: "sqlite", placeholder: "?"},
		{name: "postgres", dialect: "postgres", schema: "secret", placeholder: "$1"},
		{name: "mysql", dialect: "mysql", placeholder: "?"},
	}
	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			renderer, err := ormdialect.ParseRenderer(test.dialect, test.schema, "")
			if err != nil {
				t.Fatal(err)
			}
			list, listArguments, err := buildListQuery(renderer, handlers.ListQuery{
				TenantID: "tenant-a", OwnerType: domain.OwnerUser, OwnerUserID: "user-a", Limit: 51,
			})
			if err != nil {
				t.Fatal(err)
			}
			assertScopedQuery(t, list, listArguments, test.placeholder, []any{"tenant-a", "tenant-a", string(domain.OwnerUser), "user-a", 51},
				"tenant_id", "owner_tenant_id", "owner_type", "owner_user_id")

			tenantOwned, tenantOwnedArguments, err := buildListQuery(renderer, handlers.ListQuery{
				TenantID: "tenant-a", OwnerType: domain.OwnerTenant, Limit: 51,
			})
			if err != nil {
				t.Fatal(err)
			}
			assertScopedQuery(t, tenantOwned, tenantOwnedArguments, test.placeholder, []any{"tenant-a", "tenant-a", string(domain.OwnerTenant), "", 51},
				"tenant_id", "owner_tenant_id", "owner_type", "owner_user_id")

			cursorTime := time.Date(2026, 12, 8, 16, 30, 0, 0, time.UTC)
			paged, pagedArguments, err := buildListQuery(renderer, handlers.ListQuery{
				TenantID: "tenant-a", OwnerType: domain.OwnerUser, OwnerUserID: "user-a",
				AfterCreatedAt: cursorTime, AfterSecretID: "secret-cursor", Limit: 51,
			})
			if err != nil {
				t.Fatal(err)
			}
			assertScopedQuery(t, paged, pagedArguments, test.placeholder, []any{
				"tenant-a", "tenant-a", string(domain.OwnerUser), "user-a",
				cursorTime.UnixMilli(), cursorTime.UnixMilli(), "secret-cursor", 51,
			}, "tenant_id", "owner_tenant_id", "owner_type", "owner_user_id", "created_at_ms", "secret_id")

			metadataStatement, metadataArguments, err := buildMetadataQuery(renderer, "tenant-a", "secret-a")
			if err != nil {
				t.Fatal(err)
			}
			assertScopedQuery(t, metadataStatement, metadataArguments, test.placeholder, []any{"tenant-a", "secret-a"}, "tenant_id", "secret_id")

			now := time.Date(2026, 12, 8, 17, 0, 0, 0, time.UTC)
			metadata := domain.Metadata{
				TenantID: "tenant-a", SecretID: "secret-a", Status: domain.StatusActive,
				Version: 2, KeyVersion: "kek-a", UpdatedAt: now, LastRotatedAt: now,
			}
			reference := ValueStoreReference{Backend: EncryptedDatabaseBackend, Locator: "value-a", KeyVersion: "kek-a"}
			rotate, rotateArguments, err := buildRotateQuery(renderer, metadata, reference, 1)
			if err != nil {
				t.Fatal(err)
			}
			assertSuffix(t, rotateArguments, []any{"tenant-a", "secret-a", int64(1), string(domain.StatusActive)})
			assertQueryShape(t, rotate, test.placeholder, "tenant_id", "secret_id", "version", "status")

			revoked := metadata
			revoked.Status = domain.StatusRevoked
			revoke, revokeArguments, err := buildRevokeQuery(renderer, revoked, 1)
			if err != nil {
				t.Fatal(err)
			}
			assertSuffix(t, revokeArguments, []any{"tenant-a", "secret-a", int64(1), string(domain.StatusActive)})
			assertQueryShape(t, revoke, test.placeholder, "tenant_id", "secret_id", "version", "status")

			deactivate, deactivateArguments, err := buildDeactivateGrantsQuery(renderer, revoked)
			if err != nil {
				t.Fatal(err)
			}
			assertSuffix(t, deactivateArguments, []any{"tenant-a", "secret-a", int64(0)})
			assertQueryShape(t, deactivate, test.placeholder, "tenant_id", "secret_id", "active", "revoked_at_ms")

			scope := domain.UseScope{
				GrantID: "grant-a", TenantID: "tenant-a", UserID: "user-a", RuntimeID: "runtime-a", WorkspaceID: "workspace-a",
				SecretID: "secret-a", ApplicationKey: domain.GatewayApplication,
				Audience: domain.SecretAudience, RouteKey: "route-a", RouteRevision: "route-revision-a", ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a", Purpose: domain.NativeModelPurpose,
				AuthorizationRevision: "revision-a", EvaluatedAt: now,
			}
			use, useArguments, err := buildUseGrantQuery(renderer, scope).Build()
			if err != nil {
				t.Fatal(err)
			}
			assertScopedQuery(t, use, useArguments, test.placeholder, []any{
				"grant-a", "tenant-a", "secret-a", domain.GatewayApplication, domain.SecretAudience, "route-a", "route-revision-a", "connection-a",
				"connection-revision-a", domain.NativeModelPurpose, "revision-a", true, int64(0), now.UnixMilli(), now.UnixMilli(),
			}, "grant_id", "tenant_id", "secret_id", "application_key", "audience", "route_key", "route_revision", "connection_key", "connection_revision", "purpose",
				"authorization_revision", "active", "revoked_at_ms", "issued_at_ms", "expires_at_ms")

			pending, pendingArguments, err := buildPendingUseGrantQuery(renderer, scope).Build()
			if err != nil {
				t.Fatal(err)
			}
			assertScopedQuery(t, pending, pendingArguments, test.placeholder, []any{
				"grant-a", "tenant-a", "secret-a", domain.GatewayApplication, domain.SecretAudience, "route-a", "route-revision-a", "connection-a",
				"connection-revision-a", domain.NativeModelPurpose, "", false, int64(0), now.UnixMilli(), now.UnixMilli(),
			}, "grant_id", "tenant_id", "secret_id", "application_key", "audience", "route_key", "route_revision", "connection_key", "connection_revision", "purpose",
				"authorization_revision", "active", "revoked_at_ms", "issued_at_ms", "expires_at_ms")

			activate, activateArguments, err := buildActivateUseGrantQuery(renderer, scope)
			if err != nil {
				t.Fatal(err)
			}
			assertScopedQuery(t, activate, activateArguments, test.placeholder, []any{
				"revision-a", true, int64(1), now.UnixMilli(), "tenant-a", "grant-a", "secret-a", domain.GatewayApplication,
				domain.SecretAudience, "route-a", "route-revision-a", "connection-a", "connection-revision-a", domain.NativeModelPurpose, "", false, int64(0), int64(1), now.UnixMilli(),
			}, "authorization_revision", "active", "updated_at_ms", "tenant_id", "grant_id", "secret_id", "application_key",
				"audience", "route_key", "route_revision", "connection_key", "connection_revision", "purpose", "revoked_at_ms", "revision", "expires_at_ms")

			managed, managedArguments, err := buildManagedUseGrantQuery(renderer, "tenant-a", "secret-a", "grant-a").Build()
			if err != nil {
				t.Fatal(err)
			}
			assertScopedQuery(t, managed, managedArguments, test.placeholder, []any{"tenant-a", "secret-a", "grant-a"},
				"tenant_id", "secret_id", "grant_id")

			grantCursor := now.Add(-time.Minute)
			listedGrants, listedGrantArguments, err := buildListUseGrantsQuery(renderer, handlers.UseGrantListQuery{
				TenantID: "tenant-a", SecretID: "secret-a",
				Owner:         domain.Owner{Type: domain.OwnerUser, TenantID: "tenant-a", UserID: "user-a"},
				AfterIssuedAt: grantCursor, AfterGrantID: "grant-a", Limit: 51,
			})
			if err != nil {
				t.Fatal(err)
			}
			assertScopedQuery(t, listedGrants, listedGrantArguments, test.placeholder, []any{
				"tenant-a", "secret-a", string(domain.OwnerUser), "tenant-a", "user-a",
				grantCursor.UnixMilli(), grantCursor.UnixMilli(), "grant-a", 51,
			}, "tenant_id", "secret_id", "owner_type", "owner_tenant_id", "owner_user_id", "issued_at_ms", "grant_id")

			managedGrant := domain.ManagedUseGrant{
				GrantID: "grant-a", Revision: 1, TenantID: "tenant-a", SecretID: "secret-a",
				Owner: domain.Owner{Type: domain.OwnerUser, TenantID: "tenant-a", UserID: "user-a"}, SecretVersion: 2,
				ApplicationKey: domain.GatewayApplication, Audience: domain.SecretAudience,
				RouteKey: "route-a", RouteRevision: "route-revision-a",
				ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a", Purpose: domain.NativeModelPurpose,
				IssuedAt: now.Add(-time.Minute), ExpiresAt: now.Add(time.Hour),
			}
			revocation := domain.UseGrantRevocation{TenantID: "tenant-a", SecretID: "secret-a", GrantID: "grant-a", Revision: 2, RevokedAt: now}
			revokeGrant, revokeGrantArguments, err := buildRevokeUseGrantQuery(renderer, managedGrant, revocation)
			if err != nil {
				t.Fatal(err)
			}
			assertScopedQuery(t, revokeGrant, revokeGrantArguments, test.placeholder, []any{
				false, int64(2), now.UnixMilli(), now.UnixMilli(), "tenant-a", "secret-a", "grant-a", int64(1), int64(2),
				domain.GatewayApplication, domain.SecretAudience, "route-a", "route-revision-a", "connection-a",
				"connection-revision-a", domain.NativeModelPurpose, "", false, int64(0),
			}, "active", "revision", "revoked_at_ms", "updated_at_ms", "tenant_id", "secret_id", "grant_id", "secret_version",
				"application_key", "audience", "route_key", "route_revision", "connection_key", "connection_revision", "purpose", "authorization_revision")

			active, activeArguments, err := buildActiveStoredMetadataQuery(renderer, "tenant-a", "secret-a").Build()
			if err != nil {
				t.Fatal(err)
			}
			assertScopedQuery(t, active, activeArguments, test.placeholder,
				[]any{"tenant-a", "secret-a", string(domain.StatusActive)}, "tenant_id", "secret_id", "status")
		})
	}
}

func TestOwnerScopeValidationRejectsCrossOwnerEnumeration(t *testing.T) {
	tests := []struct {
		name  string
		scope handlers.ListQuery
		valid bool
	}{
		{name: "user private", scope: handlers.ListQuery{TenantID: "tenant-a", OwnerType: domain.OwnerUser, OwnerUserID: "user-a", Limit: 51}, valid: true},
		{name: "tenant owned", scope: handlers.ListQuery{TenantID: "tenant-a", OwnerType: domain.OwnerTenant, Limit: 51}, valid: true},
		{name: "user without identity", scope: handlers.ListQuery{TenantID: "tenant-a", OwnerType: domain.OwnerUser, Limit: 51}, valid: false},
		{name: "tenant with user identity", scope: handlers.ListQuery{TenantID: "tenant-a", OwnerType: domain.OwnerTenant, OwnerUserID: "user-a", Limit: 51}, valid: false},
		{name: "unknown owner", scope: handlers.ListQuery{TenantID: "tenant-a", OwnerType: "all", Limit: 51}, valid: false},
		{name: "missing limit", scope: handlers.ListQuery{TenantID: "tenant-a", OwnerType: domain.OwnerTenant}, valid: false},
		{name: "partial cursor", scope: handlers.ListQuery{TenantID: "tenant-a", OwnerType: domain.OwnerTenant, AfterSecretID: "secret-a", Limit: 51}, valid: false},
	}
	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			if validOwnerScope(test.scope) != test.valid {
				t.Fatalf("scope=%+v valid=%t", test.scope, test.valid)
			}
		})
	}
}

func assertScopedQuery(t *testing.T, statement string, arguments []any, placeholder string, expected []any, columns ...string) {
	t.Helper()
	if !reflect.DeepEqual(arguments, expected) {
		t.Fatalf("arguments=%#v expected=%#v statement=%s", arguments, expected, statement)
	}
	assertQueryShape(t, statement, placeholder, columns...)
	for _, value := range []string{"tenant-a", "secret-a", "route-a", "connection-a", "connection-revision-a"} {
		if strings.Contains(statement, value) {
			t.Fatalf("query interpolated scoped value %q: %s", value, statement)
		}
	}
}

func assertSuffix(t *testing.T, actual, expected []any) {
	t.Helper()
	if len(actual) < len(expected) || !reflect.DeepEqual(actual[len(actual)-len(expected):], expected) {
		t.Fatalf("arguments=%#v expected suffix=%#v", actual, expected)
	}
}

func assertQueryShape(t *testing.T, statement, placeholder string, columns ...string) {
	t.Helper()
	if !strings.Contains(statement, placeholder) {
		t.Fatalf("query does not use expected placeholder %q: %s", placeholder, statement)
	}
	for _, column := range columns {
		if !strings.Contains(statement, column) {
			t.Fatalf("query missing scoped column %s: %s", column, statement)
		}
	}
}
