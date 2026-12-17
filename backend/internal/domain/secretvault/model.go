package secretvault

import (
	"errors"
	"math"
	"regexp"
	"slices"
	"strings"
	"time"
)

var (
	ErrForbidden = errors.New("secret access forbidden")
	ErrInvalid   = errors.New("secret request invalid")
	ErrNotFound  = errors.New("secret not found")
	ErrConflict  = errors.New("secret conflict")
)

type Identifier string

func (value Identifier) IsValid() bool {
	return identifierPattern.MatchString(string(value))
}

func ValidIdentifier(value string) bool {
	return Identifier(value).IsValid()
}

type IdempotencyKey string

func (value IdempotencyKey) IsValid() bool {
	raw := string(value)
	trimmed := strings.TrimSpace(raw)
	return trimmed != "" && len(raw) <= 191 && raw == trimmed
}

type PositiveVersion int64

func (value PositiveVersion) CanIncrement() bool {
	return value >= 1 && value < math.MaxInt64
}

type RevocationReason string

func (value RevocationReason) IsValid() bool {
	raw := string(value)
	return raw != "" && len(raw) <= 256
}

type UseGrantTTL time.Duration

func (value UseGrantTTL) IsValid() bool {
	duration := time.Duration(value)
	return duration > 0 && duration <= MaxUseGrantTTL && duration%time.Second == 0
}

const (
	MaxSecretValueBytes   = 48 << 10
	MaxUseGrantTTL        = 24 * time.Hour
	PrincipalClockSkew    = 30 * time.Second
	GatewayApplication    = "praxis-llm-gateway"
	ControlApplication    = "praxis-control"
	ModelDiscoveryPurpose = "model_discovery"
	GitDiscoveryPurpose   = "git_discovery"
	GitBrokerApplication  = "praxis-git-broker"
	SecretAudience        = "praxis-secret"
	NativeModelPurpose    = "native_model_provider"
	GitRepositoryPurpose  = "git_repository"
)

func UseApplicationForPurpose(purpose string) (string, bool) {
	switch purpose {
	case GitDiscoveryPurpose:
		return ControlApplication, true
	case NativeModelPurpose, ModelDiscoveryPurpose:
		return GatewayApplication, true
	case GitRepositoryPurpose:
		return GitBrokerApplication, true
	default:
		return "", false
	}
}

type UseProfile struct {
	ApplicationKey string
	Audience       string
	Purpose        string
}

func (profile UseProfile) IsValid() bool {
	expected, ok := UseApplicationForPurpose(profile.Purpose)
	return ok && profile.ApplicationKey == expected && profile.Audience == SecretAudience
}

func ValidUseProfile(applicationKey, audience, purpose string) bool {
	return UseProfile{ApplicationKey: applicationKey, Audience: audience, Purpose: purpose}.IsValid()
}

var (
	identifierPattern = regexp.MustCompile(`^[A-Za-z0-9][A-Za-z0-9._:-]{0,190}$`)
	namePattern       = regexp.MustCompile(`^[^\x00-\x1f\x7f]{1,160}$`)
	kindPattern       = regexp.MustCompile(`^[a-z][a-z0-9_.:-]{0,63}$`)
)

type PrincipalType string

const (
	PrincipalHuman   PrincipalType = "human"
	PrincipalService PrincipalType = "service"
	PrincipalRuntime PrincipalType = "runtime"
)

type Capability string

const (
	CapabilityManageOwn    Capability = "secret.own.manage"
	CapabilityManageTenant Capability = "secret.tenant.manage"
	CapabilityUseValue     Capability = "secret_value.use"
)

type Principal struct {
	Type                  PrincipalType
	TenantID              string
	SubjectID             string
	ApplicationKey        string
	Audience              string
	AuthorizationRevision string
	Capabilities          []Capability
	IssuedAt              time.Time
	ExpiresAt             time.Time
}

func (value Principal) HasValidIdentity() bool {
	return Identifier(value.TenantID).IsValid() &&
		value.Audience == SecretAudience &&
		Identifier(value.AuthorizationRevision).IsValid()
}

func (value Principal) HasValidLifetime() bool {
	return len(value.Capabilities) > 0 && !value.IssuedAt.IsZero() && value.ExpiresAt.After(value.IssuedAt)
}

