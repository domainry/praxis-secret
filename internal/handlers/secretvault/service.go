package secretvault

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"math"
	"strconv"
	"strings"
	"time"

	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
)

type ListQuery struct {
	TenantID       string
	OwnerType      domain.OwnerType
	OwnerUserID    string
	AfterCreatedAt time.Time
	AfterSecretID  string
	Limit          int
}

const (
	DefaultMetadataPageSize = 50
	MaximumMetadataPageSize = 200
)

type MetadataCursor struct {
	CreatedAt time.Time
	SecretID  string
}

type MetadataPageRequest struct {
	After *MetadataCursor
	Limit int
}

type MetadataPage struct {
	Items []domain.Metadata
	Next  *MetadataCursor
}

type UseGrantListQuery struct {
	TenantID      string
	SecretID      string
	Owner         domain.Owner
	AfterIssuedAt time.Time
	AfterGrantID  string
	Limit         int
}

const (
	DefaultUseGrantPageSize = 50
	MaximumUseGrantPageSize = 200
)

type UseGrantCursor struct {
	IssuedAt time.Time
	GrantID  string
}

type UseGrantPageRequest struct {
	After *UseGrantCursor
	Limit int
}

type UseGrantPage struct {
	Items []domain.ManagedUseGrant
	Next  *UseGrantCursor
}

type Mutation struct {
	IdempotencyKey string
	Fingerprint    string
	Audit          domain.AuditEvent
}

type UseRecord struct {
	Record domain.Record
	Grant  domain.UseGrant
}

type CreateCapabilities interface {
	Create(context.Context, domain.Record, Mutation) (domain.Metadata, bool, error)
}

type ListCapabilities interface {
	List(context.Context, ListQuery) ([]domain.Metadata, error)
}

type RotateCapabilities interface {
	Metadata(context.Context, string, string) (domain.Metadata, error)
	Rotate(context.Context, domain.Record, int64, Mutation) (domain.Metadata, bool, error)
}

type RevokeCapabilities interface {
	Metadata(context.Context, string, string) (domain.Metadata, error)
	Revoke(context.Context, domain.Metadata, int64, string, Mutation) (domain.Metadata, bool, error)
}

type UseCapabilities interface {
	LoadForUse(context.Context, domain.UseScope, domain.AuditEvent) (UseRecord, error)
}

type UseAuthorizer interface {
	Authorize(context.Context, domain.UseScope) error
}

type IssueUseGrantCapabilities interface {
	Metadata(context.Context, string, string) (domain.Metadata, error)
	IssueUseGrant(context.Context, domain.PendingUseGrant, Mutation) (domain.PendingUseGrant, bool, error)
}

type ListUseGrantCapabilities interface {
	Metadata(context.Context, string, string) (domain.Metadata, error)
	ListUseGrants(context.Context, UseGrantListQuery) ([]domain.ManagedUseGrant, error)
}

type RevokeUseGrantCapabilities interface {
	Metadata(context.Context, string, string) (domain.Metadata, error)
	ManagedUseGrant(context.Context, string, string, string) (domain.ManagedUseGrant, error)
	RevokeUseGrant(context.Context, domain.ManagedUseGrant, domain.UseGrantRevocation, string, Mutation) (domain.UseGrantRevocation, bool, error)
}

type ProtectionBinding struct {
	TenantID string
	SecretID string
	Version  int64
}

type ValueProtector interface {
	Seal(context.Context, ProtectionBinding, domain.SecretValue) (domain.Envelope, error)
	Open(context.Context, ProtectionBinding, domain.Envelope) (domain.SecretValue, error)
}

type Fingerprinter interface {
	Fingerprint(operation string, fields ...[]byte) (string, error)
}

type IDGenerator interface {
	NewID(prefix string) (string, error)
}

type Clock interface {
	Now() time.Time
}

