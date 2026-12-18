package secretvault

import (
	"context"
	"crypto/sha256"
	"database/sql"
	"encoding/hex"
	"errors"
	"regexp"
	"strings"

	ormdialect "github.com/domainry/domainry-orm/dialect"
	ormdriver "github.com/domainry/domainry-orm/driver"
	"github.com/domainry/domainry-orm/query"
	"github.com/domainry/domainry-orm/schema"
	"github.com/domainry/domainry-orm/sqlhost"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
)

var (
	valueStoreBackendPattern = regexp.MustCompile(`^[a-z][a-z0-9_]{0,63}$`)
	valueStoreLocatorPattern = regexp.MustCompile(`^[^\x00-\x1f\x7f]+$`)
)

const (
	EncryptedDatabaseBackend = "encrypted_database"
	encryptedValueTable      = "praxis_secret_encrypted_values"
	valueStoreMigrationOwner = "secret_value_store"
	valueStoreMigration      = 1
	valueStoreBaseline       = "baseline"
)

type ValueKey struct {
	TenantID            string
	SecretID            string
	Version             int64
	OwnerType           string
	OwnerUserID         string
	MutationFingerprint string
}

func (value ValueKey) Validate() error {
	if validateKeyContext(KeyContext{TenantID: value.TenantID, SecretID: value.SecretID, Version: value.Version}) != nil {
		return domain.ErrInvalid
	}
	switch domain.OwnerType(value.OwnerType) {
	case domain.OwnerUser:
		if !keyContextIdentifierPattern.MatchString(value.OwnerUserID) {
			return domain.ErrInvalid
		}
	case domain.OwnerTenant:
		if value.OwnerUserID != "" {
			return domain.ErrInvalid
		}
	default:
		return domain.ErrInvalid
	}
	if value.MutationFingerprint != "" && !keyContextIdentifierPattern.MatchString(value.MutationFingerprint) {
		return domain.ErrInvalid
	}
	return nil
}

type ValueStoreReference struct {
	Backend    string
	Locator    string
	KeyVersion string
}

func (value ValueStoreReference) Validate() error {
	if !valueStoreBackendPattern.MatchString(value.Backend) || value.Locator != strings.TrimSpace(value.Locator) ||
		len(value.Locator) > 2048 || !valueStoreLocatorPattern.MatchString(value.Locator) ||
		!keyContextIdentifierPattern.MatchString(value.KeyVersion) {
		return domain.ErrInvalid
	}
	return nil
}

func (value ValueStoreReference) String() string   { return "[REDACTED]" }
func (value ValueStoreReference) GoString() string { return "[REDACTED]" }

type SecretValueStore interface {
	Backend() string
	Store(context.Context, ValueKey, domain.Envelope) (ValueStoreReference, error)
	Load(context.Context, ValueKey, ValueStoreReference) (domain.Envelope, error)
	Delete(context.Context, ValueKey, ValueStoreReference) error
}

type transactionalSecretValueStore interface {
	storeInTransaction(context.Context, sqlhost.DBTX, ValueKey, domain.Envelope) (ValueStoreReference, error)
	loadInTransaction(context.Context, sqlhost.DBTX, ValueKey, ValueStoreReference) (domain.Envelope, error)
	deleteInTransaction(context.Context, sqlhost.DBTX, ValueKey, ValueStoreReference) error
}

type reconcilingSecretValueStore interface {
	storeReconciled(context.Context, ValueKey, domain.Envelope) (ValueStoreReference, domain.Envelope, error)
}

type rollbackDeletableSecretValueStore interface {
	deleteStoredValueOnRollback() bool
}

func (store *EncryptedDatabaseStore) Backend() string { return EncryptedDatabaseBackend }

type EncryptedDatabaseStore struct {
	database *sql.DB
	profile  ormdriver.Profile
	renderer ormdialect.Renderer
	ids      RandomIDGenerator
}

func NewEncryptedDatabaseStore(
	database *sql.DB,
	profile ormdriver.Profile,
	renderer ormdialect.Renderer,
) (*EncryptedDatabaseStore, error) {
	if database == nil || profile == nil || renderer.Name() != profile.Name() {
		return nil, errors.New("encrypted database value store configuration is invalid")
	}
	return &EncryptedDatabaseStore{database: database, profile: profile, renderer: renderer}, nil
}

