package secretvault

import (
	"context"
	"time"

	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
	handlers "github.com/domainry/praxis-secret/internal/handlers/secretvault"
)

type managementHandlerTestCapabilities struct {
	*managementCapabilitiesStub
	protector     managementProtectorStub
	fingerprinter managementFingerprinterStub
	ids           *managementIDGenerator
	clock         managementClock
}

func (capabilities *managementHandlerTestCapabilities) Seal(ctx context.Context, binding handlers.ProtectionBinding, value domain.SecretValue) (domain.Envelope, error) {
	return capabilities.protector.Seal(ctx, binding, value)
}

func (capabilities *managementHandlerTestCapabilities) Open(ctx context.Context, binding handlers.ProtectionBinding, envelope domain.Envelope) (domain.SecretValue, error) {
	return capabilities.protector.Open(ctx, binding, envelope)
}

func (capabilities *managementHandlerTestCapabilities) Fingerprint(operation string, fields ...[]byte) (string, error) {
	return capabilities.fingerprinter.Fingerprint(operation, fields...)
}

func (capabilities *managementHandlerTestCapabilities) NewID(prefix string) (string, error) {
	return capabilities.ids.NewID(prefix)
}

func (capabilities *managementHandlerTestCapabilities) Now() time.Time {
	return capabilities.clock.Now()
}

type managementTestOperations struct {
	capabilities *managementHandlerTestCapabilities
}

func newManagementTestOperations(repository *managementCapabilitiesStub) managementTestOperations {
	return managementTestOperations{capabilities: &managementHandlerTestCapabilities{
		managementCapabilitiesStub: repository,
		protector:                  managementProtectorStub{}, fingerprinter: managementFingerprinterStub{},
		ids: &managementIDGenerator{}, clock: managementClock{},
	}}
}

func (operations managementTestOperations) List(ctx context.Context, principal domain.Principal, request MetadataPageRequest) (MetadataPage, error) {
	handlerRequest := handlers.MetadataPageRequest{Limit: request.Limit}
	if request.After != nil {
		handlerRequest.After = &handlers.MetadataCursor{CreatedAt: request.After.CreatedAt, SecretID: request.After.SecretID}
	}
	page, err := handlers.List(ctx, operations.capabilities, principal, handlerRequest)
	result := MetadataPage{Items: page.Items}
	if page.Next != nil {
		result.Next = &MetadataCursor{CreatedAt: page.Next.CreatedAt, SecretID: page.Next.SecretID}
	}
	return result, err
}

func (operations managementTestOperations) ListUseGrants(ctx context.Context, principal domain.Principal, secretID string, request UseGrantPageRequest) (UseGrantPage, error) {
	handlerRequest := handlers.UseGrantPageRequest{Limit: request.Limit}
	if request.After != nil {
		handlerRequest.After = &handlers.UseGrantCursor{IssuedAt: request.After.IssuedAt, GrantID: request.After.GrantID}
	}
	page, err := handlers.ListUseGrants(ctx, operations.capabilities, principal, secretID, handlerRequest)
	result := UseGrantPage{Items: page.Items}
	if page.Next != nil {
		result.Next = &UseGrantCursor{IssuedAt: page.Next.IssuedAt, GrantID: page.Next.GrantID}
	}
	return result, err
}

func (operations managementTestOperations) Create(ctx context.Context, command CreateCommand) (domain.Metadata, bool, error) {
	return handlers.Create(ctx, operations.capabilities, handlers.CreateCommand(command))
}

func (operations managementTestOperations) Rotate(ctx context.Context, command RotateCommand) (domain.Metadata, bool, error) {
	return handlers.Rotate(ctx, operations.capabilities, handlers.RotateCommand(command))
}

func (operations managementTestOperations) Revoke(ctx context.Context, command RevokeCommand) (domain.Metadata, bool, error) {
	return handlers.Revoke(ctx, operations.capabilities, handlers.RevokeCommand(command))
}

func (operations managementTestOperations) IssueUseGrant(ctx context.Context, command IssueUseGrantCommand) (domain.PendingUseGrant, bool, error) {
	return handlers.IssueUseGrant(ctx, operations.capabilities, handlers.IssueUseGrantCommand(command))
}

func (operations managementTestOperations) RevokeUseGrant(ctx context.Context, command RevokeUseGrantCommand) (domain.UseGrantRevocation, bool, error) {
	return handlers.RevokeUseGrant(ctx, operations.capabilities, handlers.RevokeUseGrantCommand(command))
}

type serviceHandlerTestCapabilities struct {
	*serviceUseCapabilitiesStub
	authorizer *serviceWorkspaceAuthorizerStub
	protector  serviceProtectorStub
	ids        serviceIDGenerator
	clock      serviceClock
}

func (capabilities *serviceHandlerTestCapabilities) Authorize(ctx context.Context, scope domain.UseScope) error {
	return capabilities.authorizer.Authorize(ctx, scope)
}

func (capabilities *serviceHandlerTestCapabilities) Open(ctx context.Context, binding handlers.ProtectionBinding, envelope domain.Envelope) (domain.SecretValue, error) {
	return capabilities.protector.Open(ctx, binding, envelope)
}

func (capabilities *serviceHandlerTestCapabilities) NewID(prefix string) (string, error) {
	return capabilities.ids.NewID(prefix)
}

func (capabilities *serviceHandlerTestCapabilities) Now() time.Time { return capabilities.clock.Now() }

type serviceTestOperations struct {
	capabilities *serviceHandlerTestCapabilities
}

func (operations serviceTestOperations) Use(ctx context.Context, command UseCommand) (domain.SecretValue, error) {
	return handlers.Use(ctx, operations.capabilities, handlers.UseCommand(command))
}