type CreateCommand struct {
	Principal      domain.Principal
	Owner          domain.Owner
	Name           string
	Kind           string
	Value          domain.SecretValue
	IdempotencyKey string
}

func Create(
	ctx context.Context,
	capabilities CreateCapabilities,
	protector ValueProtector,
	fingerprinter Fingerprinter,
	ids IDGenerator,
	clock Clock,
	command CreateCommand,
) (domain.Metadata, bool, error) {
	if clock == nil {
		return domain.Metadata{}, false, domain.ErrForbidden
	}
	now := clock.Now().UTC()
	owner := command.Owner
	owner.TenantID = command.Principal.TenantID
	if capabilities == nil || protector == nil || fingerprinter == nil || ids == nil ||
		!command.Principal.ValidAt(now) || command.Principal.Type != domain.PrincipalHuman ||
		!owner.ManagedBy(command.Principal) || command.Value.Validate() != nil || !validIdempotencyKey(command.IdempotencyKey) {
		return domain.Metadata{}, false, domain.ErrForbidden
	}
	secretIDFingerprint, err := fingerprinter.Fingerprint(
		"secret.create.identity",
		[]byte(command.Principal.TenantID), []byte(string(owner.Type)), []byte(owner.TenantID), []byte(owner.UserID),
		[]byte(command.IdempotencyKey),
	)
	if err != nil {
		return domain.Metadata{}, false, err
	}
	secretIDDigest := sha256.Sum256([]byte(secretIDFingerprint))
	secretID := "secret_" + hex.EncodeToString(secretIDDigest[:])
	if !domain.ValidIdentifier(secretID) {
		return domain.Metadata{}, false, domain.ErrInvalid
	}
	eventID, err := ids.NewID("event")
	if err != nil {
		return domain.Metadata{}, false, err
	}
	metadata := domain.Metadata{
		SecretID: secretID, TenantID: command.Principal.TenantID, Owner: owner,
		Name: strings.TrimSpace(command.Name), Kind: strings.TrimSpace(command.Kind), Status: domain.StatusActive,
		Version: 1, KeyVersion: "pending", CreatedAt: now, UpdatedAt: now, LastRotatedAt: now,
	}
	if metadata.Validate() != nil {
		return domain.Metadata{}, false, domain.ErrInvalid
	}
	binding := ProtectionBinding{TenantID: metadata.TenantID, SecretID: metadata.SecretID, Version: metadata.Version}
	envelope, err := protector.Seal(ctx, binding, command.Value)
	if err != nil {
		return domain.Metadata{}, false, err
	}
	metadata.KeyVersion = envelope.KeyVersion
	record := domain.Record{Metadata: metadata, Envelope: envelope}
	if record.Validate() != nil {
		return domain.Metadata{}, false, domain.ErrInvalid
	}
	valueBytes := command.Value.Bytes()
	defer erase(valueBytes)
	fingerprint, err := fingerprinter.Fingerprint(
		"secret.create",
		[]byte(metadata.TenantID), []byte(string(metadata.Owner.Type)), []byte(metadata.Owner.TenantID), []byte(metadata.Owner.UserID),
		[]byte(metadata.Name), []byte(metadata.Kind), valueBytes,
	)
	if err != nil {
		return domain.Metadata{}, false, err
	}
	mutation := Mutation{
		IdempotencyKey: command.IdempotencyKey,
		Fingerprint:    fingerprint,
		Audit:          auditEvent(eventID, "secret.created", command.Principal, metadata.SecretID, metadata.Version, now),
	}
	return capabilities.Create(ctx, record, mutation)
}