func (store *EncryptedDatabaseStore) Prepare(ctx context.Context, migrations MigrationRegistrar) error {
	if store == nil || migrations == nil {
		return errors.New("encrypted database value store migration registrar is required")
	}
	statements, err := store.baselineStatements()
	if err != nil {
		return err
	}
	digest := sha256.Sum256([]byte(strings.Join(statements, "\x00")))
	return migrations.ApplyOwnedMigration(
		ctx,
		valueStoreMigrationOwner,
		valueStoreMigration,
		valueStoreBaseline,
		hex.EncodeToString(digest[:]),
		func(ctx context.Context) error {
			for _, statement := range statements {
				if _, err := store.database.ExecContext(ctx, statement); err != nil {
					return err
				}
			}
			return nil
		},
	)
}

func (store *EncryptedDatabaseStore) baselineStatements() ([]string, error) {
	table := schema.NewTable(store.renderer, encryptedValueTable).IfNotExists().Columns(
		schema.Column("store_reference", schema.TextKey(191)).NotNull(),
		schema.Column("tenant_id", schema.TextKey(191)).NotNull(),
		schema.Column("secret_id", schema.TextKey(191)).NotNull(),
		schema.Column("secret_version", schema.BigInt()).NotNull(),
		schema.Column("key_version", schema.TextKey(191)).NotNull(),
		schema.Column("ciphertext", schema.Binary()).NotNull(),
		schema.Column("nonce", schema.Binary()).NotNull(),
		schema.Column("encrypted_data_key", schema.Binary()).NotNull(),
	).PrimaryKey("store_reference").Unique("tenant_id", "secret_id", "secret_version")
	tableStatement, _, err := table.Build()
	if err != nil {
		return nil, err
	}
	indexStatement, _, err := store.profile.ApplyCreateIndex(
		schema.NewIndex(store.renderer, "idx_praxis_secret_values_scope", encryptedValueTable).
			Columns("tenant_id", "secret_id", "secret_version"),
	).Build()
	if err != nil {
		return nil, err
	}
	return []string{tableStatement, indexStatement}, nil
}

func (store *EncryptedDatabaseStore) Store(
	ctx context.Context,
	key ValueKey,
	envelope domain.Envelope,
) (ValueStoreReference, error) {
	if store == nil {
		return ValueStoreReference{}, domain.ErrInvalid
	}
	return store.storeInTransaction(ctx, store.database, key, envelope)
}

func (store *EncryptedDatabaseStore) storeInTransaction(
	ctx context.Context,
	database sqlhost.DBTX,
	key ValueKey,
	envelope domain.Envelope,
) (ValueStoreReference, error) {
	if store == nil || database == nil || key.Validate() != nil || envelope.Validate() != nil {
		return ValueStoreReference{}, domain.ErrInvalid
	}
	locator, err := store.ids.NewID("value")
	if err != nil {
		return ValueStoreReference{}, err
	}
	reference := ValueStoreReference{
		Backend: EncryptedDatabaseBackend, Locator: locator, KeyVersion: envelope.KeyVersion,
	}
	statement, arguments, err := query.NewInsertBuilder(store.renderer, encryptedValueTable).
		Columns("store_reference", "tenant_id", "secret_id", "secret_version", "key_version", "ciphertext", "nonce", "encrypted_data_key").
		Values(reference.Locator, key.TenantID, key.SecretID, key.Version, envelope.KeyVersion, envelope.Ciphertext, envelope.Nonce, envelope.EncryptedDataKey).
		Build()
	if err != nil {
		return ValueStoreReference{}, err
	}
	if _, err := database.ExecContext(ctx, statement, arguments...); err != nil {
		return ValueStoreReference{}, store.classify(err)
	}
	return reference, nil
}

