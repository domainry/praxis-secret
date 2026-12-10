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

func ValidIdentifier(value string) bool {
	return identifierPattern.MatchString(value)
}

const (
	MaxSecretValueBytes  = 48 << 10
	MaxUseGrantTTL       = 24 * time.Hour
	PrincipalClockSkew   = 30 * time.Second
	GatewayApplication   = "praxis-llm-gateway"
	GitBrokerApplication = "praxis-git-broker"
	SecretAudience       = "praxis-secret"
	NativeModelPurpose   = "native_model_provider"
	GitRepositoryPurpose = "git_repository"
)

func UseApplicationForPurpose(purpose string) (string, bool) {
	switch purpose {
	case NativeModelPurpose:
		return GatewayApplication, true
	case GitRepositoryPurpose:
		return GitBrokerApplication, true
	default:
		return "", false
	}
}

func ValidUseProfile(applicationKey, audience, purpose string) bool {
	expected, ok := UseApplicationForPurpose(purpose)
	return ok && applicationKey == expected && audience == SecretAudience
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

func (value Principal) Validate() error {
	if !identifierPattern.MatchString(value.TenantID) ||
		value.Audience != SecretAudience || !identifierPattern.MatchString(value.AuthorizationRevision) ||
		len(value.Capabilities) == 0 || value.IssuedAt.IsZero() || !value.ExpiresAt.After(value.IssuedAt) {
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
		if !identifierPattern.MatchString(value.SubjectID) || value.ApplicationKey != "" {
			return ErrForbidden
		}
	case PrincipalService:
		if !identifierPattern.MatchString(value.ApplicationKey) || value.SubjectID != "service:"+value.ApplicationKey {
			return ErrForbidden
		}
	case PrincipalRuntime:
		if !identifierPattern.MatchString(value.SubjectID) || value.ApplicationKey != "" {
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
	if !identifierPattern.MatchString(value.TenantID) {
		return ErrInvalid
	}
	switch value.Type {
	case OwnerUser:
		if !identifierPattern.MatchString(value.UserID) {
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
	if principal.Type != PrincipalHuman || principal.Validate() != nil || value.Validate() != nil || value.TenantID != principal.TenantID {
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

func (value Metadata) Validate() error {
	if !identifierPattern.MatchString(value.SecretID) || !identifierPattern.MatchString(value.TenantID) ||
		value.Owner.Validate() != nil || value.Owner.TenantID != value.TenantID || !namePattern.MatchString(value.Name) || strings.TrimSpace(value.Name) != value.Name ||
		!kindPattern.MatchString(value.Kind) || value.Version < 1 || !identifierPattern.MatchString(value.KeyVersion) ||
		value.CreatedAt.IsZero() || value.UpdatedAt.IsZero() || value.LastRotatedAt.IsZero() {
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

func (value Envelope) Validate() error {
	if len(value.Ciphertext) == 0 || len(value.Nonce) == 0 || len(value.EncryptedDataKey) == 0 ||
		!identifierPattern.MatchString(value.KeyVersion) {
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

func (value PendingUseGrant) Validate() error {
	if !identifierPattern.MatchString(value.GrantID) || !identifierPattern.MatchString(value.TenantID) ||
		!identifierPattern.MatchString(value.SecretID) || value.Revision < 1 || value.Owner.Validate() != nil || value.Owner.TenantID != value.TenantID ||
		value.SecretVersion < 1 || !ValidUseProfile(value.ApplicationKey, value.Audience, value.Purpose) ||
		!identifierPattern.MatchString(value.RouteKey) || !identifierPattern.MatchString(value.RouteRevision) ||
		!identifierPattern.MatchString(value.ConnectionKey) ||
		!identifierPattern.MatchString(value.ConnectionRevision) ||
		value.IssuedAt.IsZero() || !value.ExpiresAt.After(value.IssuedAt) ||
		value.ExpiresAt.Sub(value.IssuedAt) > MaxUseGrantTTL {
		return ErrForbidden
	}
	return nil
}

func (value PendingUseGrant) ValidAt(now time.Time) bool {
	return value.Validate() == nil && !now.IsZero() && !now.UTC().Before(value.IssuedAt.UTC()) && now.UTC().Before(value.ExpiresAt.UTC())
}

func (value PendingUseGrant) Matches(scope UseScope) bool {
	return value.ValidAt(scope.EvaluatedAt) && scope.Validate() == nil &&
		value.GrantID == scope.GrantID && value.TenantID == scope.TenantID && value.SecretID == scope.SecretID &&
		(value.Owner.Type == OwnerTenant || value.Owner.Type == OwnerUser && value.Owner.UserID == scope.UserID) &&
		value.ApplicationKey == scope.ApplicationKey && value.Audience == scope.Audience && value.RouteKey == scope.RouteKey &&
		value.RouteRevision == scope.RouteRevision &&
		value.ConnectionKey == scope.ConnectionKey && value.ConnectionRevision == scope.ConnectionRevision && value.Purpose == scope.Purpose
}

func (value PendingUseGrant) Binds(metadata Metadata) bool {
	return value.Validate() == nil && metadata.Validate() == nil && value.TenantID == metadata.TenantID &&
		value.SecretID == metadata.SecretID && value.Owner == metadata.Owner && value.SecretVersion == metadata.Version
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

func (value UseGrant) Validate() error {
	if !value.Active || !identifierPattern.MatchString(value.GrantID) || !identifierPattern.MatchString(value.TenantID) ||
		!identifierPattern.MatchString(value.SecretID) || value.Owner.Validate() != nil || value.Owner.TenantID != value.TenantID ||
		value.SecretVersion < 1 || !ValidUseProfile(value.ApplicationKey, value.Audience, value.Purpose) ||
		!identifierPattern.MatchString(value.RouteKey) || !identifierPattern.MatchString(value.RouteRevision) ||
		!identifierPattern.MatchString(value.ConnectionKey) || !identifierPattern.MatchString(value.ConnectionRevision) ||
		!identifierPattern.MatchString(value.AuthorizationRevision) || value.IssuedAt.IsZero() ||
		!value.ExpiresAt.After(value.IssuedAt) || value.ExpiresAt.Sub(value.IssuedAt) > MaxUseGrantTTL {
		return ErrForbidden
	}
	return nil
}

func (value UseGrant) ValidAt(now time.Time) bool {
	return value.Validate() == nil && !now.IsZero() && !now.UTC().Before(value.IssuedAt.UTC()) && now.UTC().Before(value.ExpiresAt.UTC())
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

func (value UseScope) Validate() error {
	if !identifierPattern.MatchString(value.GrantID) || !identifierPattern.MatchString(value.TenantID) ||
		!identifierPattern.MatchString(value.UserID) || !identifierPattern.MatchString(value.RuntimeID) ||
		!identifierPattern.MatchString(value.WorkspaceID) ||
		!identifierPattern.MatchString(value.SecretID) || !ValidUseProfile(value.ApplicationKey, value.Audience, value.Purpose) ||
		!identifierPattern.MatchString(value.RouteKey) || !identifierPattern.MatchString(value.RouteRevision) ||
		!identifierPattern.MatchString(value.ConnectionKey) || !identifierPattern.MatchString(value.ConnectionRevision) ||
		!identifierPattern.MatchString(value.AuthorizationRevision) || value.EvaluatedAt.IsZero() {
		return ErrForbidden
	}
	return nil
}

func (value UseGrant) Matches(scope UseScope) bool {
	return value.ValidAt(scope.EvaluatedAt) && scope.Validate() == nil &&
		value.GrantID == scope.GrantID && value.TenantID == scope.TenantID && value.SecretID == scope.SecretID &&
		(value.Owner.Type == OwnerTenant || value.Owner.Type == OwnerUser && value.Owner.UserID == scope.UserID) &&
		value.ApplicationKey == scope.ApplicationKey && value.Audience == scope.Audience && value.RouteKey == scope.RouteKey &&
		value.RouteRevision == scope.RouteRevision &&
		value.ConnectionKey == scope.ConnectionKey && value.ConnectionRevision == scope.ConnectionRevision && value.Purpose == scope.Purpose &&
		value.AuthorizationRevision == scope.AuthorizationRevision
}

func (value UseGrant) Binds(metadata Metadata) bool {
	return value.Validate() == nil && metadata.Validate() == nil && value.TenantID == metadata.TenantID &&
		value.SecretID == metadata.SecretID && value.Owner == metadata.Owner && value.SecretVersion == metadata.Version
}

func (value UseGrant) SameAuthorization(other UseGrant) bool {
	return value.Validate() == nil && other.Validate() == nil && value.GrantID == other.GrantID &&
		value.TenantID == other.TenantID && value.SecretID == other.SecretID && value.Owner == other.Owner &&
		value.SecretVersion == other.SecretVersion && value.ApplicationKey == other.ApplicationKey &&
		value.Audience == other.Audience && value.RouteKey == other.RouteKey && value.RouteRevision == other.RouteRevision &&
		value.ConnectionKey == other.ConnectionKey &&
		value.ConnectionRevision == other.ConnectionRevision &&
		value.Purpose == other.Purpose && value.AuthorizationRevision == other.AuthorizationRevision &&
		value.Active == other.Active && value.IssuedAt.Equal(other.IssuedAt) && value.ExpiresAt.Equal(other.ExpiresAt)
}

type ManagedUseGrant struct {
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

func (value ManagedUseGrant) Validate() error {
	if !identifierPattern.MatchString(value.GrantID) || !identifierPattern.MatchString(value.TenantID) ||
		!identifierPattern.MatchString(value.SecretID) || value.Revision < 1 || value.Owner.Validate() != nil || value.Owner.TenantID != value.TenantID ||
		value.SecretVersion < 1 || !ValidUseProfile(value.ApplicationKey, value.Audience, value.Purpose) ||
		!identifierPattern.MatchString(value.RouteKey) || !identifierPattern.MatchString(value.RouteRevision) ||
		!identifierPattern.MatchString(value.ConnectionKey) || !identifierPattern.MatchString(value.ConnectionRevision) ||
		value.IssuedAt.IsZero() || !value.ExpiresAt.After(value.IssuedAt) ||
		value.ExpiresAt.Sub(value.IssuedAt) > MaxUseGrantTTL {
		return ErrInvalid
	}
	if value.RevokedAt.IsZero() {
		if value.Active != identifierPattern.MatchString(value.AuthorizationRevision) || !value.Active && value.AuthorizationRevision != "" {
			return ErrInvalid
		}
		return nil
	}
	if value.Active || value.RevokedAt.Before(value.IssuedAt) || value.AuthorizationRevision != "" && !identifierPattern.MatchString(value.AuthorizationRevision) {
		return ErrInvalid
	}
	return nil
}

func (value ManagedUseGrant) OwnedBy(metadata Metadata) bool {
	return value.Validate() == nil && metadata.Validate() == nil && value.TenantID == metadata.TenantID &&
		value.SecretID == metadata.SecretID && value.Owner == metadata.Owner && value.SecretVersion <= metadata.Version
}

func (value ManagedUseGrant) Revocation(now time.Time, expectedRevision int64) (UseGrantRevocation, error) {
	revokedAt := now.UTC()
	if value.Validate() != nil || revokedAt.IsZero() || expectedRevision < 1 || expectedRevision == math.MaxInt64 ||
		value.Revision != expectedRevision && (value.RevokedAt.IsZero() || value.Revision != expectedRevision+1) {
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

func (value UseGrantRevocation) Validate() error {
	if !identifierPattern.MatchString(value.TenantID) || !identifierPattern.MatchString(value.SecretID) ||
		!identifierPattern.MatchString(value.GrantID) || value.Revision < 2 || value.RevokedAt.IsZero() {
		return ErrInvalid
	}
	return nil
}

func (value UseGrantRevocation) Matches(grant ManagedUseGrant) bool {
	return value.Validate() == nil && grant.Validate() == nil && value.TenantID == grant.TenantID &&
		value.SecretID == grant.SecretID && value.GrantID == grant.GrantID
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

func (value AuditEvent) validate(allowPendingUseVersion bool) error {
	if !identifierPattern.MatchString(value.EventID) || !kindPattern.MatchString(value.Event) ||
		!identifierPattern.MatchString(value.TenantID) || !identifierPattern.MatchString(value.SecretID) ||
		value.Audience != SecretAudience || !identifierPattern.MatchString(value.AuthorizationRevision) ||
		value.OccurredAt.IsZero() || value.Result != AuditResultSucceeded && value.Result != AuditResultDenied {
		return ErrInvalid
	}
	if value.SecretVersion < 1 && !(allowPendingUseVersion && value.Event == "secret.use_authorized" && value.SecretVersion == 0) {
		return ErrInvalid
	}
	switch value.PrincipalType {
	case PrincipalHuman:
		if !identifierPattern.MatchString(value.UserID) || value.RuntimeID != "" || value.ApplicationKey != "" {
			return ErrInvalid
		}
	case PrincipalRuntime:
		if value.UserID != "" || !identifierPattern.MatchString(value.RuntimeID) || value.ApplicationKey != "" {
			return ErrInvalid
		}
	case PrincipalService:
		if value.UserID != "" || value.RuntimeID != "" || !identifierPattern.MatchString(value.ApplicationKey) {
			return ErrInvalid
		}
	default:
		return ErrInvalid
	}
	if value.Event == "secret.use_authorized" || value.Event == "secret.grant_changed" || value.Event == "secret.grant_issued" {
		if !identifierPattern.MatchString(value.GrantID) || !identifierPattern.MatchString(value.RouteKey) ||
			!identifierPattern.MatchString(value.RouteRevision) ||
			!identifierPattern.MatchString(value.ConnectionKey) || !identifierPattern.MatchString(value.ConnectionRevision) ||
			!ValidUseProfile(useAuditApplication(value), value.Audience, value.Purpose) {
			return ErrInvalid
		}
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