func List(
	ctx context.Context,
	capabilities ListCapabilities,
	clock Clock,
	principal domain.Principal,
	request MetadataPageRequest,
) (MetadataPage, error) {
	if capabilities == nil || clock == nil || !principal.ValidAt(clock.Now()) || principal.Type != domain.PrincipalHuman {
		return MetadataPage{}, domain.ErrForbidden
	}
	limit, err := metadataPageSize(request.Limit)
	if err != nil {
		return MetadataPage{}, err
	}
	query := ListQuery{TenantID: principal.TenantID, Limit: limit + 1}
	if principal.Allows(domain.CapabilityManageTenant) {
		query.OwnerType = domain.OwnerTenant
	} else if principal.Allows(domain.CapabilityManageOwn) {
		query.OwnerType = domain.OwnerUser
		query.OwnerUserID = principal.SubjectID
	} else {
		return MetadataPage{}, domain.ErrForbidden
	}
	if request.After != nil {
		if request.After.CreatedAt.IsZero() || request.After.CreatedAt.Nanosecond()%int(time.Millisecond) != 0 ||
			!domain.ValidIdentifier(request.After.SecretID) {
			return MetadataPage{}, domain.ErrInvalid
		}
		query.AfterCreatedAt = request.After.CreatedAt.UTC()
		query.AfterSecretID = request.After.SecretID
	}
	items, err := capabilities.List(ctx, query)
	if err != nil {
		return MetadataPage{}, err
	}
	if len(items) > limit+1 {
		return MetadataPage{}, domain.ErrForbidden
	}
	for index, item := range items {
		if item.Validate() != nil || item.TenantID != principal.TenantID || item.Owner.TenantID != principal.TenantID ||
			item.Owner.Type != query.OwnerType || item.Owner.UserID != query.OwnerUserID {
			return MetadataPage{}, domain.ErrForbidden
		}
		if request.After != nil && index == 0 && !metadataStrictlyAfter(*request.After, item) ||
			index > 0 && !metadataStrictlyAfter(MetadataCursor{CreatedAt: items[index-1].CreatedAt, SecretID: items[index-1].SecretID}, item) {
			return MetadataPage{}, domain.ErrForbidden
		}
	}
	page := MetadataPage{Items: items}
	if len(items) > limit {
		page.Items = append([]domain.Metadata(nil), items[:limit]...)
		last := page.Items[len(page.Items)-1]
		page.Next = &MetadataCursor{CreatedAt: last.CreatedAt.UTC(), SecretID: last.SecretID}
	}
	return page, nil
}

func metadataPageSize(value int) (int, error) {
	if value == 0 {
		return DefaultMetadataPageSize, nil
	}
	if value < 1 || value > MaximumMetadataPageSize {
		return 0, domain.ErrInvalid
	}
	return value, nil
}

func metadataStrictlyAfter(cursor MetadataCursor, item domain.Metadata) bool {
	cursorTime := cursor.CreatedAt.UTC()
	itemTime := item.CreatedAt.UTC()
	return itemTime.Before(cursorTime) || itemTime.Equal(cursorTime) && item.SecretID > cursor.SecretID
}