func (value Principal) IsHumanTenantMember(tenantID string) bool {
	return value.Type == PrincipalHuman && value.Validate() == nil && value.TenantID == tenantID
}

func (value Principal) Validate() error {
	if !value.HasValidIdentity() || !value.HasValidLifetime() {
		return ErrForbidden
	}
	seen := map[Capability]struct{}{}
	for _, capability := range value.Capabilities {
		switch capability {
		case CapabilityManageOwn, CapabilityManageTenant, CapabilityUseValue:
		default:
			return ErrForbidden
		}
		if _, duplicate := seen[capability]; duplicate {
			return ErrForbidden
		}
		seen[capability] = struct{}{}
	}
	switch value.Type {
	case PrincipalHuman:
		if !Identifier(value.SubjectID).IsValid() || value.ApplicationKey != "" {
			return ErrForbidden
		}
	case PrincipalService:
		if !Identifier(value.ApplicationKey).IsValid() || value.SubjectID != "service:"+value.ApplicationKey {
			return ErrForbidden
		}
	case PrincipalRuntime:
		if !Identifier(value.SubjectID).IsValid() || value.ApplicationKey != "" {
			return ErrForbidden
		}
	default:
		return ErrForbidden
	}
	return nil
}

func (value Principal) ValidAt(now time.Time) bool {
	if value.Validate() != nil || now.IsZero() {
		return false
	}
	now = now.UTC()
	return !now.Before(value.IssuedAt.UTC().Add(-PrincipalClockSkew)) && now.Before(value.ExpiresAt.UTC())
}

func (value Principal) Allows(capability Capability) bool {
	return slices.Contains(value.Capabilities, capability)
}

type OwnerType string

const (
	OwnerUser   OwnerType = "user"
	OwnerTenant OwnerType = "tenant"
)

type Owner struct {
	Type     OwnerType
	TenantID string
	UserID   string
}

func (value Owner) Validate() error {
	if !Identifier(value.TenantID).IsValid() {
		return ErrInvalid
	}
	switch value.Type {
	case OwnerUser:
		if !Identifier(value.UserID).IsValid() {
			return ErrInvalid
		}
	case OwnerTenant:
		if value.UserID != "" {
			return ErrInvalid
		}
	default:
		return ErrInvalid
	}
	return nil
}

func (value Owner) ManagedBy(principal Principal) bool {
	if !principal.IsHumanTenantMember(value.TenantID) || value.Validate() != nil {
		return false
	}
	switch value.Type {
	case OwnerTenant:
		return principal.Allows(CapabilityManageTenant)
	case OwnerUser:
		return value.UserID == principal.SubjectID && principal.Allows(CapabilityManageOwn)
	default:
		return false
	}
}

type Status string

const (
	StatusActive  Status = "active"
	StatusRevoked Status = "revoked"
)

type Metadata struct {
	SecretID      string
	TenantID      string
	Owner         Owner
	Name          string
	Kind          string
	Status        Status
	Version       int64
	KeyVersion    string
	CreatedAt     time.Time
	UpdatedAt     time.Time
	LastRotatedAt time.Time
}

func (value Metadata) HasValidIdentity() bool {
	return Identifier(value.SecretID).IsValid() &&
		Identifier(value.TenantID).IsValid() &&
		value.Owner.Validate() == nil &&
		value.Owner.TenantID == value.TenantID
}

func (value Metadata) HasValidDescriptor() bool {
	return namePattern.MatchString(value.Name) &&
		strings.TrimSpace(value.Name) == value.Name &&
		kindPattern.MatchString(value.Kind)
}

func (value Metadata) HasValidVersion() bool {
	return value.Version >= 1 && Identifier(value.KeyVersion).IsValid()
}

func (value Metadata) HasValidTimestamps() bool {
	return !value.CreatedAt.IsZero() && !value.UpdatedAt.IsZero() && !value.LastRotatedAt.IsZero()
}

func (value Metadata) MatchesTenant(tenantID string) bool {
	return value.TenantID == tenantID && value.Owner.TenantID == tenantID
}

func (value Metadata) MatchesOwnerFilter(ownerType OwnerType, ownerUserID string) bool {
	return value.Owner.Type == ownerType && value.Owner.UserID == ownerUserID
}

