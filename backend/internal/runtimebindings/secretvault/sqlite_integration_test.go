package secretvault

import (
	"bytes"
	"context"
	"database/sql"
	"errors"
	"fmt"
	"path/filepath"
	"sync"
	"testing"
	"time"

	ormdriver "github.com/domainry/domainry-orm/driver"
	"github.com/domainry/praxis-secret/internal/composition/databasehost"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
	handlers "github.com/domainry/praxis-secret/internal/handlers/secretvault"
)

type testIDs struct {
	mu   sync.Mutex
	next int
}

func (ids *testIDs) NewID(prefix string) (string, error) {
	ids.mu.Lock()
	defer ids.mu.Unlock()
	ids.next++
	return fmt.Sprintf("%s-%d", prefix, ids.next), nil
}

type testClock struct{ now time.Time }

func (clock testClock) Now() time.Time { return clock.now }

type vaultTestApplication struct {
	repository    *SQLRepository
	capabilities  *sqliteCapabilities
	protector     *EnvelopeProtector
	fingerprinter *HMACFingerprinter
	ids           *testIDs
	clock         testClock
}

func (application *vaultTestApplication) handlerCapabilities() *sqliteCapabilities {
	if application.capabilities == nil {
		application.capabilities = &sqliteCapabilities{
			SQLRepository: application.repository, protector: application.protector,
			fingerprinter: application.fingerprinter, ids: application.ids, clock: &application.clock,
		}
	}
	return application.capabilities
}

type sqliteCapabilities struct {
	*SQLRepository
	protector     *EnvelopeProtector
	fingerprinter *HMACFingerprinter
	ids           *testIDs
	clock         *testClock
}

func (capabilities *sqliteCapabilities) Seal(ctx context.Context, binding handlers.ProtectionBinding, value domain.SecretValue) (domain.Envelope, error) {
	return capabilities.protector.Seal(ctx, binding, value)
}

func (capabilities *sqliteCapabilities) Open(ctx context.Context, binding handlers.ProtectionBinding, envelope domain.Envelope) (domain.SecretValue, error) {
	return capabilities.protector.Open(ctx, binding, envelope)
}

func (capabilities *sqliteCapabilities) Fingerprint(operation string, fields ...[]byte) (string, error) {
	return capabilities.fingerprinter.Fingerprint(operation, fields...)
}

func (capabilities *sqliteCapabilities) NewID(prefix string) (string, error) {
	return capabilities.ids.NewID(prefix)
}

func (capabilities *sqliteCapabilities) Now() time.Time { return capabilities.clock.Now() }

func (*sqliteCapabilities) Authorize(context.Context, domain.UseScope) error { return nil }

func (application *vaultTestApplication) Create(ctx context.Context, command handlers.CreateCommand) (domain.Metadata, bool, error) {
	return handlers.Create(ctx, application.handlerCapabilities(), command)
}

func (application *vaultTestApplication) List(ctx context.Context, principal domain.Principal) ([]domain.Metadata, error) {
	page, err := handlers.List(ctx, application.handlerCapabilities(), principal, handlers.MetadataPageRequest{})
	return page.Items, err
}

func (application *vaultTestApplication) ListPage(
	ctx context.Context,
	principal domain.Principal,
	request handlers.MetadataPageRequest,
) (handlers.MetadataPage, error) {
	return handlers.List(ctx, application.handlerCapabilities(), principal, request)
}

func (application *vaultTestApplication) Use(ctx context.Context, command handlers.UseCommand) (domain.SecretValue, error) {
	if command.UserID == "" {
		command.UserID = "user-a"
		command.RuntimeID = "runtime-a"
		command.WorkspaceID = "workspace-a"
	}
	return handlers.Use(ctx, application.handlerCapabilities(), command)
}

func (application *vaultTestApplication) IssueUseGrant(ctx context.Context, command handlers.IssueUseGrantCommand) (domain.PendingUseGrant, bool, error) {
	return handlers.IssueUseGrant(ctx, application.handlerCapabilities(), command)
}

func (application *vaultTestApplication) ListUseGrants(
	ctx context.Context,
	principal domain.Principal,
	secretID string,
	request handlers.UseGrantPageRequest,
) (handlers.UseGrantPage, error) {
	return handlers.ListUseGrants(ctx, application.handlerCapabilities(), principal, secretID, request)
}

func (application *vaultTestApplication) RevokeUseGrant(ctx context.Context, command handlers.RevokeUseGrantCommand) (domain.UseGrantRevocation, bool, error) {
	return handlers.RevokeUseGrant(ctx, application.handlerCapabilities(), command)
}

func (application *vaultTestApplication) Rotate(ctx context.Context, command handlers.RotateCommand) (domain.Metadata, bool, error) {
	return handlers.Rotate(ctx, application.handlerCapabilities(), command)
}

func (application *vaultTestApplication) Revoke(ctx context.Context, command handlers.RevokeCommand) (domain.Metadata, bool, error) {
	return handlers.Revoke(ctx, application.handlerCapabilities(), command)
}

