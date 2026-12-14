package secretmonitoring

import (
	"context"
	"errors"
	"time"

	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
	handlers "github.com/domainry/praxis-secret/internal/handlers/secretvault"
	monitoringruntime "github.com/domainry/praxis-secret/internal/runtimebindings/secretmonitoring"
	bindings "github.com/domainry/praxis-secret/internal/runtimebindings/secretvault"
)

type KMSObserver struct {
	delegate bindings.KeyEncryptionProvider
	recorder *monitoringruntime.Recorder
	now      func() time.Time
}

func ObserveKMS(delegate bindings.KeyEncryptionProvider, recorder *monitoringruntime.Recorder) (*KMSObserver, error) {
	if delegate == nil || recorder == nil {
		return nil, errors.New("KMS observer dependencies are required")
	}
	return &KMSObserver{delegate: delegate, recorder: recorder, now: func() time.Time { return time.Now().UTC() }}, nil
}

func (observer *KMSObserver) GenerateDataKey(ctx context.Context, keyContext bindings.KeyContext) (bindings.DataKey, error) {
	key, err := observer.delegate.GenerateDataKey(ctx, keyContext)
	observer.recorder.Record(monitoringruntime.EventKMSDependency, keyContext.TenantID, err == nil, observer.now())
	return key, err
}

func (observer *KMSObserver) DecryptDataKey(ctx context.Context, keyContext bindings.KeyContext, keyVersion string, encrypted []byte) ([]byte, error) {
	key, err := observer.delegate.DecryptDataKey(ctx, keyContext, keyVersion, encrypted)
	observer.recorder.Record(monitoringruntime.EventKMSDependency, keyContext.TenantID, err == nil, observer.now())
	return key, err
}

func (observer *KMSObserver) RewrapDataKey(ctx context.Context, keyContext bindings.KeyContext, encrypted []byte) ([]byte, string, error) {
	rewrapper, ok := observer.delegate.(bindings.KeyRewrapProvider)
	if !ok {
		observer.recorder.Record(monitoringruntime.EventKMSDependency, keyContext.TenantID, false, observer.now())
		return nil, "", bindings.ErrProtection
	}
	rewrapped, version, err := rewrapper.RewrapDataKey(ctx, keyContext, encrypted)
	observer.recorder.Record(monitoringruntime.EventKMSDependency, keyContext.TenantID, err == nil, observer.now())
	return rewrapped, version, err
}

type ProtectorObserver struct {
	delegate interface {
		Seal(context.Context, handlers.ProtectionBinding, domain.SecretValue) (domain.Envelope, error)
		Open(context.Context, handlers.ProtectionBinding, domain.Envelope) (domain.SecretValue, error)
	}
	recorder *monitoringruntime.Recorder
	now      func() time.Time
}

func ObserveProtector(delegate interface {
	Seal(context.Context, handlers.ProtectionBinding, domain.SecretValue) (domain.Envelope, error)
	Open(context.Context, handlers.ProtectionBinding, domain.Envelope) (domain.SecretValue, error)
}, recorder *monitoringruntime.Recorder) (*ProtectorObserver, error) {
	if delegate == nil || recorder == nil {
		return nil, errors.New("secret protector observer dependencies are required")
	}
	return &ProtectorObserver{delegate: delegate, recorder: recorder, now: func() time.Time { return time.Now().UTC() }}, nil
}

func (observer *ProtectorObserver) Seal(ctx context.Context, binding handlers.ProtectionBinding, value domain.SecretValue) (domain.Envelope, error) {
	envelope, err := observer.delegate.Seal(ctx, binding, value)
	observer.recorder.Record(monitoringruntime.EventEncryption, binding.TenantID, err == nil, observer.now())
	return envelope, err
}

func (observer *ProtectorObserver) Open(ctx context.Context, binding handlers.ProtectionBinding, envelope domain.Envelope) (domain.SecretValue, error) {
	value, err := observer.delegate.Open(ctx, binding, envelope)
	observer.recorder.Record(monitoringruntime.EventDecryption, binding.TenantID, err == nil, observer.now())
	return value, err
}

type RepositoryObserver struct {
	*bindings.SQLRepository
	recorder *monitoringruntime.Recorder
	now      func() time.Time
}

func ObserveRepository(delegate *bindings.SQLRepository, recorder *monitoringruntime.Recorder) (*RepositoryObserver, error) {
	if delegate == nil || recorder == nil {
		return nil, errors.New("secret repository observer dependencies are required")
	}
	return &RepositoryObserver{SQLRepository: delegate, recorder: recorder, now: func() time.Time { return time.Now().UTC() }}, nil
}

func (observer *RepositoryObserver) Create(ctx context.Context, record domain.Record, mutation handlers.Mutation) (domain.Metadata, bool, error) {
	metadata, replay, err := observer.SQLRepository.Create(ctx, record, mutation)
	observer.record(record.Metadata.TenantID, err)
	return metadata, replay, err
}

func (observer *RepositoryObserver) Rotate(ctx context.Context, record domain.Record, expectedVersion int64, mutation handlers.Mutation) (domain.Metadata, bool, error) {
	metadata, replay, err := observer.SQLRepository.Rotate(ctx, record, expectedVersion, mutation)
	observer.record(record.Metadata.TenantID, err)
	return metadata, replay, err
}

func (observer *RepositoryObserver) Revoke(ctx context.Context, metadata domain.Metadata, expectedVersion int64, reason string, mutation handlers.Mutation) (domain.Metadata, bool, error) {
	result, replay, err := observer.SQLRepository.Revoke(ctx, metadata, expectedVersion, reason, mutation)
	observer.record(metadata.TenantID, err)
	return result, replay, err
}

func (observer *RepositoryObserver) LoadForUse(ctx context.Context, scope domain.UseScope, audit domain.AuditEvent) (handlers.UseRecord, error) {
	record, err := observer.SQLRepository.LoadForUse(ctx, scope, audit)
	observer.record(scope.TenantID, err)
	return record, err
}

func (observer *RepositoryObserver) IssueUseGrant(ctx context.Context, grant domain.PendingUseGrant, mutation handlers.Mutation) (domain.PendingUseGrant, bool, error) {
	result, replay, err := observer.SQLRepository.IssueUseGrant(ctx, grant, mutation)
	observer.record(grant.TenantID, err)
	return result, replay, err
}

func (observer *RepositoryObserver) RevokeUseGrant(ctx context.Context, grant domain.ManagedUseGrant, revocation domain.UseGrantRevocation, reason string, mutation handlers.Mutation) (domain.UseGrantRevocation, bool, error) {
	result, replay, err := observer.SQLRepository.RevokeUseGrant(ctx, grant, revocation, reason, mutation)
	observer.record(grant.TenantID, err)
	return result, replay, err
}

func (observer *RepositoryObserver) record(tenantID string, err error) {
	observer.recorder.Record(monitoringruntime.EventSecretOperation, tenantID, err == nil, observer.now())
}
