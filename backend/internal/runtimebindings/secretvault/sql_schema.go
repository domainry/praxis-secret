package secretvault

import (
	"context"
	"crypto/sha256"
	"database/sql"
	"encoding/hex"
	"errors"
	"strings"

	ormdialect "github.com/domainry/domainry-orm/dialect"
	ormdriver "github.com/domainry/domainry-orm/driver"
	"github.com/domainry/domainry-orm/schema"
)

const (
	secretTable              = "praxis_secrets"
	useGrantTable            = "praxis_secret_use_grants"
	receiptTable             = "praxis_secret_idempotency_receipts"
	auditTable               = "praxis_secret_audit_events"
	managementSecurityTable  = "praxis_secret_management_security_events"
	serviceSecurityTable     = "praxis_secret_service_security_events"
	managementRateLimitTable = "praxis_secret_management_rate_limit_buckets"
	migrationOwner           = "secret_vault"
	migrationVersion         = 1
	baselineName             = "baseline"
)

type MigrationRegistrar interface {
	ApplyOwnedMigration(context.Context, string, uint, string, string, func(context.Context) error) error
}

type SQLRepository struct {
	database *sql.DB
	profile  ormdriver.Profile
	renderer ormdialect.Renderer
	values   SecretValueStore
}

func NewSQLRepository(
	database *sql.DB,
	profile ormdriver.Profile,
	renderer ormdialect.Renderer,
	values SecretValueStore,
) (*SQLRepository, error) {
	if database == nil || profile == nil || renderer.Name() != profile.Name() || values == nil ||
		!valueStoreBackendPattern.MatchString(values.Backend()) {
		return nil, errors.New("Secret Vault SQL binding configuration is invalid")
	}
	return &SQLRepository{database: database, profile: profile, renderer: renderer, values: values}, nil
}

func (repository *SQLRepository) Prepare(ctx context.Context, migrations MigrationRegistrar) error {
	if repository == nil || migrations == nil {
		return errors.New("Secret Vault migration registrar is required")
	}
	statements, err := repository.baselineStatements()
	if err != nil {
		return err
	}
	digest := sha256.Sum256([]byte(strings.Join(statements, "\x00")))
	return migrations.ApplyOwnedMigration(
		ctx,
		migrationOwner,
		migrationVersion,
		baselineName,
		hex.EncodeToString(digest[:]),
		func(ctx context.Context) error {
			for _, statement := range statements {
				if _, err := repository.database.ExecContext(ctx, statement); err != nil {
					return err
				}
			}
			return nil
		},
	)
}