func newSQLiteService(t *testing.T) (*vaultTestApplication, *SQLRepository) {
	t.Helper()
	host, err := databasehost.Open(t.Context(), databasehost.Config{
		Driver: "sqlite", SQLitePath: filepath.Join(t.TempDir(), "praxis.db"),
	})
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = host.Close() })
	migrations, err := databasehost.NewMigrationCoordinator(host)
	if err != nil {
		t.Fatal(err)
	}
	valueStore, err := NewEncryptedDatabaseStore(host.Database(), host.Profile(), host.Renderer())
	if err != nil {
		t.Fatal(err)
	}
	if err := valueStore.Prepare(t.Context(), migrations); err != nil {
		t.Fatal(err)
	}
	repository, err := NewSQLRepository(host.Database(), host.Profile(), host.Renderer(), valueStore)
	if err != nil {
		t.Fatal(err)
	}
	if err := repository.Prepare(t.Context(), migrations); err != nil {
		t.Fatal(err)
	}
	keys, err := NewLocalKeyEncryptionProvider("kek-a", map[string][]byte{"kek-a": bytes.Repeat([]byte{1}, 32)})
	if err != nil {
		t.Fatal(err)
	}
	protector, err := NewEnvelopeProtector(keys)
	if err != nil {
		t.Fatal(err)
	}
	fingerprinter, err := NewHMACFingerprinter(bytes.Repeat([]byte{2}, 32))
	if err != nil {
		t.Fatal(err)
	}
	application := &vaultTestApplication{
		repository: repository, protector: protector,
		fingerprinter: fingerprinter, ids: &testIDs{},
		clock: testClock{now: time.Date(2026, 12, 8, 16, 0, 0, 0, time.UTC)},
	}
	application.handlerCapabilities()
	return application, repository
}

func testHuman(tenantID, userID string, capabilities ...domain.Capability) domain.Principal {
	now := time.Date(2026, 12, 8, 16, 0, 0, 0, time.UTC)
	return domain.Principal{
		Type: domain.PrincipalHuman, TenantID: tenantID, SubjectID: userID,
		Audience: domain.SecretAudience, AuthorizationRevision: "revision-a", Capabilities: capabilities,
		IssuedAt: now.Add(-time.Minute), ExpiresAt: now.Add(time.Hour),
	}
}

func testGateway(tenantID string) domain.Principal {
	now := time.Date(2026, 12, 8, 16, 0, 0, 0, time.UTC)
	return domain.Principal{
		Type: domain.PrincipalService, TenantID: tenantID, SubjectID: "service:" + domain.GatewayApplication,
		ApplicationKey: domain.GatewayApplication, Audience: domain.SecretAudience, AuthorizationRevision: "revision-a",
		Capabilities: []domain.Capability{domain.CapabilityUseValue},
		IssuedAt:     now.Add(-time.Minute), ExpiresAt: now.Add(time.Minute),
	}
}

func createSecret(t *testing.T, service *vaultTestApplication, principal domain.Principal, key, plaintext string) domain.Metadata {
	t.Helper()
	value, err := domain.NewSecretValue([]byte(plaintext))
	if err != nil {
		t.Fatal(err)
	}
	defer value.Destroy()
	metadata, _, err := service.Create(t.Context(), handlers.CreateCommand{
		Principal:      principal,
		Owner:          domain.Owner{Type: domain.OwnerUser, UserID: principal.SubjectID},
		Name:           "Provider credential",
		Kind:           "provider_api_key",
		Value:          value,
		IdempotencyKey: key,
	})
	if err != nil {
		t.Fatal(err)
	}
	return metadata
}

func TestSQLiteSecretVaultScopesOwnersAndIdempotencyByTenant(t *testing.T) {
	service, _ := newSQLiteService(t)
	tenantA := testHuman("tenant-a", "user-a", domain.CapabilityManageOwn)
	tenantB := testHuman("tenant-b", "user-b", domain.CapabilityManageOwn)
	secretA := createSecret(t, service, tenantA, "request-a", "token-a")
	secretB := createSecret(t, service, tenantB, "request-a", "token-b")
	if secretA.SecretID == secretB.SecretID || secretA.TenantID == secretB.TenantID {
		t.Fatalf("tenant records collapsed: a=%+v b=%+v", secretA, secretB)
	}
	if got := encryptedValueCount(t, service.repository); got != 2 {
		t.Fatalf("encrypted value count after two tenant creates=%d", got)
	}

	items, err := service.List(t.Context(), tenantA)
	if err != nil || len(items) != 1 || items[0].SecretID != secretA.SecretID {
		t.Fatalf("tenant-a list=%+v err=%v", items, err)
	}
	otherUser := testHuman("tenant-a", "user-b", domain.CapabilityManageOwn)
	items, err = service.List(t.Context(), otherUser)
	if err != nil || len(items) != 0 {
		t.Fatalf("other user list=%+v err=%v", items, err)
	}

	replayValue, _ := domain.NewSecretValue([]byte("token-a"))
	replayed, wasReplay, err := service.Create(t.Context(), handlers.CreateCommand{
		Principal: tenantA, Owner: domain.Owner{Type: domain.OwnerUser, UserID: "user-a"},
		Name: "Provider credential", Kind: "provider_api_key", Value: replayValue, IdempotencyKey: "request-a",
	})
	replayValue.Destroy()
	if err != nil || !wasReplay || replayed.SecretID != secretA.SecretID {
		t.Fatalf("replayed=%+v wasReplay=%t err=%v", replayed, wasReplay, err)
	}
	if got := encryptedValueCount(t, service.repository); got != 2 {
		t.Fatalf("idempotent replay leaked an orphan value: count=%d", got)
	}

	conflictingValue, _ := domain.NewSecretValue([]byte("different-token"))
	_, _, err = service.Create(t.Context(), handlers.CreateCommand{
		Principal: tenantA, Owner: domain.Owner{Type: domain.OwnerUser, UserID: "user-a"},
		Name: "Provider credential", Kind: "provider_api_key", Value: conflictingValue, IdempotencyKey: "request-a",
	})
	conflictingValue.Destroy()
	if !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("idempotency mismatch accepted: %v", err)
	}
	if got := encryptedValueCount(t, service.repository); got != 2 {
		t.Fatalf("conflicting replay leaked an orphan value: count=%d", got)
	}

	duplicateValue, _ := domain.NewSecretValue([]byte("duplicate-token"))
	_, _, err = service.Create(t.Context(), handlers.CreateCommand{
		Principal: tenantA, Owner: domain.Owner{Type: domain.OwnerUser, UserID: "user-a"},
		Name: "Provider credential", Kind: "provider_api_key", Value: duplicateValue, IdempotencyKey: "request-duplicate-name",
	})
	duplicateValue.Destroy()
	if !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("duplicate secret name accepted: %v", err)
	}
	if got := encryptedValueCount(t, service.repository); got != 2 {
		t.Fatalf("rolled back metadata conflict leaked an orphan value: count=%d", got)
	}
}

