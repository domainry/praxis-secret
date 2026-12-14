package secretvault

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"testing"
	"time"

	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
)

var testNow = time.Date(2026, 12, 8, 15, 0, 0, 0, time.UTC)

type fakeRepository struct {
	protector     *fakeProtector
	fingerprinter interface {
		Fingerprint(string, ...[]byte) (string, error)
	}
	ids                 *sequenceIDs
	authorizer          *fakeWorkspaceAuthorizer
	items               []domain.Metadata
	metadata            domain.Metadata
	useRecord           UseRecord
	listQuery           ListQuery
	useScope            domain.UseScope
	createRecord        domain.Record
	createMutation      Mutation
	rotateMutation      Mutation
	revokeMutation      Mutation
	issuedGrant         domain.PendingUseGrant
	managedGrant        domain.ManagedUseGrant
	managedGrants       []domain.ManagedUseGrant
	useGrantListQuery   UseGrantListQuery
	revocation          domain.UseGrantRevocation
	grantMutation       Mutation
	revokeGrantMutation Mutation
	loadUseCalls        int
	createCalls         int
	listCalls           int
	metadataCalls       int
	rotateCalls         int
	revokeCalls         int
	grantCalls          int
	revokeGrantCalls    int
	listGrantCalls      int
}

func testCapabilities(
	repository *fakeRepository,
	protector *fakeProtector,
	fingerprinter interface {
		Fingerprint(string, ...[]byte) (string, error)
	},
	ids *sequenceIDs,
	authorizer *fakeWorkspaceAuthorizer,
) *fakeRepository {
	repository.protector = protector
	repository.fingerprinter = fingerprinter
	repository.ids = ids
	repository.authorizer = authorizer
	return repository
}

func (repository *fakeRepository) Seal(ctx context.Context, binding ProtectionBinding, value domain.SecretValue) (domain.Envelope, error) {
	return repository.protector.Seal(ctx, binding, value)
}

func (repository *fakeRepository) Open(ctx context.Context, binding ProtectionBinding, envelope domain.Envelope) (domain.SecretValue, error) {
	return repository.protector.Open(ctx, binding, envelope)
}

func (repository *fakeRepository) Fingerprint(operation string, fields ...[]byte) (string, error) {
	return repository.fingerprinter.Fingerprint(operation, fields...)
}

func (repository *fakeRepository) NewID(prefix string) (string, error) {
	return repository.ids.NewID(prefix)
}

func (*fakeRepository) Now() time.Time { return testNow }

func (repository *fakeRepository) Authorize(ctx context.Context, scope domain.UseScope) error {
	return repository.authorizer.Authorize(ctx, scope)
}

func (repository *fakeRepository) List(_ context.Context, query ListQuery) ([]domain.Metadata, error) {
	repository.listCalls++
	repository.listQuery = query
	return append([]domain.Metadata(nil), repository.items...), nil
}

func (repository *fakeRepository) Metadata(_ context.Context, _, _ string) (domain.Metadata, error) {
	repository.metadataCalls++
	if repository.metadata.SecretID == "" {
		return domain.Metadata{}, domain.ErrNotFound
	}
	return repository.metadata, nil
}

func (repository *fakeRepository) Create(_ context.Context, record domain.Record, mutation Mutation) (domain.Metadata, bool, error) {
	repository.createCalls++
	repository.createRecord = record
	repository.createMutation = mutation
	return record.Metadata, false, nil
}

func (repository *fakeRepository) Rotate(_ context.Context, record domain.Record, _ int64, mutation Mutation) (domain.Metadata, bool, error) {
	repository.rotateCalls++
	repository.rotateMutation = mutation
	return record.Metadata, false, nil
}

func (repository *fakeRepository) Revoke(_ context.Context, metadata domain.Metadata, _ int64, _ string, mutation Mutation) (domain.Metadata, bool, error) {
	repository.revokeCalls++
	repository.revokeMutation = mutation
	return metadata, false, nil
}

func (repository *fakeRepository) IssueUseGrant(_ context.Context, grant domain.PendingUseGrant, mutation Mutation) (domain.PendingUseGrant, bool, error) {
	repository.grantCalls++
	repository.issuedGrant = grant
	repository.grantMutation = mutation
	return grant, false, nil
}

func (repository *fakeRepository) ManagedUseGrant(_ context.Context, _, _, _ string) (domain.ManagedUseGrant, error) {
	if repository.managedGrant.GrantID == "" {
		return domain.ManagedUseGrant{}, domain.ErrNotFound
	}
	return repository.managedGrant, nil
}

func (repository *fakeRepository) ListUseGrants(_ context.Context, query UseGrantListQuery) ([]domain.ManagedUseGrant, error) {
	repository.listGrantCalls++
	repository.useGrantListQuery = query
	return append([]domain.ManagedUseGrant(nil), repository.managedGrants...), nil
}

func (repository *fakeRepository) RevokeUseGrant(
	_ context.Context,
	_ domain.ManagedUseGrant,
	revocation domain.UseGrantRevocation,
	_ string,
	mutation Mutation,
) (domain.UseGrantRevocation, bool, error) {
	repository.revokeGrantCalls++
	repository.revocation = revocation
	repository.revokeGrantMutation = mutation
	return revocation, false, nil
}

func (repository *fakeRepository) LoadForUse(_ context.Context, scope domain.UseScope, _ domain.AuditEvent) (UseRecord, error) {
	repository.loadUseCalls++
	repository.useScope = scope
	if repository.useRecord.Record.Metadata.SecretID == "" {
		return UseRecord{}, domain.ErrNotFound
	}
	return repository.useRecord, nil
}

type fakeProtector struct {
	opened domain.SecretValue
}

func (protector *fakeProtector) Seal(_ context.Context, _ ProtectionBinding, value domain.SecretValue) (domain.Envelope, error) {
	if value.Validate() != nil {
		return domain.Envelope{}, domain.ErrInvalid
	}
	return domain.Envelope{Ciphertext: []byte{1}, Nonce: []byte{2}, EncryptedDataKey: []byte{3}, KeyVersion: "key-a"}, nil
}

