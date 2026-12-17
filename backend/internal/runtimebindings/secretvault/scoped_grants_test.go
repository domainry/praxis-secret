package secretvault

import (
	"testing"
	"time"

	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
	handlers "github.com/domainry/praxis-secret/internal/handlers/secretvault"
)

func TestPostgresGitBindingIsolation(t *testing.T) {
	testGitBindingIsolation(t, nil)
}

func testGitBindingIsolation(t *testing.T, read func(string, []byte) bool) {
	service, _ := newPostgresGrantService(t)
	admin := testHuman("tenant-a", "user-a", domain.CapabilityManageTenant)
	broker := testGateway("tenant-a")
	broker.ApplicationKey = domain.GitBrokerApplication
	broker.SubjectID = "service:" + broker.ApplicationKey
	token, err := domain.NewSecretValue([]byte("test-repository-token"))
	if err != nil {
		t.Fatal(err)
	}
	defer token.Destroy()
	metadata, _, err := service.Create(t.Context(), handlers.CreateCommand{
		Principal: admin, Owner: domain.Owner{Type: domain.OwnerTenant}, Name: "git-github-main", Kind: "bearer_token", Value: token, IdempotencyKey: "create-token"})
	if err != nil {
		t.Fatal(err)
	}
	const conn = "sha256:7e3528b1e249ab3f472e08c3a7a1ce89cfec7bbaa36721c591cfdd8b5be918b9"
	cmds := make(map[string]handlers.UseCommand)
	for key, rev := range map[string]string{
		"one": "sha256:3f6c1328623b2bd0f666d446f8e68f3c61ddcaa68bc2ec35bffa5d47e0aa5dff",
		"two": "sha256:65c9699c82cbb75e9ffe33fb88dd45eaa253c21d597d850538a7d82d6d7e8e3e",
	} {
		grant, _, err := service.IssueUseGrant(t.Context(), handlers.IssueUseGrantCommand{
			Principal: admin, SecretID: metadata.SecretID, RouteKey: key, RouteRevision: rev, ConnectionKey: "github-main", ConnectionRevision: conn, Purpose: domain.GitRepositoryPurpose, TTL: 24 * time.Hour, IdempotencyKey: "issue-" + key})
		if err != nil {
			t.Fatal(err)
		}
		cmd := useCommand(broker, grant)
		cmd.UserID = "user-a"
		cmd.WorkspaceID = "workspace-" + key
		cmd.RuntimeID = "runtime-a"
		cmds[key] = cmd
	}
	check := func(cmd handlers.UseCommand, allowed bool) {
		t.Helper()
		value, err := service.Use(t.Context(), cmd)
		defer value.Destroy()
		if read != nil {
			var credential []byte
			if err == nil {
				credential = value.Bytes()
				defer clear(credential)
			}
			if read(cmd.RouteKey, credential) != allowed {
				t.Fatalf("private Git read for %s expected %v", cmd.RouteKey, allowed)
			}
		}
		if (err == nil) != allowed {
			t.Fatalf("route %s expected access %v, err=%v", cmd.RouteKey, allowed, err)
		}
	}
	swapped := cmds["one"]
	swapped.GrantID = cmds["two"].GrantID
	check(swapped, false)
	stale := cmds["one"]
	stale.ConnectionRevision = "v1"
	check(stale, false)
	stale = cmds["one"]
	stale.RouteRevision = cmds["two"].RouteRevision
	check(stale, false)
	check(cmds["one"], true)
	check(cmds["two"], true)
	_, _, err = service.RevokeUseGrant(t.Context(), handlers.RevokeUseGrantCommand{
		Principal: admin, SecretID: metadata.SecretID, GrantID: cmds["one"].GrantID, ExpectedRevision: 2, Reason: "stop first binding", IdempotencyKey: "revoke-first"})
	if err != nil {
		t.Fatal(err)
	}
	check(cmds["one"], false)
	check(cmds["two"], true)
}