func TestSQLiteSecretMutationsFenceStaleWritersAndReplayOriginalResult(t *testing.T) {
	service, _ := newSQLiteService(t)
	principal := testHuman("tenant-a", "user-a", domain.CapabilityManageOwn)
	created := createSecret(t, service, principal, "request-create", "token-v1")

	rotate := func(key, value string) (domain.Metadata, bool, error) {
		secret, err := domain.NewSecretValue([]byte(value))
		if err != nil {
			t.Fatal(err)
		}
		defer secret.Destroy()
		return service.Rotate(t.Context(), handlers.RotateCommand{
			Principal: principal, SecretID: created.SecretID, ExpectedVersion: 1,
			Value: secret, IdempotencyKey: key,
		})
	}
	rotated, replayed, err := rotate("request-rotate", "token-v2")
	if err != nil || replayed || rotated.Version != 2 {
		t.Fatalf("rotated=%+v replayed=%t err=%v", rotated, replayed, err)
	}
	replayedRotation, replayed, err := rotate("request-rotate", "token-v2")
	if err != nil || !replayed || replayedRotation != rotated {
		t.Fatalf("rotation replay=%+v replayed=%t err=%v", replayedRotation, replayed, err)
	}
	if _, _, err := rotate("request-rotate", "changed-token"); !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("changed rotation replay=%v", err)
	}
	if _, _, err := rotate("stale-rotate", "token-v3"); !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("stale rotation=%v", err)
	}

	revoke := handlers.RevokeCommand{
		Principal: principal, SecretID: created.SecretID, ExpectedVersion: 2,
		Reason: "credential retired", IdempotencyKey: "request-revoke",
	}
	revoked, replayed, err := service.Revoke(t.Context(), revoke)
	if err != nil || replayed || revoked.Status != domain.StatusRevoked || revoked.Version != 3 {
		t.Fatalf("revoked=%+v replayed=%t err=%v", revoked, replayed, err)
	}
	replayedRevocation, replayed, err := service.Revoke(t.Context(), revoke)
	if err != nil || !replayed || replayedRevocation != revoked {
		t.Fatalf("revocation replay=%+v replayed=%t err=%v", replayedRevocation, replayed, err)
	}
	revoke.IdempotencyKey = "stale-revoke"
	if _, _, err := service.Revoke(t.Context(), revoke); !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("stale revocation=%v", err)
	}
}

func TestSQLiteEncryptedValueStoreUsesOpaqueReferenceAndExactScope(t *testing.T) {
	service, repository := newSQLiteService(t)
	metadata := createSecret(t, service, testHuman("tenant-a", "user-a", domain.CapabilityManageOwn), "request-a", "provider-token")
	var reference ValueStoreReference
	err := repository.database.QueryRowContext(
		t.Context(),
		`SELECT value_store_backend, value_store_reference, key_version FROM praxis_secrets WHERE tenant_id = ? AND secret_id = ?`,
		metadata.TenantID,
		metadata.SecretID,
	).Scan(&reference.Backend, &reference.Locator, &reference.KeyVersion)
	if err != nil || reference.Validate() != nil || reference.Backend != EncryptedDatabaseBackend {
		t.Fatalf("stored value reference=%v err=%v", reference, err)
	}
	store, ok := repository.values.(*EncryptedDatabaseStore)
	if !ok {
		t.Fatalf("unexpected value store %T", repository.values)
	}
	key := valueKey(metadata, "")
	envelope, err := store.Load(t.Context(), key, reference)
	if err != nil || envelope.Validate() != nil || envelope.KeyVersion != metadata.KeyVersion {
		t.Fatalf("exact value load failed: envelope=%v err=%v", envelope, err)
	}
	for name, mutate := range map[string]func(*ValueKey, *ValueStoreReference){
		"tenant":    func(value *ValueKey, _ *ValueStoreReference) { value.TenantID = "tenant-b" },
		"secret":    func(value *ValueKey, _ *ValueStoreReference) { value.SecretID = "secret-other" },
		"version":   func(value *ValueKey, _ *ValueStoreReference) { value.Version++ },
		"reference": func(_ *ValueKey, value *ValueStoreReference) { value.Locator = "value-other" },
		"backend":   func(_ *ValueKey, value *ValueStoreReference) { value.Backend = "aws_secrets_manager" },
	} {
		t.Run(name, func(t *testing.T) {
			candidateKey, candidateReference := key, reference
			mutate(&candidateKey, &candidateReference)
			if _, err := store.Load(t.Context(), candidateKey, candidateReference); !errors.Is(err, domain.ErrForbidden) {
				t.Fatalf("mismatched value scope accepted: %v", err)
			}
		})
	}
}

