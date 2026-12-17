package secretvault

import (
	"github.com/domainry/domainry-orm/query"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
	handlers "github.com/domainry/praxis-secret/internal/handlers/secretvault"
)

func buildListQuery(renderer query.Renderer, scope handlers.ListQuery) (string, []any, error) {
	predicates := []query.Predicate{
		query.Equal("tenant_id", scope.TenantID),
		query.Equal("owner_tenant_id", scope.TenantID),
		query.Equal("owner_type", string(scope.OwnerType)),
		query.Equal("owner_user_id", scope.OwnerUserID),
	}
	if !scope.AfterCreatedAt.IsZero() {
		createdAt := scope.AfterCreatedAt.UTC().UnixMilli()
		predicates = append(predicates, query.Or(
			query.LessThan("created_at_ms", createdAt),
			query.And(
				query.Equal("created_at_ms", createdAt),
				query.GreaterThan("secret_id", scope.AfterSecretID),
			),
		))
	}
	return query.NewSelectBuilder(renderer, secretTable).
		Columns(metadataColumns...).
		Where(query.And(predicates...)).
		OrderBy(query.Descending("created_at_ms"), query.Ascending("secret_id")).
		Limit(scope.Limit).
		Build()
}

func buildMetadataQuery(renderer query.Renderer, tenantID, secretID string) (string, []any, error) {
	return query.NewSelectBuilder(renderer, secretTable).
		Columns(metadataColumns...).
		Where(query.And(query.Equal("tenant_id", tenantID), query.Equal("secret_id", secretID))).
		Build()
}

func buildRotateQuery(
	renderer query.Renderer,
	metadata domain.Metadata,
	reference ValueStoreReference,
	expectedVersion int64,
) (string, []any, error) {
	return query.NewUpdateBuilder(renderer, secretTable).
		Set("version", metadata.Version).
		Set("key_version", metadata.KeyVersion).
		Set("value_store_backend", reference.Backend).
		Set("value_store_reference", reference.Locator).
		Set("updated_at_ms", metadata.UpdatedAt.UnixMilli()).
		Set("last_rotated_at_ms", metadata.LastRotatedAt.UnixMilli()).
		Where(query.And(
			query.Equal("tenant_id", metadata.TenantID),
			query.Equal("secret_id", metadata.SecretID),
			query.Equal("version", expectedVersion),
			query.Equal("status", string(domain.StatusActive)),
		)).
		Build()
}

func buildRevokeQuery(renderer query.Renderer, metadata domain.Metadata, expectedVersion int64) (string, []any, error) {
	return query.NewUpdateBuilder(renderer, secretTable).
		Set("status", string(domain.StatusRevoked)).
		Set("version", metadata.Version).
		Set("updated_at_ms", metadata.UpdatedAt.UnixMilli()).
		Where(query.And(
			query.Equal("tenant_id", metadata.TenantID),
			query.Equal("secret_id", metadata.SecretID),
			query.Equal("version", expectedVersion),
			query.Equal("status", string(domain.StatusActive)),
		)).
		Build()
}

func buildDeactivateGrantsQuery(renderer query.Renderer, metadata domain.Metadata) (string, []any, error) {
	return query.NewUpdateBuilder(renderer, useGrantTable).
		Set("active", false).
		SetExpression("revision", query.Add(query.Column("revision"), query.Value(int64(1)))).
		Set("revoked_at_ms", metadata.UpdatedAt.UnixMilli()).
		Set("updated_at_ms", metadata.UpdatedAt.UnixMilli()).
		Where(query.And(
			query.Equal("tenant_id", metadata.TenantID),
			query.Equal("secret_id", metadata.SecretID),
			query.Equal("revoked_at_ms", int64(0)),
		)).
		Build()
}