func (protector *fakeProtector) Open(_ context.Context, _ ProtectionBinding, envelope domain.Envelope) (domain.SecretValue, error) {
	if envelope.Validate() != nil {
		return domain.SecretValue{}, domain.ErrInvalid
	}
	return protector.opened, nil
}

type fakeFingerprinter struct{}

func (fakeFingerprinter) Fingerprint(_ string, fields ...[]byte) (string, error) {
	if len(fields) == 0 {
		return "", errors.New("missing fingerprint fields")
	}
	return "fingerprint-a", nil
}

type digestFingerprinter struct{}

func (digestFingerprinter) Fingerprint(domainName string, fields ...[]byte) (string, error) {
	digest := sha256.New()
	_, _ = digest.Write([]byte(domainName))
	for _, field := range fields {
		_, _ = digest.Write([]byte{0})
		_, _ = digest.Write(field)
	}
	return hex.EncodeToString(digest.Sum(nil)), nil
}

type sequenceIDs struct{ next int }

func (ids *sequenceIDs) NewID(prefix string) (string, error) {
	ids.next++
	return prefix + "-" + string(rune('a'+ids.next-1)), nil
}

type fixedClock struct{}

func (fixedClock) Now() time.Time { return testNow }

type fakeWorkspaceAuthorizer struct {
	scope domain.UseScope
	err   error
	calls int
}

func (authorizer *fakeWorkspaceAuthorizer) Authorize(_ context.Context, scope domain.UseScope) error {
	authorizer.calls++
	authorizer.scope = scope
	return authorizer.err
}

type testApplication struct {
	repository *fakeRepository
	workspaces *fakeWorkspaceAuthorizer
	protector  *fakeProtector
	ids        *sequenceIDs
}

func newTestApplication(repository *fakeRepository, protector *fakeProtector) *testApplication {
	application := &testApplication{repository: repository, workspaces: &fakeWorkspaceAuthorizer{}, protector: protector, ids: &sequenceIDs{}}
	testCapabilities(repository, protector, fakeFingerprinter{}, application.ids, application.workspaces)
	return application
}

func (application *testApplication) Create(ctx context.Context, command CreateCommand) (domain.Metadata, bool, error) {
	return Create(ctx, application.repository, command)
}

func (application *testApplication) List(ctx context.Context, principal domain.Principal) ([]domain.Metadata, error) {
	page, err := List(ctx, application.repository, principal, MetadataPageRequest{})
	return page.Items, err
}

func (application *testApplication) ListPage(
	ctx context.Context,
	principal domain.Principal,
	request MetadataPageRequest,
) (MetadataPage, error) {
	return List(ctx, application.repository, principal, request)
}

func (application *testApplication) Use(ctx context.Context, command UseCommand) (domain.SecretValue, error) {
	if command.UserID == "" {
		command.UserID = "user-a"
		command.RuntimeID = "runtime-a"
		command.WorkspaceID = "workspace-a"
	}
	return Use(ctx, application.repository, command)
}

func (application *testApplication) Rotate(ctx context.Context, command RotateCommand) (domain.Metadata, bool, error) {
	return Rotate(ctx, application.repository, command)
}

func (application *testApplication) Revoke(ctx context.Context, command RevokeCommand) (domain.Metadata, bool, error) {
	return Revoke(ctx, application.repository, command)
}

func (application *testApplication) IssueUseGrant(ctx context.Context, command IssueUseGrantCommand) (domain.PendingUseGrant, bool, error) {
	return IssueUseGrant(ctx, application.repository, command)
}

func (application *testApplication) ListUseGrants(
	ctx context.Context,
	principal domain.Principal,
	secretID string,
	request UseGrantPageRequest,
) (UseGrantPage, error) {
	return ListUseGrants(ctx, application.repository, principal, secretID, request)
}

func (application *testApplication) RevokeUseGrant(ctx context.Context, command RevokeUseGrantCommand) (domain.UseGrantRevocation, bool, error) {
	return RevokeUseGrant(ctx, application.repository, command)
}

func humanPrincipal(tenantID, userID string, capabilities ...domain.Capability) domain.Principal {
	return domain.Principal{
		Type: domain.PrincipalHuman, TenantID: tenantID, SubjectID: userID,
		Audience: domain.SecretAudience, AuthorizationRevision: "revision-a", Capabilities: capabilities,
		IssuedAt: testNow.Add(-time.Minute), ExpiresAt: testNow.Add(time.Hour),
	}
}

func gatewayPrincipal(tenantID string) domain.Principal {
	return domain.Principal{
		Type: domain.PrincipalService, TenantID: tenantID, SubjectID: "service:" + domain.GatewayApplication,
		ApplicationKey: domain.GatewayApplication, Audience: domain.SecretAudience, AuthorizationRevision: "revision-a",
		Capabilities: []domain.Capability{domain.CapabilityUseValue},
		IssuedAt:     testNow.Add(-time.Minute), ExpiresAt: testNow.Add(time.Minute),
	}
}

func testMetadata(tenantID, userID, secretID string) domain.Metadata {
	return domain.Metadata{
		SecretID: secretID, TenantID: tenantID, Owner: domain.Owner{Type: domain.OwnerUser, TenantID: tenantID, UserID: userID},
		Name: "Provider credential", Kind: "provider_api_key", Status: domain.StatusActive,
		Version: 1, KeyVersion: "key-a", CreatedAt: testNow, UpdatedAt: testNow, LastRotatedAt: testNow,
	}
}

func testRecord(tenantID, userID, secretID string) domain.Record {
	return domain.Record{
		Metadata: testMetadata(tenantID, userID, secretID),
		Envelope: domain.Envelope{Ciphertext: []byte{1}, Nonce: []byte{2}, EncryptedDataKey: []byte{3}, KeyVersion: "key-a"},
	}
}

