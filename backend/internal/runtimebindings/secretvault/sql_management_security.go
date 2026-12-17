package secretvault

import (
	"context"
	"errors"
	"math/rand/v2"
	"time"

	ormdialect "github.com/domainry/domainry-orm/dialect"
	ormdriver "github.com/domainry/domainry-orm/driver"
	"github.com/domainry/domainry-orm/query"
	"github.com/domainry/domainry-orm/sqlhost"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
)

const maximumManagementRateLimitCASAttempts = 12

var errManagementRateLimitCASConflict = errors.New("management rate limit compare-and-swap conflict")

func (repository *SQLRepository) RecordManagementSecurityEvent(ctx context.Context, event domain.ManagementSecurityEvent) error {
	if repository == nil || repository.database == nil || ctx == nil || event.Validate() != nil {
		return domain.ErrInvalid
	}
	statement, arguments, err := buildManagementSecurityEventInsert(repository.renderer, event)
	if err != nil {
		return err
	}
	result, err := repository.database.ExecContext(ctx, statement, arguments...)
	if err != nil {
		return err
	}
	changed, err := result.RowsAffected()
	if err != nil || changed < 0 || changed > 1 {
		return errors.New("management security audit state is invalid")
	}
	return nil
}

func buildManagementSecurityEventInsert(
	renderer ormdialect.Renderer,
	event domain.ManagementSecurityEvent,
) (string, []any, error) {
	if event.Validate() != nil {
		return "", nil, domain.ErrInvalid
	}
	return query.NewInsertBuilder(renderer, managementSecurityTable).
		Columns(
			"event_id", "event", "tenant_id", "user_id", "authorization_revision", "endpoint_policy",
			"method", "reason", "origin_digest", "occurred_at_ms",
		).
		Values(
			event.EventID, event.Event, event.TenantID, event.UserID, event.AuthorizationRevision,
			event.EndpointPolicy, string(event.Method), string(event.Reason), event.OriginDigest, event.OccurredAt.UTC().UnixMilli(),
		).
		OnConflictDoNothing("event_id").
		Build()
}

func (repository *SQLRepository) AllowManagementRequest(
	ctx context.Context,
	request domain.ManagementRateLimitRequest,
) (domain.ManagementRateLimitDecision, error) {
	if repository == nil || ctx == nil || request.Validate() != nil {
		return domain.ManagementRateLimitDecision{}, domain.ErrInvalid
	}
	for attempt := 0; attempt < maximumManagementRateLimitCASAttempts; attempt++ {
		decision, err := repository.allowManagementRequestOnce(ctx, request)
		if err == nil {
			return decision, nil
		}
		kind := repository.profile.ClassifyError(err)
		if !errors.Is(err, errManagementRateLimitCASConflict) && kind != ormdriver.ErrorSerialization && kind != ormdriver.ErrorDeadlock {
			return domain.ManagementRateLimitDecision{}, err
		}
		// Spread retries across transactions competing for the same bucket.
		if attempt+1 < maximumManagementRateLimitCASAttempts {
			delay := rand.N(time.Millisecond << min(attempt, 5))
			select {
			case <-ctx.Done():
				return domain.ManagementRateLimitDecision{}, ctx.Err()
			case <-time.After(delay):
			}
		}
	}
	return domain.ManagementRateLimitDecision{}, errors.New("management rate limit concurrency exceeded")
}

func (repository *SQLRepository) allowManagementRequestOnce(
	ctx context.Context,
	request domain.ManagementRateLimitRequest,
) (domain.ManagementRateLimitDecision, error) {
	transaction, err := repository.profile.BeginWrite(ctx, repository.database)
	if err != nil {
		return domain.ManagementRateLimitDecision{}, err
	}
	defer transaction.Rollback(ctx)
	now, err := repository.databaseTime(ctx, transaction)
	if err != nil || now.IsZero() {
		return domain.ManagementRateLimitDecision{}, errors.New("database time unavailable")
	}
	now = now.UTC()
	window := time.Duration(request.WindowSeconds) * time.Second
	windowMilliseconds := window.Milliseconds()
	windowStartedAt := time.UnixMilli(now.UnixMilli() / windowMilliseconds * windowMilliseconds).UTC()
	if err := repository.ensureManagementRateLimitBucket(ctx, transaction, request, windowStartedAt, now); err != nil {
		return domain.ManagementRateLimitDecision{}, err
	}
	storedWindow, count, revision, err := repository.loadManagementRateLimitBucket(ctx, transaction, request)
	// Preserve the database error so the outer loop can retry serialization conflicts.
	if err != nil {
		return domain.ManagementRateLimitDecision{}, err
	}
	if revision < 1 || count < 0 || storedWindow.After(windowStartedAt) {
		return domain.ManagementRateLimitDecision{}, errors.New("management rate limit state is invalid")
	}
	if storedWindow.Before(windowStartedAt) {
		count = 0
	}
	if count >= request.MaximumRequests {
		decision := domain.ManagementRateLimitDecision{RetryAfter: windowStartedAt.Add(window).Sub(now)}
		if decision.Validate() != nil {
			return domain.ManagementRateLimitDecision{}, errors.New("management rate limit decision is invalid")
		}
		return decision, nil
	}
	advanced, err := repository.advanceManagementRateLimitBucket(ctx, transaction, request, revision, windowStartedAt, count+1, now)
	if err != nil {
		return domain.ManagementRateLimitDecision{}, err
	}
	if !advanced {
		return domain.ManagementRateLimitDecision{}, errManagementRateLimitCASConflict
	}
	if err := transaction.Commit(ctx); err != nil {
		return domain.ManagementRateLimitDecision{}, err
	}
	return domain.ManagementRateLimitDecision{Allowed: true}, nil
}