func encryptedValueCount(t *testing.T, repository *SQLRepository) int {
	t.Helper()
	var count int
	if err := repository.database.QueryRowContext(t.Context(), `SELECT COUNT(*) FROM praxis_secret_encrypted_values`).Scan(&count); err != nil {
		t.Fatal(err)
	}
	return count
}

var errAmbiguousCommit = errors.New("commit outcome unavailable")

type ambiguousCommitProfile struct {
	ormdriver.Profile
	applyCommit bool
}

func (profile ambiguousCommitProfile) BeginWrite(ctx context.Context, database *sql.DB) (ormdriver.Transaction, error) {
	transaction, err := profile.Profile.BeginWrite(ctx, database)
	if err != nil {
		return nil, err
	}
	return ambiguousCommitTransaction{Transaction: transaction, applyCommit: profile.applyCommit}, nil
}

type ambiguousCommitTransaction struct {
	ormdriver.Transaction
	applyCommit bool
}

func (transaction ambiguousCommitTransaction) Commit(ctx context.Context) error {
	if transaction.applyCommit {
		if err := transaction.Transaction.Commit(ctx); err != nil {
			return err
		}
	}
	return errAmbiguousCommit
}

type externalStoredValue struct {
	key      ValueKey
	envelope domain.Envelope
}

type testExternalValueStore struct {
	mu          sync.Mutex
	values      map[string]externalStoredValue
	deleteCalls int
}

func newTestExternalValueStore() *testExternalValueStore {
	return &testExternalValueStore{values: make(map[string]externalStoredValue)}
}

func (store *testExternalValueStore) Backend() string { return "test_external" }

func (store *testExternalValueStore) Store(_ context.Context, key ValueKey, envelope domain.Envelope) (ValueStoreReference, error) {
	if key.Validate() != nil || key.MutationFingerprint == "" || envelope.Validate() != nil {
		return ValueStoreReference{}, domain.ErrInvalid
	}
	store.mu.Lock()
	defer store.mu.Unlock()
	locator := fmt.Sprintf("value:%s:%s:%d", key.TenantID, key.SecretID, key.Version)
	if existing, found := store.values[locator]; found {
		if existing.key != key {
			return ValueStoreReference{}, domain.ErrConflict
		}
		return ValueStoreReference{Backend: store.Backend(), Locator: locator, KeyVersion: existing.envelope.KeyVersion}, nil
	}
	store.values[locator] = externalStoredValue{key: key, envelope: envelope.Clone()}
	return ValueStoreReference{Backend: store.Backend(), Locator: locator, KeyVersion: envelope.KeyVersion}, nil
}

func (store *testExternalValueStore) Load(_ context.Context, key ValueKey, reference ValueStoreReference) (domain.Envelope, error) {
	store.mu.Lock()
	defer store.mu.Unlock()
	stored, found := store.values[reference.Locator]
	if !found {
		return domain.Envelope{}, domain.ErrNotFound
	}
	key.MutationFingerprint = stored.key.MutationFingerprint
	if stored.key != key || reference.Backend != store.Backend() || reference.KeyVersion != stored.envelope.KeyVersion {
		return domain.Envelope{}, domain.ErrForbidden
	}
	return stored.envelope.Clone(), nil
}

func (store *testExternalValueStore) Delete(_ context.Context, key ValueKey, reference ValueStoreReference) error {
	store.mu.Lock()
	defer store.mu.Unlock()
	stored, found := store.values[reference.Locator]
	if !found {
		return domain.ErrNotFound
	}
	if stored.key != key || reference.Backend != store.Backend() || reference.KeyVersion != stored.envelope.KeyVersion {
		return domain.ErrForbidden
	}
	delete(store.values, reference.Locator)
	store.deleteCalls++
	return nil
}

func (store *testExternalValueStore) counts() (int, int) {
	store.mu.Lock()
	defer store.mu.Unlock()
	return len(store.values), store.deleteCalls
}

func newExternalSQLiteService(t *testing.T, applyCommit bool) (*vaultTestApplication, *SQLRepository, *testExternalValueStore) {
	t.Helper()
	host, err := databasehost.Open(t.Context(), databasehost.Config{
		Driver: "sqlite", SQLitePath: filepath.Join(t.TempDir(), "praxis.db"),
	})
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = host.Close() })
	migrations, err := databasehost.NewMigrationCoordinator(host)
	if err != nil {
		t.Fatal(err)
	}
	store := newTestExternalValueStore()
	repository, err := NewSQLRepository(host.Database(), host.Profile(), host.Renderer(), store)
	if err != nil {
		t.Fatal(err)
	}
	if err := repository.Prepare(t.Context(), migrations); err != nil {
		t.Fatal(err)
	}
	repository.profile = ambiguousCommitProfile{Profile: host.Profile(), applyCommit: applyCommit}
	keys, err := NewLocalKeyEncryptionProvider("kek-a", map[string][]byte{"kek-a": bytes.Repeat([]byte{1}, 32)})
	if err != nil {
		t.Fatal(err)
	}
	protector, err := NewEnvelopeProtector(keys)
	if err != nil {
		t.Fatal(err)
	}
	fingerprinter, err := NewHMACFingerprinter(bytes.Repeat([]byte{2}, 32))
	if err != nil {
		t.Fatal(err)
	}
	return &vaultTestApplication{
		repository: repository, protector: protector, fingerprinter: fingerprinter, ids: &testIDs{},
		clock: testClock{now: time.Date(2026, 12, 8, 16, 0, 0, 0, time.UTC)},
	}, repository, store
}