func buildUseGrantQuery(renderer query.Renderer, scope domain.UseScope) *query.SelectBuilder {
	return query.NewSelectBuilder(renderer, useGrantTable).
		Columns(
			"grant_id", "tenant_id", "secret_id", "owner_type", "owner_tenant_id", "owner_user_id", "secret_version",
			"application_key", "audience", "route_key", "route_revision", "connection_key", "connection_revision", "purpose", "authorization_revision", "active",
			"issued_at_ms", "expires_at_ms",
		).
		Where(query.And(
			query.Equal("grant_id", scope.GrantID),
			query.Equal("tenant_id", scope.TenantID),
			query.Equal("secret_id", scope.SecretID),
			query.Equal("application_key", scope.ApplicationKey),
			query.Equal("audience", scope.Audience),
			query.Equal("route_key", scope.RouteKey),
			query.Equal("route_revision", scope.RouteRevision),
			query.Equal("connection_key", scope.ConnectionKey),
			query.Equal("connection_revision", scope.ConnectionRevision),
			query.Equal("purpose", scope.Purpose),
			query.Equal("authorization_revision", scope.AuthorizationRevision),
			query.Equal("active", true),
			query.Equal("revoked_at_ms", int64(0)),
			query.LessThanOrEqual("issued_at_ms", scope.EvaluatedAt.UTC().UnixMilli()),
			query.GreaterThan("expires_at_ms", scope.EvaluatedAt.UTC().UnixMilli()),
		))
}

func buildPendingUseGrantQuery(renderer query.Renderer, scope domain.UseScope) *query.SelectBuilder {
	return query.NewSelectBuilder(renderer, useGrantTable).
		Columns(
			"grant_id", "tenant_id", "secret_id", "revision", "owner_type", "owner_tenant_id", "owner_user_id", "secret_version",
			"application_key", "audience", "route_key", "route_revision", "connection_key", "connection_revision", "purpose", "issued_at_ms", "expires_at_ms",
		).
		Where(query.And(
			query.Equal("grant_id", scope.GrantID),
			query.Equal("tenant_id", scope.TenantID),
			query.Equal("secret_id", scope.SecretID),
			query.Equal("application_key", scope.ApplicationKey),
			query.Equal("audience", scope.Audience),
			query.Equal("route_key", scope.RouteKey),
			query.Equal("route_revision", scope.RouteRevision),
			query.Equal("connection_key", scope.ConnectionKey),
			query.Equal("connection_revision", scope.ConnectionRevision),
			query.Equal("purpose", scope.Purpose),
			query.Equal("authorization_revision", ""),
			query.Equal("active", false),
			query.Equal("revoked_at_ms", int64(0)),
			query.LessThanOrEqual("issued_at_ms", scope.EvaluatedAt.UTC().UnixMilli()),
			query.GreaterThan("expires_at_ms", scope.EvaluatedAt.UTC().UnixMilli()),
		))
}

func buildActivateUseGrantQuery(renderer query.Renderer, scope domain.UseScope) (string, []any, error) {
	return query.NewUpdateBuilder(renderer, useGrantTable).
		Set("authorization_revision", scope.AuthorizationRevision).
		Set("active", true).
		SetExpression("revision", query.Add(query.Column("revision"), query.Value(int64(1)))).
		Set("updated_at_ms", scope.EvaluatedAt.UTC().UnixMilli()).
		Where(query.And(
			query.Equal("tenant_id", scope.TenantID),
			query.Equal("grant_id", scope.GrantID),
			query.Equal("secret_id", scope.SecretID),
			query.Equal("application_key", scope.ApplicationKey),
			query.Equal("audience", scope.Audience),
			query.Equal("route_key", scope.RouteKey),
			query.Equal("route_revision", scope.RouteRevision),
			query.Equal("connection_key", scope.ConnectionKey),
			query.Equal("connection_revision", scope.ConnectionRevision),
			query.Equal("purpose", scope.Purpose),
			query.Equal("authorization_revision", ""),
			query.Equal("active", false),
			query.Equal("revoked_at_ms", int64(0)),
			query.Equal("revision", int64(1)),
			query.GreaterThan("expires_at_ms", scope.EvaluatedAt.UTC().UnixMilli()),
		)).
		Build()
}

