package secretvault

import (
	"errors"
	"fmt"
	"reflect"
	"strings"
	"testing"
	"time"
)

var modelTestNow = time.Date(2026, 12, 8, 15, 0, 0, 0, time.UTC)

func TestOwnerManagementIsDerivedFromHumanPrincipal(t *testing.T) {
	owner := Owner{Type: OwnerUser, TenantID: "tenant-a", UserID: "user-a"}
	principal := Principal{
		Type: PrincipalHuman, TenantID: "tenant-a", SubjectID: "user-a", AuthorizationRevision: "revision-a",
		Audience: SecretAudience, Capabilities: []Capability{CapabilityManageOwn},
		IssuedAt: modelTestNow.Add(-time.Minute), ExpiresAt: modelTestNow.Add(time.Hour),
	}
	if !owner.ManagedBy(principal) {
		t.Fatal("owner could not manage own secret")
	}
	principal.SubjectID = "user-b"
	if owner.ManagedBy(principal) {
		t.Fatal("different user managed user-owned secret")
	}
	principal.Capabilities = []Capability{CapabilityManageTenant}
	if owner.ManagedBy(principal) {
		t.Fatal("tenant manager managed another user's private secret")
	}
	principal.Type = PrincipalRuntime
	if owner.ManagedBy(principal) {
		t.Fatal("runtime managed a secret")
	}
}

func TestTenantOwnedSecretRequiresTenantManagementCapability(t *testing.T) {
	owner := Owner{Type: OwnerTenant, TenantID: "tenant-a"}
	principal := Principal{
		Type: PrincipalHuman, TenantID: "tenant-a", SubjectID: "user-a", AuthorizationRevision: "revision-a",
		Audience: SecretAudience, Capabilities: []Capability{CapabilityManageOwn},
		IssuedAt: modelTestNow.Add(-time.Minute), ExpiresAt: modelTestNow.Add(time.Hour),
	}
	if owner.ManagedBy(principal) {
		t.Fatal("own-secret capability managed tenant-owned secret")
	}
	principal.Capabilities = []Capability{CapabilityManageTenant}
	if !owner.ManagedBy(principal) {
		t.Fatal("tenant manager could not manage tenant-owned secret")
	}
	principal.TenantID = "tenant-b"
	if owner.ManagedBy(principal) {
		t.Fatal("manager from another tenant managed tenant-owned secret")
	}
	principal.TenantID = "tenant-a"
	principal.Type = PrincipalService
	principal.ApplicationKey = GatewayApplication
	principal.SubjectID = "service:" + GatewayApplication
	if owner.ManagedBy(principal) {
		t.Fatal("service principal managed tenant-owned secret")
	}
}

func TestUseGrantRequiresExactGatewayRouteConnectionAndRevision(t *testing.T) {
	grant := UseGrant{
		GrantID:  "grant-a",
		TenantID: "tenant-a", SecretID: "secret-a", Owner: Owner{Type: OwnerUser, TenantID: "tenant-a", UserID: "user-a"}, SecretVersion: 3,
		ApplicationKey: GatewayApplication, Audience: SecretAudience,
		RouteKey: "route-a", RouteRevision: "route-revision-a", ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a", Purpose: NativeModelPurpose,
		AuthorizationRevision: "revision-a", Active: true,
		IssuedAt: modelTestNow.Add(-time.Minute), ExpiresAt: modelTestNow.Add(time.Hour),
	}
	scope := UseScope{
		GrantID:  grant.GrantID,
		TenantID: grant.TenantID, UserID: "user-a", RuntimeID: "runtime-a", WorkspaceID: "workspace-a",
		SecretID: grant.SecretID, ApplicationKey: grant.ApplicationKey, Audience: grant.Audience,
		RouteKey: grant.RouteKey, RouteRevision: grant.RouteRevision, ConnectionKey: grant.ConnectionKey, ConnectionRevision: grant.ConnectionRevision, Purpose: grant.Purpose,
		AuthorizationRevision: grant.AuthorizationRevision, EvaluatedAt: modelTestNow,
	}
	if !grant.Matches(scope) {
		t.Fatal("exact grant did not match")
	}
	mutations := map[string]func(*UseScope){
		"grant":               func(value *UseScope) { value.GrantID = "grant-b" },
		"tenant":              func(value *UseScope) { value.TenantID = "tenant-b" },
		"user":                func(value *UseScope) { value.UserID = "user-b" },
		"runtime":             func(value *UseScope) { value.RuntimeID = "runtime-b" },
		"workspace":           func(value *UseScope) { value.WorkspaceID = "workspace-b" },
		"secret":              func(value *UseScope) { value.SecretID = "secret-b" },
		"application":         func(value *UseScope) { value.ApplicationKey = "praxis-node" },
		"audience":            func(value *UseScope) { value.Audience = "praxis-node" },
		"route":               func(value *UseScope) { value.RouteKey = "route-b" },
		"route revision":      func(value *UseScope) { value.RouteRevision = "route-revision-b" },
		"connection":          func(value *UseScope) { value.ConnectionKey = "connection-b" },
		"connection revision": func(value *UseScope) { value.ConnectionRevision = "connection-revision-b" },
		"purpose":             func(value *UseScope) { value.Purpose = "git_clone" },
		"revision":            func(value *UseScope) { value.AuthorizationRevision = "revision-b" },
		"expired":             func(value *UseScope) { value.EvaluatedAt = grant.ExpiresAt },
	}
	for name, mutate := range mutations {
		t.Run(name, func(t *testing.T) {
			candidate := scope
			mutate(&candidate)
			if grant.Matches(candidate) {
				t.Fatal("mutated scope matched")
			}
		})
	}
}

