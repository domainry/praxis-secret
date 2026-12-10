package secretvault

import (
	"errors"
	"testing"
	"time"
)

func TestGitRepositoryGrantIsBoundOnlyToGitBroker(t *testing.T) {
	now := time.Date(2026, time.December, 10, 12, 0, 0, 0, time.UTC)
	grant := PendingUseGrant{
		GrantID: "grant-a", Revision: 1, TenantID: "tenant-a", SecretID: "secret-a",
		Owner: Owner{Type: OwnerUser, TenantID: "tenant-a", UserID: "user-a"}, SecretVersion: 1,
		ApplicationKey: GitBrokerApplication, Audience: SecretAudience,
		RouteKey: "repository-a", RouteRevision: "sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
		ConnectionKey: "connection-a", ConnectionRevision: "sha256:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
		Purpose: GitRepositoryPurpose, IssuedAt: now, ExpiresAt: now.Add(time.Hour),
	}
	if err := grant.Validate(); err != nil {
		t.Fatalf("valid Git grant rejected: %v", err)
	}
	grant.ApplicationKey = GatewayApplication
	if err := grant.Validate(); !errors.Is(err, ErrForbidden) {
		t.Fatalf("model gateway accepted for Git grant: %v", err)
	}
}