func ListUseGrants(
	ctx context.Context,
	capabilities ListUseGrantCapabilities,
	clock Clock,
	principal domain.Principal,
	secretID string,
	request UseGrantPageRequest,
) (UseGrantPage, error) {
	if capabilities == nil || clock == nil || !principal.ValidAt(clock.Now()) || principal.Type != domain.PrincipalHuman ||
		!domain.ValidIdentifier(strings.TrimSpace(secretID)) {
		return UseGrantPage{}, domain.ErrForbidden
	}
	metadata, err := managedMetadata(ctx, capabilities, principal, secretID)
	if err != nil {
		return UseGrantPage{}, err
	}
	limit := request.Limit
	if limit == 0 {
		limit = DefaultUseGrantPageSize
	}
	if limit < 1 || limit > MaximumUseGrantPageSize {
		return UseGrantPage{}, domain.ErrInvalid
	}
	query := UseGrantListQuery{
		TenantID: metadata.TenantID, SecretID: metadata.SecretID, Owner: metadata.Owner, Limit: limit + 1,
	}
	if request.After != nil {
		if request.After.IssuedAt.IsZero() || request.After.IssuedAt.Nanosecond()%int(time.Millisecond) != 0 ||
			!domain.ValidIdentifier(request.After.GrantID) {
			return UseGrantPage{}, domain.ErrInvalid
		}
		query.AfterIssuedAt = request.After.IssuedAt.UTC()
		query.AfterGrantID = request.After.GrantID
	}
	items, err := capabilities.ListUseGrants(ctx, query)
	if err != nil {
		return UseGrantPage{}, err
	}
	if len(items) > limit+1 {
		return UseGrantPage{}, domain.ErrForbidden
	}
	for index, item := range items {
		if !item.OwnedBy(metadata) {
			return UseGrantPage{}, domain.ErrForbidden
		}
		if (request.After != nil && index == 0 && !useGrantStrictlyAfter(*request.After, item)) ||
			(index > 0 && !useGrantStrictlyAfter(UseGrantCursor{IssuedAt: items[index-1].IssuedAt, GrantID: items[index-1].GrantID}, item)) {
			return UseGrantPage{}, domain.ErrForbidden
		}
	}
	page := UseGrantPage{Items: items}
	if len(items) > limit {
		page.Items = append([]domain.ManagedUseGrant(nil), items[:limit]...)
		last := page.Items[len(page.Items)-1]
		page.Next = &UseGrantCursor{IssuedAt: last.IssuedAt.UTC(), GrantID: last.GrantID}
	}
	return page, nil
}

func useGrantStrictlyAfter(cursor UseGrantCursor, item domain.ManagedUseGrant) bool {
	cursorTime := cursor.IssuedAt.UTC()
	itemTime := item.IssuedAt.UTC()
	return itemTime.Before(cursorTime) || itemTime.Equal(cursorTime) && item.GrantID > cursor.GrantID
}

type RotateCommand struct {
	Principal       domain.Principal
	SecretID        string
	ExpectedVersion int64
	Value           domain.SecretValue
	IdempotencyKey  string
}

func Rotate(
	ctx context.Context,
	capabilities RotateCapabilities,
	protector ValueProtector,
	fingerprinter Fingerprinter,
	ids IDGenerator,
	clock Clock,
	command RotateCommand,
) (domain.Metadata, bool, error) {
	if capabilities == nil || protector == nil || fingerprinter == nil || ids == nil || clock == nil ||
		!command.Principal.ValidAt(clock.Now()) {
		return domain.Metadata{}, false, domain.ErrForbidden
	}
	metadata, err := managedMetadata(ctx, capabilities, command.Principal, command.SecretID)
	if err != nil {
		return domain.Metadata{}, false, err
	}
	if command.ExpectedVersion < 1 || command.ExpectedVersion == math.MaxInt64 || command.Value.Validate() != nil ||
		!validIdempotencyKey(command.IdempotencyKey) {
		return domain.Metadata{}, false, domain.ErrConflict
	}
	eventID, err := ids.NewID("event")
	if err != nil {
		return domain.Metadata{}, false, err
	}
	now := clock.Now().UTC()
	metadata.Status = domain.StatusActive
	metadata.Version = command.ExpectedVersion + 1
	metadata.UpdatedAt = now
	metadata.LastRotatedAt = now
	binding := ProtectionBinding{TenantID: metadata.TenantID, SecretID: metadata.SecretID, Version: metadata.Version}
	envelope, err := protector.Seal(ctx, binding, command.Value)
	if err != nil {
		return domain.Metadata{}, false, err
	}
	metadata.KeyVersion = envelope.KeyVersion
	record := domain.Record{Metadata: metadata, Envelope: envelope}
	if record.Validate() != nil {
		return domain.Metadata{}, false, domain.ErrInvalid
	}
	valueBytes := command.Value.Bytes()
	defer erase(valueBytes)
	fingerprint, err := fingerprinter.Fingerprint(
		"secret.rotate", []byte(metadata.TenantID), []byte(metadata.SecretID),
		[]byte(strconv.FormatInt(command.ExpectedVersion, 10)), valueBytes,
	)
	if err != nil {
		return domain.Metadata{}, false, err
	}
	mutation := Mutation{
		IdempotencyKey: command.IdempotencyKey,
		Fingerprint:    fingerprint,
		Audit:          auditEvent(eventID, "secret.rotated", command.Principal, metadata.SecretID, metadata.Version, now),
	}
	return capabilities.Rotate(ctx, record, command.ExpectedVersion, mutation)
}

