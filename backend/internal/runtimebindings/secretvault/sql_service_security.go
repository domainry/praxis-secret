package secretvault

import (
	"context"
	"errors"

	ormdialect "github.com/domainry/domainry-orm/dialect"
	"github.com/domainry/domainry-orm/query"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
)

func (repository *SQLRepository) RecordServiceSecurityEvent(ctx context.Context, event domain.ServiceSecurityEvent) error {
	if repository == nil || repository.database == nil || ctx == nil || event.Validate() != nil {
		return domain.ErrInvalid
	}
	statement, arguments, err := buildServiceSecurityEventInsert(repository.renderer, event)
	if err != nil {
		return err
	}
	result, err := repository.database.ExecContext(ctx, statement, arguments...)
	if err != nil {
		return err
	}
	changed, err := result.RowsAffected()
	if err != nil || changed < 0 || changed > 1 {
		return errors.New("service security audit state is invalid")
	}
	return nil
}

func buildServiceSecurityEventInsert(
	renderer ormdialect.Renderer,
	event domain.ServiceSecurityEvent,
) (string, []any, error) {
	if event.Validate() != nil {
		return "", nil, domain.ErrInvalid
	}
	return query.NewInsertBuilder(renderer, serviceSecurityTable).
		Columns(
			"event_id", "event", "tenant_id", "application_key", "authorization_revision",
			"endpoint_policy", "method", "reason", "occurred_at_ms",
		).
		Values(
			event.EventID, event.Event, event.TenantID, event.ApplicationKey, event.AuthorizationRevision,
			event.EndpointPolicy, string(event.Method), string(event.Reason), event.OccurredAt.UTC().UnixMilli(),
		).
		OnConflictDoNothing("event_id").
		Build()
}