func TestCreateDerivesTenantAndOwnerFromVerifiedHumanPrincipal(t *testing.T) {
	repository := &fakeRepository{}
	service := newTestApplication(repository, &fakeProtector{})
	value, _ := domain.NewSecretValue([]byte("provider-token"))
	metadata, _, err := service.Create(t.Context(), CreateCommand{
		Principal: humanPrincipal("tenant-a", "user-a", domain.CapabilityManageOwn),
		Owner:     domain.Owner{Type: domain.OwnerUser, UserID: "user-a"}, Name: "Provider credential",
		Kind: "provider_api_key", Value: value, IdempotencyKey: "request-a",
	})
	if err != nil || metadata.TenantID != "tenant-a" || repository.createRecord.Metadata.Owner.TenantID != "tenant-a" || repository.createRecord.Metadata.Owner.UserID != "user-a" {
		t.Fatalf("metadata=%+v err=%v", metadata, err)
	}
	if len(metadata.SecretID) != len("secret_")+sha256.Size*2 || metadata.SecretID[:len("secret_")] != "secret_" {
		t.Fatalf("non-canonical secret ID: %q", metadata.SecretID)
	}
	for _, character := range metadata.SecretID[len("secret_"):] {
		if character < '0' || character > '9' && (character < 'a' || character > 'f') {
			t.Fatalf("secret ID is not lowercase hexadecimal: %q", metadata.SecretID)
		}
	}

	value, _ = domain.NewSecretValue([]byte("provider-token"))
	_, _, err = service.Create(t.Context(), CreateCommand{
		Principal: humanPrincipal("tenant-a", "user-a", domain.CapabilityManageOwn),
		Owner:     domain.Owner{Type: domain.OwnerUser, UserID: "user-b"}, Name: "Provider credential",
		Kind: "provider_api_key", Value: value, IdempotencyKey: "request-b",
	})
	if !errors.Is(err, domain.ErrForbidden) {
		t.Fatalf("different owner accepted: %v", err)
	}
}

func TestManagementMutationFingerprintsBindAuthorizationRevision(t *testing.T) {
	principalA := humanPrincipal("tenant-a", "user-a", domain.CapabilityManageOwn)
	principalB := principalA
	principalB.AuthorizationRevision = "revision-b"
	valueA, _ := domain.NewSecretValue([]byte("provider-token"))
	valueB, _ := domain.NewSecretValue([]byte("provider-token"))
	defer valueA.Destroy()
	defer valueB.Destroy()

	createA, createB := &fakeRepository{}, &fakeRepository{}
	createCommand := CreateCommand{
		Principal: principalA, Owner: domain.Owner{Type: domain.OwnerUser, UserID: "user-a"},
		Name: "Provider credential", Kind: "provider_api_key", Value: valueA, IdempotencyKey: "request-create",
	}
	if _, _, err := Create(t.Context(), testCapabilities(createA, &fakeProtector{}, digestFingerprinter{}, &sequenceIDs{}, &fakeWorkspaceAuthorizer{}), createCommand); err != nil {
		t.Fatal(err)
	}
	createCommand.Principal, createCommand.Value = principalB, valueB
	if _, _, err := Create(t.Context(), testCapabilities(createB, &fakeProtector{}, digestFingerprinter{}, &sequenceIDs{}, &fakeWorkspaceAuthorizer{}), createCommand); err != nil {
		t.Fatal(err)
	}
	assertFingerprintChanged(t, "create", createA.createMutation.Fingerprint, createB.createMutation.Fingerprint)

	rotateA := &fakeRepository{metadata: testMetadata("tenant-a", "user-a", "secret-a")}
	rotateB := &fakeRepository{metadata: testMetadata("tenant-a", "user-a", "secret-a")}
	rotateCommand := RotateCommand{Principal: principalA, SecretID: "secret-a", ExpectedVersion: 1, Value: valueA, IdempotencyKey: "request-rotate"}
	if _, _, err := Rotate(t.Context(), testCapabilities(rotateA, &fakeProtector{}, digestFingerprinter{}, &sequenceIDs{}, &fakeWorkspaceAuthorizer{}), rotateCommand); err != nil {
		t.Fatal(err)
	}
	rotateCommand.Principal, rotateCommand.Value = principalB, valueB
	if _, _, err := Rotate(t.Context(), testCapabilities(rotateB, &fakeProtector{}, digestFingerprinter{}, &sequenceIDs{}, &fakeWorkspaceAuthorizer{}), rotateCommand); err != nil {
		t.Fatal(err)
	}
	assertFingerprintChanged(t, "rotate", rotateA.rotateMutation.Fingerprint, rotateB.rotateMutation.Fingerprint)

	revokeA := &fakeRepository{metadata: testMetadata("tenant-a", "user-a", "secret-a")}
	revokeB := &fakeRepository{metadata: testMetadata("tenant-a", "user-a", "secret-a")}
	revokeCommand := RevokeCommand{
		Principal: principalA, SecretID: "secret-a", ExpectedVersion: 1, Reason: "credential retired", IdempotencyKey: "request-revoke",
	}
	if _, _, err := Revoke(t.Context(), testCapabilities(revokeA, &fakeProtector{}, digestFingerprinter{}, &sequenceIDs{}, &fakeWorkspaceAuthorizer{}), revokeCommand); err != nil {
		t.Fatal(err)
	}
	revokeCommand.Principal = principalB
	if _, _, err := Revoke(t.Context(), testCapabilities(revokeB, &fakeProtector{}, digestFingerprinter{}, &sequenceIDs{}, &fakeWorkspaceAuthorizer{}), revokeCommand); err != nil {
		t.Fatal(err)
	}
	assertFingerprintChanged(t, "revoke", revokeA.revokeMutation.Fingerprint, revokeB.revokeMutation.Fingerprint)

	grantA := &fakeRepository{metadata: testMetadata("tenant-a", "user-a", "secret-a")}
	grantB := &fakeRepository{metadata: testMetadata("tenant-a", "user-a", "secret-a")}
	grantCommand := IssueUseGrantCommand{
		Principal: principalA, SecretID: "secret-a", RouteKey: "route-a", RouteRevision: "route-revision-a",
		ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a", Purpose: domain.NativeModelPurpose,
		TTL: time.Hour, IdempotencyKey: "request-grant",
	}
	if _, _, err := IssueUseGrant(t.Context(), testCapabilities(grantA, &fakeProtector{}, digestFingerprinter{}, &sequenceIDs{}, &fakeWorkspaceAuthorizer{}), grantCommand); err != nil {
		t.Fatal(err)
	}
	grantCommand.Principal = principalB
	if _, _, err := IssueUseGrant(t.Context(), testCapabilities(grantB, &fakeProtector{}, digestFingerprinter{}, &sequenceIDs{}, &fakeWorkspaceAuthorizer{}), grantCommand); err != nil {
		t.Fatal(err)
	}
	assertFingerprintChanged(t, "grant issue", grantA.grantMutation.Fingerprint, grantB.grantMutation.Fingerprint)
}