func (value Metadata) MatchesListScope(tenantID string, ownerType OwnerType, ownerUserID string) bool {
	return value.Validate() == nil && value.MatchesTenant(tenantID) && value.MatchesOwnerFilter(ownerType, ownerUserID)
}

func (value Metadata) FollowsInListOrder(cursorCreatedAt time.Time, cursorSecretID string) bool {
	cursorTime := cursorCreatedAt.UTC()
	itemTime := value.CreatedAt.UTC()
	return itemTime.Before(cursorTime) || (itemTime.Equal(cursorTime) && value.SecretID > cursorSecretID)
}

func (value Metadata) MatchesUseTarget(scope UseScope) bool {
	return value.Status == StatusActive && value.TenantID == scope.TenantID && value.SecretID == scope.SecretID
}

func (value Metadata) Validate() error {
	if !value.HasValidIdentity() || !value.HasValidDescriptor() || !value.HasValidVersion() || !value.HasValidTimestamps() {
		return ErrInvalid
	}
	if value.Status != StatusActive && value.Status != StatusRevoked {
		return ErrInvalid
	}
	return nil
}

type Envelope struct {
	Ciphertext       []byte
	Nonce            []byte
	EncryptedDataKey []byte
	KeyVersion       string
}

func (value Envelope) String() string   { return "[REDACTED]" }
func (value Envelope) GoString() string { return "[REDACTED]" }

func (value Envelope) HasCryptographicPayload() bool {
	return len(value.Ciphertext) > 0 && len(value.Nonce) > 0 && len(value.EncryptedDataKey) > 0
}

func (value Envelope) Validate() error {
	if !value.HasCryptographicPayload() || !Identifier(value.KeyVersion).IsValid() {
		return ErrInvalid
	}
	return nil
}

func (value Envelope) Clone() Envelope {
	return Envelope{
		Ciphertext:       append([]byte(nil), value.Ciphertext...),
		Nonce:            append([]byte(nil), value.Nonce...),
		EncryptedDataKey: append([]byte(nil), value.EncryptedDataKey...),
		KeyVersion:       value.KeyVersion,
	}
}

type Record struct {
	Metadata Metadata
	Envelope Envelope
}

func (value Record) Validate() error {
	if value.Metadata.Validate() != nil || value.Envelope.Validate() != nil || value.Metadata.KeyVersion != value.Envelope.KeyVersion {
		return ErrInvalid
	}
	return nil
}

func (value Record) IsUsableFor(scope UseScope, grant UseGrant) bool {
	return value.Validate() == nil &&
		value.Metadata.MatchesUseTarget(scope) &&
		grant.Matches(scope) &&
		grant.Binds(value.Metadata)
}

type UseGrant struct {
	GrantID               string
	TenantID              string
	SecretID              string
	Owner                 Owner
	SecretVersion         int64
	ApplicationKey        string
	Audience              string
	RouteKey              string
	RouteRevision         string
	ConnectionKey         string
	ConnectionRevision    string
	Purpose               string
	AuthorizationRevision string
	Active                bool
	IssuedAt              time.Time
	ExpiresAt             time.Time
}

type PendingUseGrant struct {
	AutoRenew          bool
	GrantID            string
	Revision           int64
	TenantID           string
	SecretID           string
	Owner              Owner
	SecretVersion      int64
	ApplicationKey     string
	Audience           string
	RouteKey           string
	RouteRevision      string
	ConnectionKey      string
	ConnectionRevision string
	Purpose            string
	IssuedAt           time.Time
	ExpiresAt          time.Time
}

func (value PendingUseGrant) HasValidIdentity() bool {
	return Identifier(value.GrantID).IsValid() &&
		Identifier(value.TenantID).IsValid() &&
		Identifier(value.SecretID).IsValid()
}

func (value PendingUseGrant) HasValidRevisions() bool {
	return value.Revision >= 1 && value.SecretVersion >= 1
}

func (value PendingUseGrant) HasValidOwner() bool {
	return value.Owner.Validate() == nil && value.Owner.TenantID == value.TenantID
}