func TestTenantOwnedUseGrantAllowsOnlyControlVerifiedTenantUser(t *testing.T) {
	grant := UseGrant{
		GrantID: "grant-a", TenantID: "tenant-a", SecretID: "secret-a",
		Owner: Owner{Type: OwnerTenant, TenantID: "tenant-a"}, SecretVersion: 1,
		ApplicationKey: GatewayApplication, Audience: SecretAudience,
		RouteKey: "route-a", RouteRevision: "route-revision-a", ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a",
		Purpose: NativeModelPurpose, AuthorizationRevision: "revision-a", Active: true,
		IssuedAt: modelTestNow.Add(-time.Minute), ExpiresAt: modelTestNow.Add(time.Hour),
	}
	scope := UseScope{
		GrantID: grant.GrantID, TenantID: grant.TenantID, UserID: "user-b", RuntimeID: "runtime-b", WorkspaceID: "workspace-b",
		SecretID: grant.SecretID, ApplicationKey: grant.ApplicationKey, Audience: grant.Audience,
		RouteKey: grant.RouteKey, RouteRevision: grant.RouteRevision, ConnectionKey: grant.ConnectionKey,
		ConnectionRevision: grant.ConnectionRevision, Purpose: grant.Purpose,
		AuthorizationRevision: grant.AuthorizationRevision, EvaluatedAt: modelTestNow,
	}
	if !grant.Matches(scope) {
		t.Fatal("tenant-owned grant rejected an otherwise authorized tenant user")
	}
	scope.TenantID = "tenant-b"
	if grant.Matches(scope) {
		t.Fatal("tenant-owned grant crossed the tenant boundary")
	}
}