func assertFingerprintChanged(t *testing.T, operation, first, second string) {
	t.Helper()
	if first == "" || second == "" || first == second {
		t.Fatalf("%s fingerprint did not bind authorization revision: first=%q second=%q", operation, first, second)
	}
}

func TestTenantOwnedSecretRequiresTenantManager(t *testing.T) {
	repository := &fakeRepository{}
	application := newTestApplication(repository, &fakeProtector{})
	value, _ := domain.NewSecretValue([]byte("provider-token"))
	defer value.Destroy()
	_, _, err := application.Create(t.Context(), CreateCommand{
		Principal: humanPrincipal("tenant-a", "user-a", domain.CapabilityManageOwn),
		Owner:     domain.Owner{Type: domain.OwnerTenant}, Name: "Tenant provider credential",
		Kind: "provider_api_key", Value: value, IdempotencyKey: "request-a",
	})
	if !errors.Is(err, domain.ErrForbidden) || repository.createCalls != 0 {
		t.Fatalf("user created tenant-owned secret: calls=%d err=%v", repository.createCalls, err)
	}
	_, _, err = application.Create(t.Context(), CreateCommand{
		Principal: humanPrincipal("tenant-a", "admin-a", domain.CapabilityManageTenant),
		Owner:     domain.Owner{Type: domain.OwnerTenant}, Name: "Tenant provider credential",
		Kind: "provider_api_key", Value: value, IdempotencyKey: "request-b",
	})
	if err != nil || repository.createCalls != 1 || repository.createRecord.Metadata.Owner.Type != domain.OwnerTenant || repository.createRecord.Metadata.Owner.TenantID != "tenant-a" || repository.createRecord.Metadata.Owner.UserID != "" {
		t.Fatalf("tenant manager create record=%+v calls=%d err=%v", repository.createRecord, repository.createCalls, err)
	}
}

func TestListDerivesOwnerScopeAndRejectsAdapterScopeEscape(t *testing.T) {
	repository := &fakeRepository{items: []domain.Metadata{testMetadata("tenant-a", "user-a", "secret-a")}}
	service := newTestApplication(repository, &fakeProtector{})
	items, err := service.List(t.Context(), humanPrincipal("tenant-a", "user-a", domain.CapabilityManageOwn))
	if err != nil || len(items) != 1 || repository.listQuery.OwnerType != domain.OwnerUser || repository.listQuery.OwnerUserID != "user-a" {
		t.Fatalf("items=%+v query=%+v err=%v", items, repository.listQuery, err)
	}

	repository.items = []domain.Metadata{testMetadata("tenant-b", "user-b", "secret-b")}
	if _, err := service.List(t.Context(), humanPrincipal("tenant-a", "user-a", domain.CapabilityManageOwn)); !errors.Is(err, domain.ErrForbidden) {
		t.Fatalf("cross-tenant adapter result accepted: %v", err)
	}
	tenantOwned := testMetadata("tenant-a", "", "secret-tenant")
	tenantOwned.Owner = domain.Owner{Type: domain.OwnerTenant, TenantID: "tenant-a"}
	repository.items = []domain.Metadata{tenantOwned}
	items, err = service.List(t.Context(), humanPrincipal("tenant-a", "admin-a", domain.CapabilityManageTenant))
	if err != nil || len(items) != 1 || repository.listQuery.OwnerType != domain.OwnerTenant || repository.listQuery.OwnerUserID != "" {
		t.Fatalf("tenant manager list=%+v query=%+v err=%v", items, repository.listQuery, err)
	}

	repository.items = []domain.Metadata{testMetadata("tenant-a", "user-a", "secret-private")}
	if _, err := service.List(t.Context(), humanPrincipal("tenant-a", "admin-a", domain.CapabilityManageTenant)); !errors.Is(err, domain.ErrForbidden) {
		t.Fatalf("tenant manager enumerated user-private secret: %v", err)
	}
}