func (value PendingUseGrant) HasValidBinding() bool {
	return UseProfile{ApplicationKey: value.ApplicationKey, Audience: value.Audience, Purpose: value.Purpose}.IsValid() &&
		Identifier(value.RouteKey).IsValid() &&
		Identifier(value.RouteRevision).IsValid() &&
		Identifier(value.ConnectionKey).IsValid() &&
		Identifier(value.ConnectionRevision).IsValid()
}

func (value PendingUseGrant) HasValidLifetime() bool {
	return !value.IssuedAt.IsZero() &&
		value.ExpiresAt.After(value.IssuedAt) &&
		value.ExpiresAt.Sub(value.IssuedAt) <= MaxUseGrantTTL
}

func (value PendingUseGrant) Validate() error {
	if !value.HasValidIdentity() || !value.HasValidRevisions() || !value.HasValidOwner() ||
		!value.HasValidBinding() || !value.HasValidLifetime() {
		return ErrForbidden
	}
	return nil
}

func (value PendingUseGrant) IsWithinLifetime(now time.Time) bool {
	return !now.IsZero() && !now.UTC().Before(value.IssuedAt.UTC()) && now.UTC().Before(value.ExpiresAt.UTC())
}

func (value PendingUseGrant) ValidAt(now time.Time) bool {
	return value.Validate() == nil && value.IsWithinLifetime(now)
}

func (value PendingUseGrant) MatchesTarget(scope UseScope) bool {
	return value.GrantID == scope.GrantID && value.TenantID == scope.TenantID && value.SecretID == scope.SecretID
}

func (value PendingUseGrant) PermitsUser(userID string) bool {
	return value.Owner.Type == OwnerTenant || (value.Owner.Type == OwnerUser && value.Owner.UserID == userID)
}

func (value PendingUseGrant) MatchesProfile(scope UseScope) bool {
	return value.ApplicationKey == scope.ApplicationKey && value.Audience == scope.Audience && value.Purpose == scope.Purpose
}

func (value PendingUseGrant) MatchesRoute(scope UseScope) bool {
	return value.RouteKey == scope.RouteKey && value.RouteRevision == scope.RouteRevision
}

func (value PendingUseGrant) MatchesConnection(scope UseScope) bool {
	return value.ConnectionKey == scope.ConnectionKey && value.ConnectionRevision == scope.ConnectionRevision
}

func (value PendingUseGrant) Matches(scope UseScope) bool {
	return value.ValidAt(scope.EvaluatedAt) &&
		scope.Validate() == nil &&
		value.MatchesTarget(scope) &&
		value.PermitsUser(scope.UserID) &&
		value.MatchesProfile(scope) &&
		value.MatchesRoute(scope) &&
		value.MatchesConnection(scope)
}

func (value PendingUseGrant) MatchesMetadataIdentity(metadata Metadata) bool {
	return value.TenantID == metadata.TenantID && value.SecretID == metadata.SecretID && value.Owner == metadata.Owner
}

func (value PendingUseGrant) Binds(metadata Metadata) bool {
	return value.Validate() == nil &&
		metadata.Validate() == nil &&
		value.MatchesMetadataIdentity(metadata) &&
		value.SecretVersion == metadata.Version
}

func (value PendingUseGrant) Activate(authorizationRevision string) (UseGrant, error) {
	active := UseGrant{
		GrantID: value.GrantID, TenantID: value.TenantID, SecretID: value.SecretID, Owner: value.Owner,
		SecretVersion: value.SecretVersion, ApplicationKey: value.ApplicationKey, Audience: value.Audience,
		RouteKey: value.RouteKey, RouteRevision: value.RouteRevision, ConnectionKey: value.ConnectionKey,
		ConnectionRevision: value.ConnectionRevision, Purpose: value.Purpose,
		AuthorizationRevision: strings.TrimSpace(authorizationRevision), Active: true,
		IssuedAt: value.IssuedAt, ExpiresAt: value.ExpiresAt,
	}
	if active.Validate() != nil {
		return UseGrant{}, ErrForbidden
	}
	return active, nil
}

func (value UseGrant) HasValidIdentity() bool {
	return Identifier(value.GrantID).IsValid() &&
		Identifier(value.TenantID).IsValid() &&
		Identifier(value.SecretID).IsValid() &&
		Identifier(value.AuthorizationRevision).IsValid()
}

