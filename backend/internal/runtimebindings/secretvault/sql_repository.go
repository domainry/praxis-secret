package secretvault

import (
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"math"
	"strings"
	"time"

	ormdriver "github.com/domainry/domainry-orm/driver"
	"github.com/domainry/domainry-orm/query"
	"github.com/domainry/domainry-orm/sqlhost"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
	handlers "github.com/domainry/praxis-secret/internal/handlers/secretvault"
)

var metadataColumns = []string{
	"tenant_id", "secret_id", "owner_type", "owner_tenant_id", "owner_user_id", "name", "kind", "status", "version", "key_version",
	"created_at_ms", "updated_at_ms", "last_rotated_at_ms",
}

var storedMetadataColumns = []string{
	"tenant_id", "secret_id", "owner_type", "owner_tenant_id", "owner_user_id", "name", "kind", "status", "version", "key_version",
	"created_at_ms", "updated_at_ms", "last_rotated_at_ms", "value_store_backend", "value_store_reference",
}

type storedMetadata struct {
	Metadata  domain.Metadata
	Reference ValueStoreReference
}

func (repository *SQLRepository) List(ctx context.Context, scope handlers.ListQuery) ([]domain.Metadata, error) {
	if repository == nil || strings.TrimSpace(scope.TenantID) == "" || !validOwnerScope(scope) {
		return nil, domain.ErrForbidden
	}
	statement, arguments, err := buildListQuery(repository.renderer, scope)
	if err != nil {
		return nil, err
	}
	rows, err := repository.database.QueryContext(ctx, statement, arguments...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	items := make([]domain.Metadata, 0)
	for rows.Next() {
		metadata, err := scanMetadata(rows)
		if err != nil {
			return nil, err
		}
		items = append(items, metadata)
	}
	return items, rows.Err()
}

func validOwnerScope(scope handlers.ListQuery) bool {
	if scope.Limit < 1 || scope.Limit > handlers.MaximumMetadataPageSize+1 ||
		scope.AfterCreatedAt.IsZero() != (scope.AfterSecretID == "") ||
		!scope.AfterCreatedAt.IsZero() && (scope.AfterCreatedAt.Nanosecond()%int(time.Millisecond) != 0 || !domain.ValidIdentifier(scope.AfterSecretID)) {
		return false
	}
	switch scope.OwnerType {
	case domain.OwnerUser:
		return strings.TrimSpace(scope.OwnerUserID) != ""
	case domain.OwnerTenant:
		return scope.OwnerUserID == ""
	default:
		return false
	}
}

func (repository *SQLRepository) Metadata(ctx context.Context, tenantID, secretID string) (domain.Metadata, error) {
	statement, arguments, err := buildMetadataQuery(repository.renderer, tenantID, secretID)
	if err != nil {
		return domain.Metadata{}, err
	}
	metadata, err := scanMetadata(repository.database.QueryRowContext(ctx, statement, arguments...))
	if errors.Is(err, sql.ErrNoRows) {
		return domain.Metadata{}, domain.ErrNotFound
	}
	return metadata, err
}

func (repository *SQLRepository) Create(
	ctx context.Context,
	record domain.Record,
	mutation handlers.Mutation,
) (result domain.Metadata, replay bool, err error) {
	if record.Validate() != nil || validateMutation(mutation, record.Metadata) != nil {
		return domain.Metadata{}, false, domain.ErrInvalid
	}
	transaction, err := repository.profile.BeginWrite(ctx, repository.database)
	if err != nil {
		return domain.Metadata{}, false, err
	}
	defer transaction.Rollback(ctx)
	if replay, found, err := receipt[domain.Metadata](ctx, transaction, repository.renderer, record.Metadata.TenantID, mutation); err != nil || found {
		return replay, found, err
	}
	key := valueKey(record.Metadata, mutation.Fingerprint)
	reference, storedEnvelope, cleanupRequired, err := repository.storeValue(ctx, transaction, key, record.Envelope)
	retained := false
	defer func() {
		if retained || !cleanupRequired {
			return
		}
		if cleanupErr := repository.cleanupStoredValue(ctx, key, reference); err == nil && cleanupErr != nil {
			err = cleanupErr
		}
	}()
	if err == nil {
		record.Envelope = storedEnvelope
		record.Metadata.KeyVersion = storedEnvelope.KeyVersion
	}
	if err != nil || record.Validate() != nil || reference.Validate() != nil || reference.Backend != repository.values.Backend() ||
		reference.KeyVersion != record.Envelope.KeyVersion {
		if err == nil {
			err = domain.ErrInvalid
		}
		return domain.Metadata{}, false, err
	}
	statement, arguments, err := query.NewInsertBuilder(repository.renderer, secretTable).
		Columns(storedMetadataColumns...).
		Values(
			record.Metadata.TenantID, record.Metadata.SecretID, string(record.Metadata.Owner.Type), record.Metadata.Owner.TenantID, record.Metadata.Owner.UserID,
			record.Metadata.Name, record.Metadata.Kind, string(record.Metadata.Status), record.Metadata.Version, record.Metadata.KeyVersion,
			record.Metadata.CreatedAt.UnixMilli(), record.Metadata.UpdatedAt.UnixMilli(), record.Metadata.LastRotatedAt.UnixMilli(),
			reference.Backend, reference.Locator,
		).
		Build()
	if err != nil {
		return domain.Metadata{}, false, err
	}
	if _, err := transaction.ExecContext(ctx, statement, arguments...); err != nil {
		return domain.Metadata{}, false, repository.classify(err)
	}
	if err := insertAudit(ctx, transaction, repository.renderer, mutation.Audit); err != nil {
		return domain.Metadata{}, false, err
	}
	if err := saveReceipt(ctx, transaction, repository.renderer, record.Metadata.TenantID, mutation, record.Metadata); err != nil {
		return domain.Metadata{}, false, repository.classify(err)
	}
	if commitErr := transaction.Commit(ctx); commitErr != nil {
		_ = transaction.Rollback(context.WithoutCancel(ctx))
		switch repository.confirmExternalMutation(ctx, record.Metadata, reference, mutation) {
		case externalMutationCommitted:
			retained = true
			return record.Metadata, false, nil
		case externalMutationUnknown:
			retained = true
		}
		return domain.Metadata{}, false, commitErr
	}
	retained = true
	return record.Metadata, false, nil
}

func (repository *SQLRepository) Rotate(
	ctx context.Context,
	record domain.Record,
	expectedVersion int64,
	mutation handlers.Mutation,
) (result domain.Metadata, replay bool, err error) {
	if record.Validate() != nil || expectedVersion < 1 || record.Metadata.Version != expectedVersion+1 ||
		validateMutation(mutation, record.Metadata) != nil {
		return domain.Metadata{}, false, domain.ErrInvalid
	}
	transaction, err := repository.profile.BeginWrite(ctx, repository.database)
	if err != nil {
		return domain.Metadata{}, false, err
	}
	defer transaction.Rollback(ctx)
	if replay, found, err := receipt[domain.Metadata](ctx, transaction, repository.renderer, record.Metadata.TenantID, mutation); err != nil || found {
		return replay, found, err
	}
	key := valueKey(record.Metadata, mutation.Fingerprint)
	reference, storedEnvelope, cleanupRequired, err := repository.storeValue(ctx, transaction, key, record.Envelope)
	retained := false
	defer func() {
		if retained || !cleanupRequired {
			return
		}
		if cleanupErr := repository.cleanupStoredValue(ctx, key, reference); err == nil && cleanupErr != nil {
			err = cleanupErr
		}
	}()
	if err == nil {
		record.Envelope = storedEnvelope
		record.Metadata.KeyVersion = storedEnvelope.KeyVersion
	}
	if err != nil || record.Validate() != nil || reference.Validate() != nil || reference.Backend != repository.values.Backend() ||
		reference.KeyVersion != record.Envelope.KeyVersion {
		if err == nil {
			err = domain.ErrInvalid
		}
		return domain.Metadata{}, false, err
	}
	statement, arguments, err := buildRotateQuery(repository.renderer, record.Metadata, reference, expectedVersion)
	if err != nil {
		return domain.Metadata{}, false, err
	}
	execution, err := transaction.ExecContext(ctx, statement, arguments...)
	if err != nil {
		return domain.Metadata{}, false, repository.classify(err)
	}
	changed, err := execution.RowsAffected()
	if err != nil || changed != 1 {
		return domain.Metadata{}, false, domain.ErrConflict
	}
	// Only explicitly reviewed tenant-managed grants can follow a rotation.
	// Keep the activation revision, caller, purpose, expiry and scope unchanged.
	if len(mutation.RenewManaged) > 0 {
		m := record.Metadata
		if m.Owner.Type != domain.OwnerTenant {
			return domain.Metadata{}, false, domain.ErrForbidden
		}
		ids := make([]any, len(mutation.RenewManaged))
		for i, id := range mutation.RenewManaged {
			ids[i] = id
		}
		stmt, args, err := query.NewUpdateBuilder(repository.renderer, useGrantTable).
			Set("secret_version", m.Version).Set("updated_at_ms", m.UpdatedAt.UnixMilli()).
			Where(query.And(query.Equal("tenant_id", m.TenantID), query.Equal("secret_id", m.SecretID),
				query.Equal("owner_type", string(m.Owner.Type)), query.Equal("owner_tenant_id", m.TenantID), query.Equal("owner_user_id", ""),
				query.Equal("secret_version", expectedVersion), query.Equal("auto_renew", true), query.Equal("revoked_at_ms", int64(0)),
				query.In("grant_id", ids...))).Build()
		if err != nil {
			return domain.Metadata{}, false, err
		}
		updated, err := transaction.ExecContext(ctx, stmt, args...)
		if err != nil {
			return domain.Metadata{}, false, repository.classify(err)
		}
		if count, e := updated.RowsAffected(); e != nil || count != int64(len(ids)) {
			return domain.Metadata{}, false, domain.ErrConflict
		}
	}
	if err := insertAudit(ctx, transaction, repository.renderer, mutation.Audit); err != nil {
		return domain.Metadata{}, false, err
	}
	if err := saveReceipt(ctx, transaction, repository.renderer, record.Metadata.TenantID, mutation, record.Metadata); err != nil {
		return domain.Metadata{}, false, repository.classify(err)
	}
	if commitErr := transaction.Commit(ctx); commitErr != nil {
		_ = transaction.Rollback(context.WithoutCancel(ctx))
		switch repository.confirmExternalMutation(ctx, record.Metadata, reference, mutation) {
		case externalMutationCommitted:
			retained = true
			return record.Metadata, false, nil
		case externalMutationUnknown:
			retained = true
		}
		return domain.Metadata{}, false, commitErr
	}
	retained = true
	return record.Metadata, false, nil
}

func (repository *SQLRepository) Revoke(
	ctx context.Context,
	metadata domain.Metadata,
	expectedVersion int64,
	reason string,
	mutation handlers.Mutation,
) (domain.Metadata, bool, error) {
	if metadata.Validate() != nil || metadata.Status != domain.StatusRevoked || metadata.Version != expectedVersion+1 ||
		strings.TrimSpace(reason) == "" || validateMutation(mutation, metadata) != nil {
		return domain.Metadata{}, false, domain.ErrInvalid
	}
	transaction, err := repository.profile.BeginWrite(ctx, repository.database)
	if err != nil {
		return domain.Metadata{}, false, err
	}
	defer transaction.Rollback(ctx)
	if replay, found, err := receipt[domain.Metadata](ctx, transaction, repository.renderer, metadata.TenantID, mutation); err != nil || found {
		return replay, found, err
	}
	statement, arguments, err := buildRevokeQuery(repository.renderer, metadata, expectedVersion)
	if err != nil {
		return domain.Metadata{}, false, err
	}
	result, err := transaction.ExecContext(ctx, statement, arguments...)
	if err != nil {
		return domain.Metadata{}, false, repository.classify(err)
	}
	changed, err := result.RowsAffected()
	if err != nil || changed != 1 {
		return domain.Metadata{}, false, domain.ErrConflict
	}
	deactivate, deactivateArguments, err := buildDeactivateGrantsQuery(repository.renderer, metadata)
	if err != nil {
		return domain.Metadata{}, false, err
	}
	if _, err := transaction.ExecContext(ctx, deactivate, deactivateArguments...); err != nil {
		return domain.Metadata{}, false, err
	}
	if err := insertAudit(ctx, transaction, repository.renderer, mutation.Audit); err != nil {
		return domain.Metadata{}, false, err
	}
	if err := saveReceipt(ctx, transaction, repository.renderer, metadata.TenantID, mutation, metadata); err != nil {
		return domain.Metadata{}, false, repository.classify(err)
	}
	if err := transaction.Commit(ctx); err != nil {
		return domain.Metadata{}, false, err
	}
	return metadata, false, nil
}

func (repository *SQLRepository) LoadForUse(
	ctx context.Context,
	scope domain.UseScope,
	audit domain.AuditEvent,
) (handlers.UseRecord, error) {
	if scope.Validate() != nil || audit.ValidateIntent() != nil || audit.TenantID != scope.TenantID || audit.SecretID != scope.SecretID ||
		audit.GrantID != scope.GrantID ||
		audit.ApplicationKey != scope.ApplicationKey || audit.Audience != scope.Audience || audit.RouteKey != scope.RouteKey ||
		audit.RouteRevision != scope.RouteRevision ||
		audit.ConnectionKey != scope.ConnectionKey || audit.ConnectionRevision != scope.ConnectionRevision ||
		audit.Purpose != scope.Purpose || audit.AuthorizationRevision != scope.AuthorizationRevision {
		return handlers.UseRecord{}, domain.ErrForbidden
	}
	const maxAttempts = 5
	for range maxAttempts {
		record, err := repository.loadForUseOnce(ctx, scope, audit)
		if err == nil {
			return record, nil
		}
		kind := repository.profile.ClassifyError(err)
		if kind != ormdriver.ErrorSerialization && kind != ormdriver.ErrorDeadlock {
			if errors.Is(err, domain.ErrForbidden) {
				if notifyErr := repository.RecordRenewalFailure(ctx, scope); notifyErr != nil {
					return handlers.UseRecord{}, notifyErr
				}
			}
			return handlers.UseRecord{}, err
		}
		if err := ctx.Err(); err != nil {
			return handlers.UseRecord{}, err
		}
	}
	return handlers.UseRecord{}, domain.ErrConflict
}

func (repository *SQLRepository) loadForUseOnce(
	ctx context.Context,
	scope domain.UseScope,
	audit domain.AuditEvent,
) (handlers.UseRecord, error) {
	transaction, err := repository.profile.BeginWrite(ctx, repository.database)
	if err != nil {
		return handlers.UseRecord{}, err
	}
	defer transaction.Rollback(ctx)
	grant, err := repository.loadUseGrant(ctx, transaction, scope)
	if errors.Is(err, domain.ErrForbidden) {
		// Authorization by Control has already succeeded. Renewal and the second
		// full grant check share the same transaction as secret version validation.
		renewed, renewErr := repository.renewExpiredGrant(ctx, transaction, scope)
		if renewErr != nil {
			return handlers.UseRecord{}, renewErr
		}
		if renewed {
			audit.Event = "secret.grant_renewed"
			grant, err = repository.loadUseGrant(ctx, transaction, scope)
		}
	}
	if err != nil {
		return handlers.UseRecord{}, err
	}
	stored, err := repository.loadActiveStoredMetadata(ctx, transaction, scope.TenantID, scope.SecretID)
	if err != nil {
		return handlers.UseRecord{}, err
	}
	if !grant.Binds(stored.Metadata) {
		return handlers.UseRecord{}, domain.ErrForbidden
	}
	envelope, err := repository.loadValue(ctx, transaction, valueKey(stored.Metadata, ""), stored.Reference)
	if err != nil {
		return handlers.UseRecord{}, err
	}
	record := domain.Record{Metadata: stored.Metadata, Envelope: envelope}
	if record.Validate() != nil {
		return handlers.UseRecord{}, domain.ErrInvalid
	}
	audit.SecretVersion = stored.Metadata.Version
	if err := insertAudit(ctx, transaction, repository.renderer, audit); err != nil {
		return handlers.UseRecord{}, err
	}
	if err := transaction.Commit(ctx); err != nil {
		return handlers.UseRecord{}, err
	}
	return handlers.UseRecord{Record: record, Grant: grant}, nil
}

func (repository *SQLRepository) IssueUseGrant(
	ctx context.Context,
	grant domain.PendingUseGrant,
	mutation handlers.Mutation,
) (domain.PendingUseGrant, bool, error) {
	if grant.Validate() != nil || mutation.Audit.Validate() != nil || mutation.Audit.Event != "secret.grant_issued" ||
		mutation.Audit.TenantID != grant.TenantID || mutation.Audit.SecretID != grant.SecretID ||
		mutation.Audit.SecretVersion != grant.SecretVersion || mutation.Audit.GrantID != grant.GrantID ||
		mutation.Audit.RouteKey != grant.RouteKey || mutation.Audit.RouteRevision != grant.RouteRevision ||
		mutation.Audit.ConnectionKey != grant.ConnectionKey ||
		mutation.Audit.ConnectionRevision != grant.ConnectionRevision ||
		mutation.Audit.Purpose != grant.Purpose || strings.TrimSpace(mutation.IdempotencyKey) == "" ||
		strings.TrimSpace(mutation.Fingerprint) == "" {
		return domain.PendingUseGrant{}, false, domain.ErrInvalid
	}
	transaction, err := repository.profile.BeginWrite(ctx, repository.database)
	if err != nil {
		return domain.PendingUseGrant{}, false, err
	}
	defer transaction.Rollback(ctx)
	if replay, found, err := receipt[domain.PendingUseGrant](ctx, transaction, repository.renderer, grant.TenantID, mutation); err != nil || found {
		return replay, found, err
	}
	stored, err := repository.loadActiveStoredMetadata(ctx, transaction, grant.TenantID, grant.SecretID)
	if err != nil {
		return domain.PendingUseGrant{}, false, err
	}
	if !grant.Binds(stored.Metadata) {
		return domain.PendingUseGrant{}, false, domain.ErrForbidden
	}
	statement, arguments, err := query.NewInsertBuilder(repository.renderer, useGrantTable).
		Columns(
			"tenant_id", "grant_id", "secret_id", "revision", "owner_type", "owner_tenant_id", "owner_user_id", "secret_version",
			"application_key", "audience", "route_key", "route_revision", "connection_key", "connection_revision", "purpose", "authorization_revision", "active",
			"revoked_at_ms", "issued_at_ms", "expires_at_ms", "created_at_ms", "updated_at_ms", "auto_renew", "renewal_failed",
		).
		Values(
			grant.TenantID, grant.GrantID, grant.SecretID, grant.Revision, string(grant.Owner.Type), grant.Owner.TenantID, grant.Owner.UserID, grant.SecretVersion,
			grant.ApplicationKey, grant.Audience, grant.RouteKey, grant.RouteRevision, grant.ConnectionKey, grant.ConnectionRevision, grant.Purpose, "", false,
			int64(0), grant.IssuedAt.UTC().UnixMilli(), grant.ExpiresAt.UTC().UnixMilli(), grant.IssuedAt.UTC().UnixMilli(), grant.IssuedAt.UTC().UnixMilli(), grant.AutoRenew, false,
		).
		Build()
	if err != nil {
		return domain.PendingUseGrant{}, false, err
	}
	if _, err := transaction.ExecContext(ctx, statement, arguments...); err != nil {
		return domain.PendingUseGrant{}, false, repository.classify(err)
	}
	if err := insertAudit(ctx, transaction, repository.renderer, mutation.Audit); err != nil {
		return domain.PendingUseGrant{}, false, err
	}
	if err := saveReceipt(ctx, transaction, repository.renderer, grant.TenantID, mutation, grant); err != nil {
		return domain.PendingUseGrant{}, false, repository.classify(err)
	}
	if err := transaction.Commit(ctx); err != nil {
		return domain.PendingUseGrant{}, false, err
	}
	return grant, false, nil
}

func (repository *SQLRepository) ManagedUseGrant(
	ctx context.Context,
	tenantID string,
	secretID string,
	grantID string,
) (domain.ManagedUseGrant, error) {
	if strings.TrimSpace(tenantID) == "" || strings.TrimSpace(secretID) == "" || strings.TrimSpace(grantID) == "" {
		return domain.ManagedUseGrant{}, domain.ErrForbidden
	}
	statement, arguments, err := buildManagedUseGrantQuery(repository.renderer, tenantID, secretID, grantID).Build()
	if err != nil {
		return domain.ManagedUseGrant{}, err
	}
	grant, err := scanManagedUseGrant(repository.database.QueryRowContext(ctx, statement, arguments...))
	if errors.Is(err, sql.ErrNoRows) {
		return domain.ManagedUseGrant{}, domain.ErrForbidden
	}
	return grant, err
}

func (repository *SQLRepository) ListUseGrants(
	ctx context.Context,
	scope handlers.UseGrantListQuery,
) ([]domain.ManagedUseGrant, error) {
	if !validUseGrantListScope(scope) {
		return nil, domain.ErrForbidden
	}
	statement, arguments, err := buildListUseGrantsQuery(repository.renderer, scope)
	if err != nil {
		return nil, err
	}
	rows, err := repository.database.QueryContext(ctx, statement, arguments...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	items := make([]domain.ManagedUseGrant, 0)
	for rows.Next() {
		grant, err := scanManagedUseGrant(rows)
		if err != nil {
			return nil, err
		}
		items = append(items, grant)
	}
	return items, rows.Err()
}

func validUseGrantListScope(scope handlers.UseGrantListQuery) bool {
	return domain.ValidIdentifier(scope.TenantID) && domain.ValidIdentifier(scope.SecretID) && scope.Owner.Validate() == nil &&
		scope.Owner.TenantID == scope.TenantID && scope.Limit >= 1 && scope.Limit <= handlers.MaximumUseGrantPageSize+1 &&
		scope.AfterIssuedAt.IsZero() == (scope.AfterGrantID == "") &&
		(scope.AfterIssuedAt.IsZero() || scope.AfterIssuedAt.Nanosecond()%int(time.Millisecond) == 0 && domain.ValidIdentifier(scope.AfterGrantID))
}

func (repository *SQLRepository) RevokeUseGrant(
	ctx context.Context,
	grant domain.ManagedUseGrant,
	revocation domain.UseGrantRevocation,
	reason string,
	mutation handlers.Mutation,
) (domain.UseGrantRevocation, bool, error) {
	if grant.Validate() != nil || !revocation.Matches(grant) || strings.TrimSpace(reason) == "" ||
		(grant.RevokedAt.IsZero() && grant.Revision == math.MaxInt64) ||
		(revocation.Revision != grant.Revision+1 && (grant.RevokedAt.IsZero() || revocation.Revision != grant.Revision)) ||
		mutation.Audit.Validate() != nil || mutation.Audit.Event != "secret.grant_changed" ||
		mutation.Audit.TenantID != grant.TenantID || mutation.Audit.SecretID != grant.SecretID ||
		mutation.Audit.SecretVersion != grant.SecretVersion || mutation.Audit.GrantID != grant.GrantID ||
		mutation.Audit.RouteKey != grant.RouteKey || mutation.Audit.RouteRevision != grant.RouteRevision ||
		mutation.Audit.ConnectionKey != grant.ConnectionKey || mutation.Audit.ConnectionRevision != grant.ConnectionRevision ||
		mutation.Audit.Purpose != grant.Purpose || strings.TrimSpace(mutation.IdempotencyKey) == "" ||
		strings.TrimSpace(mutation.Fingerprint) == "" {
		return domain.UseGrantRevocation{}, false, domain.ErrInvalid
	}
	transaction, err := repository.profile.BeginWrite(ctx, repository.database)
	if err != nil {
		return domain.UseGrantRevocation{}, false, err
	}
	defer transaction.Rollback(ctx)
	if replay, found, err := receipt[domain.UseGrantRevocation](ctx, transaction, repository.renderer, grant.TenantID, mutation); err != nil || found {
		return replay, found, err
	}
	if !grant.RevokedAt.IsZero() {
		return domain.UseGrantRevocation{}, false, domain.ErrConflict
	}
	statement, arguments, err := buildRevokeUseGrantQuery(repository.renderer, grant, revocation)
	if err != nil {
		return domain.UseGrantRevocation{}, false, err
	}
	result, err := transaction.ExecContext(ctx, statement, arguments...)
	if err != nil {
		return domain.UseGrantRevocation{}, false, repository.classify(err)
	}
	changed, err := result.RowsAffected()
	if err != nil || changed != 1 {
		return domain.UseGrantRevocation{}, false, domain.ErrConflict
	}
	if err := insertAudit(ctx, transaction, repository.renderer, mutation.Audit); err != nil {
		return domain.UseGrantRevocation{}, false, err
	}
	if err := saveReceipt(ctx, transaction, repository.renderer, grant.TenantID, mutation, revocation); err != nil {
		return domain.UseGrantRevocation{}, false, repository.classify(err)
	}
	if err := transaction.Commit(ctx); err != nil {
		return domain.UseGrantRevocation{}, false, err
	}
	return revocation, false, nil
}

func (repository *SQLRepository) loadUseGrant(
	ctx context.Context,
	transaction ormdriver.Transaction,
	scope domain.UseScope,
) (domain.UseGrant, error) {
	grant, err := repository.loadActiveUseGrant(ctx, transaction, scope)
	if errors.Is(err, sql.ErrNoRows) {
		return repository.activatePendingUseGrant(ctx, transaction, scope)
	}
	return grant, err
}

func (repository *SQLRepository) loadActiveUseGrant(
	ctx context.Context,
	transaction ormdriver.Transaction,
	scope domain.UseScope,
) (domain.UseGrant, error) {
	builder := buildUseGrantQuery(repository.renderer, scope)
	locked, err := repository.profile.ApplyClaimLock(builder, false)
	if err != nil {
		return domain.UseGrant{}, err
	}
	statement, arguments, err := locked.Build()
	if err != nil {
		return domain.UseGrant{}, err
	}
	grant, err := scanUseGrant(transaction.QueryRowContext(ctx, statement, arguments...))
	if err != nil {
		return domain.UseGrant{}, err
	}
	if !grant.Matches(scope) {
		return domain.UseGrant{}, domain.ErrForbidden
	}
	return grant, nil
}

func (repository *SQLRepository) activatePendingUseGrant(
	ctx context.Context,
	transaction ormdriver.Transaction,
	scope domain.UseScope,
) (domain.UseGrant, error) {
	builder := buildPendingUseGrantQuery(repository.renderer, scope)
	locked, err := repository.profile.ApplyClaimLock(builder, false)
	if err != nil {
		return domain.UseGrant{}, err
	}
	statement, arguments, err := locked.Build()
	if err != nil {
		return domain.UseGrant{}, err
	}
	var pending domain.PendingUseGrant
	var ownerType string
	var issuedAt, expiresAt int64
	err = transaction.QueryRowContext(ctx, statement, arguments...).Scan(
		&pending.GrantID, &pending.TenantID, &pending.SecretID, &pending.Revision, &ownerType, &pending.Owner.TenantID, &pending.Owner.UserID, &pending.SecretVersion,
		&pending.ApplicationKey, &pending.Audience, &pending.RouteKey, &pending.RouteRevision, &pending.ConnectionKey, &pending.ConnectionRevision,
		&pending.Purpose, &issuedAt, &expiresAt,
	)
	if errors.Is(err, sql.ErrNoRows) {
		return repository.loadActivatedUseGrant(ctx, transaction, scope, domain.ErrForbidden)
	}
	if err != nil {
		return domain.UseGrant{}, err
	}
	pending.Owner.Type = domain.OwnerType(ownerType)
	pending.IssuedAt = time.UnixMilli(issuedAt).UTC()
	pending.ExpiresAt = time.UnixMilli(expiresAt).UTC()
	if !pending.Matches(scope) {
		return domain.UseGrant{}, domain.ErrForbidden
	}
	active, err := pending.Activate(scope.AuthorizationRevision)
	if err != nil {
		return domain.UseGrant{}, err
	}
	statement, arguments, err = buildActivateUseGrantQuery(repository.renderer, scope)
	if err != nil {
		return domain.UseGrant{}, err
	}
	result, err := transaction.ExecContext(ctx, statement, arguments...)
	if err != nil {
		return domain.UseGrant{}, err
	}
	changed, err := result.RowsAffected()
	if err != nil {
		return domain.UseGrant{}, err
	}
	if changed != 1 {
		return repository.loadActivatedUseGrant(ctx, transaction, scope, domain.ErrConflict)
	}
	return active, nil
}

func (repository *SQLRepository) loadActivatedUseGrant(
	ctx context.Context,
	transaction ormdriver.Transaction,
	scope domain.UseScope,
	missing error,
) (domain.UseGrant, error) {
	grant, err := repository.loadActiveUseGrant(ctx, transaction, scope)
	if errors.Is(err, sql.ErrNoRows) {
		return domain.UseGrant{}, missing
	}
	return grant, err
}

func scanUseGrant(row scanner) (domain.UseGrant, error) {
	var grant domain.UseGrant
	var ownerType string
	var issuedAt, expiresAt int64
	err := row.Scan(
		&grant.GrantID, &grant.TenantID, &grant.SecretID, &ownerType, &grant.Owner.TenantID, &grant.Owner.UserID, &grant.SecretVersion,
		&grant.ApplicationKey, &grant.Audience, &grant.RouteKey, &grant.RouteRevision, &grant.ConnectionKey, &grant.ConnectionRevision, &grant.Purpose,
		&grant.AuthorizationRevision, &grant.Active, &issuedAt, &expiresAt,
	)
	if err != nil {
		return domain.UseGrant{}, err
	}
	grant.Owner.Type = domain.OwnerType(ownerType)
	grant.IssuedAt = time.UnixMilli(issuedAt).UTC()
	grant.ExpiresAt = time.UnixMilli(expiresAt).UTC()
	if grant.Validate() != nil {
		return domain.UseGrant{}, domain.ErrForbidden
	}
	return grant, nil
}

func scanManagedUseGrant(row scanner) (domain.ManagedUseGrant, error) {
	var grant domain.ManagedUseGrant
	var ownerType string
	var issuedAt, expiresAt, revokedAt int64
	err := row.Scan(
		&grant.GrantID, &grant.TenantID, &grant.SecretID, &grant.Revision, &ownerType, &grant.Owner.TenantID, &grant.Owner.UserID, &grant.SecretVersion,
		&grant.ApplicationKey, &grant.Audience, &grant.RouteKey, &grant.RouteRevision, &grant.ConnectionKey, &grant.ConnectionRevision,
		&grant.Purpose, &grant.AuthorizationRevision, &grant.Active, &issuedAt, &expiresAt, &revokedAt, &grant.AutoRenew, &grant.RenewalFailed,
	)
	if err != nil {
		return domain.ManagedUseGrant{}, err
	}
	grant.Owner.Type = domain.OwnerType(ownerType)
	grant.IssuedAt = time.UnixMilli(issuedAt).UTC()
	grant.ExpiresAt = time.UnixMilli(expiresAt).UTC()
	if revokedAt != 0 {
		grant.RevokedAt = time.UnixMilli(revokedAt).UTC()
	}
	if grant.Validate() != nil {
		return domain.ManagedUseGrant{}, domain.ErrForbidden
	}
	return grant, nil
}

func (repository *SQLRepository) loadActiveStoredMetadata(
	ctx context.Context,
	transaction ormdriver.Transaction,
	tenantID string,
	secretID string,
) (storedMetadata, error) {
	builder := buildActiveStoredMetadataQuery(repository.renderer, tenantID, secretID)
	locked, err := repository.profile.ApplyClaimLock(builder, false)
	if err != nil {
		return storedMetadata{}, err
	}
	statement, arguments, err := locked.Build()
	if err != nil {
		return storedMetadata{}, err
	}
	stored, err := scanStoredMetadata(transaction.QueryRowContext(ctx, statement, arguments...))
	if errors.Is(err, sql.ErrNoRows) {
		return storedMetadata{}, domain.ErrNotFound
	}
	if err == nil && stored.Reference.Backend != repository.values.Backend() {
		return storedMetadata{}, domain.ErrForbidden
	}
	return stored, err
}

type scanner interface {
	Scan(...any) error
}

func scanMetadata(row scanner) (domain.Metadata, error) {
	var metadata domain.Metadata
	var ownerType, status string
	var createdAt, updatedAt, lastRotatedAt int64
	err := row.Scan(
		&metadata.TenantID, &metadata.SecretID, &ownerType, &metadata.Owner.TenantID, &metadata.Owner.UserID, &metadata.Name, &metadata.Kind,
		&status, &metadata.Version, &metadata.KeyVersion, &createdAt, &updatedAt, &lastRotatedAt,
	)
	if err != nil {
		return domain.Metadata{}, err
	}
	metadata.Owner.Type = domain.OwnerType(ownerType)
	metadata.Status = domain.Status(status)
	metadata.CreatedAt = time.UnixMilli(createdAt).UTC()
	metadata.UpdatedAt = time.UnixMilli(updatedAt).UTC()
	metadata.LastRotatedAt = time.UnixMilli(lastRotatedAt).UTC()
	if metadata.Validate() != nil {
		return domain.Metadata{}, domain.ErrInvalid
	}
	return metadata, nil
}

func scanStoredMetadata(row scanner) (storedMetadata, error) {
	var stored storedMetadata
	var ownerType, status string
	var createdAt, updatedAt, lastRotatedAt int64
	err := row.Scan(
		&stored.Metadata.TenantID, &stored.Metadata.SecretID, &ownerType, &stored.Metadata.Owner.TenantID, &stored.Metadata.Owner.UserID,
		&stored.Metadata.Name, &stored.Metadata.Kind, &status, &stored.Metadata.Version, &stored.Metadata.KeyVersion,
		&createdAt, &updatedAt, &lastRotatedAt,
		&stored.Reference.Backend, &stored.Reference.Locator,
	)
	if err != nil {
		return storedMetadata{}, err
	}
	stored.Metadata.Owner.Type = domain.OwnerType(ownerType)
	stored.Metadata.Status = domain.Status(status)
	stored.Metadata.CreatedAt = time.UnixMilli(createdAt).UTC()
	stored.Metadata.UpdatedAt = time.UnixMilli(updatedAt).UTC()
	stored.Metadata.LastRotatedAt = time.UnixMilli(lastRotatedAt).UTC()
	stored.Reference.KeyVersion = stored.Metadata.KeyVersion
	if stored.Metadata.Validate() != nil || stored.Reference.Validate() != nil {
		return storedMetadata{}, domain.ErrInvalid
	}
	return stored, nil
}

func valueKey(metadata domain.Metadata, mutationFingerprint string) ValueKey {
	return ValueKey{
		TenantID: metadata.TenantID, SecretID: metadata.SecretID, Version: metadata.Version,
		OwnerType: string(metadata.Owner.Type), OwnerUserID: metadata.Owner.UserID, MutationFingerprint: mutationFingerprint,
	}
}

func (repository *SQLRepository) storeValue(
	ctx context.Context,
	database sqlhost.DBTX,
	key ValueKey,
	envelope domain.Envelope,
) (ValueStoreReference, domain.Envelope, bool, error) {
	if transactional, ok := repository.values.(transactionalSecretValueStore); ok {
		reference, err := transactional.storeInTransaction(ctx, database, key, envelope)
		return reference, envelope.Clone(), false, err
	}
	if reconciling, ok := repository.values.(reconcilingSecretValueStore); ok {
		reference, storedEnvelope, err := reconciling.storeReconciled(ctx, key, envelope)
		cleanupRequired := err == nil
		if policy, ok := repository.values.(rollbackDeletableSecretValueStore); ok {
			cleanupRequired = cleanupRequired && policy.deleteStoredValueOnRollback()
		}
		return reference, storedEnvelope, cleanupRequired, err
	}
	reference, err := repository.values.Store(ctx, key, envelope)
	return reference, envelope.Clone(), err == nil, err
}

func (repository *SQLRepository) loadValue(
	ctx context.Context,
	database sqlhost.DBTX,
	key ValueKey,
	reference ValueStoreReference,
) (domain.Envelope, error) {
	if transactional, ok := repository.values.(transactionalSecretValueStore); ok {
		return transactional.loadInTransaction(ctx, database, key, reference)
	}
	return repository.values.Load(ctx, key, reference)
}

func (repository *SQLRepository) cleanupStoredValue(
	ctx context.Context,
	key ValueKey,
	reference ValueStoreReference,
) error {
	cleanupContext, cancel := context.WithTimeout(context.WithoutCancel(ctx), 5*time.Second)
	defer cancel()
	return repository.values.Delete(cleanupContext, key, reference)
}

type externalMutationState uint8

const (
	externalMutationNotCommitted externalMutationState = iota
	externalMutationCommitted
	externalMutationUnknown
)

func (repository *SQLRepository) confirmExternalMutation(
	ctx context.Context,
	expectedMetadata domain.Metadata,
	expectedReference ValueStoreReference,
	mutation handlers.Mutation,
) externalMutationState {
	if repository == nil || expectedMetadata.Validate() != nil || expectedReference.Validate() != nil ||
		validateMutation(mutation, expectedMetadata) != nil {
		return externalMutationUnknown
	}
	verificationContext, cancel := context.WithTimeout(context.WithoutCancel(ctx), 5*time.Second)
	defer cancel()
	stored, storedFound, storedErr := repository.committedStoredMetadata(
		verificationContext,
		expectedMetadata.TenantID,
		expectedMetadata.SecretID,
	)
	replayed, receiptFound, receiptErr := receipt[domain.Metadata](
		verificationContext,
		repository.database,
		repository.renderer,
		expectedMetadata.TenantID,
		mutation,
	)
	if storedErr != nil || receiptErr != nil {
		return externalMutationUnknown
	}
	storedMatches := storedFound && metadataMatches(stored.Metadata, expectedMetadata) && stored.Reference == expectedReference
	if !receiptFound {
		if !storedMatches {
			return externalMutationNotCommitted
		}
		return externalMutationUnknown
	}
	if storedMatches && metadataMatches(replayed, expectedMetadata) {
		return externalMutationCommitted
	}
	return externalMutationUnknown
}

func (repository *SQLRepository) committedStoredMetadata(
	ctx context.Context,
	tenantID string,
	secretID string,
) (storedMetadata, bool, error) {
	statement, arguments, err := query.NewSelectBuilder(repository.renderer, secretTable).
		Columns(storedMetadataColumns...).
		Where(query.And(
			query.Equal("tenant_id", tenantID),
			query.Equal("secret_id", secretID),
		)).
		Build()
	if err != nil {
		return storedMetadata{}, false, err
	}
	stored, err := scanStoredMetadata(repository.database.QueryRowContext(ctx, statement, arguments...))
	if errors.Is(err, sql.ErrNoRows) {
		return storedMetadata{}, false, nil
	}
	if err != nil {
		return storedMetadata{}, false, err
	}
	return stored, true, nil
}

func metadataMatches(actual domain.Metadata, expected domain.Metadata) bool {
	return actual.SecretID == expected.SecretID && actual.TenantID == expected.TenantID && actual.Owner == expected.Owner &&
		actual.Name == expected.Name && actual.Kind == expected.Kind && actual.Status == expected.Status &&
		actual.Version == expected.Version && actual.KeyVersion == expected.KeyVersion &&
		actual.CreatedAt.Equal(expected.CreatedAt) && actual.UpdatedAt.Equal(expected.UpdatedAt) &&
		actual.LastRotatedAt.Equal(expected.LastRotatedAt)
}

func receipt[T any](
	ctx context.Context,
	database sqlhost.DBTX,
	renderer query.Renderer,
	tenantID string,
	mutation handlers.Mutation,
) (T, bool, error) {
	var zero T
	statement, arguments, err := query.NewSelectBuilder(renderer, receiptTable).
		Columns("fingerprint", "response_json").
		Where(query.And(
			query.Equal("tenant_id", tenantID),
			query.Equal("operation", mutation.Audit.Event),
			query.Equal("idempotency_key", mutation.IdempotencyKey),
		)).
		Build()
	if err != nil {
		return zero, false, err
	}
	var fingerprint, responseJSON string
	err = database.QueryRowContext(ctx, statement, arguments...).Scan(&fingerprint, &responseJSON)
	if errors.Is(err, sql.ErrNoRows) {
		return zero, false, nil
	}
	if err != nil {
		return zero, false, err
	}
	if fingerprint != mutation.Fingerprint {
		return zero, false, domain.ErrConflict
	}
	if err := json.Unmarshal([]byte(responseJSON), &zero); err != nil {
		return zero, false, err
	}
	return zero, true, nil
}

func saveReceipt(
	ctx context.Context,
	database sqlhost.DBTX,
	renderer query.Renderer,
	tenantID string,
	mutation handlers.Mutation,
	response any,
) error {
	content, err := json.Marshal(response)
	if err != nil {
		return err
	}
	statement, arguments, err := query.NewInsertBuilder(renderer, receiptTable).
		Columns("tenant_id", "operation", "idempotency_key", "fingerprint", "response_json", "created_at_ms").
		Values(tenantID, mutation.Audit.Event, mutation.IdempotencyKey, mutation.Fingerprint, string(content), mutation.Audit.OccurredAt.UnixMilli()).
		Build()
	if err != nil {
		return err
	}
	_, err = database.ExecContext(ctx, statement, arguments...)
	return err
}

func insertAudit(ctx context.Context, database sqlhost.DBTX, renderer query.Renderer, event domain.AuditEvent) error {
	if event.Validate() != nil {
		return domain.ErrInvalid
	}
	statement, arguments, err := query.NewInsertBuilder(renderer, auditTable).
		Columns(
			"event_id", "event", "principal_type", "tenant_id", "user_id", "runtime_id", "application_key", "audience",
			"authorization_revision", "secret_id", "secret_version", "grant_id", "route_key", "route_revision", "connection_key", "connection_revision", "purpose", "result", "occurred_at_ms",
		).
		Values(
			event.EventID, event.Event, string(event.PrincipalType), event.TenantID, event.UserID, event.RuntimeID, event.ApplicationKey, event.Audience,
			event.AuthorizationRevision, event.SecretID, event.SecretVersion, event.GrantID, event.RouteKey, event.RouteRevision, event.ConnectionKey,
			event.ConnectionRevision, event.Purpose, string(event.Result),
			event.OccurredAt.UnixMilli(),
		).
		Build()
	if err != nil {
		return err
	}
	_, err = database.ExecContext(ctx, statement, arguments...)
	return err
}

func validateMutation(mutation handlers.Mutation, metadata domain.Metadata) error {
	if strings.TrimSpace(mutation.IdempotencyKey) == "" || strings.TrimSpace(mutation.Fingerprint) == "" ||
		mutation.Audit.Validate() != nil || mutation.Audit.TenantID != metadata.TenantID || mutation.Audit.SecretID != metadata.SecretID ||
		mutation.Audit.SecretVersion != metadata.Version {
		return domain.ErrInvalid
	}
	return nil
}

func (repository *SQLRepository) classify(err error) error {
	if err == nil {
		return nil
	}
	switch repository.profile.ClassifyError(err) {
	case ormdriver.ErrorConflict, ormdriver.ErrorConstraintViolation:
		return domain.ErrConflict
	default:
		return err
	}
}

// renewExpiredGrant never changes the owner, credential version, activation state or authorization revision.
// Manual grants, revoked grants and mismatched callers cannot enter a new window.
func (repository *SQLRepository) renewExpiredGrant(ctx context.Context, tx ormdriver.Transaction, scope domain.UseScope) (bool, error) {
	now := scope.EvaluatedAt.UTC()
	stmt, args, err := query.NewUpdateBuilder(repository.renderer, useGrantTable).
		Set("renewal_failed", false).Set("issued_at_ms", now.UnixMilli()).Set("expires_at_ms", now.Add(domain.MaxUseGrantTTL).UnixMilli()).Set("updated_at_ms", now.UnixMilli()).
		Where(query.And(
			expiredManagedScope(scope),
			query.Or(query.And(query.Equal("active", true), query.Equal("authorization_revision", scope.AuthorizationRevision)),
				query.And(query.Equal("active", false), query.Equal("authorization_revision", ""), query.Equal("revision", int64(1)))),
		)).Build()
	if err != nil {
		return false, err
	}
	result, err := tx.ExecContext(ctx, stmt, args...)
	if err != nil {
		return false, err
	}
	affected, err := result.RowsAffected()
	return affected == 1, err
}

func expiredManagedScope(scope domain.UseScope) query.Predicate {
	now := scope.EvaluatedAt.UTC()
	return query.And(query.Equal("tenant_id", scope.TenantID), query.Equal("owner_tenant_id", scope.TenantID), query.Equal("owner_type", string(domain.OwnerTenant)),
		query.Equal("grant_id", scope.GrantID), query.Equal("secret_id", scope.SecretID),
		query.Equal("route_key", scope.RouteKey), query.Equal("route_revision", scope.RouteRevision),
		query.Equal("connection_key", scope.ConnectionKey), query.Equal("connection_revision", scope.ConnectionRevision),
		query.Equal("application_key", scope.ApplicationKey), query.Equal("audience", scope.Audience), query.Equal("purpose", scope.Purpose),
		query.Equal("auto_renew", true), query.Equal("revoked_at_ms", int64(0)), query.LessThanOrEqual("expires_at_ms", now.UnixMilli()),
	)
}

// Record only a failure flag for an expired, non-revoked grant matching the authenticated service request.
func (repository *SQLRepository) RecordRenewalFailure(ctx context.Context, scope domain.UseScope) error {
	if scope.Validate() != nil {
		return domain.ErrInvalid
	}
	stmt, args, err := query.NewUpdateBuilder(repository.renderer, useGrantTable).Set("renewal_failed", true).Where(expiredManagedScope(scope)).Build()
	if err != nil {
		return err
	}
	_, err = repository.database.ExecContext(ctx, stmt, args...)
	return err
}