func TestListUsesBoundedImmutableKeysetAndRejectsAdapterOrderEscape(t *testing.T) {
	principal := humanPrincipal("tenant-a", "user-a", domain.CapabilityManageOwn)
	metadata := func(secretID string, createdAt time.Time) domain.Metadata {
		value := testMetadata("tenant-a", "user-a", secretID)
		value.CreatedAt = createdAt
		value.UpdatedAt = createdAt
		value.LastRotatedAt = createdAt
		return value
	}
	repository := &fakeRepository{items: []domain.Metadata{
		metadata("secret-a", testNow),
		metadata("secret-b", testNow),
		metadata("secret-c", testNow.Add(-time.Millisecond)),
	}}
	application := newTestApplication(repository, &fakeProtector{})
	page, err := application.ListPage(t.Context(), principal, MetadataPageRequest{Limit: 2})
	if err != nil || len(page.Items) != 2 || page.Items[0].SecretID != "secret-a" || page.Items[1].SecretID != "secret-b" ||
		page.Next == nil || page.Next.SecretID != "secret-b" || !page.Next.CreatedAt.Equal(testNow) ||
		repository.listQuery.Limit != 3 || !repository.listQuery.AfterCreatedAt.IsZero() {
		t.Fatalf("page=%+v query=%+v err=%v", page, repository.listQuery, err)
	}

	repository.items = []domain.Metadata{
		metadata("secret-c", testNow.Add(-time.Millisecond)),
		metadata("secret-d", testNow.Add(-2*time.Millisecond)),
	}
	page, err = application.ListPage(t.Context(), principal, MetadataPageRequest{Limit: 2, After: page.Next})
	if err != nil || len(page.Items) != 2 || page.Next != nil ||
		repository.listQuery.AfterSecretID != "secret-b" || !repository.listQuery.AfterCreatedAt.Equal(testNow) {
		t.Fatalf("next page=%+v query=%+v err=%v", page, repository.listQuery, err)
	}

	for name, items := range map[string][]domain.Metadata{
		"out of order": {
			metadata("secret-b", testNow), metadata("secret-a", testNow),
		},
		"not after cursor": {
			metadata("secret-a", testNow),
		},
		"too many": {
			metadata("secret-c", testNow.Add(-time.Millisecond)),
			metadata("secret-d", testNow.Add(-2*time.Millisecond)),
			metadata("secret-e", testNow.Add(-3*time.Millisecond)),
			metadata("secret-f", testNow.Add(-4*time.Millisecond)),
		},
	} {
		t.Run(name, func(t *testing.T) {
			repository.items = items
			request := MetadataPageRequest{Limit: 2}
			if name == "not after cursor" || name == "too many" {
				request.After = &MetadataCursor{CreatedAt: testNow, SecretID: "secret-b"}
			}
			if _, err := application.ListPage(t.Context(), principal, request); !errors.Is(err, domain.ErrForbidden) {
				t.Fatalf("adapter escape accepted: %v", err)
			}
		})
	}

	for name, request := range map[string]MetadataPageRequest{
		"oversized limit": {Limit: MaximumMetadataPageSize + 1},
		"invalid cursor id": {
			After: &MetadataCursor{CreatedAt: testNow, SecretID: "secret with spaces"},
		},
		"sub-millisecond cursor": {
			After: &MetadataCursor{CreatedAt: testNow.Add(time.Nanosecond), SecretID: "secret-a"},
		},
	} {
		t.Run(name, func(t *testing.T) {
			before := repository.listCalls
			if _, err := application.ListPage(t.Context(), principal, request); !errors.Is(err, domain.ErrInvalid) {
				t.Fatalf("invalid page request accepted: %v", err)
			}
			if repository.listCalls != before {
				t.Fatalf("invalid request reached adapter: before=%d after=%d", before, repository.listCalls)
			}
		})
	}
}

func TestListUseGrantsIsOwnerScopedBoundedAndRejectsAdapterEscape(t *testing.T) {
	metadata := testMetadata("tenant-a", "user-a", "secret-a")
	grant := func(id string, issuedAt time.Time) domain.ManagedUseGrant {
		return domain.ManagedUseGrant{
			GrantID: id, Revision: 1, TenantID: metadata.TenantID, SecretID: metadata.SecretID, Owner: metadata.Owner,
			SecretVersion: metadata.Version, ApplicationKey: domain.GatewayApplication, Audience: domain.SecretAudience,
			RouteKey: "route-a", RouteRevision: "route-revision-a", ConnectionKey: "connection-a",
			ConnectionRevision: "connection-revision-a", Purpose: domain.NativeModelPurpose,
			IssuedAt: issuedAt, ExpiresAt: issuedAt.Add(time.Hour),
		}
	}
	repository := &fakeRepository{metadata: metadata, managedGrants: []domain.ManagedUseGrant{
		grant("grant-a", testNow), grant("grant-b", testNow), grant("grant-c", testNow.Add(-time.Millisecond)),
	}}
	application := newTestApplication(repository, &fakeProtector{})
	principal := humanPrincipal("tenant-a", "user-a", domain.CapabilityManageOwn)
	page, err := application.ListUseGrants(t.Context(), principal, "secret-a", UseGrantPageRequest{Limit: 2})
	if err != nil || len(page.Items) != 2 || page.Next == nil || page.Next.GrantID != "grant-b" ||
		repository.useGrantListQuery.TenantID != "tenant-a" || repository.useGrantListQuery.SecretID != "secret-a" ||
		repository.useGrantListQuery.Owner != metadata.Owner || repository.useGrantListQuery.Limit != 3 {
		t.Fatalf("page=%+v query=%+v err=%v", page, repository.useGrantListQuery, err)
	}

	for name, mutate := range map[string]func(*fakeRepository){
		"cross tenant": func(candidate *fakeRepository) {
			candidate.managedGrants[0].TenantID = "tenant-b"
			candidate.managedGrants[0].Owner.TenantID = "tenant-b"
		},
		"different owner":  func(candidate *fakeRepository) { candidate.managedGrants[0].Owner.UserID = "user-b" },
		"different secret": func(candidate *fakeRepository) { candidate.managedGrants[0].SecretID = "secret-b" },
		"out of order": func(candidate *fakeRepository) {
			candidate.managedGrants[0], candidate.managedGrants[1] = candidate.managedGrants[1], candidate.managedGrants[0]
		},
	} {
		t.Run(name, func(t *testing.T) {
			candidate := &fakeRepository{metadata: metadata, managedGrants: []domain.ManagedUseGrant{
				grant("grant-a", testNow), grant("grant-b", testNow),
			}}
			mutate(candidate)
			_, err := newTestApplication(candidate, &fakeProtector{}).ListUseGrants(
				t.Context(), principal, "secret-a", UseGrantPageRequest{Limit: 2},
			)
			if !errors.Is(err, domain.ErrForbidden) {
				t.Fatalf("adapter escape accepted: %v", err)
			}
		})
	}

	crossTenant := &fakeRepository{metadata: testMetadata("tenant-b", "user-b", "secret-a")}
	_, err = newTestApplication(crossTenant, &fakeProtector{}).ListUseGrants(
		t.Context(), principal, "secret-a", UseGrantPageRequest{},
	)
	if !errors.Is(err, domain.ErrForbidden) || crossTenant.listGrantCalls != 0 {
		t.Fatalf("cross-tenant metadata reached grant storage: calls=%d err=%v", crossTenant.listGrantCalls, err)
	}
}

