package composition

import (
	"context"
	"errors"
	"time"

	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
	handlers "github.com/domainry/praxis-secret/internal/handlers/secretvault"
	secrethttp "github.com/domainry/praxis-secret/internal/httpapi/secretvault"
)

type vaultRepository interface {
	GrantReview(context.Context, domain.Owner, []domain.Metadata, time.Time) (domain.GrantReview, error)
	RecordRenewalFailure(context.Context, domain.UseScope) error
	Create(context.Context, domain.Record, handlers.Mutation) (domain.Metadata, bool, error)
	List(context.Context, handlers.ListQuery) ([]domain.Metadata, error)
	Metadata(context.Context, string, string) (domain.Metadata, error)
	Rotate(context.Context, domain.Record, int64, handlers.Mutation) (domain.Metadata, bool, error)
	Revoke(context.Context, domain.Metadata, int64, string, handlers.Mutation) (domain.Metadata, bool, error)
	LoadForUse(context.Context, domain.UseScope, domain.AuditEvent) (handlers.UseRecord, error)
	IssueUseGrant(context.Context, domain.PendingUseGrant, handlers.Mutation) (domain.PendingUseGrant, bool, error)
	ListUseGrants(context.Context, handlers.UseGrantListQuery) ([]domain.ManagedUseGrant, error)
	ManagedUseGrant(context.Context, string, string, string) (domain.ManagedUseGrant, error)
	RevokeUseGrant(context.Context, domain.ManagedUseGrant, domain.UseGrantRevocation, string, handlers.Mutation) (domain.UseGrantRevocation, bool, error)
}

type vaultProtector interface {
	Seal(context.Context, handlers.ProtectionBinding, domain.SecretValue) (domain.Envelope, error)
	Open(context.Context, handlers.ProtectionBinding, domain.Envelope) (domain.SecretValue, error)
}

type vaultFingerprinter interface {
	Fingerprint(string, ...[]byte) (string, error)
}

type vaultIDGenerator interface {
	NewID(string) (string, error)
}

type vaultClock interface {
	Now() time.Time
}

type vaultAuthorizer interface {
	Authorize(context.Context, domain.UseScope) error
}

type secretVaultCapabilities struct {
	repository    vaultRepository
	protector     vaultProtector
	fingerprinter vaultFingerprinter
	ids           vaultIDGenerator
	clock         vaultClock
	authorizer    vaultAuthorizer
}

func (capabilities *secretVaultCapabilities) Create(ctx context.Context, record domain.Record, mutation handlers.Mutation) (domain.Metadata, bool, error) {
	return capabilities.repository.Create(ctx, record, mutation)
}

func (capabilities *secretVaultCapabilities) List(ctx context.Context, query handlers.ListQuery) ([]domain.Metadata, error) {
	return capabilities.repository.List(ctx, query)
}

func (capabilities *secretVaultCapabilities) Metadata(ctx context.Context, tenantID, secretID string) (domain.Metadata, error) {
	return capabilities.repository.Metadata(ctx, tenantID, secretID)
}

func (capabilities *secretVaultCapabilities) Rotate(ctx context.Context, record domain.Record, expected int64, mutation handlers.Mutation) (domain.Metadata, bool, error) {
	return capabilities.repository.Rotate(ctx, record, expected, mutation)
}

func (capabilities *secretVaultCapabilities) Revoke(ctx context.Context, metadata domain.Metadata, expected int64, reason string, mutation handlers.Mutation) (domain.Metadata, bool, error) {
	return capabilities.repository.Revoke(ctx, metadata, expected, reason, mutation)
}

func (capabilities *secretVaultCapabilities) LoadForUse(ctx context.Context, scope domain.UseScope, audit domain.AuditEvent) (handlers.UseRecord, error) {
	return capabilities.repository.LoadForUse(ctx, scope, audit)
}

func (capabilities *secretVaultCapabilities) IssueUseGrant(ctx context.Context, grant domain.PendingUseGrant, mutation handlers.Mutation) (domain.PendingUseGrant, bool, error) {
	return capabilities.repository.IssueUseGrant(ctx, grant, mutation)
}

func (capabilities *secretVaultCapabilities) ListUseGrants(ctx context.Context, query handlers.UseGrantListQuery) ([]domain.ManagedUseGrant, error) {
	return capabilities.repository.ListUseGrants(ctx, query)
}

func (capabilities *secretVaultCapabilities) ManagedUseGrant(ctx context.Context, tenantID, secretID, grantID string) (domain.ManagedUseGrant, error) {
	return capabilities.repository.ManagedUseGrant(ctx, tenantID, secretID, grantID)
}

func (capabilities *secretVaultCapabilities) RevokeUseGrant(ctx context.Context, grant domain.ManagedUseGrant, revocation domain.UseGrantRevocation, reason string, mutation handlers.Mutation) (domain.UseGrantRevocation, bool, error) {
	return capabilities.repository.RevokeUseGrant(ctx, grant, revocation, reason, mutation)
}