type RevokeCommand struct {
	Principal       domain.Principal
	SecretID        string
	ExpectedVersion int64
	Reason          string
	IdempotencyKey  string
}

func Revoke(
	ctx context.Context,
	capabilities RevokeCapabilities,
	fingerprinter Fingerprinter,
	ids IDGenerator,
	clock Clock,
	command RevokeCommand,
) (domain.Metadata, bool, error) {
	if capabilities == nil || fingerprinter == nil || ids == nil || clock == nil ||
		!command.Principal.ValidAt(clock.Now()) {
		return domain.Metadata{}, false, domain.ErrForbidden
	}
	metadata, err := managedMetadata(ctx, capabilities, command.Principal, command.SecretID)
	if err != nil {
		return domain.Metadata{}, false, err
	}
	reason := strings.TrimSpace(command.Reason)
	if command.ExpectedVersion < 1 || command.ExpectedVersion == math.MaxInt64 || reason == "" || len(reason) > 256 ||
		!validIdempotencyKey(command.IdempotencyKey) {
		return domain.Metadata{}, false, domain.ErrConflict
	}
	eventID, err := ids.NewID("event")
	if err != nil {
		return domain.Metadata{}, false, err
	}
	now := clock.Now().UTC()
	metadata.Status = domain.StatusRevoked
	metadata.Version = command.ExpectedVersion + 1
	metadata.UpdatedAt = now
	fingerprint, err := fingerprinter.Fingerprint(
		"secret.revoke", []byte(metadata.TenantID), []byte(metadata.SecretID),
		[]byte(strconv.FormatInt(command.ExpectedVersion, 10)), []byte(reason),
	)
	if err != nil {
		return domain.Metadata{}, false, err
	}
	mutation := Mutation{
		IdempotencyKey: command.IdempotencyKey,
		Fingerprint:    fingerprint,
		Audit:          auditEvent(eventID, "secret.revoked", command.Principal, metadata.SecretID, metadata.Version, now),
	}
	return capabilities.Revoke(ctx, metadata, command.ExpectedVersion, reason, mutation)
}

type UseCommand struct {
	Principal          domain.Principal
	UserID             string
	RuntimeID          string
	WorkspaceID        string
	GrantID            string
	SecretID           string
	RouteKey           string
	RouteRevision      string
	ConnectionKey      string
	ConnectionRevision string
	Purpose            string
}

type IssueUseGrantCommand struct {
	Principal          domain.Principal
	SecretID           string
	RouteKey           string
	RouteRevision      string
	ConnectionKey      string
	ConnectionRevision string
	Purpose            string
	TTL                time.Duration
	IdempotencyKey     string
}