func (repository *SQLRepository) ensureManagementRateLimitBucket(
	ctx context.Context,
	database sqlhost.DBTX,
	request domain.ManagementRateLimitRequest,
	windowStartedAt time.Time,
	now time.Time,
) error {
	statement, arguments, err := query.NewInsertBuilder(repository.renderer, managementRateLimitTable).
		Columns("tenant_id", "user_id", "endpoint_policy", "window_started_at_ms", "request_count", "revision", "updated_at_ms").
		Values(request.TenantID, request.UserID, request.EndpointPolicy, windowStartedAt.UnixMilli(), int64(0), int64(1), now.UnixMilli()).
		OnConflictDoNothing("tenant_id", "user_id", "endpoint_policy").
		Build()
	if err != nil {
		return err
	}
	_, err = database.ExecContext(ctx, statement, arguments...)
	return err
}

func (repository *SQLRepository) loadManagementRateLimitBucket(
	ctx context.Context,
	database sqlhost.DBTX,
	request domain.ManagementRateLimitRequest,
) (time.Time, int64, int64, error) {
	statement, arguments, err := buildManagementRateLimitBucketSelect(repository.renderer, request)
	if err != nil {
		return time.Time{}, 0, 0, err
	}
	var windowStartedAt, count, revision int64
	if err := database.QueryRowContext(ctx, statement, arguments...).Scan(&windowStartedAt, &count, &revision); err != nil {
		return time.Time{}, 0, 0, err
	}
	return time.UnixMilli(windowStartedAt).UTC(), count, revision, nil
}

func (repository *SQLRepository) advanceManagementRateLimitBucket(
	ctx context.Context,
	database sqlhost.DBTX,
	request domain.ManagementRateLimitRequest,
	revision int64,
	windowStartedAt time.Time,
	count int64,
	now time.Time,
) (bool, error) {
	statement, arguments, err := buildManagementRateLimitBucketAdvance(repository.renderer, request, revision, windowStartedAt, count, now)
	if err != nil {
		return false, err
	}
	result, err := database.ExecContext(ctx, statement, arguments...)
	if err != nil {
		return false, err
	}
	changed, err := result.RowsAffected()
	return changed == 1, err
}

func buildManagementRateLimitBucketSelect(
	renderer query.Renderer,
	request domain.ManagementRateLimitRequest,
) (string, []any, error) {
	return query.NewSelectBuilder(renderer, managementRateLimitTable).
		Columns("window_started_at_ms", "request_count", "revision").
		Where(query.And(
			query.Equal("tenant_id", request.TenantID),
			query.Equal("user_id", request.UserID),
			query.Equal("endpoint_policy", request.EndpointPolicy),
		)).
		Build()
}

func buildManagementRateLimitBucketAdvance(
	renderer query.Renderer,
	request domain.ManagementRateLimitRequest,
	revision int64,
	windowStartedAt time.Time,
	count int64,
	now time.Time,
) (string, []any, error) {
	return query.NewUpdateBuilder(renderer, managementRateLimitTable).
		Set("window_started_at_ms", windowStartedAt.UnixMilli()).
		Set("request_count", count).
		Set("revision", revision+1).
		Set("updated_at_ms", now.UnixMilli()).
		Where(query.And(
			query.Equal("tenant_id", request.TenantID),
			query.Equal("user_id", request.UserID),
			query.Equal("endpoint_policy", request.EndpointPolicy),
			query.Equal("revision", revision),
		)).
		Build()
}

func (repository *SQLRepository) databaseTime(ctx context.Context, database sqlhost.DBTX) (time.Time, error) {
	statement := ""
	switch repository.profile.Name() {
	case "sqlite":
		statement = "SELECT CAST((julianday('now') - 2440587.5) * 86400000 AS INTEGER)"
	case "postgres":
		statement = "SELECT CAST(EXTRACT(EPOCH FROM clock_timestamp()) * 1000 AS BIGINT)"
	case "mysql":
		statement = "SELECT CAST(UNIX_TIMESTAMP(CURRENT_TIMESTAMP(3)) * 1000 AS SIGNED)"
	default:
		return time.Time{}, errors.New("database clock is unsupported")
	}
	var milliseconds int64
	if err := database.QueryRowContext(ctx, statement).Scan(&milliseconds); err != nil || milliseconds <= 0 {
		return time.Time{}, errors.New("database clock is unavailable")
	}
	return time.UnixMilli(milliseconds).UTC(), nil
}