func TestExternalStoreConfirmsAmbiguousCommittedCreateAndRotateWithoutDeletingValues(t *testing.T) {
	service, _, store := newExternalSQLiteService(t, true)
	principal := testHuman("tenant-a", "user-a", domain.CapabilityManageOwn)
	created := createSecret(t, service, principal, "request-create", "token-v1")
	if values, deletes := store.counts(); values != 1 || deletes != 0 {
		t.Fatalf("after create values=%d deletes=%d", values, deletes)
	}
	replayValue, err := domain.NewSecretValue([]byte("token-v1"))
	if err != nil {
		t.Fatal(err)
	}
	replayed, wasReplay, err := service.Create(t.Context(), handlers.CreateCommand{
		Principal: principal, Owner: domain.Owner{Type: domain.OwnerUser, UserID: principal.SubjectID},
		Name: "Provider credential", Kind: "provider_api_key", Value: replayValue, IdempotencyKey: "request-create",
	})
	replayValue.Destroy()
	if err != nil || !wasReplay || replayed.SecretID != created.SecretID {
		t.Fatalf("replayed=%+v wasReplay=%t err=%v", replayed, wasReplay, err)
	}
	rotationValue, err := domain.NewSecretValue([]byte("token-v2"))
	if err != nil {
		t.Fatal(err)
	}
	rotated, wasReplay, err := service.Rotate(t.Context(), handlers.RotateCommand{
		Principal: principal, SecretID: created.SecretID, ExpectedVersion: created.Version,
		Value: rotationValue, IdempotencyKey: "request-rotate",
	})
	rotationValue.Destroy()
	if err != nil || wasReplay || rotated.Version != created.Version+1 {
		t.Fatalf("rotated=%+v wasReplay=%t err=%v", rotated, wasReplay, err)
	}
	if values, deletes := store.counts(); values != 2 || deletes != 0 {
		t.Fatalf("after rotate values=%d deletes=%d", values, deletes)
	}
}

func TestExternalStoreCompensatesWhenCommitDefinitelyDidNotApply(t *testing.T) {
	service, repository, store := newExternalSQLiteService(t, false)
	principal := testHuman("tenant-a", "user-a", domain.CapabilityManageOwn)
	value, err := domain.NewSecretValue([]byte("token-v1"))
	if err != nil {
		t.Fatal(err)
	}
	_, _, err = service.Create(t.Context(), handlers.CreateCommand{
		Principal: principal, Owner: domain.Owner{Type: domain.OwnerUser, UserID: principal.SubjectID},
		Name: "Provider credential", Kind: "provider_api_key", Value: value, IdempotencyKey: "request-create",
	})
	value.Destroy()
	if !errors.Is(err, errAmbiguousCommit) {
		t.Fatalf("definitely uncommitted create result: %v", err)
	}
	if values, deletes := store.counts(); values != 0 || deletes != 1 {
		t.Fatalf("after compensation values=%d deletes=%d", values, deletes)
	}
	var count int
	if err := repository.database.QueryRowContext(t.Context(), `SELECT COUNT(*) FROM praxis_secrets`).Scan(&count); err != nil || count != 0 {
		t.Fatalf("metadata count=%d err=%v", count, err)
	}
}

func TestSQLiteTenantManagerListsOnlyTenantOwnedSecrets(t *testing.T) {
	service, _ := newSQLiteService(t)
	user := testHuman("tenant-a", "user-a", domain.CapabilityManageOwn)
	private := createSecret(t, service, user, "request-private", "private-token")
	admin := testHuman("tenant-a", "admin-a", domain.CapabilityManageTenant)

	items, err := service.List(t.Context(), admin)
	if err != nil || len(items) != 0 {
		t.Fatalf("tenant manager enumerated user-private secrets: items=%+v err=%v", items, err)
	}

	value, err := domain.NewSecretValue([]byte("tenant-token"))
	if err != nil {
		t.Fatal(err)
	}
	tenantOwned, _, err := service.Create(t.Context(), handlers.CreateCommand{
		Principal: admin, Owner: domain.Owner{Type: domain.OwnerTenant}, Name: "Tenant provider credential",
		Kind: "provider_api_key", Value: value, IdempotencyKey: "request-tenant",
	})
	value.Destroy()
	if err != nil {
		t.Fatal(err)
	}

	items, err = service.List(t.Context(), admin)
	if err != nil || len(items) != 1 || items[0].SecretID != tenantOwned.SecretID || items[0].Owner.Type != domain.OwnerTenant {
		t.Fatalf("tenant manager list=%+v err=%v", items, err)
	}
	items, err = service.List(t.Context(), user)
	if err != nil || len(items) != 1 || items[0].SecretID != private.SecretID || items[0].Owner.Type != domain.OwnerUser {
		t.Fatalf("user-private list=%+v err=%v", items, err)
	}
}