func IssueUseGrant(
	ctx context.Context,
	capabilities IssueUseGrantCapabilities,
	fingerprinter Fingerprinter,
	ids IDGenerator,
	clock Clock,
	command IssueUseGrantCommand,
) (domain.PendingUseGrant, bool, error) {
	if capabilities == nil || fingerprinter == nil || ids == nil || clock == nil {
		return domain.PendingUseGrant{}, false, domain.ErrForbidden
	}
	now := clock.Now().UTC()
	if !command.Principal.ValidAt(now) || command.TTL <= 0 || command.TTL > domain.MaxUseGrantTTL || command.TTL%time.Second != 0 ||
		!validIdempotencyKey(command.IdempotencyKey) {
		return domain.PendingUseGrant{}, false, domain.ErrForbidden
	}
	metadata, err := managedMetadata(ctx, capabilities, command.Principal, command.SecretID)
	if err != nil {
		return domain.PendingUseGrant{}, false, err
	}
	if metadata.Status != domain.StatusActive {
		return domain.PendingUseGrant{}, false, domain.ErrConflict
	}
	grantID, err := ids.NewID("grant")
	if err != nil {
		return domain.PendingUseGrant{}, false, err
	}
	eventID, err := ids.NewID("event")
	if err != nil {
		return domain.PendingUseGrant{}, false, err
	}
	applicationKey, ok := domain.UseApplicationForPurpose(strings.TrimSpace(command.Purpose))
	if !ok {
		return domain.PendingUseGrant{}, false, domain.ErrInvalid
	}
	grant := domain.PendingUseGrant{
		GrantID: grantID, Revision: 1, TenantID: metadata.TenantID, SecretID: metadata.SecretID, Owner: metadata.Owner,
		SecretVersion: metadata.Version, ApplicationKey: applicationKey, Audience: domain.SecretAudience,
		RouteKey: strings.TrimSpace(command.RouteKey), RouteRevision: strings.TrimSpace(command.RouteRevision),
		ConnectionKey:      strings.TrimSpace(command.ConnectionKey),
		ConnectionRevision: strings.TrimSpace(command.ConnectionRevision),
		Purpose:            strings.TrimSpace(command.Purpose), IssuedAt: now, ExpiresAt: now.Add(command.TTL),
	}
	if grant.Validate() != nil {
		return domain.PendingUseGrant{}, false, domain.ErrInvalid
	}
	fingerprint, err := fingerprinter.Fingerprint(
		"secret.grant.issue", []byte(grant.TenantID), []byte(grant.SecretID), []byte(strconv.FormatInt(grant.SecretVersion, 10)),
		[]byte(grant.ApplicationKey), []byte(grant.Audience), []byte(grant.RouteKey), []byte(grant.RouteRevision), []byte(grant.ConnectionKey),
		[]byte(grant.ConnectionRevision), []byte(grant.Purpose),
		[]byte(strconv.FormatInt(int64(command.TTL/time.Second), 10)),
	)
	if err != nil {
		return domain.PendingUseGrant{}, false, err
	}
	audit := auditEvent(eventID, "secret.grant_issued", command.Principal, metadata.SecretID, metadata.Version, now)
	audit.GrantID, audit.RouteKey, audit.RouteRevision = grant.GrantID, grant.RouteKey, grant.RouteRevision
	audit.ConnectionKey = grant.ConnectionKey
	audit.ConnectionRevision, audit.Purpose = grant.ConnectionRevision, grant.Purpose
	return capabilities.IssueUseGrant(ctx, grant, Mutation{
		IdempotencyKey: command.IdempotencyKey, Fingerprint: fingerprint, Audit: audit,
	})
}

type RevokeUseGrantCommand struct {
	Principal        domain.Principal
	SecretID         string
	GrantID          string
	ExpectedRevision int64
	Reason           string
	IdempotencyKey   string
}

