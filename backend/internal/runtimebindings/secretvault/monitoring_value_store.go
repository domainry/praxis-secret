package secretvault

import (
	"context"
	"errors"
	"time"

	"github.com/domainry/domainry-orm/sqlhost"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
)

type valueStoreObservationRecorder interface {
	RecordValueStore(string, bool, time.Time)
}

type observedSecretValueStore struct {
	delegate SecretValueStore
	recorder valueStoreObservationRecorder
	now      func() time.Time
}

func ObserveSecretValueStore(delegate SecretValueStore, recorder valueStoreObservationRecorder) (SecretValueStore, error) {
	if delegate == nil || recorder == nil {
		return nil, errors.New("secret value store observer dependencies are required")
	}
	base := &observedSecretValueStore{delegate: delegate, recorder: recorder, now: func() time.Time { return time.Now().UTC() }}
	if transactional, ok := delegate.(transactionalSecretValueStore); ok {
		return &observedTransactionalSecretValueStore{observedSecretValueStore: base, transactional: transactional}, nil
	}
	if reconciling, ok := delegate.(reconcilingSecretValueStore); ok {
		if rollback, ok := delegate.(rollbackDeletableSecretValueStore); ok {
			return &observedRollbackReconciler{observedReconciler: observedReconciler{observedSecretValueStore: base, reconciling: reconciling}, rollback: rollback}, nil
		}
		return &observedReconciler{observedSecretValueStore: base, reconciling: reconciling}, nil
	}
	return base, nil
}

func (store *observedSecretValueStore) Backend() string {
	return store.delegate.Backend()
}

func (store *observedSecretValueStore) Store(ctx context.Context, key ValueKey, envelope domain.Envelope) (ValueStoreReference, error) {
	reference, err := store.delegate.Store(ctx, key, envelope)
	store.record(key, err)
	return reference, err
}

func (store *observedSecretValueStore) Load(ctx context.Context, key ValueKey, reference ValueStoreReference) (domain.Envelope, error) {
	envelope, err := store.delegate.Load(ctx, key, reference)
	store.record(key, err)
	return envelope, err
}

func (store *observedSecretValueStore) Delete(ctx context.Context, key ValueKey, reference ValueStoreReference) error {
	err := store.delegate.Delete(ctx, key, reference)
	store.record(key, err)
	return err
}

func (store *observedSecretValueStore) record(key ValueKey, err error) {
	store.recorder.RecordValueStore(key.TenantID, err == nil, store.now())
}

type observedTransactionalSecretValueStore struct {
	*observedSecretValueStore
	transactional transactionalSecretValueStore
}

func (store *observedTransactionalSecretValueStore) storeInTransaction(ctx context.Context, database sqlhost.DBTX, key ValueKey, envelope domain.Envelope) (ValueStoreReference, error) {
	reference, err := store.transactional.storeInTransaction(ctx, database, key, envelope)
	store.record(key, err)
	return reference, err
}

func (store *observedTransactionalSecretValueStore) loadInTransaction(ctx context.Context, database sqlhost.DBTX, key ValueKey, reference ValueStoreReference) (domain.Envelope, error) {
	envelope, err := store.transactional.loadInTransaction(ctx, database, key, reference)
	store.record(key, err)
	return envelope, err
}

func (store *observedTransactionalSecretValueStore) deleteInTransaction(ctx context.Context, database sqlhost.DBTX, key ValueKey, reference ValueStoreReference) error {
	err := store.transactional.deleteInTransaction(ctx, database, key, reference)
	store.record(key, err)
	return err
}

type observedReconciler struct {
	*observedSecretValueStore
	reconciling reconcilingSecretValueStore
}

func (store *observedReconciler) storeReconciled(ctx context.Context, key ValueKey, envelope domain.Envelope) (ValueStoreReference, domain.Envelope, error) {
	reference, stored, err := store.reconciling.storeReconciled(ctx, key, envelope)
	store.record(key, err)
	return reference, stored, err
}

type observedRollbackReconciler struct {
	observedReconciler
	rollback rollbackDeletableSecretValueStore
}

func (store *observedRollbackReconciler) deleteStoredValueOnRollback() bool {
	return store.rollback.deleteStoredValueOnRollback()
}