func TestSQLiteUserSecretListKeysetPaginationIsCompleteAndTenantScoped(t *testing.T) {
	service, _ := newSQLiteService(t)
	user := testHuman("tenant-a", "user-a", domain.CapabilityManageOwn)
	created := make(map[string]struct{}, 5)
	for index := 0; index < 5; index++ {
		if index > 1 {
			service.clock.now = service.clock.now.Add(time.Millisecond)
		}
		value, err := domain.NewSecretValue([]byte(fmt.Sprintf("token-%d", index)))
		if err != nil {
			t.Fatal(err)
		}
		metadata, _, err := service.Create(t.Context(), handlers.CreateCommand{
			Principal: user, Owner: domain.Owner{Type: domain.OwnerUser, UserID: user.SubjectID},
			Name: fmt.Sprintf("Provider credential %d", index), Kind: "provider_api_key", Value: value,
			IdempotencyKey: fmt.Sprintf("request-page-%d", index),
		})
		value.Destroy()
		if err != nil {
			t.Fatal(err)
		}
		created[metadata.SecretID] = struct{}{}
	}
	otherTenant := testHuman("tenant-b", "user-b", domain.CapabilityManageOwn)
	otherValue, _ := domain.NewSecretValue([]byte("other-token"))
	_, _, err := service.Create(t.Context(), handlers.CreateCommand{
		Principal: otherTenant, Owner: domain.Owner{Type: domain.OwnerUser, UserID: otherTenant.SubjectID},
		Name: "Other tenant credential", Kind: "provider_api_key", Value: otherValue, IdempotencyKey: "request-other-tenant",
	})
	otherValue.Destroy()
	if err != nil {
		t.Fatal(err)
	}

	seen := map[string]struct{}{}
	request := handlers.MetadataPageRequest{Limit: 2}
	for pageNumber := 0; pageNumber < 10; pageNumber++ {
		page, err := service.ListPage(t.Context(), user, request)
		if err != nil {
			t.Fatal(err)
		}
		if len(page.Items) == 0 {
			t.Fatalf("empty non-terminal page %d", pageNumber)
		}
		for _, item := range page.Items {
			if item.TenantID != "tenant-a" || item.Owner.UserID != "user-a" {
				t.Fatalf("cross-scope item=%+v", item)
			}
			if _, duplicate := seen[item.SecretID]; duplicate {
				t.Fatalf("duplicate item %s", item.SecretID)
			}
			seen[item.SecretID] = struct{}{}
		}
		if page.Next == nil {
			break
		}
		request.After = page.Next
	}
	if len(seen) != len(created) {
		t.Fatalf("seen=%v created=%v", seen, created)
	}
	for secretID := range created {
		if _, found := seen[secretID]; !found {
			t.Fatalf("secret %s missing from pagination", secretID)
		}
	}
}