func (value UseGrant) HasValidOwner() bool {
	return value.Owner.Validate() == nil && value.Owner.TenantID == value.TenantID && value.SecretVersion >= 1
}

func (value UseGrant) HasValidBinding() bool {
	return UseProfile{ApplicationKey: value.ApplicationKey, Audience: value.Audience, Purpose: value.Purpose}.IsValid() &&
		Identifier(value.RouteKey).IsValid() &&
		Identifier(value.RouteRevision).IsValid() &&
		Identifier(value.ConnectionKey).IsValid() &&
		Identifier(value.ConnectionRevision).IsValid()
}

func (value UseGrant) HasValidLifetime() bool {
	return !value.IssuedAt.IsZero() &&
		value.ExpiresAt.After(value.IssuedAt) &&
		value.ExpiresAt.Sub(value.IssuedAt) <= MaxUseGrantTTL
}

func (value UseGrant) Validate() error {
	if !value.Active || !value.HasValidIdentity() || !value.HasValidOwner() ||
		!value.HasValidBinding() || !value.HasValidLifetime() {
		return ErrForbidden
	}
	return nil
}

func (value UseGrant) IsWithinLifetime(now time.Time) bool {
	return !now.IsZero() && !now.UTC().Before(value.IssuedAt.UTC()) && now.UTC().Before(value.ExpiresAt.UTC())
}

func (value UseGrant) ValidAt(now time.Time) bool {
	return value.Validate() == nil && value.IsWithinLifetime(now)
}

type UseScope struct {
	GrantID               string
	TenantID              string
	UserID                string
	RuntimeID             string
	WorkspaceID           string
	SecretID              string
	ApplicationKey        string
	Audience              string
	RouteKey              string
	RouteRevision         string
	ConnectionKey         string
	ConnectionRevision    string
	Purpose               string
	AuthorizationRevision string
	EvaluatedAt           time.Time
}

func (value UseScope) HasValidActors() bool {
	if value.Purpose == GitDiscoveryPurpose || value.Purpose == ModelDiscoveryPurpose {
		return Identifier(value.GrantID).IsValid() && Identifier(value.TenantID).IsValid() &&
			Identifier(value.UserID).IsValid() && value.RuntimeID == "" && value.WorkspaceID == "" &&
			value.RouteKey == value.ConnectionKey && value.RouteRevision == value.ConnectionRevision
	}
	return Identifier(value.GrantID).IsValid() &&
		Identifier(value.TenantID).IsValid() &&
		Identifier(value.UserID).IsValid() &&
		Identifier(value.RuntimeID).IsValid() &&
		Identifier(value.WorkspaceID).IsValid()
}

func (value UseScope) HasValidTarget() bool {
	return Identifier(value.SecretID).IsValid() &&
		UseProfile{ApplicationKey: value.ApplicationKey, Audience: value.Audience, Purpose: value.Purpose}.IsValid() &&
		Identifier(value.AuthorizationRevision).IsValid()
}

func (value UseScope) HasValidBinding() bool {
	return Identifier(value.RouteKey).IsValid() &&
		Identifier(value.RouteRevision).IsValid() &&
		Identifier(value.ConnectionKey).IsValid() &&
		Identifier(value.ConnectionRevision).IsValid()
}

func (value UseScope) Validate() error {
	if !value.HasValidActors() || !value.HasValidTarget() || !value.HasValidBinding() || value.EvaluatedAt.IsZero() {
		return ErrForbidden
	}
	return nil
}

func (value UseGrant) MatchesTarget(scope UseScope) bool {
	return value.GrantID == scope.GrantID && value.TenantID == scope.TenantID && value.SecretID == scope.SecretID
}

func (value UseGrant) PermitsUser(userID string) bool {
	return value.Owner.Type == OwnerTenant || (value.Owner.Type == OwnerUser && value.Owner.UserID == userID)
}

func (value UseGrant) MatchesProfile(scope UseScope) bool {
	return value.ApplicationKey == scope.ApplicationKey && value.Audience == scope.Audience && value.Purpose == scope.Purpose
}

func (value UseGrant) MatchesRoute(scope UseScope) bool {
	return value.RouteKey == scope.RouteKey && value.RouteRevision == scope.RouteRevision
}

