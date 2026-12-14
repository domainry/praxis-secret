package secretmonitoring

import (
	"fmt"
	"testing"
	"time"
)

func TestRecorderIsTenantScopedAndBounded(t *testing.T) {
	now := time.Date(2026, 12, 11, 10, 0, 0, 0, time.UTC)
	recorder := NewRecorder()
	recorder.Record(EventSecretOperation, "tenant-b", false, now)
	recorder.Record(EventSecretOperation, "tenant-a", true, now)
	for index := 0; index < MaximumEventsPerTenant; index++ {
		recorder.Record(EventEncryption, "tenant-a", true, now)
	}
	snapshot := recorder.Snapshot("tenant-a", now)
	if snapshot.SecretOperation.Total != 0 || snapshot.Encryption.Total != MaximumEventsPerTenant {
		t.Fatalf("snapshot=%+v", snapshot)
	}
	other := recorder.Snapshot("tenant-b", now)
	if other.SecretOperation.Total != 1 || other.SecretOperation.Good != 0 || other.SecretOperation.Bad != 1 {
		t.Fatalf("other tenant snapshot=%+v", other)
	}
}

func TestInstallationSnapshotAggregatesTenantBucketsWithoutIdentifiers(t *testing.T) {
	now := time.Date(2026, 12, 11, 10, 0, 0, 0, time.UTC)
	recorder := NewRecorder()
	recorder.Record(EventSecretOperation, "tenant-a", true, now)
	recorder.Record(EventSecretOperation, "tenant-b", false, now)
	recorder.Record(EventValueStoreDependency, "tenant-b", true, now)

	snapshot := recorder.InstallationSnapshot(now)
	if snapshot.SecretOperation.Total != 2 || snapshot.SecretOperation.Good != 1 || snapshot.SecretOperation.Bad != 1 ||
		snapshot.ValueStore.Total != 1 || snapshot.ValueStore.Good != 1 {
		t.Fatalf("snapshot=%+v", snapshot)
	}
	if tenant := recorder.Snapshot("tenant-a", now); tenant.SecretOperation.Total != 1 || tenant.SecretOperation.Bad != 0 {
		t.Fatalf("tenant snapshot=%+v", tenant)
	}
}

func TestTenantBucketLimitEvictsOnlyOldestTenant(t *testing.T) {
	now := time.Date(2026, 12, 11, 10, 0, 0, 0, time.UTC)
	recorder := NewRecorder()
	for index := 0; index < MaximumTenantBuckets; index++ {
		recorder.Record(EventSecretOperation, fmt.Sprintf("tenant-%03d", index), true, now.Add(time.Duration(index)*time.Millisecond))
	}
	recorder.Record(EventSecretOperation, "new-tenant", false, now.Add(time.Minute))
	if snapshot := recorder.Snapshot("tenant-000", now.Add(time.Minute)); snapshot.SecretOperation.Total != 0 {
		t.Fatalf("oldest tenant was not evicted: %+v", snapshot)
	}
	if snapshot := recorder.Snapshot("new-tenant", now.Add(time.Minute)); snapshot.SecretOperation.Bad != 1 {
		t.Fatalf("new tenant was not retained: %+v", snapshot)
	}
}

func TestRecorderExcludesExpiredAndFutureEvents(t *testing.T) {
	now := time.Date(2026, 12, 11, 10, 0, 0, 0, time.UTC)
	recorder := NewRecorder()
	recorder.Record(EventValueStoreDependency, "tenant-a", false, now.Add(-ObservationWindow-time.Millisecond))
	recorder.Record(EventValueStoreDependency, "tenant-a", false, now.Add(time.Millisecond))
	if snapshot := recorder.Snapshot("tenant-a", now); snapshot.ValueStore.Total != 0 {
		t.Fatalf("snapshot=%+v", snapshot)
	}
}