func TestTenantManagerCannotRotateOrRevokeUserPrivateSecret(t *testing.T) {
	repository := &fakeRepository{metadata: testMetadata("tenant-a", "user-a", "secret-private")}
	application := newTestApplication(repository, &fakeProtector{})
	principal := humanPrincipal("tenant-a", "admin-a", domain.CapabilityManageTenant)
	value, _ := domain.NewSecretValue([]byte("replacement-token"))
	defer value.Destroy()
	if _, _, err := application.Rotate(t.Context(), RotateCommand{
		Principal: principal, SecretID: "secret-private", ExpectedVersion: 1, Value: value, IdempotencyKey: "request-rotate",
	}); !errors.Is(err, domain.ErrForbidden) {
		t.Fatalf("tenant manager rotated user-private secret: %v", err)
	}
	if _, _, err := application.Revoke(t.Context(), RevokeCommand{
		Principal: principal, SecretID: "secret-private", ExpectedVersion: 1, Reason: "not allowed", IdempotencyKey: "request-revoke",
	}); !errors.Is(err, domain.ErrForbidden) {
		t.Fatalf("tenant manager revoked user-private secret: %v", err)
	}
	if repository.rotateCalls != 0 || repository.revokeCalls != 0 {
		t.Fatalf("tenant manager reached mutation capabilities: rotate=%d revoke=%d", repository.rotateCalls, repository.revokeCalls)
	}
}

func TestIssueUseGrantDerivesExactScopeFromManagedSecret(t *testing.T) {
	repository := &fakeRepository{metadata: testMetadata("tenant-a", "user-a", "secret-a")}
	application := newTestApplication(repository, &fakeProtector{})
	grant, replayed, err := application.IssueUseGrant(t.Context(), IssueUseGrantCommand{
		Principal: humanPrincipal("tenant-a", "user-a", domain.CapabilityManageOwn),
		SecretID:  "secret-a", RouteKey: "route-a", RouteRevision: "route-revision-a", ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a",
		Purpose: domain.NativeModelPurpose, TTL: time.Hour, IdempotencyKey: "request-grant",
	})
	if err != nil || replayed || repository.grantCalls != 1 || grant.Validate() != nil {
		t.Fatalf("grant=%+v replayed=%t calls=%d err=%v", grant, replayed, repository.grantCalls, err)
	}
	if grant.TenantID != "tenant-a" || grant.Owner != repository.metadata.Owner ||
		grant.SecretVersion != repository.metadata.Version || grant.ApplicationKey != domain.GatewayApplication ||
		grant.Audience != domain.SecretAudience || grant.RouteKey != "route-a" || grant.RouteRevision != "route-revision-a" || grant.ConnectionKey != "connection-a" ||
		grant.ConnectionRevision != "connection-revision-a" ||
		grant.Purpose != domain.NativeModelPurpose || !grant.IssuedAt.Equal(testNow) || !grant.ExpiresAt.Equal(testNow.Add(time.Hour)) {
		t.Fatalf("grant scope=%+v", grant)
	}
	if repository.grantMutation.Audit.Event != "secret.grant_issued" ||
		repository.grantMutation.Audit.TenantID != "tenant-a" ||
		repository.grantMutation.Audit.GrantID != grant.GrantID ||
		repository.grantMutation.Audit.AuthorizationRevision != "revision-a" {
		t.Fatalf("audit=%+v", repository.grantMutation.Audit)
	}
}

func TestIssueUseGrantRejectsCrossOwnerAndInvalidScopeBeforePersistence(t *testing.T) {
	base := IssueUseGrantCommand{
		Principal: humanPrincipal("tenant-a", "user-a", domain.CapabilityManageOwn),
		SecretID:  "secret-a", RouteKey: "route-a", RouteRevision: "route-revision-a", ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a",
		Purpose: domain.NativeModelPurpose, TTL: time.Hour, IdempotencyKey: "request-grant",
	}
	for name, configure := range map[string]func(*fakeRepository, *IssueUseGrantCommand){
		"cross tenant metadata": func(repository *fakeRepository, _ *IssueUseGrantCommand) {
			repository.metadata = testMetadata("tenant-b", "user-b", "secret-a")
		},
		"tenant manager on user private": func(_ *fakeRepository, command *IssueUseGrantCommand) {
			command.Principal = humanPrincipal("tenant-a", "admin-a", domain.CapabilityManageTenant)
		},
		"wrong purpose": func(_ *fakeRepository, command *IssueUseGrantCommand) { command.Purpose = "git_clone" },
		"excessive ttl": func(_ *fakeRepository, command *IssueUseGrantCommand) {
			command.TTL = domain.MaxUseGrantTTL + time.Second
		},
	} {
		t.Run(name, func(t *testing.T) {
			repository := &fakeRepository{metadata: testMetadata("tenant-a", "user-a", "secret-a")}
			command := base
			configure(repository, &command)
			application := newTestApplication(repository, &fakeProtector{})
			_, _, err := application.IssueUseGrant(t.Context(), command)
			if !errors.Is(err, domain.ErrForbidden) && !errors.Is(err, domain.ErrInvalid) {
				t.Fatalf("unexpected error: %v", err)
			}
			if repository.grantCalls != 0 {
				t.Fatalf("rejected grant reached persistence: %d", repository.grantCalls)
			}
		})
	}
}