func (value UseGrant) MatchesConnection(scope UseScope) bool {
	return value.ConnectionKey == scope.ConnectionKey && value.ConnectionRevision == scope.ConnectionRevision
}

func (value UseGrant) Matches(scope UseScope) bool {
	return value.ValidAt(scope.EvaluatedAt) &&
		scope.Validate() == nil &&
		value.MatchesTarget(scope) &&
		value.PermitsUser(scope.UserID) &&
		value.MatchesProfile(scope) &&
		value.MatchesRoute(scope) &&
		value.MatchesConnection(scope) &&
		value.AuthorizationRevision == scope.AuthorizationRevision
}

func (value UseGrant) MatchesMetadataIdentity(metadata Metadata) bool {
	return value.TenantID == metadata.TenantID && value.SecretID == metadata.SecretID && value.Owner == metadata.Owner
}

func (value UseGrant) Binds(metadata Metadata) bool {
	return value.Validate() == nil &&
		metadata.Validate() == nil &&
		value.MatchesMetadataIdentity(metadata) &&
		value.SecretVersion == metadata.Version
}

func (value UseGrant) HasSameIdentity(other UseGrant) bool {
	return value.GrantID == other.GrantID && value.TenantID == other.TenantID && value.SecretID == other.SecretID
}

func (value UseGrant) HasSameSecretBinding(other UseGrant) bool {
	return value.Owner == other.Owner && value.SecretVersion == other.SecretVersion && value.Active == other.Active
}

func (value UseGrant) HasSameProfile(other UseGrant) bool {
	return value.ApplicationKey == other.ApplicationKey && value.Audience == other.Audience && value.Purpose == other.Purpose
}

func (value UseGrant) HasSameRoute(other UseGrant) bool {
	return value.RouteKey == other.RouteKey && value.RouteRevision == other.RouteRevision
}

func (value UseGrant) HasSameConnection(other UseGrant) bool {
	return value.ConnectionKey == other.ConnectionKey && value.ConnectionRevision == other.ConnectionRevision
}

func (value UseGrant) HasSameWindow(other UseGrant) bool {
	return value.AuthorizationRevision == other.AuthorizationRevision &&
		value.IssuedAt.Equal(other.IssuedAt) &&
		value.ExpiresAt.Equal(other.ExpiresAt)
}

func (value UseGrant) SameAuthorization(other UseGrant) bool {
	return value.Validate() == nil &&
		other.Validate() == nil &&
		value.HasSameIdentity(other) &&
		value.HasSameSecretBinding(other) &&
		value.HasSameProfile(other) &&
		value.HasSameRoute(other) &&
		value.HasSameConnection(other) &&
		value.HasSameWindow(other)
}

type ManagedUseGrant struct {
	RenewalFailed         bool
	AutoRenew             bool
	GrantID               string
	Revision              int64
	TenantID              string
	SecretID              string
	Owner                 Owner
	SecretVersion         int64
	ApplicationKey        string
	Audience              string
	RouteKey              string
	RouteRevision         string
	ConnectionKey         string
	ConnectionRevision    string
	Purpose               string
	AuthorizationRevision string
	Active                bool
	IssuedAt              time.Time
	ExpiresAt             time.Time
	RevokedAt             time.Time
}

func (value ManagedUseGrant) HasValidIdentity() bool {
	return Identifier(value.GrantID).IsValid() &&
		Identifier(value.TenantID).IsValid() &&
		Identifier(value.SecretID).IsValid()
}

func (value ManagedUseGrant) HasValidRevisions() bool {
	return value.Revision >= 1 && value.SecretVersion >= 1
}

func (value ManagedUseGrant) HasValidOwner() bool {
	return value.Owner.Validate() == nil && value.Owner.TenantID == value.TenantID
}

func (value ManagedUseGrant) HasValidBinding() bool {
	return UseProfile{ApplicationKey: value.ApplicationKey, Audience: value.Audience, Purpose: value.Purpose}.IsValid() &&
		Identifier(value.RouteKey).IsValid() &&
		Identifier(value.RouteRevision).IsValid() &&
		Identifier(value.ConnectionKey).IsValid() &&
		Identifier(value.ConnectionRevision).IsValid()
}

