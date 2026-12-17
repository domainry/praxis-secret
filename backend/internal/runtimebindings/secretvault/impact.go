package secretvault

import (
	"context"
	"github.com/domainry/domainry-orm/query"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
	"time"
)

// Fetch examples for this page and warnings across the owner's entire vault
// together. Never select secret material or authorization revisions.
func (s *SQLRepository) GrantReview(ctx context.Context, owner domain.Owner, items []domain.Metadata, now time.Time) (domain.GrantReview, error) {
	result := domain.GrantReview{BySecret: map[string]domain.GrantImpact{}}
	if owner.Validate() != nil || now.IsZero() {
		return result, domain.ErrForbidden
	}
	versions := map[string]int64{}
	ids := []any{}
	for _, m := range items {
		if !m.MatchesListScope(owner.TenantID, owner.Type, owner.UserID) {
			return result, domain.ErrForbidden
		}
		versions[m.SecretID] = m.Version
		ids = append(ids, m.SecretID)
	}
	filters := []query.Predicate{
		query.And(query.Equal("auto_renew", false), query.GreaterThan("expires_at_ms", now.UnixMilli()), query.LessThanOrEqual("expires_at_ms", now.Add(domain.GrantWarningWindow).UnixMilli())),
		query.Equal("renewal_failed", true),
	}
	if len(ids) > 0 {
		filters = append(filters, query.In("secret_id", ids...))
	}
	stmt, args, err := query.NewSelectBuilder(s.renderer, useGrantTable).
		Columns("secret_id", "secret_version", "connection_key", "route_key", "purpose", "expires_at_ms", "auto_renew", "renewal_failed").
		Where(query.And(query.Equal("tenant_id", owner.TenantID), query.Equal("owner_type", string(owner.Type)), query.Equal("owner_tenant_id", owner.TenantID), query.Equal("owner_user_id", owner.UserID), query.Equal("revoked_at_ms", int64(0)), query.Or(filters...))).
		OrderBy(query.Ascending("expires_at_ms"), query.Ascending("grant_id")).Build()
	if err != nil {
		return result, err
	}
	rows, err := s.database.QueryContext(ctx, stmt, args...)
	if err != nil {
		return result, err
	}
	defer rows.Close()
	for rows.Next() {
		var id string
		var version, expires int64
		var c domain.Consumer
		var renew, failed bool
		if err := rows.Scan(&id, &version, &c.ConnectionKey, &c.RouteKey, &c.Purpose, &expires, &renew, &failed); err != nil {
			return result, err
		}
		result.Observe(versions, id, version, c, time.UnixMilli(expires).UTC(), renew, failed, now)
	}
	return result, rows.Err()
}