func TestSQLitePendingGrantActivatesOnlyForExactGatewayScope(t *testing.T) {
	service, repository := newSQLiteService(t)
	human := testHuman("tenant-a", "user-a", domain.CapabilityManageOwn)
	metadata := createSecret(t, service, human, "request-a", "provider-token")
	command := handlers.IssueUseGrantCommand{
		Principal: human, SecretID: metadata.SecretID, RouteKey: "route-a", RouteRevision: "route-revision-a", ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a",
		Purpose: domain.NativeModelPurpose, TTL: time.Hour, IdempotencyKey: "request-grant",
	}
	grant, replayed, err := service.IssueUseGrant(t.Context(), command)
	if err != nil || replayed || grant.Validate() != nil {
		t.Fatalf("grant=%+v replayed=%t err=%v", grant, replayed, err)
	}
	service.clock.now = service.clock.now.Add(time.Second)
	replayedGrant, replayed, err := service.IssueUseGrant(t.Context(), command)
	if err != nil || !replayed || replayedGrant != grant {
		t.Fatalf("replayed_grant=%+v replayed=%t err=%v", replayedGrant, replayed, err)
	}

	var active bool
	var authorizationRevision string
	var grantRevision int64
	if err := repository.database.QueryRowContext(
		t.Context(),
		`SELECT active, authorization_revision, revision FROM praxis_secret_use_grants WHERE tenant_id = ? AND grant_id = ?`,
		grant.TenantID, grant.GrantID,
	).Scan(&active, &authorizationRevision, &grantRevision); err != nil || active || authorizationRevision != "" || grantRevision != 1 {
		t.Fatalf("pending row active=%t authorization_revision=%q revision=%d err=%v", active, authorizationRevision, grantRevision, err)
	}

	baseUse := handlers.UseCommand{
		Principal: testGateway("tenant-a"), GrantID: grant.GrantID, SecretID: metadata.SecretID,
		RouteKey: grant.RouteKey, RouteRevision: grant.RouteRevision, ConnectionKey: grant.ConnectionKey, ConnectionRevision: grant.ConnectionRevision, Purpose: grant.Purpose,
	}
	for name, mutate := range map[string]func(*handlers.UseCommand){
		"tenant": func(value *handlers.UseCommand) { value.Principal = testGateway("tenant-b") },
		"secret": func(value *handlers.UseCommand) { value.SecretID = "secret-other" },
		"route":  func(value *handlers.UseCommand) { value.RouteKey = "route-b" },
		"route revision": func(value *handlers.UseCommand) {
			value.RouteRevision = "route-revision-b"
		},
		"connection": func(value *handlers.UseCommand) {
			value.ConnectionKey = "connection-b"
		},
		"connection revision": func(value *handlers.UseCommand) {
			value.ConnectionRevision = "connection-revision-b"
		},
		"purpose": func(value *handlers.UseCommand) { value.Purpose = "git_clone" },
	} {
		t.Run(name, func(t *testing.T) {
			candidate := baseUse
			mutate(&candidate)
			if _, err := service.Use(t.Context(), candidate); !errors.Is(err, domain.ErrForbidden) {
				t.Fatalf("mismatched scope activated pending grant: %v", err)
			}
		})
	}
	if err := repository.database.QueryRowContext(
		t.Context(),
		`SELECT active, authorization_revision, revision FROM praxis_secret_use_grants WHERE tenant_id = ? AND grant_id = ?`,
		grant.TenantID, grant.GrantID,
	).Scan(&active, &authorizationRevision, &grantRevision); err != nil || active || authorizationRevision != "" || grantRevision != 1 {
		t.Fatalf("rejected attempts changed pending row: active=%t authorization_revision=%q revision=%d err=%v", active, authorizationRevision, grantRevision, err)
	}

	type useResult struct {
		value string
		err   error
	}
	results := make(chan useResult, 2)
	for range 2 {
		go func() {
			value, useErr := service.Use(t.Context(), baseUse)
			if useErr != nil {
				results <- useResult{err: useErr}
				return
			}
			content := value.Bytes()
			value.Destroy()
			results <- useResult{value: string(content)}
		}()
	}
	for range 2 {
		result := <-results
		if result.err != nil || result.value != "provider-token" {
			t.Fatalf("concurrent first use value=%q err=%v", result.value, result.err)
		}
	}
	if err := repository.database.QueryRowContext(
		t.Context(),
		`SELECT active, authorization_revision, revision FROM praxis_secret_use_grants WHERE tenant_id = ? AND grant_id = ?`,
		grant.TenantID, grant.GrantID,
	).Scan(&active, &authorizationRevision, &grantRevision); err != nil || !active || authorizationRevision != "revision-a" || grantRevision != 2 {
		t.Fatalf("activated row active=%t authorization_revision=%q revision=%d err=%v", active, authorizationRevision, grantRevision, err)
	}

	value, err := service.Use(t.Context(), baseUse)
	if err != nil || string(value.Bytes()) != "provider-token" {
		t.Fatalf("same revision reuse value=%v err=%v", value, err)
	}
	value.Destroy()
	rotatedPrincipal := testGateway("tenant-a")
	rotatedPrincipal.AuthorizationRevision = "revision-b"
	wrongRevision := baseUse
	wrongRevision.Principal = rotatedPrincipal
	if _, err := service.Use(t.Context(), wrongRevision); !errors.Is(err, domain.ErrForbidden) {
		t.Fatalf("rotated service revision reused pinned grant: %v", err)
	}

	replacement, err := domain.NewSecretValue([]byte("replacement-token"))
	if err != nil {
		t.Fatal(err)
	}
	rotated, _, err := service.Rotate(t.Context(), handlers.RotateCommand{
		Principal: human, SecretID: metadata.SecretID, ExpectedVersion: metadata.Version,
		Value: replacement, IdempotencyKey: "request-rotate",
	})
	replacement.Destroy()
	if err != nil || rotated.Version != metadata.Version+1 {
		t.Fatalf("rotated=%+v err=%v", rotated, err)
	}
	if _, err := service.Use(t.Context(), baseUse); !errors.Is(err, domain.ErrForbidden) {
		t.Fatalf("old grant survived secret rotation: %v", err)
	}

	var principalType, userID, runtimeID, applicationKey, audience, result string
	var secretVersion int64
	err = repository.database.QueryRowContext(
		t.Context(),
		`SELECT principal_type, user_id, runtime_id, application_key, audience, secret_version, result
		 FROM praxis_secret_audit_events WHERE event = ? ORDER BY occurred_at_ms DESC LIMIT 1`,
		"secret.use_authorized",
	).Scan(&principalType, &userID, &runtimeID, &applicationKey, &audience, &secretVersion, &result)
	if err != nil || principalType != string(domain.PrincipalService) || userID != "" || runtimeID != "" ||
		applicationKey != domain.GatewayApplication || audience != domain.SecretAudience || secretVersion != metadata.Version ||
		result != string(domain.AuditResultSucceeded) {
		t.Fatalf("audit actor/scope/result mismatch: principal=%s user=%s runtime=%s app=%s audience=%s version=%d result=%s err=%v",
			principalType, userID, runtimeID, applicationKey, audience, secretVersion, result, err)
	}
}