func (value ManagedUseGrant) HasValidLifetime() bool {
	return !value.IssuedAt.IsZero() &&
		value.ExpiresAt.After(value.IssuedAt) &&
		value.ExpiresAt.Sub(value.IssuedAt) <= MaxUseGrantTTL
}

func (value ManagedUseGrant) Validate() error {
	if !value.HasValidIdentity() || !value.HasValidRevisions() || !value.HasValidOwner() ||
		!value.HasValidBinding() || !value.HasValidLifetime() {
		return ErrInvalid
	}
	if value.RevokedAt.IsZero() {
		if value.Active != Identifier(value.AuthorizationRevision).IsValid() || !value.Active && value.AuthorizationRevision != "" {
			return ErrInvalid
		}
		return nil
	}
	if value.Active || value.RevokedAt.Before(value.IssuedAt) || value.AuthorizationRevision != "" && !Identifier(value.AuthorizationRevision).IsValid() {
		return ErrInvalid
	}
	return nil
}

func (value ManagedUseGrant) MatchesMetadataIdentity(metadata Metadata) bool {
	return value.TenantID == metadata.TenantID && value.SecretID == metadata.SecretID && value.Owner == metadata.Owner
}

func (value ManagedUseGrant) OwnedBy(metadata Metadata) bool {
	return value.Validate() == nil &&
		metadata.Validate() == nil &&
		value.MatchesMetadataIdentity(metadata) &&
		value.SecretVersion <= metadata.Version
}

func (value ManagedUseGrant) FollowsInListOrder(cursorIssuedAt time.Time, cursorGrantID string) bool {
	cursorTime := cursorIssuedAt.UTC()
	itemTime := value.IssuedAt.UTC()
	return itemTime.Before(cursorTime) || (itemTime.Equal(cursorTime) && value.GrantID > cursorGrantID)
}

func (value ManagedUseGrant) MatchesRevocationRevision(expectedRevision int64) bool {
	return value.Revision == expectedRevision || (!value.RevokedAt.IsZero() && value.Revision == expectedRevision+1)
}

func (value ManagedUseGrant) Revocation(now time.Time, expectedRevision int64) (UseGrantRevocation, error) {
	revokedAt := now.UTC()
	if value.Validate() != nil || revokedAt.IsZero() || !PositiveVersion(expectedRevision).CanIncrement() ||
		!value.MatchesRevocationRevision(expectedRevision) {
		return UseGrantRevocation{}, ErrInvalid
	}
	if !value.RevokedAt.IsZero() {
		revokedAt = value.RevokedAt.UTC()
	}
	revocation := UseGrantRevocation{
		TenantID: value.TenantID, SecretID: value.SecretID, GrantID: value.GrantID,
		Revision: expectedRevision + 1, RevokedAt: revokedAt,
	}
	if revocation.Validate() != nil {
		return UseGrantRevocation{}, ErrInvalid
	}
	return revocation, nil
}

type UseGrantRevocation struct {
	TenantID  string
	SecretID  string
	GrantID   string
	Revision  int64
	RevokedAt time.Time
}

func (value UseGrantRevocation) HasValidIdentity() bool {
	return Identifier(value.TenantID).IsValid() &&
		Identifier(value.SecretID).IsValid() &&
		Identifier(value.GrantID).IsValid()
}

func (value UseGrantRevocation) Validate() error {
	if !value.HasValidIdentity() || value.Revision < 2 || value.RevokedAt.IsZero() {
		return ErrInvalid
	}
	return nil
}

func (value UseGrantRevocation) MatchesGrantIdentity(grant ManagedUseGrant) bool {
	return value.TenantID == grant.TenantID && value.SecretID == grant.SecretID && value.GrantID == grant.GrantID
}

func (value UseGrantRevocation) Matches(grant ManagedUseGrant) bool {
	return value.Validate() == nil && grant.Validate() == nil && value.MatchesGrantIdentity(grant)
}

type SecretValue struct {
	content []byte
}

func NewSecretValue(content []byte) (SecretValue, error) {
	if len(content) == 0 || len(content) > MaxSecretValueBytes {
		return SecretValue{}, ErrInvalid
	}
	return SecretValue{content: append([]byte(nil), content...)}, nil
}