func TestPendingUseGrantRequiresExactTenantScopeAndPinsGatewayRevision(t *testing.T) {
	pending := PendingUseGrant{
		GrantID: "grant-a", Revision: 1, TenantID: "tenant-a", SecretID: "secret-a",
		Owner: Owner{Type: OwnerUser, TenantID: "tenant-a", UserID: "user-a"}, SecretVersion: 3,
		ApplicationKey: GatewayApplication, Audience: SecretAudience,
		RouteKey: "route-a", RouteRevision: "route-revision-a", ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a", Purpose: NativeModelPurpose,
		IssuedAt: modelTestNow.Add(-time.Minute), ExpiresAt: modelTestNow.Add(time.Hour),
	}
	scope := UseScope{
		GrantID: pending.GrantID, TenantID: pending.TenantID, UserID: "user-a", RuntimeID: "runtime-a", WorkspaceID: "workspace-a",
		SecretID:       pending.SecretID,
		ApplicationKey: pending.ApplicationKey, Audience: pending.Audience,
		RouteKey: pending.RouteKey, RouteRevision: pending.RouteRevision, ConnectionKey: pending.ConnectionKey, ConnectionRevision: pending.ConnectionRevision, Purpose: pending.Purpose,
		AuthorizationRevision: "revision-a", EvaluatedAt: modelTestNow,
	}
	metadata := Metadata{
		SecretID: pending.SecretID, TenantID: pending.TenantID, Owner: pending.Owner,
		Name: "Provider credential", Kind: "provider_api_key", Status: StatusActive,
		Version: pending.SecretVersion, KeyVersion: "key-a",
		CreatedAt: modelTestNow, UpdatedAt: modelTestNow, LastRotatedAt: modelTestNow,
	}
	if !pending.Matches(scope) || !pending.Binds(metadata) {
		t.Fatal("exact pending grant did not bind to its tenant, route, connection, and secret version")
	}
	active, err := pending.Activate(scope.AuthorizationRevision)
	if err != nil || !active.Matches(scope) || active.AuthorizationRevision != "revision-a" {
		t.Fatalf("active=%+v err=%v", active, err)
	}

	for name, mutate := range map[string]func(*UseScope){
		"tenant":              func(value *UseScope) { value.TenantID = "tenant-b" },
		"user":                func(value *UseScope) { value.UserID = "user-b" },
		"runtime":             func(value *UseScope) { value.RuntimeID = "runtime-b" },
		"workspace":           func(value *UseScope) { value.WorkspaceID = "workspace-b" },
		"secret":              func(value *UseScope) { value.SecretID = "secret-b" },
		"application":         func(value *UseScope) { value.ApplicationKey = "praxis-node" },
		"audience":            func(value *UseScope) { value.Audience = "praxis-node" },
		"route":               func(value *UseScope) { value.RouteKey = "route-b" },
		"route revision":      func(value *UseScope) { value.RouteRevision = "route-revision-b" },
		"connection":          func(value *UseScope) { value.ConnectionKey = "connection-b" },
		"connection revision": func(value *UseScope) { value.ConnectionRevision = "connection-revision-b" },
		"purpose":             func(value *UseScope) { value.Purpose = "git_clone" },
		"expired":             func(value *UseScope) { value.EvaluatedAt = pending.ExpiresAt },
	} {
		t.Run(name, func(t *testing.T) {
			candidate := scope
			mutate(&candidate)
			if pending.Matches(candidate) {
				t.Fatal("mutated pending scope matched")
			}
		})
	}

	otherTenant := metadata
	otherTenant.TenantID = "tenant-b"
	otherTenant.Owner.TenantID = "tenant-b"
	if pending.Binds(otherTenant) {
		t.Fatal("pending grant rebound to another tenant")
	}
	rotated := metadata
	rotated.Version++
	if pending.Binds(rotated) {
		t.Fatal("pending grant survived secret rotation")
	}
	if _, err := pending.Activate(""); !errors.Is(err, ErrForbidden) {
		t.Fatalf("empty service authorization revision activated: %v", err)
	}
}

func TestUseGrantBindsOwnerVersionAudienceAndTTL(t *testing.T) {
	metadata := Metadata{
		SecretID: "secret-a", TenantID: "tenant-a",
		Owner: Owner{Type: OwnerUser, TenantID: "tenant-a", UserID: "user-a"},
		Name:  "Provider credential", Kind: "provider_api_key", Status: StatusActive,
		Version: 4, KeyVersion: "key-a", CreatedAt: modelTestNow, UpdatedAt: modelTestNow, LastRotatedAt: modelTestNow,
	}
	grant := UseGrant{
		GrantID: "grant-a", TenantID: "tenant-a", SecretID: "secret-a", Owner: metadata.Owner, SecretVersion: metadata.Version,
		ApplicationKey: GatewayApplication, Audience: SecretAudience, RouteKey: "route-a", RouteRevision: "route-revision-a", ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a",
		Purpose: NativeModelPurpose, AuthorizationRevision: "revision-a", Active: true,
		IssuedAt: modelTestNow, ExpiresAt: modelTestNow.Add(time.Hour),
	}
	if !grant.Binds(metadata) || !grant.ValidAt(modelTestNow) {
		t.Fatal("exact owner, version, audience, and TTL did not authorize")
	}
	rotated := metadata
	rotated.Version++
	if grant.Binds(rotated) {
		t.Fatal("grant survived secret version rotation")
	}
	otherOwner := metadata
	otherOwner.Owner.UserID = "user-b"
	if grant.Binds(otherOwner) {
		t.Fatal("grant rebound to another owner")
	}
	wrongAudience := grant
	wrongAudience.Audience = "praxis-node"
	if wrongAudience.Validate() == nil {
		t.Fatal("grant accepted a non-secret audience")
	}
	tooLong := grant
	tooLong.ExpiresAt = tooLong.IssuedAt.Add(MaxUseGrantTTL + time.Millisecond)
	if tooLong.Validate() == nil {
		t.Fatal("grant accepted an excessive TTL")
	}
	if grant.ValidAt(grant.ExpiresAt) {
		t.Fatal("grant remained valid at its expiry boundary")
	}
}