func TestSQLiteUseGrantRevocationIsAtomicIdempotentAndStopsUse(t *testing.T) {
	for _, activate := range []bool{false, true} {
		name := "pending"
		if activate {
			name = "active"
		}
		t.Run(name, func(t *testing.T) {
			service, repository := newSQLiteService(t)
			human := testHuman("tenant-a", "user-a", domain.CapabilityManageOwn)
			metadata := createSecret(t, service, human, "request-create", "provider-token")
			grant, replayed, err := service.IssueUseGrant(t.Context(), handlers.IssueUseGrantCommand{
				Principal: human, SecretID: metadata.SecretID, RouteKey: "route-a", RouteRevision: "route-revision-a",
				ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a",
				Purpose: domain.NativeModelPurpose, TTL: time.Hour, IdempotencyKey: "request-grant",
			})
			if err != nil || replayed {
				t.Fatalf("grant=%+v replayed=%t err=%v", grant, replayed, err)
			}
			page, err := service.ListUseGrants(t.Context(), human, metadata.SecretID, handlers.UseGrantPageRequest{Limit: 1})
			if err != nil || len(page.Items) != 1 || page.Items[0].GrantID != grant.GrantID || page.Next != nil {
				t.Fatalf("grant page=%+v err=%v", page, err)
			}
			if _, err := service.ListUseGrants(
				t.Context(), testHuman("tenant-b", "user-b", domain.CapabilityManageOwn), metadata.SecretID, handlers.UseGrantPageRequest{},
			); !errors.Is(err, domain.ErrNotFound) && !errors.Is(err, domain.ErrForbidden) {
				t.Fatalf("cross-tenant grant list: %v", err)
			}
			use := handlers.UseCommand{
				Principal: testGateway("tenant-a"), GrantID: grant.GrantID, SecretID: grant.SecretID,
				RouteKey: grant.RouteKey, RouteRevision: grant.RouteRevision,
				ConnectionKey: grant.ConnectionKey, ConnectionRevision: grant.ConnectionRevision, Purpose: grant.Purpose,
			}
			if activate {
				value, err := service.Use(t.Context(), use)
				if err != nil {
					t.Fatal(err)
				}
				value.Destroy()
			}
			if _, _, err := service.RevokeUseGrant(t.Context(), handlers.RevokeUseGrantCommand{
				Principal: testHuman("tenant-a", "admin-a", domain.CapabilityManageTenant),
				SecretID:  metadata.SecretID, GrantID: grant.GrantID, ExpectedRevision: 1,
				Reason: "not allowed", IdempotencyKey: "wrong-owner",
			}); !errors.Is(err, domain.ErrForbidden) {
				t.Fatalf("tenant manager revoked user-private grant: %v", err)
			}
			service.clock.now = service.clock.now.Add(time.Second)
			command := handlers.RevokeUseGrantCommand{
				Principal: human, SecretID: metadata.SecretID, GrantID: grant.GrantID,
				ExpectedRevision: 1, Reason: "route retired", IdempotencyKey: "request-grant-revoke",
			}
			if activate {
				command.ExpectedRevision = 2
			}
			revocation, replayed, err := service.RevokeUseGrant(t.Context(), command)
			if err != nil || replayed || revocation.Validate() != nil || !revocation.RevokedAt.Equal(service.clock.now) {
				t.Fatalf("revocation=%+v replayed=%t err=%v", revocation, replayed, err)
			}
			var active bool
			var revision int64
			var revokedAt int64
			if err := repository.database.QueryRowContext(
				t.Context(),
				`SELECT active, revision, revoked_at_ms FROM praxis_secret_use_grants WHERE tenant_id = ? AND grant_id = ?`,
				grant.TenantID, grant.GrantID,
			).Scan(&active, &revision, &revokedAt); err != nil || active || revision != revocation.Revision || revokedAt != revocation.RevokedAt.UnixMilli() {
				t.Fatalf("active=%t revision=%d revoked_at=%d err=%v", active, revision, revokedAt, err)
			}
			if _, err := service.Use(t.Context(), use); !errors.Is(err, domain.ErrForbidden) {
				t.Fatalf("revoked grant remained usable: %v", err)
			}
			service.clock.now = service.clock.now.Add(time.Second)
			replayedRevocation, replayed, err := service.RevokeUseGrant(t.Context(), command)
			if err != nil || !replayed || replayedRevocation != revocation {
				t.Fatalf("replayed=%+v replayed_flag=%t err=%v", replayedRevocation, replayed, err)
			}
			changed := command
			changed.IdempotencyKey = "different-request"
			if _, _, err := service.RevokeUseGrant(t.Context(), changed); !errors.Is(err, domain.ErrConflict) {
				t.Fatalf("second revocation with different idempotency key: %v", err)
			}
			var event, userID, routeRevision, connectionRevision, result string
			if err := repository.database.QueryRowContext(
				t.Context(),
				`SELECT event, user_id, route_revision, connection_revision, result
				 FROM praxis_secret_audit_events WHERE tenant_id = ? AND grant_id = ? AND event = ?`,
				grant.TenantID, grant.GrantID, "secret.grant_changed",
			).Scan(&event, &userID, &routeRevision, &connectionRevision, &result); err != nil ||
				event != "secret.grant_changed" || userID != "user-a" || routeRevision != grant.RouteRevision ||
				connectionRevision != grant.ConnectionRevision || result != string(domain.AuditResultSucceeded) {
				t.Fatalf("event=%s user=%s route_revision=%s connection_revision=%s result=%s err=%v",
					event, userID, routeRevision, connectionRevision, result, err)
			}
			if _, err := repository.ManagedUseGrant(t.Context(), "tenant-b", metadata.SecretID, grant.GrantID); !errors.Is(err, domain.ErrForbidden) {
				t.Fatalf("cross-tenant grant lookup: %v", err)
			}
		})
	}
}