func TestPostgresManagedGrantRenewsOnlyOnAuthorizedUse(t *testing.T) {
	for _, purpose := range []string{domain.NativeModelPurpose, domain.GitRepositoryPurpose} {
		t.Run(purpose, func(t *testing.T) {
			service, _ := newPostgresGrantService(t)
			admin := testHuman("tenant-a", "user-a", domain.CapabilityManageTenant)
			agent := testGateway("tenant-a")
			agent.ApplicationKey, _ = domain.UseApplicationForPurpose(purpose)
			agent.SubjectID = "service:" + agent.ApplicationKey
			token, err := domain.NewSecretValue([]byte("test-token"))
			if err != nil {
				t.Fatal(err)
			}
			defer token.Destroy()
			metadata, _, err := service.Create(t.Context(), handlers.CreateCommand{Principal: admin, Owner: domain.Owner{Type: domain.OwnerTenant}, Name: "managed", Kind: "bearer_token", Value: token, IdempotencyKey: "create"})
			if err != nil {
				t.Fatal(err)
			}
			issue := func(id string, auto bool) handlers.UseCommand {
				grant, _, err := service.IssueUseGrant(t.Context(), handlers.IssueUseGrantCommand{Principal: admin, SecretID: metadata.SecretID, RouteKey: id, RouteRevision: "r1", ConnectionKey: "provider", ConnectionRevision: "c1", Purpose: purpose, TTL: domain.MaxUseGrantTTL, AutoRenew: auto, IdempotencyKey: "issue-" + id})
				if err != nil {
					t.Fatal(err)
				}
				return useCommand(agent, grant)
			}
			use := func(cmd handlers.UseCommand, allowed bool) {
				t.Helper()
				cmd.Principal.IssuedAt = service.clock.now.Add(-time.Minute)
				cmd.Principal.ExpiresAt = service.clock.now.Add(time.Minute)
				v, err := service.Use(t.Context(), cmd)
				defer v.Destroy()
				if (err == nil) != allowed {
					t.Fatalf("%s expected allowed=%v, got %v", cmd.RouteKey, allowed, err)
				}
			}
			manual := issue("manual", false)
			active := issue("active", true)
			pending := issue("pending", true)
			revoked := issue("revoked", true)
			use(manual, true)
			use(active, true)
			use(revoked, true)
			_, _, err = service.RevokeUseGrant(t.Context(), handlers.RevokeUseGrantCommand{Principal: admin, SecretID: metadata.SecretID, GrantID: revoked.GrantID, ExpectedRevision: 2, Reason: "disabled", IdempotencyKey: "revoke"})
			if err != nil {
				t.Fatal(err)
			}
			service.clock.now = service.clock.now.Add(25 * time.Hour)
			wrong := active
			wrong.RouteRevision = "r2"
			use(wrong, false)
			if g, err := service.repository.ManagedUseGrant(t.Context(), admin.TenantID, metadata.SecretID, active.GrantID); err != nil || g.RenewalFailed {
				t.Fatalf("unrelated scope changed renewal state: %v", err)
			}
			wrong = active
			wrong.Principal.AuthorizationRevision = "untrusted"
			use(wrong, false)
			if g, err := service.repository.ManagedUseGrant(t.Context(), admin.TenantID, metadata.SecretID, active.GrantID); err != nil || !g.RenewalFailed {
				t.Fatalf("failed renewal not flagged: %v", err)
			}
			use(revoked, false)
			use(manual, false)
			use(active, true)
			use(pending, true)
			for _, cmd := range []handlers.UseCommand{active, pending} {
				grant, err := service.repository.ManagedUseGrant(t.Context(), admin.TenantID, metadata.SecretID, cmd.GrantID)
				if err != nil || !grant.AutoRenew || grant.RenewalFailed || !grant.Active || !grant.ExpiresAt.Equal(service.clock.now.Add(domain.MaxUseGrantTTL)) {
					t.Fatalf("grant=%+v error=%v", grant, err)
				}
			}
		})
	}
}

