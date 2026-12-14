package secretvault

import (
	"context"
	"testing"
	"time"

	"github.com/domainry/domainry-orm/sqlhost"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
)

type monitoringRecorderStub struct{}

func (monitoringRecorderStub) RecordValueStore(string, bool, time.Time) {}

type monitoringStoreStub struct{}

func (monitoringStoreStub) Backend() string { return EncryptedDatabaseBackend }

func (monitoringStoreStub) Store(context.Context, ValueKey, domain.Envelope) (ValueStoreReference, error) {
	return ValueStoreReference{}, nil
}

func (monitoringStoreStub) Load(context.Context, ValueKey, ValueStoreReference) (domain.Envelope, error) {
	return domain.Envelope{}, nil
}

func (monitoringStoreStub) Delete(context.Context, ValueKey, ValueStoreReference) error { return nil }

type transactionalMonitoringStoreStub struct{ monitoringStoreStub }

func (transactionalMonitoringStoreStub) storeInTransaction(context.Context, sqlhost.DBTX, ValueKey, domain.Envelope) (ValueStoreReference, error) {
	return ValueStoreReference{}, nil
}

func (transactionalMonitoringStoreStub) loadInTransaction(context.Context, sqlhost.DBTX, ValueKey, ValueStoreReference) (domain.Envelope, error) {
	return domain.Envelope{}, nil
}

func (transactionalMonitoringStoreStub) deleteInTransaction(context.Context, sqlhost.DBTX, ValueKey, ValueStoreReference) error {
	return nil
}

type reconcilingMonitoringStoreStub struct{ monitoringStoreStub }

func (reconcilingMonitoringStoreStub) storeReconciled(context.Context, ValueKey, domain.Envelope) (ValueStoreReference, domain.Envelope, error) {
	return ValueStoreReference{}, domain.Envelope{}, nil
}

func (reconcilingMonitoringStoreStub) deleteStoredValueOnRollback() bool { return true }

func TestObservedValueStorePreservesAdapterCapabilities(t *testing.T) {
	transactional, err := ObserveSecretValueStore(transactionalMonitoringStoreStub{}, monitoringRecorderStub{})
	if err != nil {
		t.Fatal(err)
	}
	if _, ok := transactional.(transactionalSecretValueStore); !ok {
		t.Fatal("transactional capability was not preserved")
	}
	if _, ok := transactional.(reconcilingSecretValueStore); ok {
		t.Fatal("transactional store gained reconcile capability")
	}

	reconciling, err := ObserveSecretValueStore(reconcilingMonitoringStoreStub{}, monitoringRecorderStub{})
	if err != nil {
		t.Fatal(err)
	}
	if _, ok := reconciling.(reconcilingSecretValueStore); !ok {
		t.Fatal("reconcile capability was not preserved")
	}
	if policy, ok := reconciling.(rollbackDeletableSecretValueStore); !ok || !policy.deleteStoredValueOnRollback() {
		t.Fatal("rollback policy was not preserved")
	}
}
