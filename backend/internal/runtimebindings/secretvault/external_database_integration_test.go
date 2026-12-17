package secretvault

import (
	"bytes"
	"errors"
	"os"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/domainry/praxis-secret/internal/composition/databasehost"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
	handlers "github.com/domainry/praxis-secret/internal/handlers/secretvault"
)

type externalDatabaseTarget struct {
	name   string
	driver string
	dsn    string
	schema string
}

func TestExternalDatabaseSecretVaultContract(t *testing.T) {
	targets := externalDatabaseTargets()
	if len(targets) == 0 {
		t.Skip("external database contract requires an explicit test DSN")
	}
	for _, target := range targets {
		target := target
		t.Run(target.name, func(t *testing.T) {
			service, repository := newExternalDatabaseService(t, target)
			runExternalDatabaseSecretVaultContract(t, service, repository)
		})
	}
}

func externalDatabaseTargets() []externalDatabaseTarget {
	definitions := []struct {
		name       string
		driver     string
		dsnKey     string
		schemaKey  string
		defaultSQL string
	}{
		{name: "postgres", driver: "postgres", dsnKey: "PRAXIS_SECRET_TEST_POSTGRES_DSN", schemaKey: "PRAXIS_SECRET_TEST_POSTGRES_SCHEMA", defaultSQL: "public"},
		{name: "mysql", driver: "mysql", dsnKey: "PRAXIS_SECRET_TEST_MYSQL_DSN"},
		{name: "tidb", driver: "tidb", dsnKey: "PRAXIS_SECRET_TEST_TIDB_DSN"},
	}
	targets := make([]externalDatabaseTarget, 0, len(definitions))
	for _, definition := range definitions {
		dsn := os.Getenv(definition.dsnKey)
		if dsn == "" {
			continue
		}
		schema := definition.defaultSQL
		if definition.schemaKey != "" && os.Getenv(definition.schemaKey) != "" {
			schema = os.Getenv(definition.schemaKey)
		}
		targets = append(targets, externalDatabaseTarget{
			name: definition.name, driver: definition.driver, dsn: dsn, schema: schema,
		})
	}
	return targets
}