func TestRevokeUseGrantRequiresCurrentOwnerAndWritesExactAudit(t *testing.T) {
	metadata := testMetadata("tenant-a", "user-a", "secret-a")
	grant := domain.ManagedUseGrant{
		GrantID: "grant-a", Revision: 1, TenantID: "tenant-a", SecretID: "secret-a", Owner: metadata.Owner, SecretVersion: metadata.Version,
		ApplicationKey: domain.GatewayApplication, Audience: domain.SecretAudience,
		RouteKey: "route-a", RouteRevision: "route-revision-a",
		ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a", Purpose: domain.NativeModelPurpose,
		IssuedAt: testNow.Add(-time.Minute), ExpiresAt: testNow.Add(time.Hour),
	}
	repository := &fakeRepository{metadata: metadata, managedGrant: grant}
	application := newTestApplication(repository, &fakeProtector{})
	revocation, replayed, err := application.RevokeUseGrant(t.Context(), RevokeUseGrantCommand{
		Principal: humanPrincipal("tenant-a", "user-a", domain.CapabilityManageOwn), SecretID: "secret-a", GrantID: "grant-a",
		ExpectedRevision: 1, Reason: "route retired", IdempotencyKey: "request-grant-revoke",
	})
	if err != nil || replayed || repository.revokeGrantCalls != 1 || revocation.Validate() != nil || !revocation.RevokedAt.Equal(testNow) {
		t.Fatalf("revocation=%+v replayed=%t calls=%d err=%v", revocation, replayed, repository.revokeGrantCalls, err)
	}
	audit := repository.revokeGrantMutation.Audit
	if audit.Event != "secret.grant_changed" || audit.TenantID != "tenant-a" || audit.UserID != "user-a" ||
		audit.GrantID != "grant-a" || audit.RouteKey != "route-a" || audit.RouteRevision != "route-revision-a" ||
		audit.ConnectionKey != "connection-a" || audit.ConnectionRevision != "connection-revision-a" ||
		audit.Purpose != domain.NativeModelPurpose || audit.Validate() != nil {
		t.Fatalf("audit=%+v", audit)
	}

	for name, configure := range map[string]func(*fakeRepository, *RevokeUseGrantCommand){
		"tenant manager user private": func(_ *fakeRepository, command *RevokeUseGrantCommand) {
			command.Principal = humanPrincipal("tenant-a", "admin-a", domain.CapabilityManageTenant)
		},
		"cross tenant grant": func(repository *fakeRepository, _ *RevokeUseGrantCommand) {
			repository.managedGrant.TenantID = "tenant-b"
			repository.managedGrant.Owner.TenantID = "tenant-b"
		},
		"different owner": func(repository *fakeRepository, _ *RevokeUseGrantCommand) {
			repository.managedGrant.Owner.UserID = "user-b"
		},
	} {
		t.Run(name, func(t *testing.T) {
			candidateRepository := &fakeRepository{metadata: metadata, managedGrant: grant}
			command := RevokeUseGrantCommand{
				Principal: humanPrincipal("tenant-a", "user-a", domain.CapabilityManageOwn), SecretID: "secret-a", GrantID: "grant-a",
				ExpectedRevision: 1, Reason: "route retired", IdempotencyKey: "request-grant-revoke",
			}
			configure(candidateRepository, &command)
			candidate := newTestApplication(candidateRepository, &fakeProtector{})
			_, _, err := candidate.RevokeUseGrant(t.Context(), command)
			if !errors.Is(err, domain.ErrForbidden) || candidateRepository.revokeGrantCalls != 0 {
				t.Fatalf("calls=%d err=%v", candidateRepository.revokeGrantCalls, err)
			}
		})
	}
}

func TestUseAllowsOnlyGatewayWithExactGrantAndNeverRuntime(t *testing.T) {
	value, _ := domain.NewSecretValue([]byte("provider-token"))
	record := testRecord("tenant-a", "user-a", "secret-a")
	grant := domain.UseGrant{
		GrantID:  "grant-a",
		TenantID: "tenant-a", SecretID: "secret-a", Owner: record.Metadata.Owner, SecretVersion: record.Metadata.Version,
		ApplicationKey: domain.GatewayApplication, Audience: domain.SecretAudience,
		RouteKey: "route-a", RouteRevision: "route-revision-a", ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a", Purpose: domain.NativeModelPurpose,
		AuthorizationRevision: "revision-a", Active: true,
		IssuedAt: testNow.Add(-time.Minute), ExpiresAt: testNow.Add(time.Hour),
	}
	repository := &fakeRepository{useRecord: UseRecord{Record: record, Grant: grant}}
	service := newTestApplication(repository, &fakeProtector{opened: value})
	used, err := service.Use(t.Context(), UseCommand{
		Principal: gatewayPrincipal("tenant-a"), GrantID: "grant-a", SecretID: "secret-a", RouteKey: "route-a", RouteRevision: "route-revision-a",
		ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a", Purpose: domain.NativeModelPurpose,
	})
	if err != nil || string(used.Bytes()) != "provider-token" || repository.useScope.TenantID != "tenant-a" ||
		repository.useScope.UserID != "user-a" || repository.useScope.RuntimeID != "runtime-a" ||
		repository.useScope.WorkspaceID != "workspace-a" || service.workspaces.calls != 1 {
		t.Fatalf("used=%v scope=%+v err=%v", used, repository.useScope, err)
	}

	runtime := domain.Principal{
		Type: domain.PrincipalRuntime, TenantID: "tenant-a", SubjectID: "runtime-a",
		Audience: domain.SecretAudience, AuthorizationRevision: "revision-a", Capabilities: []domain.Capability{domain.CapabilityUseValue},
		IssuedAt: testNow.Add(-time.Minute), ExpiresAt: testNow.Add(time.Minute),
	}
	_, err = service.Use(t.Context(), UseCommand{
		Principal: runtime, GrantID: "grant-a", SecretID: "secret-a", RouteKey: "route-a", RouteRevision: "route-revision-a",
		ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a", Purpose: domain.NativeModelPurpose,
	})
	if !errors.Is(err, domain.ErrForbidden) || repository.loadUseCalls != 1 {
		t.Fatalf("runtime reached repository: calls=%d err=%v", repository.loadUseCalls, err)
	}
}

func TestUseRejectsRepositoryGrantOrTenantMismatch(t *testing.T) {
	value, _ := domain.NewSecretValue([]byte("provider-token"))
	record := testRecord("tenant-b", "user-b", "secret-a")
	grant := domain.UseGrant{
		GrantID:  "grant-a",
		TenantID: "tenant-a", SecretID: "secret-a", Owner: record.Metadata.Owner, SecretVersion: record.Metadata.Version,
		ApplicationKey: domain.GatewayApplication, Audience: domain.SecretAudience,
		RouteKey: "route-b", RouteRevision: "route-revision-a", ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a", Purpose: domain.NativeModelPurpose,
		AuthorizationRevision: "revision-a", Active: true,
		IssuedAt: testNow.Add(-time.Minute), ExpiresAt: testNow.Add(time.Hour),
	}
	repository := &fakeRepository{useRecord: UseRecord{Record: record, Grant: grant}}
	service := newTestApplication(repository, &fakeProtector{opened: value})
	_, err := service.Use(t.Context(), UseCommand{
		Principal: gatewayPrincipal("tenant-a"), GrantID: "grant-a", SecretID: "secret-a", RouteKey: "route-a", RouteRevision: "route-revision-a",
		ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a", Purpose: domain.NativeModelPurpose,
	})
	if !errors.Is(err, domain.ErrForbidden) {
		t.Fatalf("mismatched use record accepted: %v", err)
	}
}