func (value SecretValue) Bytes() []byte {
	return append([]byte(nil), value.content...)
}

func (value SecretValue) Validate() error {
	if len(value.content) == 0 || len(value.content) > MaxSecretValueBytes {
		return ErrInvalid
	}
	return nil
}

func (value SecretValue) String() string   { return "[REDACTED]" }
func (value SecretValue) GoString() string { return "[REDACTED]" }

func (value *SecretValue) Destroy() {
	if value == nil {
		return
	}
	for index := range value.content {
		value.content[index] = 0
	}
	value.content = nil
}

type AuditEvent struct {
	EventID               string
	Event                 string
	PrincipalType         PrincipalType
	TenantID              string
	UserID                string
	RuntimeID             string
	ApplicationKey        string
	Audience              string
	AuthorizationRevision string
	SecretID              string
	SecretVersion         int64
	GrantID               string
	RouteKey              string
	RouteRevision         string
	ConnectionKey         string
	ConnectionRevision    string
	Purpose               string
	Result                AuditResult
	OccurredAt            time.Time
}

func (value AuditEvent) Validate() error {
	return value.validate(false)
}

func (value AuditEvent) ValidateIntent() error {
	return value.validate(true)
}

type AuditResult string

const (
	AuditResultSucceeded AuditResult = "succeeded"
	AuditResultDenied    AuditResult = "denied"
)

func (value AuditEvent) HasValidHeader() bool {
	return Identifier(value.EventID).IsValid() &&
		kindPattern.MatchString(value.Event) &&
		Identifier(value.TenantID).IsValid() &&
		Identifier(value.SecretID).IsValid()
}

func (value AuditEvent) HasValidAuthorizationContext() bool {
	return value.Audience == SecretAudience &&
		Identifier(value.AuthorizationRevision).IsValid() &&
		!value.OccurredAt.IsZero()
}

func (value AuditEvent) HasValidResult() bool {
	return value.Result == AuditResultSucceeded || value.Result == AuditResultDenied
}

func (value AuditEvent) AllowsPendingUseVersion(allow bool) bool {
	return allow && value.Event == "secret.use_authorized" && value.SecretVersion == 0
}

func (value AuditEvent) IsGrantLifecycleEvent() bool {
	return value.Event == "secret.grant_renewed" || value.Event == "secret.use_authorized" || value.Event == "secret.grant_changed" || value.Event == "secret.grant_issued"
}

func (value AuditEvent) HasValidGrantBinding() bool {
	return Identifier(value.GrantID).IsValid() &&
		Identifier(value.RouteKey).IsValid() &&
		Identifier(value.RouteRevision).IsValid() &&
		Identifier(value.ConnectionKey).IsValid() &&
		Identifier(value.ConnectionRevision).IsValid() &&
		UseProfile{ApplicationKey: useAuditApplication(value), Audience: value.Audience, Purpose: value.Purpose}.IsValid()
}

func (value AuditEvent) validate(allowPendingUseVersion bool) error {
	if !value.HasValidHeader() || !value.HasValidAuthorizationContext() || !value.HasValidResult() {
		return ErrInvalid
	}
	if value.SecretVersion < 1 && !value.AllowsPendingUseVersion(allowPendingUseVersion) {
		return ErrInvalid
	}
	switch value.PrincipalType {
	case PrincipalHuman:
		if !Identifier(value.UserID).IsValid() || value.RuntimeID != "" || value.ApplicationKey != "" {
			return ErrInvalid
		}
	case PrincipalRuntime:
		if value.UserID != "" || !Identifier(value.RuntimeID).IsValid() || value.ApplicationKey != "" {
			return ErrInvalid
		}
	case PrincipalService:
		if value.UserID != "" || value.RuntimeID != "" || !Identifier(value.ApplicationKey).IsValid() {
			return ErrInvalid
		}
	default:
		return ErrInvalid
	}
	if value.IsGrantLifecycleEvent() && !value.HasValidGrantBinding() {
		return ErrInvalid
	}
	return nil
}

func useAuditApplication(value AuditEvent) string {
	if value.ApplicationKey != "" {
		return value.ApplicationKey
	}
	application, _ := UseApplicationForPurpose(value.Purpose)
	return application
}