func (repository *SQLRepository) baselineStatements() ([]string, error) {
	tables := []*schema.TableBuilder{
		schema.NewTable(repository.renderer, secretTable).IfNotExists().Columns(
			schema.Column("tenant_id", schema.TextKey(191)).NotNull(),
			schema.Column("secret_id", schema.TextKey(191)).NotNull(),
			schema.Column("owner_type", schema.TextKey(32)).NotNull(),
			schema.Column("owner_tenant_id", schema.TextKey(191)).NotNull(),
			schema.Column("owner_user_id", schema.TextKey(191)).NotNull(),
			schema.Column("name", schema.TextKey(191)).NotNull(),
			schema.Column("kind", schema.TextKey(64)).NotNull(),
			schema.Column("status", schema.TextKey(32)).NotNull(),
			schema.Column("version", schema.BigInt()).NotNull(),
			schema.Column("key_version", schema.TextKey(191)).NotNull(),
			schema.Column("value_store_backend", schema.TextKey(64)).NotNull(),
			schema.Column("value_store_reference", schema.Text()).NotNull(),
			schema.Column("created_at_ms", schema.BigInt()).NotNull(),
			schema.Column("updated_at_ms", schema.BigInt()).NotNull(),
			schema.Column("last_rotated_at_ms", schema.BigInt()).NotNull(),
		).PrimaryKey("tenant_id", "secret_id").Unique("tenant_id", "owner_type", "owner_user_id", "name"),
		schema.NewTable(repository.renderer, useGrantTable).IfNotExists().Columns(
			schema.Column("auto_renew", schema.Boolean()).NotNull(), schema.Column("renewal_failed", schema.Boolean()).NotNull(),
			schema.Column("tenant_id", schema.TextKey(191)).NotNull(),
			schema.Column("grant_id", schema.TextKey(191)).NotNull(),
			schema.Column("secret_id", schema.TextKey(191)).NotNull(),
			schema.Column("revision", schema.BigInt()).NotNull(),
			schema.Column("owner_type", schema.TextKey(32)).NotNull(),
			schema.Column("owner_tenant_id", schema.TextKey(191)).NotNull(),
			schema.Column("owner_user_id", schema.TextKey(191)).NotNull(),
			schema.Column("secret_version", schema.BigInt()).NotNull(),
			schema.Column("application_key", schema.TextKey(191)).NotNull(),
			schema.Column("audience", schema.TextKey(191)).NotNull(),
			schema.Column("route_key", schema.TextKey(191)).NotNull(),
			schema.Column("route_revision", schema.TextKey(191)).NotNull(),
			schema.Column("connection_key", schema.TextKey(191)).NotNull(),
			schema.Column("connection_revision", schema.TextKey(191)).NotNull(),
			schema.Column("purpose", schema.TextKey(64)).NotNull(),
			schema.Column("authorization_revision", schema.TextKey(255)).NotNull(),
			schema.Column("active", schema.Boolean()).NotNull(),
			schema.Column("revoked_at_ms", schema.BigInt()).NotNull(),
			schema.Column("issued_at_ms", schema.BigInt()).NotNull(),
			schema.Column("expires_at_ms", schema.BigInt()).NotNull(),
			schema.Column("created_at_ms", schema.BigInt()).NotNull(),
			schema.Column("updated_at_ms", schema.BigInt()).NotNull(),
		).PrimaryKey("tenant_id", "grant_id"),
		schema.NewTable(repository.renderer, receiptTable).IfNotExists().Columns(
			schema.Column("tenant_id", schema.TextKey(191)).NotNull(),
			schema.Column("operation", schema.TextKey(64)).NotNull(),
			schema.Column("idempotency_key", schema.TextKey(191)).NotNull(),
			schema.Column("fingerprint", schema.TextKey(191)).NotNull(),
			schema.Column("response_json", schema.JSONText()).NotNull(),
			schema.Column("created_at_ms", schema.BigInt()).NotNull(),
		).PrimaryKey("tenant_id", "operation", "idempotency_key"),
		schema.NewTable(repository.renderer, auditTable).IfNotExists().Columns(
			schema.Column("event_id", schema.TextKey(191)).NotNull(),
			schema.Column("event", schema.TextKey(64)).NotNull(),
			schema.Column("principal_type", schema.TextKey(32)).NotNull(),
			schema.Column("tenant_id", schema.TextKey(191)).NotNull(),
			schema.Column("user_id", schema.TextKey(191)).NotNull(),
			schema.Column("runtime_id", schema.TextKey(191)).NotNull(),
			schema.Column("application_key", schema.TextKey(191)).NotNull(),
			schema.Column("audience", schema.TextKey(191)).NotNull(),
			schema.Column("authorization_revision", schema.TextKey(255)).NotNull(),
			schema.Column("secret_id", schema.TextKey(191)).NotNull(),
			schema.Column("secret_version", schema.BigInt()).NotNull(),
			schema.Column("grant_id", schema.TextKey(191)).NotNull(),
			schema.Column("route_key", schema.TextKey(191)).NotNull(),
			schema.Column("route_revision", schema.TextKey(191)).NotNull(),
			schema.Column("connection_key", schema.TextKey(191)).NotNull(),
			schema.Column("connection_revision", schema.TextKey(191)).NotNull(),
			schema.Column("purpose", schema.TextKey(64)).NotNull(),
			schema.Column("result", schema.TextKey(32)).NotNull(),
			schema.Column("occurred_at_ms", schema.BigInt()).NotNull(),
		).PrimaryKey("event_id"),
		schema.NewTable(repository.renderer, managementSecurityTable).IfNotExists().Columns(
			schema.Column("event_id", schema.TextKey(64)).NotNull(),
			schema.Column("event", schema.TextKey(64)).NotNull(),
			schema.Column("tenant_id", schema.TextKey(191)).NotNull(),
			schema.Column("user_id", schema.TextKey(191)).NotNull(),
			schema.Column("authorization_revision", schema.TextKey(255)).NotNull(),
			schema.Column("endpoint_policy", schema.TextKey(191)).NotNull(),
			schema.Column("method", schema.TextKey(16)).NotNull(),
			schema.Column("reason", schema.TextKey(191)).NotNull(),
			schema.Column("origin_digest", schema.TextKey(64)).NotNull(),
			schema.Column("occurred_at_ms", schema.BigInt()).NotNull(),
		).PrimaryKey("event_id"),
		schema.NewTable(repository.renderer, serviceSecurityTable).IfNotExists().Columns(
			schema.Column("event_id", schema.TextKey(191)).NotNull(),
			schema.Column("event", schema.TextKey(64)).NotNull(),
			schema.Column("tenant_id", schema.TextKey(191)).NotNull(),
			schema.Column("application_key", schema.TextKey(191)).NotNull(),
			schema.Column("authorization_revision", schema.TextKey(255)).NotNull(),
			schema.Column("endpoint_policy", schema.TextKey(191)).NotNull(),
			schema.Column("method", schema.TextKey(16)).NotNull(),
			schema.Column("reason", schema.TextKey(191)).NotNull(),
			schema.Column("occurred_at_ms", schema.BigInt()).NotNull(),
		).PrimaryKey("event_id"),
		schema.NewTable(repository.renderer, managementRateLimitTable).IfNotExists().Columns(
			schema.Column("tenant_id", schema.TextKey(191)).NotNull(),
			schema.Column("user_id", schema.TextKey(191)).NotNull(),
			schema.Column("endpoint_policy", schema.TextKey(191)).NotNull(),
			schema.Column("window_started_at_ms", schema.BigInt()).NotNull(),
			schema.Column("request_count", schema.BigInt()).NotNull(),
			schema.Column("revision", schema.BigInt()).NotNull(),
			schema.Column("updated_at_ms", schema.BigInt()).NotNull(),
		).PrimaryKey("tenant_id", "user_id", "endpoint_policy"),
	}
	statements := make([]string, 0, len(tables)+4)
	for _, table := range tables {
		statement, _, err := table.Build()
		if err != nil {
			return nil, err
		}
		statements = append(statements, statement)
	}
	indexes := []*schema.IndexBuilder{
		schema.NewIndex(repository.renderer, "idx_praxis_secrets_owner", secretTable).Columns("tenant_id", "owner_type", "owner_tenant_id", "owner_user_id", "updated_at_ms"),
		schema.NewIndex(repository.renderer, "idx_praxis_secret_audit_owner", auditTable).Columns("tenant_id", "secret_id", "occurred_at_ms"),
		schema.NewIndex(repository.renderer, "idx_praxis_secret_management_security_time", managementSecurityTable).Columns("occurred_at_ms"),
		schema.NewIndex(repository.renderer, "idx_praxis_secret_management_security_tenant", managementSecurityTable).Columns("tenant_id", "occurred_at_ms"),
		schema.NewIndex(repository.renderer, "idx_praxis_secret_service_security_time", serviceSecurityTable).Columns("occurred_at_ms"),
		schema.NewIndex(repository.renderer, "idx_praxis_secret_service_security_tenant", serviceSecurityTable).Columns("tenant_id", "occurred_at_ms"),
		schema.NewIndex(repository.renderer, "idx_praxis_secret_management_limit_updated", managementRateLimitTable).Columns("updated_at_ms"),
	}
	for _, index := range indexes {
		statement, _, err := repository.profile.ApplyCreateIndex(index).Build()
		if err != nil {
			return nil, err
		}
		statements = append(statements, statement)
	}
	return statements, nil
}