func TestManagedUseGrantDistinguishesPendingActiveAndRevokedStates(t *testing.T) {
	base := ManagedUseGrant{
		GrantID: "grant-a", Revision: 1, TenantID: "tenant-a", SecretID: "secret-a",
		Owner: Owner{Type: OwnerUser, TenantID: "tenant-a", UserID: "user-a"}, SecretVersion: 2,
		ApplicationKey: GatewayApplication, Audience: SecretAudience,
		RouteKey: "route-a", RouteRevision: "route-revision-a",
		ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a", Purpose: NativeModelPurpose,
		IssuedAt: modelTestNow.Add(-time.Minute), ExpiresAt: modelTestNow.Add(time.Hour),
	}
	if base.Validate() != nil {
		t.Fatal("pending grant was rejected")
	}
	active := base
	active.Revision = 2
	active.Active = true
	active.AuthorizationRevision = "revision-a"
	if active.Validate() != nil {
		t.Fatal("active grant was rejected")
	}
	revoked := active
	revoked.Revision = 3
	revoked.Active = false
	revoked.RevokedAt = modelTestNow
	if revoked.Validate() != nil {
		t.Fatal("revoked grant was rejected")
	}
	for name, mutate := range map[string]func(*ManagedUseGrant){
		"pending with revision":   func(value *ManagedUseGrant) { value.AuthorizationRevision = "revision-a" },
		"active without revision": func(value *ManagedUseGrant) { value.Active = true },
		"revoked active": func(value *ManagedUseGrant) {
			value.Active = true
			value.AuthorizationRevision = "revision-a"
			value.RevokedAt = modelTestNow
		},
		"revoked before issue": func(value *ManagedUseGrant) { value.RevokedAt = value.IssuedAt.Add(-time.Second) },
	} {
		t.Run(name, func(t *testing.T) {
			candidate := base
			mutate(&candidate)
			if candidate.Validate() == nil {
				t.Fatal("invalid grant state was accepted")
			}
		})
	}
	metadata := Metadata{
		SecretID: "secret-a", TenantID: "tenant-a", Owner: base.Owner, Name: "Provider", Kind: "provider_api_key",
		Status: StatusActive, Version: 3, KeyVersion: "key-a", CreatedAt: modelTestNow, UpdatedAt: modelTestNow, LastRotatedAt: modelTestNow,
	}
	if !base.OwnedBy(metadata) {
		t.Fatal("grant did not bind to current owner after secret rotation")
	}
	future := base
	future.SecretVersion = 4
	if future.OwnedBy(metadata) {
		t.Fatal("future secret version was accepted")
	}
	revocation, err := base.Revocation(modelTestNow, 1)
	if err != nil || !revocation.Matches(base) || !revocation.RevokedAt.Equal(modelTestNow) {
		t.Fatalf("revocation=%+v err=%v", revocation, err)
	}
	replayed, err := revoked.Revocation(modelTestNow.Add(time.Hour), 2)
	if err != nil || !replayed.RevokedAt.Equal(revoked.RevokedAt) {
		t.Fatalf("replayed=%+v err=%v", replayed, err)
	}
}

func TestPrincipalRequiresExactAudienceAndCurrentLifetime(t *testing.T) {
	principal := Principal{
		Type: PrincipalService, TenantID: "tenant-a", SubjectID: "service:" + GatewayApplication,
		ApplicationKey: GatewayApplication, Audience: SecretAudience, AuthorizationRevision: "revision-a",
		Capabilities: []Capability{CapabilityUseValue}, IssuedAt: modelTestNow.Add(-time.Minute), ExpiresAt: modelTestNow.Add(time.Minute),
	}
	if !principal.ValidAt(modelTestNow) {
		t.Fatal("current principal was rejected")
	}
	principal.Audience = "praxis-node"
	if principal.ValidAt(modelTestNow) {
		t.Fatal("wrong-audience principal was accepted")
	}
	principal.Audience = SecretAudience
	if principal.ValidAt(principal.ExpiresAt) {
		t.Fatal("expired principal was accepted")
	}
}