func (capabilities *secretVaultCapabilities) Seal(ctx context.Context, binding handlers.ProtectionBinding, value domain.SecretValue) (domain.Envelope, error) {
	return capabilities.protector.Seal(ctx, binding, value)
}

func (capabilities *secretVaultCapabilities) Open(ctx context.Context, binding handlers.ProtectionBinding, envelope domain.Envelope) (domain.SecretValue, error) {
	return capabilities.protector.Open(ctx, binding, envelope)
}

func (capabilities *secretVaultCapabilities) Fingerprint(operation string, fields ...[]byte) (string, error) {
	return capabilities.fingerprinter.Fingerprint(operation, fields...)
}

func (capabilities *secretVaultCapabilities) NewID(prefix string) (string, error) {
	return capabilities.ids.NewID(prefix)
}

func (capabilities *secretVaultCapabilities) Now() time.Time {
	return capabilities.clock.Now()
}

func (capabilities *secretVaultCapabilities) Authorize(ctx context.Context, scope domain.UseScope) error {
	err := capabilities.authorizer.Authorize(ctx, scope)
	if err != nil {
		return errors.Join(err, capabilities.repository.RecordRenewalFailure(ctx, scope))
	}
	return nil
}

type managementOperations struct{ capabilities *secretVaultCapabilities }

func (operations managementOperations) List(ctx context.Context, principal domain.Principal, request secrethttp.MetadataPageRequest) (secrethttp.MetadataPage, error) {
	handlerRequest := handlers.MetadataPageRequest{Limit: request.Limit}
	if request.After != nil {
		handlerRequest.After = &handlers.MetadataCursor{CreatedAt: request.After.CreatedAt, SecretID: request.After.SecretID}
	}
	page, err := handlers.List(ctx, operations.capabilities, principal, handlerRequest)
	if err != nil {
		return secrethttp.MetadataPage{}, err
	}
	owner := domain.Owner{TenantID: principal.TenantID, Type: domain.OwnerTenant}
	if !principal.Allows(domain.CapabilityManageTenant) {
		owner.Type = domain.OwnerUser
		owner.UserID = principal.SubjectID
	}
	if !owner.ManagedBy(principal) {
		return secrethttp.MetadataPage{}, domain.ErrForbidden
	}
	review, err := operations.capabilities.repository.GrantReview(ctx, owner, page.Items, operations.capabilities.Now())
	if err != nil {
		return secrethttp.MetadataPage{}, err
	}
	result := secrethttp.MetadataPage{Items: page.Items, Review: review}
	if page.Next != nil {
		result.Next = &secrethttp.MetadataCursor{CreatedAt: page.Next.CreatedAt, SecretID: page.Next.SecretID}
	}
	return result, err
}

func (operations managementOperations) ListUseGrants(ctx context.Context, principal domain.Principal, secretID string, request secrethttp.UseGrantPageRequest) (secrethttp.UseGrantPage, error) {
	handlerRequest := handlers.UseGrantPageRequest{Limit: request.Limit}
	if request.After != nil {
		handlerRequest.After = &handlers.UseGrantCursor{IssuedAt: request.After.IssuedAt, GrantID: request.After.GrantID}
	}
	page, err := handlers.ListUseGrants(ctx, operations.capabilities, principal, secretID, handlerRequest)
	result := secrethttp.UseGrantPage{Items: page.Items}
	if page.Next != nil {
		result.Next = &secrethttp.UseGrantCursor{IssuedAt: page.Next.IssuedAt, GrantID: page.Next.GrantID}
	}
	return result, err
}

func (operations managementOperations) Create(ctx context.Context, command secrethttp.CreateCommand) (domain.Metadata, bool, error) {
	return handlers.Create(ctx, operations.capabilities, handlers.CreateCommand(command))
}

func (operations managementOperations) Rotate(ctx context.Context, command secrethttp.RotateCommand) (domain.Metadata, bool, error) {
	return handlers.Rotate(ctx, operations.capabilities, handlers.RotateCommand(command))
}

func (operations managementOperations) Revoke(ctx context.Context, command secrethttp.RevokeCommand) (domain.Metadata, bool, error) {
	return handlers.Revoke(ctx, operations.capabilities, handlers.RevokeCommand(command))
}

func (operations managementOperations) IssueUseGrant(ctx context.Context, command secrethttp.IssueUseGrantCommand) (domain.PendingUseGrant, bool, error) {
	return handlers.IssueUseGrant(ctx, operations.capabilities, handlers.IssueUseGrantCommand(command))
}

func (operations managementOperations) RevokeUseGrant(ctx context.Context, command secrethttp.RevokeUseGrantCommand) (domain.UseGrantRevocation, bool, error) {
	return handlers.RevokeUseGrant(ctx, operations.capabilities, handlers.RevokeUseGrantCommand(command))
}

type serviceOperations struct{ capabilities *secretVaultCapabilities }

func (operations serviceOperations) Use(ctx context.Context, command secrethttp.UseCommand) (domain.SecretValue, error) {
	return handlers.Use(ctx, operations.capabilities, handlers.UseCommand(command))
}