func TestUseRejectsExpiredOrWrongAudiencePrincipalBeforeRepository(t *testing.T) {
	repository := &fakeRepository{}
	service := newTestApplication(repository, &fakeProtector{})
	for name, mutate := range map[string]func(*domain.Principal){
		"expired":        func(value *domain.Principal) { value.ExpiresAt = testNow },
		"wrong audience": func(value *domain.Principal) { value.Audience = "praxis-node" },
	} {
		t.Run(name, func(t *testing.T) {
			principal := gatewayPrincipal("tenant-a")
			mutate(&principal)
			_, err := service.Use(t.Context(), UseCommand{
				Principal: principal, GrantID: "grant-a", SecretID: "secret-a", RouteKey: "route-a", RouteRevision: "route-revision-a",
				ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a", Purpose: domain.NativeModelPurpose,
			})
			if !errors.Is(err, domain.ErrForbidden) || repository.loadUseCalls != 0 {
				t.Fatalf("principal reached repository: calls=%d err=%v", repository.loadUseCalls, err)
			}
		})
	}
}

func TestUseRejectsGrantOwnerVersionAndTTLMismatch(t *testing.T) {
	value, _ := domain.NewSecretValue([]byte("provider-token"))
	record := testRecord("tenant-a", "user-a", "secret-a")
	base := domain.UseGrant{
		GrantID: "grant-a", TenantID: "tenant-a", SecretID: "secret-a", Owner: record.Metadata.Owner,
		SecretVersion: record.Metadata.Version, ApplicationKey: domain.GatewayApplication, Audience: domain.SecretAudience,
		RouteKey: "route-a", RouteRevision: "route-revision-a", ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a", Purpose: domain.NativeModelPurpose,
		AuthorizationRevision: "revision-a", Active: true, IssuedAt: testNow.Add(-time.Minute), ExpiresAt: testNow.Add(time.Hour),
	}
	for name, mutate := range map[string]func(*domain.UseGrant){
		"owner":   func(value *domain.UseGrant) { value.Owner.UserID = "user-b" },
		"version": func(value *domain.UseGrant) { value.SecretVersion++ },
		"expired": func(value *domain.UseGrant) { value.ExpiresAt = testNow },
	} {
		t.Run(name, func(t *testing.T) {
			grant := base
			mutate(&grant)
			repository := &fakeRepository{useRecord: UseRecord{Record: record, Grant: grant}}
			service := newTestApplication(repository, &fakeProtector{opened: value})
			_, err := service.Use(t.Context(), UseCommand{
				Principal: gatewayPrincipal("tenant-a"), GrantID: "grant-a", SecretID: "secret-a", RouteKey: "route-a", RouteRevision: "route-revision-a",
				ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a", Purpose: domain.NativeModelPurpose,
			})
			if !errors.Is(err, domain.ErrForbidden) || repository.loadUseCalls != 1 {
				t.Fatalf("mismatched grant accepted: calls=%d err=%v", repository.loadUseCalls, err)
			}
		})
	}
}

func TestRuntimePrincipalCannotReachAnySecretCapability(t *testing.T) {
	repository := &fakeRepository{metadata: testMetadata("tenant-a", "user-a", "secret-a")}
	application := newTestApplication(repository, &fakeProtector{})
	runtime := domain.Principal{
		Type: domain.PrincipalRuntime, TenantID: "tenant-a", SubjectID: "runtime-a",
		Audience: domain.SecretAudience, AuthorizationRevision: "revision-a", Capabilities: []domain.Capability{
			domain.CapabilityManageOwn, domain.CapabilityManageTenant, domain.CapabilityUseValue,
		},
		IssuedAt: testNow.Add(-time.Minute), ExpiresAt: testNow.Add(time.Minute),
	}
	value, _ := domain.NewSecretValue([]byte("provider-token"))
	defer value.Destroy()
	if _, _, err := application.Create(t.Context(), CreateCommand{
		Principal: runtime, Owner: domain.Owner{Type: domain.OwnerUser, UserID: "runtime-a"}, Name: "Credential",
		Kind: "provider_api_key", Value: value, IdempotencyKey: "request-a",
	}); !errors.Is(err, domain.ErrForbidden) {
		t.Fatalf("runtime create err=%v", err)
	}
	if _, err := application.List(t.Context(), runtime); !errors.Is(err, domain.ErrForbidden) {
		t.Fatalf("runtime list err=%v", err)
	}
	if _, _, err := application.Rotate(t.Context(), RotateCommand{
		Principal: runtime, SecretID: "secret-a", ExpectedVersion: 1, Value: value, IdempotencyKey: "request-b",
	}); !errors.Is(err, domain.ErrForbidden) {
		t.Fatalf("runtime rotate err=%v", err)
	}
	if _, _, err := application.Revoke(t.Context(), RevokeCommand{
		Principal: runtime, SecretID: "secret-a", ExpectedVersion: 1, Reason: "revoke", IdempotencyKey: "request-c",
	}); !errors.Is(err, domain.ErrForbidden) {
		t.Fatalf("runtime revoke err=%v", err)
	}
	if _, err := application.Use(t.Context(), UseCommand{
		Principal: runtime, GrantID: "grant-a", SecretID: "secret-a", RouteKey: "route-a", RouteRevision: "route-revision-a",
		ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a", Purpose: domain.NativeModelPurpose,
	}); !errors.Is(err, domain.ErrForbidden) {
		t.Fatalf("runtime use err=%v", err)
	}
	if repository.createCalls != 0 || repository.listCalls != 0 || repository.metadataCalls != 0 || repository.rotateCalls != 0 || repository.revokeCalls != 0 || repository.loadUseCalls != 0 {
		t.Fatalf("runtime reached capabilities: %+v", repository)
	}
}