func RevokeUseGrant(
	ctx context.Context,
	capabilities RevokeUseGrantCapabilities,
	fingerprinter Fingerprinter,
	ids IDGenerator,
	clock Clock,
	command RevokeUseGrantCommand,
) (domain.UseGrantRevocation, bool, error) {
	if capabilities == nil || fingerprinter == nil || ids == nil || clock == nil {
		return domain.UseGrantRevocation{}, false, domain.ErrForbidden
	}
	now := clock.Now().UTC()
	reason := strings.TrimSpace(command.Reason)
	if !command.Principal.ValidAt(now) || command.ExpectedRevision < 1 || command.ExpectedRevision == math.MaxInt64 ||
		reason == "" || len(reason) > 256 ||
		!validIdempotencyKey(command.IdempotencyKey) {
		return domain.UseGrantRevocation{}, false, domain.ErrForbidden
	}
	metadata, err := managedMetadata(ctx, capabilities, command.Principal, command.SecretID)
	if err != nil {
		return domain.UseGrantRevocation{}, false, err
	}
	grant, err := capabilities.ManagedUseGrant(ctx, metadata.TenantID, metadata.SecretID, strings.TrimSpace(command.GrantID))
	if err != nil {
		return domain.UseGrantRevocation{}, false, err
	}
	if !grant.OwnedBy(metadata) {
		return domain.UseGrantRevocation{}, false, domain.ErrForbidden
	}
	if grant.Revision != command.ExpectedRevision &&
		(grant.RevokedAt.IsZero() || grant.Revision != command.ExpectedRevision+1) {
		return domain.UseGrantRevocation{}, false, domain.ErrConflict
	}
	revocation, err := grant.Revocation(now, command.ExpectedRevision)
	if err != nil {
		return domain.UseGrantRevocation{}, false, err
	}
	eventID, err := ids.NewID("event")
	if err != nil {
		return domain.UseGrantRevocation{}, false, err
	}
	fingerprint, err := fingerprinter.Fingerprint(
		"secret.grant.revoke", []byte(grant.TenantID), []byte(grant.SecretID), []byte(grant.GrantID),
		[]byte(strconv.FormatInt(command.ExpectedRevision, 10)),
		[]byte(command.Principal.SubjectID), []byte(command.Principal.AuthorizationRevision),
		[]byte(grant.RouteKey), []byte(grant.RouteRevision), []byte(grant.ConnectionKey), []byte(grant.ConnectionRevision),
		[]byte(grant.Purpose), []byte(reason),
	)
	if err != nil {
		return domain.UseGrantRevocation{}, false, err
	}
	audit := auditEvent(eventID, "secret.grant_changed", command.Principal, grant.SecretID, grant.SecretVersion, now)
	audit.GrantID, audit.RouteKey, audit.RouteRevision = grant.GrantID, grant.RouteKey, grant.RouteRevision
	audit.ConnectionKey, audit.ConnectionRevision, audit.Purpose = grant.ConnectionKey, grant.ConnectionRevision, grant.Purpose
	return capabilities.RevokeUseGrant(ctx, grant, revocation, reason, Mutation{
		IdempotencyKey: command.IdempotencyKey, Fingerprint: fingerprint, Audit: audit,
	})
}