func TestPostgresDiscoveryRequiresExactControlGrant(t *testing.T) {
	checkDiscoveryGrant(t, "bearer_token", domain.GitDiscoveryPurpose, domain.ControlApplication)
}
func TestPostgresDiscoveryRequiresExactGatewayGrant(t *testing.T) {
	checkDiscoveryGrant(t, "provider_api_key", domain.ModelDiscoveryPurpose, domain.GatewayApplication)
}
func checkDiscoveryGrant(t *testing.T, kind, purpose, app string) {
	service, _ := newPostgresGrantService(t)
	admin := testHuman("tenant-a", "user-a", domain.CapabilityManageTenant)
	token, err := domain.NewSecretValue([]byte("test-repository-token"))
	if err != nil {
		t.Fatal(err)
	}
	defer token.Destroy()
	meta, _, err := service.Create(t.Context(), handlers.CreateCommand{Principal: admin, Owner: domain.Owner{Type: domain.OwnerTenant}, Name: "git-main", Kind: kind, Value: token, IdempotencyKey: "create"})
	if err != nil {
		t.Fatal(err)
	}
	const rev = "sha256:7e3528b1e249ab3f472e08c3a7a1ce89cfec7bbaa36721c591cfdd8b5be918b9"
	grant, _, err := service.IssueUseGrant(t.Context(), handlers.IssueUseGrantCommand{Principal: admin, SecretID: meta.SecretID, RouteKey: "main", RouteRevision: rev, ConnectionKey: "main", ConnectionRevision: rev, Purpose: purpose, TTL: domain.MaxUseGrantTTL, AutoRenew: true, IdempotencyKey: "issue"})
	if err != nil {
		t.Fatal(err)
	}
	caller := testGateway("tenant-a")
	caller.ApplicationKey = app
	caller.SubjectID = "service:" + caller.ApplicationKey
	cmd := useCommand(caller, grant)
	cmd.UserID = "user-a"
	cmd.RuntimeID = ""
	cmd.WorkspaceID = ""
	check := func(c handlers.UseCommand, allow bool) {
		t.Helper()
		value, err := service.Use(t.Context(), c)
		defer value.Destroy()
		if (err == nil) != allow {
			t.Fatalf("allow=%v err=%v", allow, err)
		}
	}
	check(cmd, true)
	rotatedValue, _ := domain.NewSecretValue([]byte("rotated-value"))
	defer rotatedValue.Destroy()
	rotate := handlers.RotateCommand{Principal: admin, SecretID: meta.SecretID, ExpectedVersion: meta.Version, Value: rotatedValue, IdempotencyKey: "rotate", RenewManaged: []string{grant.GrantID, "missing"}}
	if _, _, err := service.Rotate(t.Context(), rotate); err == nil {
		t.Fatal("rotation ignored missing grant")
	}
	check(cmd, true)
	rotate.RenewManaged = []string{grant.GrantID}
	if _, _, err := service.Rotate(t.Context(), rotate); err != nil {
		t.Fatal(err)
	}
	value, err := service.Use(t.Context(), cmd)
	if err != nil || string(value.Bytes()) != "rotated-value" {
		t.Fatal("managed grant failed after rotation", err)
	}
	value.Destroy()
	if _, replay, err := service.Rotate(t.Context(), rotate); err != nil || !replay {
		t.Fatal("rotation replay", err)
	}
	rotate.RenewManaged = nil
	if _, _, err := service.Rotate(t.Context(), rotate); err == nil {
		t.Fatal("rotation replay ignored changed approval")
	}

	bad := cmd
	bad.ConnectionRevision = rev + "1"
	bad.RouteRevision = bad.ConnectionRevision
	check(bad, false)
	bad = cmd
	bad.Principal.ApplicationKey = domain.GitBrokerApplication
	bad.Principal.SubjectID = "service:" + bad.Principal.ApplicationKey
	check(bad, false)
	bad = cmd
	bad.WorkspaceID = "workspace"
	check(bad, false)
	bad = cmd
	bad.Purpose = domain.GitRepositoryPurpose
	check(bad, false)
	_, _, err = service.RevokeUseGrant(t.Context(), handlers.RevokeUseGrantCommand{Principal: admin, SecretID: meta.SecretID, GrantID: grant.GrantID, ExpectedRevision: 2, Reason: "disable sync", IdempotencyKey: "revoke"})
	if err != nil {
		t.Fatal(err)
	}
	check(cmd, false)
}

func TestPostgresGrantReviewScopesAndOffPageWarnings(t *testing.T) {
	service, repo := newPostgresGrantService(t)
	for _, capability := range []domain.Capability{domain.CapabilityManageOwn, domain.CapabilityManageTenant} {
		human := testHuman("tenant-a", "user-a", capability)
		owner := domain.Owner{Type: domain.OwnerUser, UserID: human.SubjectID}
		if capability == domain.CapabilityManageTenant {
			owner = domain.Owner{Type: domain.OwnerTenant}
		}
		value, _ := domain.NewSecretValue([]byte("test"))
		metadata, _, err := service.Create(t.Context(), handlers.CreateCommand{Principal: human, Owner: owner, Name: "Provider", Kind: "provider_api_key", Value: value, IdempotencyKey: "create-" + string(capability)})
		value.Destroy()
		if err != nil {
			t.Fatal(err)
		}
		cmd := handlers.IssueUseGrantCommand{Principal: human, SecretID: metadata.SecretID, RouteKey: "route-a", RouteRevision: "rev-a", ConnectionKey: "connection-a", ConnectionRevision: "rev-b", Purpose: domain.NativeModelPurpose, TTL: time.Hour, IdempotencyKey: "grant-" + string(capability)}
		_, _, err = service.IssueUseGrant(t.Context(), cmd)
		if err != nil {
			t.Fatal(err)
		}
		now := service.clock.now
		for _, items := range [][]domain.Metadata{nil, {metadata}} {
			review, err := repo.GrantReview(t.Context(), metadata.Owner, items, now)
			if err != nil || review.Warnings != 1 || len(review.BySecret) != len(items) {
				t.Fatal(review, err)
			}
			if items != nil {
				impact := review.BySecret[metadata.SecretID]
				if impact.Expiring != 1 || impact.Count != 1 || impact.Examples[0].ConnectionKey != "connection-a" {
					t.Fatal(impact)
				}
			}
		}
		if metadata.Owner.Type == domain.OwnerUser {
			other := metadata.Owner
			other.UserID = "someone-else"
			if r, err := repo.GrantReview(t.Context(), other, nil, now); err != nil || r.Warnings != 0 {
				t.Fatal(r, err)
			}
		}
		if r, err := repo.GrantReview(t.Context(), metadata.Owner, []domain.Metadata{metadata}, now.Add(time.Hour)); err != nil || r.Warnings != 0 || len(r.BySecret) != 0 {
			t.Fatal(r, err)
		}
	}
}
