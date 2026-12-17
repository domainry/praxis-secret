package secretvault

import (
	"context"
	"time"

	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
)

const (
	maximumMetadataPageSize = 200
	maximumUseGrantPageSize = 200
)

type TimeSource interface {
	Now() time.Time
}

type IDGenerator interface {
	NewID(string) (string, error)
}

type MetadataCursor struct {
	CreatedAt time.Time
	SecretID  string
}

type MetadataPageRequest struct {
	After *MetadataCursor
	Limit int
}

type MetadataPage struct {
	Review domain.GrantReview
	Items  []domain.Metadata
	Next   *MetadataCursor
}

type UseGrantCursor struct {
	IssuedAt time.Time
	GrantID  string
}

type UseGrantPageRequest struct {
	After *UseGrantCursor
	Limit int
}

type UseGrantPage struct {
	Items []domain.ManagedUseGrant
	Next  *UseGrantCursor
}

type CreateCommand struct {
	Principal      domain.Principal
	Owner          domain.Owner
	Name           string
	Kind           string
	Value          domain.SecretValue
	IdempotencyKey string
}

type RotateCommand struct {
	RenewManaged    []string
	Principal       domain.Principal
	SecretID        string
	ExpectedVersion int64
	Value           domain.SecretValue
	IdempotencyKey  string
}

type RevokeCommand struct {
	Principal       domain.Principal
	SecretID        string
	ExpectedVersion int64
	Reason          string
	IdempotencyKey  string
}

type IssueUseGrantCommand struct {
	AutoRenew          bool
	Principal          domain.Principal
	SecretID           string
	RouteKey           string
	RouteRevision      string
	ConnectionKey      string
	ConnectionRevision string
	Purpose            string
	TTL                time.Duration
	IdempotencyKey     string
}

type RevokeUseGrantCommand struct {
	Principal        domain.Principal
	SecretID         string
	GrantID          string
	ExpectedRevision int64
	Reason           string
	IdempotencyKey   string
}

type UseCommand struct {
	Principal          domain.Principal
	UserID             string
	RuntimeID          string
	WorkspaceID        string
	GrantID            string
	SecretID           string
	RouteKey           string
	RouteRevision      string
	ConnectionKey      string
	ConnectionRevision string
	Purpose            string
}

type ManagementOperations interface {
	List(context.Context, domain.Principal, MetadataPageRequest) (MetadataPage, error)
	ListUseGrants(context.Context, domain.Principal, string, UseGrantPageRequest) (UseGrantPage, error)
	Create(context.Context, CreateCommand) (domain.Metadata, bool, error)
	Rotate(context.Context, RotateCommand) (domain.Metadata, bool, error)
	Revoke(context.Context, RevokeCommand) (domain.Metadata, bool, error)
	IssueUseGrant(context.Context, IssueUseGrantCommand) (domain.PendingUseGrant, bool, error)
	RevokeUseGrant(context.Context, RevokeUseGrantCommand) (domain.UseGrantRevocation, bool, error)
}

type ServiceOperations interface {
	Use(context.Context, UseCommand) (domain.SecretValue, error)
}