func Use(
	ctx context.Context,
	capabilities UseCapabilities,
	authorizer UseAuthorizer,
	protector ValueProtector,
	ids IDGenerator,
	clock Clock,
	command UseCommand,
) (domain.SecretValue, error) {
	principal := command.Principal
	if clock == nil {
		return domain.SecretValue{}, domain.ErrForbidden
	}
	now := clock.Now().UTC()
	if capabilities == nil || authorizer == nil || protector == nil || ids == nil ||
		!principal.ValidAt(now) || principal.Type != domain.PrincipalService ||
		!domain.ValidUseProfile(principal.ApplicationKey, principal.Audience, strings.TrimSpace(command.Purpose)) ||
		!principal.Allows(domain.CapabilityUseValue) {
		return domain.SecretValue{}, domain.ErrForbidden
	}
	scope := domain.UseScope{
		GrantID: strings.TrimSpace(command.GrantID), TenantID: principal.TenantID,
		UserID: strings.TrimSpace(command.UserID), RuntimeID: strings.TrimSpace(command.RuntimeID), WorkspaceID: strings.TrimSpace(command.WorkspaceID),
		SecretID: strings.TrimSpace(command.SecretID), ApplicationKey: principal.ApplicationKey,
		Audience: principal.Audience,
		RouteKey: strings.TrimSpace(command.RouteKey), RouteRevision: strings.TrimSpace(command.RouteRevision),
		ConnectionKey:      strings.TrimSpace(command.ConnectionKey),
		ConnectionRevision: strings.TrimSpace(command.ConnectionRevision),
		Purpose:            strings.TrimSpace(command.Purpose), AuthorizationRevision: principal.AuthorizationRevision, EvaluatedAt: now,
	}
	if scope.Validate() != nil {
		return domain.SecretValue{}, domain.ErrForbidden
	}
	if authorizer.Authorize(ctx, scope) != nil {
		return domain.SecretValue{}, domain.ErrForbidden
	}
	eventID, err := ids.NewID("event")
	if err != nil {
		return domain.SecretValue{}, err
	}
	audit := auditEvent(eventID, "secret.use_authorized", principal, scope.SecretID, 0, now)
	audit.GrantID, audit.RouteKey, audit.RouteRevision = scope.GrantID, scope.RouteKey, scope.RouteRevision
	audit.ConnectionKey = scope.ConnectionKey
	audit.ConnectionRevision, audit.Purpose = scope.ConnectionRevision, scope.Purpose
	useRecord, err := capabilities.LoadForUse(ctx, scope, audit)
	if err != nil {
		return domain.SecretValue{}, err
	}
	if useRecord.Record.Validate() != nil || useRecord.Record.Metadata.Status != domain.StatusActive ||
		useRecord.Record.Metadata.TenantID != scope.TenantID || useRecord.Record.Metadata.SecretID != scope.SecretID ||
		!useRecord.Grant.Matches(scope) || !useRecord.Grant.Binds(useRecord.Record.Metadata) {
		return domain.SecretValue{}, domain.ErrForbidden
	}
	binding := ProtectionBinding{
		TenantID: useRecord.Record.Metadata.TenantID,
		SecretID: useRecord.Record.Metadata.SecretID,
		Version:  useRecord.Record.Metadata.Version,
	}
	return protector.Open(ctx, binding, useRecord.Record.Envelope)
}

type metadataCapabilities interface {
	Metadata(context.Context, string, string) (domain.Metadata, error)
}

func managedMetadata(ctx context.Context, capabilities metadataCapabilities, principal domain.Principal, secretID string) (domain.Metadata, error) {
	if principal.Validate() != nil || principal.Type != domain.PrincipalHuman || strings.TrimSpace(secretID) == "" {
		return domain.Metadata{}, domain.ErrForbidden
	}
	metadata, err := capabilities.Metadata(ctx, principal.TenantID, strings.TrimSpace(secretID))
	if err != nil {
		return domain.Metadata{}, err
	}
	if metadata.Validate() != nil || metadata.TenantID != principal.TenantID || !metadata.Owner.ManagedBy(principal) {
		return domain.Metadata{}, domain.ErrForbidden
	}
	return metadata, nil
}

func auditEvent(eventID, event string, principal domain.Principal, secretID string, secretVersion int64, now time.Time) domain.AuditEvent {
	audit := domain.AuditEvent{
		EventID: eventID, Event: event, PrincipalType: principal.Type, TenantID: principal.TenantID,
		ApplicationKey: principal.ApplicationKey, Audience: principal.Audience,
		AuthorizationRevision: principal.AuthorizationRevision, SecretID: secretID, SecretVersion: secretVersion,
		Result: domain.AuditResultSucceeded, OccurredAt: now,
	}
	switch principal.Type {
	case domain.PrincipalHuman:
		audit.UserID = principal.SubjectID
	case domain.PrincipalRuntime:
		audit.RuntimeID = principal.SubjectID
	}
	return audit
}

func validIdempotencyKey(value string) bool {
	trimmed := strings.TrimSpace(value)
	return trimmed != "" && len(value) <= 191 && value == trimmed
}

func erase(value []byte) {
	for index := range value {
		value[index] = 0
	}
}