func TestAuditEventUsesTypedActorScopeAndStableResult(t *testing.T) {
	base := AuditEvent{
		EventID: "event-a", Event: "secret.use_authorized", PrincipalType: PrincipalService,
		TenantID: "tenant-a", ApplicationKey: GatewayApplication, Audience: SecretAudience,
		AuthorizationRevision: "revision-a", SecretID: "secret-a", SecretVersion: 3,
		GrantID: "grant-a", RouteKey: "route-a", RouteRevision: "route-revision-a", ConnectionKey: "connection-a", ConnectionRevision: "connection-revision-a", Purpose: NativeModelPurpose,
		Result: AuditResultSucceeded, OccurredAt: modelTestNow,
	}
	if base.Validate() != nil {
		t.Fatal("valid service audit was rejected")
	}
	human := base
	human.PrincipalType = PrincipalHuman
	human.ApplicationKey = ""
	human.UserID = "user-a"
	if human.Validate() != nil {
		t.Fatal("valid human audit was rejected")
	}
	human.RuntimeID = "runtime-a"
	if human.Validate() == nil {
		t.Fatal("audit accepted ambiguous human and runtime actors")
	}
	pending := base
	pending.SecretVersion = 0
	if pending.Validate() == nil || pending.ValidateIntent() != nil {
		t.Fatal("use audit intent did not require repository-resolved version before persistence")
	}
	wrongAudience := base
	wrongAudience.Audience = "praxis-node"
	if wrongAudience.Validate() == nil {
		t.Fatal("audit accepted a wrong audience")
	}
}

func TestAuditEventCannotCarrySensitivePayloadFields(t *testing.T) {
	auditType := reflect.TypeOf(AuditEvent{})
	for index := range auditType.NumField() {
		name := strings.ToLower(auditType.Field(index).Name)
		for _, forbidden := range []string{"value", "token", "prompt", "output", "ciphertext", "plaintext", "requestbody", "responsebody"} {
			if strings.Contains(name, forbidden) {
				t.Fatalf("audit field %q can carry sensitive payload", auditType.Field(index).Name)
			}
		}
	}
}

func TestSecretValueRedactsFormattingAndCanBeDestroyed(t *testing.T) {
	value, err := NewSecretValue([]byte("provider-token-must-not-leak"))
	if err != nil {
		t.Fatal(err)
	}
	if got := fmt.Sprintf("%v %#v %s", value, value, value); got != "[REDACTED] [REDACTED] [REDACTED]" {
		t.Fatalf("value formatting leaked: %q", got)
	}
	copy := value.Bytes()
	value.Destroy()
	if len(value.Bytes()) != 0 || string(copy) != "provider-token-must-not-leak" {
		t.Fatal("secret value copy or destruction contract failed")
	}
}

func TestEnvelopeRedactsCiphertextFormatting(t *testing.T) {
	envelope := Envelope{
		Ciphertext: []byte("ciphertext-must-not-leak"), Nonce: []byte("nonce-must-not-leak"),
		EncryptedDataKey: []byte("encrypted-key-must-not-leak"), KeyVersion: "key-v1",
	}
	if got := fmt.Sprintf("%v %#v %s", envelope, envelope, envelope); got != "[REDACTED] [REDACTED] [REDACTED]" {
		t.Fatalf("envelope formatting leaked: %q", got)
	}
}

func TestSecretValueSizeContractReservesEnvelopeStorageOverhead(t *testing.T) {
	maximum := make([]byte, MaxSecretValueBytes)
	value, err := NewSecretValue(maximum)
	if err != nil || value.Validate() != nil {
		t.Fatalf("maximum value rejected: %v", err)
	}
	value.Destroy()
	if _, err := NewSecretValue(make([]byte, MaxSecretValueBytes+1)); !errors.Is(err, ErrInvalid) {
		t.Fatalf("oversized value accepted: %v", err)
	}
}