func (store *EncryptedDatabaseStore) Load(
	ctx context.Context,
	key ValueKey,
	reference ValueStoreReference,
) (domain.Envelope, error) {
	if store == nil {
		return domain.Envelope{}, domain.ErrForbidden
	}
	return store.loadInTransaction(ctx, store.database, key, reference)
}

func (store *EncryptedDatabaseStore) loadInTransaction(
	ctx context.Context,
	database sqlhost.DBTX,
	key ValueKey,
	reference ValueStoreReference,
) (domain.Envelope, error) {
	if store == nil || database == nil || key.Validate() != nil || reference.Validate() != nil || reference.Backend != store.Backend() ||
		!keyContextIdentifierPattern.MatchString(reference.Locator) {
		return domain.Envelope{}, domain.ErrForbidden
	}
	statement, arguments, err := query.NewSelectBuilder(store.renderer, encryptedValueTable).
		Columns("ciphertext", "nonce", "encrypted_data_key", "key_version").
		Where(query.And(
			query.Equal("store_reference", reference.Locator),
			query.Equal("tenant_id", key.TenantID),
			query.Equal("secret_id", key.SecretID),
			query.Equal("secret_version", key.Version),
			query.Equal("key_version", reference.KeyVersion),
		)).
		Build()
	if err != nil {
		return domain.Envelope{}, err
	}
	var envelope domain.Envelope
	err = database.QueryRowContext(ctx, statement, arguments...).Scan(
		&envelope.Ciphertext, &envelope.Nonce, &envelope.EncryptedDataKey, &envelope.KeyVersion,
	)
	if errors.Is(err, sql.ErrNoRows) {
		return domain.Envelope{}, domain.ErrForbidden
	}
	if err != nil {
		return domain.Envelope{}, err
	}
	if envelope.Validate() != nil || envelope.KeyVersion != reference.KeyVersion {
		return domain.Envelope{}, domain.ErrInvalid
	}
	return envelope.Clone(), nil
}

func (store *EncryptedDatabaseStore) Delete(
	ctx context.Context,
	key ValueKey,
	reference ValueStoreReference,
) error {
	if store == nil {
		return domain.ErrForbidden
	}
	return store.deleteInTransaction(ctx, store.database, key, reference)
}

func (store *EncryptedDatabaseStore) deleteInTransaction(
	ctx context.Context,
	database sqlhost.DBTX,
	key ValueKey,
	reference ValueStoreReference,
) error {
	if store == nil || database == nil || key.Validate() != nil || reference.Validate() != nil || reference.Backend != store.Backend() ||
		!keyContextIdentifierPattern.MatchString(reference.Locator) {
		return domain.ErrForbidden
	}
	statement, arguments, err := query.NewDeleteBuilder(store.renderer, encryptedValueTable).
		Where(query.And(
			query.Equal("store_reference", reference.Locator),
			query.Equal("tenant_id", key.TenantID),
			query.Equal("secret_id", key.SecretID),
			query.Equal("secret_version", key.Version),
			query.Equal("key_version", reference.KeyVersion),
		)).
		Build()
	if err != nil {
		return err
	}
	_, err = database.ExecContext(ctx, statement, arguments...)
	return err
}

func (store *EncryptedDatabaseStore) classify(err error) error {
	if err == nil {
		return nil
	}
	switch store.profile.ClassifyError(err) {
	case ormdriver.ErrorConflict, ormdriver.ErrorConstraintViolation:
		return domain.ErrConflict
	default:
		return err
	}
}

// ProbeRead verifies SELECT access to the envelope columns without transferring
// any stored values. This is not an encryption or decryption operation.
func (store *EncryptedDatabaseStore) ProbeRead(ctx context.Context) error {
	statement, args, err := query.NewSelectBuilder(store.renderer, encryptedValueTable).
		Columns("ciphertext", "nonce", "encrypted_data_key", "key_version").
		Where(query.And(query.Equal("secret_version", int64(0)), query.Equal("secret_version", int64(1)))).Build()
	if err != nil {
		return err
	}
	rows, err := store.database.QueryContext(ctx, statement, args...)
	if err != nil {
		return err
	}
	defer rows.Close()
	if rows.Next() {
		return errors.New("unexpected probe result")
	}
	return rows.Err()
}