func newExternalDatabaseService(t *testing.T, target externalDatabaseTarget) (*vaultTestApplication, *SQLRepository) {
	t.Helper()
	if target.name == "tidb" {
		wrongHost, wrongErr := databasehost.Open(t.Context(), databasehost.Config{Driver: "mysql", DSN: target.dsn})
		if wrongHost != nil {
			_ = wrongHost.Close()
		}
		if wrongErr == nil || strings.Contains(wrongErr.Error(), target.dsn) {
			t.Fatalf("TiDB accepted the MySQL transaction profile or leaked its DSN: %v", wrongErr)
		}
	}
	host, err := databasehost.Open(t.Context(), databasehost.Config{
		Driver: target.driver,
		DSN:    target.dsn,
		Schema: target.schema,
	})
	if err != nil {
		t.Fatalf("open %s test database: %v", target.name, err)
	}
	t.Cleanup(func() { _ = host.Close() })
	if target.name == "tidb" {
		var transactionMode, isolation string
		if err := host.Database().QueryRowContext(t.Context(), "SELECT @@tidb_txn_mode, @@transaction_isolation").Scan(&transactionMode, &isolation); err != nil {
			t.Fatalf("read TiDB transaction contract: %v", err)
		}
		if !strings.EqualFold(transactionMode, "pessimistic") || !strings.EqualFold(isolation, "REPEATABLE-READ") {
			t.Fatalf("TiDB transaction contract mode=%s isolation=%s", transactionMode, isolation)
		}
	}
	migrations, err := databasehost.NewMigrationCoordinator(host)
	if err != nil {
		t.Fatal(err)
	}
	valueStore, err := NewEncryptedDatabaseStore(host.Database(), host.Profile(), host.Renderer())
	if err != nil {
		t.Fatal(err)
	}
	if err := valueStore.Prepare(t.Context(), migrations); err != nil {
		t.Fatalf("prepare %s value store: %v", target.name, err)
	}
	repository, err := NewSQLRepository(host.Database(), host.Profile(), host.Renderer(), valueStore)
	if err != nil {
		t.Fatal(err)
	}
	if err := repository.Prepare(t.Context(), migrations); err != nil {
		t.Fatalf("prepare %s repository: %v", target.name, err)
	}
	if err := valueStore.Prepare(t.Context(), migrations); err != nil {
		t.Fatalf("replay %s value-store migration: %v", target.name, err)
	}
	if err := repository.Prepare(t.Context(), migrations); err != nil {
		t.Fatalf("replay %s repository migration: %v", target.name, err)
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
	return &vaultTestApplication{
		repository:    repository,
		protector:     protector,
		fingerprinter: fingerprinter,
		ids:           &testIDs{},
		clock:         testClock{now: time.Date(2026, 12, 8, 16, 0, 0, 0, time.UTC)},
	}, repository
}

func runExternalDatabaseSecretVaultContract(t *testing.T, service *vaultTestApplication, repository *SQLRepository) {
	t.Helper()
	ownerA := testHuman("tenant-a", "user-a", domain.CapabilityManageOwn)
	otherUserA := testHuman("tenant-a", "user-b", domain.CapabilityManageOwn)
	managerA := testHuman("tenant-a", "manager-a", domain.CapabilityManageTenant)
	ownerB := testHuman("tenant-b", "user-b", domain.CapabilityManageOwn)

	secretA := createSecret(t, service, ownerA, "same-create-request", "tenant-a-token")
	secretB := createSecret(t, service, ownerB, "same-create-request", "tenant-b-token")
	tenantSecret := createOwnedSecret(t, service, managerA, domain.Owner{Type: domain.OwnerTenant}, "tenant-secret-request", "tenant-token")
	if secretA.SecretID == secretB.SecretID || secretA.TenantID == secretB.TenantID {
		t.Fatalf("tenant-scoped create collapsed distinct records: a=%+v b=%+v", secretA, secretB)
	}

	assertListedSecretIDs(t, service, ownerA, secretA.SecretID)
	assertListedSecretIDs(t, service, ownerB, secretB.SecretID)
	assertListedSecretIDs(t, service, otherUserA)
	assertListedSecretIDs(t, service, managerA, tenantSecret.SecretID)
	if _, err := repository.Metadata(t.Context(), ownerB.TenantID, secretA.SecretID); !errors.Is(err, domain.ErrNotFound) {
		t.Fatalf("cross-tenant metadata lookup escaped scope: %v", err)
	}

	duplicate := newTestSecretValue(t, "duplicate-name-token")
	_, _, err := service.Create(t.Context(), handlers.CreateCommand{
		Principal: ownerA, Owner: domain.Owner{Type: domain.OwnerUser, UserID: ownerA.SubjectID},
		Name: "Provider credential", Kind: "provider_api_key", Value: duplicate, IdempotencyKey: "duplicate-name-request",
	})
	duplicate.Destroy()
	if !errors.Is(err, domain.ErrConflict) {
		t.Fatalf("duplicate metadata transaction did not roll back: %v", err)
	}
	assertListedSecretIDs(t, service, ownerA, secretA.SecretID)

	for _, principal := range []domain.Principal{otherUserA, ownerB} {
		rotationValue := newTestSecretValue(t, "unauthorized-rotation")
		_, _, rotateErr := service.Rotate(t.Context(), handlers.RotateCommand{
			Principal: principal, SecretID: secretA.SecretID, ExpectedVersion: secretA.Version,
			Value: rotationValue, IdempotencyKey: "unauthorized-rotate-" + principal.TenantID + "-" + principal.SubjectID,
		})
		rotationValue.Destroy()
		if rotateErr == nil {
			t.Fatalf("unauthorized rotate succeeded for tenant=%s user=%s", principal.TenantID, principal.SubjectID)
		}
		if _, _, revokeErr := service.Revoke(t.Context(), handlers.RevokeCommand{
			Principal: principal, SecretID: secretA.SecretID, ExpectedVersion: secretA.Version,
			Reason: "unauthorized", IdempotencyKey: "unauthorized-revoke-" + principal.TenantID + "-" + principal.SubjectID,
		}); revokeErr == nil {
			t.Fatalf("unauthorized revoke succeeded for tenant=%s user=%s", principal.TenantID, principal.SubjectID)
		}
	}

	grant, _, err := service.IssueUseGrant(t.Context(), handlers.IssueUseGrantCommand{
		Principal: ownerA, SecretID: secretA.SecretID,
		RouteKey: "route-a", RouteRevision: "route-revision-a",
		ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a",
		Purpose: domain.NativeModelPurpose, TTL: time.Hour, IdempotencyKey: "grant-a",
	})
	if err != nil {
		t.Fatalf("issue initial Use Grant: %v", err)
	}
	assertUseRejected(t, service, handlers.UseCommand{
		Principal: testGateway("tenant-b"), GrantID: grant.GrantID, SecretID: grant.SecretID,
		RouteKey: grant.RouteKey, RouteRevision: grant.RouteRevision,
		ConnectionKey: grant.ConnectionKey, ConnectionRevision: grant.ConnectionRevision, Purpose: grant.Purpose,
	})
	assertUseRejected(t, service, handlers.UseCommand{
		Principal: testGateway("tenant-a"), GrantID: grant.GrantID, SecretID: grant.SecretID,
		RouteKey: "wrong-route", RouteRevision: grant.RouteRevision,
		ConnectionKey: grant.ConnectionKey, ConnectionRevision: grant.ConnectionRevision, Purpose: grant.Purpose,
	})
	assertConcurrentUse(t, service, grant, "tenant-a-token")

	rotationValue := newTestSecretValue(t, "tenant-a-token-v2")
	rotated, replayed, err := service.Rotate(t.Context(), handlers.RotateCommand{
		Principal: ownerA, SecretID: secretA.SecretID, ExpectedVersion: secretA.Version,
		Value: rotationValue, IdempotencyKey: "rotate-a",
	})
	rotationValue.Destroy()
	if err != nil || replayed || rotated.Version != secretA.Version+1 {
		t.Fatalf("rotate result=%+v replayed=%t err=%v", rotated, replayed, err)
	}
	assertUseRejected(t, service, handlers.UseCommand{
		Principal: testGateway("tenant-a"), GrantID: grant.GrantID, SecretID: grant.SecretID,
		RouteKey: grant.RouteKey, RouteRevision: grant.RouteRevision,
		ConnectionKey: grant.ConnectionKey, ConnectionRevision: grant.ConnectionRevision, Purpose: grant.Purpose,
	})

	grantV2, _, err := service.IssueUseGrant(t.Context(), handlers.IssueUseGrantCommand{
		Principal: ownerA, SecretID: rotated.SecretID,
		RouteKey: "route-a", RouteRevision: "route-revision-b",
		ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-b",
		Purpose: domain.NativeModelPurpose, TTL: time.Hour, IdempotencyKey: "grant-a-v2",
	})
	if err != nil {
		t.Fatalf("issue rotated Use Grant: %v", err)
	}
	assertUseValue(t, service, grantV2, "tenant-a-token-v2")
	revoked, replayed, err := service.Revoke(t.Context(), handlers.RevokeCommand{
		Principal: ownerA, SecretID: rotated.SecretID, ExpectedVersion: rotated.Version,
		Reason: "retired", IdempotencyKey: "revoke-a",
	})
	if err != nil || replayed || revoked.Status != domain.StatusRevoked || revoked.Version != rotated.Version+1 {
		t.Fatalf("revoke result=%+v replayed=%t err=%v", revoked, replayed, err)
	}
	assertUseRejected(t, service, handlers.UseCommand{
		Principal: testGateway("tenant-a"), GrantID: grantV2.GrantID, SecretID: grantV2.SecretID,
		RouteKey: grantV2.RouteKey, RouteRevision: grantV2.RouteRevision,
		ConnectionKey: grantV2.ConnectionKey, ConnectionRevision: grantV2.ConnectionRevision, Purpose: grantV2.Purpose,
	})

	createNamedUserSecret(t, service, ownerA, "Page credential 2", "page-a-2", "page-token-2")
	createNamedUserSecret(t, service, ownerA, "Page credential 3", "page-a-3", "page-token-3")
	assertKeysetPages(t, service, ownerA, 3)
}

func createNamedUserSecret(
	t *testing.T,
	service *vaultTestApplication,
	principal domain.Principal,
	name string,
	idempotencyKey string,
	plaintext string,
) domain.Metadata {
	t.Helper()
	value := newTestSecretValue(t, plaintext)
	defer value.Destroy()
	metadata, replayed, err := service.Create(t.Context(), handlers.CreateCommand{
		Principal: principal, Owner: domain.Owner{Type: domain.OwnerUser, UserID: principal.SubjectID},
		Name: name, Kind: "provider_api_key", Value: value, IdempotencyKey: idempotencyKey,
	})
	if err != nil || replayed {
		t.Fatalf("create named user Secret replayed=%t err=%v", replayed, err)
	}
	return metadata
}

func createOwnedSecret(
	t *testing.T,
	service *vaultTestApplication,
	principal domain.Principal,
	owner domain.Owner,
	idempotencyKey string,
	plaintext string,
) domain.Metadata {
	t.Helper()
	value := newTestSecretValue(t, plaintext)
	defer value.Destroy()
	metadata, replayed, err := service.Create(t.Context(), handlers.CreateCommand{
		Principal: principal, Owner: owner, Name: "Tenant provider credential", Kind: "provider_api_key",
		Value: value, IdempotencyKey: idempotencyKey,
	})
	if err != nil || replayed {
		t.Fatalf("create owned secret replayed=%t err=%v", replayed, err)
	}
	return metadata
}

func newTestSecretValue(t *testing.T, plaintext string) domain.SecretValue {
	t.Helper()
	value, err := domain.NewSecretValue([]byte(plaintext))
	if err != nil {
		t.Fatal(err)
	}
	return value
}

func assertListedSecretIDs(t *testing.T, service *vaultTestApplication, principal domain.Principal, expected ...string) {
	t.Helper()
	items, err := service.List(t.Context(), principal)
	if err != nil {
		t.Fatalf("list for tenant=%s user=%s: %v", principal.TenantID, principal.SubjectID, err)
	}
	if len(items) != len(expected) {
		t.Fatalf("list for tenant=%s user=%s returned %d items, want %d", principal.TenantID, principal.SubjectID, len(items), len(expected))
	}
	for index, secretID := range expected {
		if items[index].SecretID != secretID || items[index].TenantID != principal.TenantID {
			t.Fatalf("list item %d escaped expected scope: %+v", index, items[index])
		}
	}
}

func assertUseRejected(t *testing.T, service *vaultTestApplication, command handlers.UseCommand) {
	t.Helper()
	value, err := service.Use(t.Context(), command)
	value.Destroy()
	if err == nil {
		t.Fatal("unauthorized Secret use succeeded")
	}
}

func assertUseValue(t *testing.T, service *vaultTestApplication, grant domain.PendingUseGrant, expected string) {
	t.Helper()
	value, err := service.Use(t.Context(), useCommand(testGateway(grant.TenantID), grant))
	if err != nil {
		t.Fatalf("use grant=%s tenant=%s: %v", grant.GrantID, grant.TenantID, err)
	}
	defer value.Destroy()
	if !bytes.Equal(value.Bytes(), []byte(expected)) {
		t.Fatal("Secret use returned an unexpected value")
	}
}

func assertConcurrentUse(t *testing.T, service *vaultTestApplication, grant domain.PendingUseGrant, expected string) {
	t.Helper()
	start := make(chan struct{})
	type result struct {
		value domain.SecretValue
		err   error
	}
	results := make(chan result, 2)
	var wait sync.WaitGroup
	wait.Add(2)
	for range 2 {
		go func() {
			defer wait.Done()
			<-start
			value, err := service.Use(t.Context(), useCommand(testGateway(grant.TenantID), grant))
			results <- result{value: value, err: err}
		}()
	}
	close(start)
	wait.Wait()
	close(results)
	for result := range results {
		if result.err != nil {
			result.value.Destroy()
			t.Fatalf("concurrent pending Grant activation failed: %v", result.err)
		}
		if !bytes.Equal(result.value.Bytes(), []byte(expected)) {
			result.value.Destroy()
			t.Fatal("concurrent Secret use returned an unexpected value")
		}
		result.value.Destroy()
	}
}

func useCommand(principal domain.Principal, grant domain.PendingUseGrant) handlers.UseCommand {
	return handlers.UseCommand{
		Principal: principal, GrantID: grant.GrantID, SecretID: grant.SecretID,
		RouteKey: grant.RouteKey, RouteRevision: grant.RouteRevision,
		ConnectionKey: grant.ConnectionKey, ConnectionRevision: grant.ConnectionRevision, Purpose: grant.Purpose,
	}
}

func assertKeysetPages(t *testing.T, service *vaultTestApplication, principal domain.Principal, expected int) {
	t.Helper()
	seen := make(map[string]struct{}, expected)
	request := handlers.MetadataPageRequest{Limit: 1}
	for {
		page, err := service.ListPage(t.Context(), principal, request)
		if err != nil {
			t.Fatal(err)
		}
		if len(page.Items) != 1 {
			t.Fatalf("keyset page returned %d items", len(page.Items))
		}
		item := page.Items[0]
		if item.TenantID != principal.TenantID || item.Owner.UserID != principal.SubjectID {
			t.Fatalf("keyset page escaped scope: %+v", item)
		}
		if _, duplicate := seen[item.SecretID]; duplicate {
			t.Fatalf("keyset page duplicated %s", item.SecretID)
		}
		seen[item.SecretID] = struct{}{}
		if page.Next == nil {
			break
		}
		request.After = page.Next
	}
	if len(seen) != expected {
		t.Fatalf("keyset pagination returned %d unique records, want %d", len(seen), expected)
	}
}