func buildManagedUseGrantQuery(renderer query.Renderer, tenantID, secretID, grantID string) *query.SelectBuilder {
	return query.NewSelectBuilder(renderer, useGrantTable).
		Columns(
			"grant_id", "tenant_id", "secret_id", "revision", "owner_type", "owner_tenant_id", "owner_user_id", "secret_version",
			"application_key", "audience", "route_key", "route_revision", "connection_key", "connection_revision", "purpose",
			"authorization_revision", "active", "issued_at_ms", "expires_at_ms", "revoked_at_ms", "auto_renew", "renewal_failed",
		).
		Where(query.And(
			query.Equal("tenant_id", tenantID),
			query.Equal("secret_id", secretID),
			query.Equal("grant_id", grantID),
		))
}

func buildListUseGrantsQuery(renderer query.Renderer, scope handlers.UseGrantListQuery) (string, []any, error) {
	predicates := []query.Predicate{
		query.Equal("tenant_id", scope.TenantID),
		query.Equal("secret_id", scope.SecretID),
		query.Equal("owner_type", string(scope.Owner.Type)),
		query.Equal("owner_tenant_id", scope.Owner.TenantID),
		query.Equal("owner_user_id", scope.Owner.UserID),
	}
	if !scope.AfterIssuedAt.IsZero() {
		issuedAt := scope.AfterIssuedAt.UTC().UnixMilli()
		predicates = append(predicates, query.Or(
			query.LessThan("issued_at_ms", issuedAt),
			query.And(
				query.Equal("issued_at_ms", issuedAt),
				query.GreaterThan("grant_id", scope.AfterGrantID),
			),
		))
	}
	return query.NewSelectBuilder(renderer, useGrantTable).
		Columns(
			"grant_id", "tenant_id", "secret_id", "revision", "owner_type", "owner_tenant_id", "owner_user_id", "secret_version",
			"application_key", "audience", "route_key", "route_revision", "connection_key", "connection_revision", "purpose",
			"authorization_revision", "active", "issued_at_ms", "expires_at_ms", "revoked_at_ms", "auto_renew", "renewal_failed",
		).
		Where(query.And(predicates...)).
		OrderBy(query.Descending("issued_at_ms"), query.Ascending("grant_id")).
		Limit(scope.Limit).
		Build()
}

func buildRevokeUseGrantQuery(
	renderer query.Renderer,
	grant domain.ManagedUseGrant,
	revocation domain.UseGrantRevocation,
) (string, []any, error) {
	return query.NewUpdateBuilder(renderer, useGrantTable).
		Set("active", false).
		Set("revision", revocation.Revision).
		Set("revoked_at_ms", revocation.RevokedAt.UTC().UnixMilli()).
		Set("updated_at_ms", revocation.RevokedAt.UTC().UnixMilli()).
		Where(query.And(
			query.Equal("tenant_id", grant.TenantID),
			query.Equal("secret_id", grant.SecretID),
			query.Equal("grant_id", grant.GrantID),
			query.Equal("revision", revocation.Revision-1),
			query.Equal("secret_version", grant.SecretVersion),
			query.Equal("application_key", grant.ApplicationKey),
			query.Equal("audience", grant.Audience),
			query.Equal("route_key", grant.RouteKey),
			query.Equal("route_revision", grant.RouteRevision),
			query.Equal("connection_key", grant.ConnectionKey),
			query.Equal("connection_revision", grant.ConnectionRevision),
			query.Equal("purpose", grant.Purpose),
			query.Equal("authorization_revision", grant.AuthorizationRevision),
			query.Equal("active", grant.Active),
			query.Equal("revoked_at_ms", int64(0)),
		)).
		Build()
}

func buildActiveStoredMetadataQuery(renderer query.Renderer, tenantID, secretID string) *query.SelectBuilder {
	return query.NewSelectBuilder(renderer, secretTable).
		Columns(storedMetadataColumns...).
		Where(query.And(
			query.Equal("tenant_id", tenantID),
			query.Equal("secret_id", secretID),
			query.Equal("status", string(domain.StatusActive)),
		))
}
