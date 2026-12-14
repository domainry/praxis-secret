package secretmonitoring

import (
	"crypto/sha256"
	"strings"
	"sync"
	"time"

	monitoringdomain "github.com/domainry/praxis-secret/internal/domain/secretmonitoring"
)

const (
	ObservationWindow      = monitoringdomain.ObservationWindow
	MaximumEventsPerTenant = monitoringdomain.MaximumEventsPerTenant
	MaximumTenantBuckets   = monitoringdomain.MaximumTenantBuckets
)

type EventKind = monitoringdomain.EventKind

const (
	EventKMSDependency        = monitoringdomain.EventKMSDependency
	EventValueStoreDependency = monitoringdomain.EventValueStoreDependency
	EventSecretOperation      = monitoringdomain.EventSecretOperation
	EventEncryption           = monitoringdomain.EventEncryption
	EventDecryption           = monitoringdomain.EventDecryption
)

type OutcomeFacts = monitoringdomain.OutcomeFacts
type Snapshot = monitoringdomain.Snapshot

type event struct {
	kind       EventKind
	occurredAt time.Time
	successful bool
}

type Recorder struct {
	mu      sync.Mutex
	buckets map[[32]byte]*tenantBucket
}

type tenantBucket struct {
	lastSeen time.Time
	events   []event
}

func NewRecorder() *Recorder {
	return &Recorder{buckets: make(map[[32]byte]*tenantBucket, MaximumTenantBuckets)}
}

func (recorder *Recorder) RecordValueStore(tenantID string, successful bool, occurredAt time.Time) {
	recorder.Record(EventValueStoreDependency, tenantID, successful, occurredAt)
}

func (recorder *Recorder) Record(kind EventKind, tenantID string, successful bool, occurredAt time.Time) {
	tenantID = strings.TrimSpace(tenantID)
	if recorder == nil || !kind.Valid() || tenantID == "" || occurredAt.IsZero() {
		return
	}
	tenantHash := tenantDigest(tenantID)
	value := event{kind: kind, occurredAt: occurredAt.UTC(), successful: successful}
	recorder.mu.Lock()
	defer recorder.mu.Unlock()
	bucket := recorder.buckets[tenantHash]
	if bucket == nil {
		recorder.pruneExpiredBuckets(occurredAt.UTC().Add(-ObservationWindow))
		if len(recorder.buckets) >= MaximumTenantBuckets {
			recorder.evictOldestTenant()
		}
		bucket = &tenantBucket{events: make([]event, 0, MaximumEventsPerTenant)}
		recorder.buckets[tenantHash] = bucket
	}
	if bucket.lastSeen.IsZero() || value.occurredAt.After(bucket.lastSeen) {
		bucket.lastSeen = value.occurredAt
	}
	if len(bucket.events) == MaximumEventsPerTenant {
		copy(bucket.events, bucket.events[1:])
		bucket.events[len(bucket.events)-1] = value
		return
	}
	bucket.events = append(bucket.events, value)
}

func (recorder *Recorder) Snapshot(tenantID string, observedAt time.Time) Snapshot {
	tenantID = strings.TrimSpace(tenantID)
	observedAt = observedAt.UTC()
	var snapshot Snapshot
	if recorder == nil || tenantID == "" || observedAt.IsZero() {
		return snapshot
	}
	tenantHash := tenantDigest(tenantID)
	recorder.mu.Lock()
	defer recorder.mu.Unlock()
	bucket := recorder.buckets[tenantHash]
	if bucket == nil {
		return snapshot
	}
	recorder.pruneAndCollect(bucket, observedAt, &snapshot)
	if len(bucket.events) == 0 {
		delete(recorder.buckets, tenantHash)
	}
	return snapshot
}

func (recorder *Recorder) InstallationSnapshot(observedAt time.Time) Snapshot {
	observedAt = observedAt.UTC()
	var snapshot Snapshot
	if recorder == nil || observedAt.IsZero() {
		return snapshot
	}
	recorder.mu.Lock()
	defer recorder.mu.Unlock()
	for tenantHash, bucket := range recorder.buckets {
		recorder.pruneAndCollect(bucket, observedAt, &snapshot)
		if len(bucket.events) == 0 {
			delete(recorder.buckets, tenantHash)
		}
	}
	return snapshot
}

func (recorder *Recorder) pruneAndCollect(bucket *tenantBucket, observedAt time.Time, snapshot *Snapshot) {
	cutoff := observedAt.Add(-ObservationWindow)
	retained := bucket.events[:0]
	for _, value := range bucket.events {
		if value.occurredAt.Before(cutoff) {
			continue
		}
		retained = append(retained, value)
		if value.occurredAt.After(observedAt) {
			continue
		}
		facts := outcome(snapshot, value.kind)
		facts.Total++
		if value.successful {
			facts.Good++
		} else {
			facts.Bad++
		}
	}
	bucket.events = retained
}

func (recorder *Recorder) pruneExpiredBuckets(cutoff time.Time) {
	for tenantHash, bucket := range recorder.buckets {
		retained := bucket.events[:0]
		for _, value := range bucket.events {
			if !value.occurredAt.Before(cutoff) {
				retained = append(retained, value)
			}
		}
		if len(retained) == 0 {
			delete(recorder.buckets, tenantHash)
		} else {
			bucket.events = retained
		}
	}
}

func (recorder *Recorder) evictOldestTenant() {
	var oldestHash [32]byte
	var oldestTime time.Time
	found := false
	for tenantHash, bucket := range recorder.buckets {
		if !found || bucket.lastSeen.Before(oldestTime) {
			oldestHash, oldestTime, found = tenantHash, bucket.lastSeen, true
		}
	}
	if found {
		delete(recorder.buckets, oldestHash)
	}
}

func outcome(snapshot *Snapshot, kind EventKind) *OutcomeFacts {
	switch kind {
	case EventKMSDependency:
		return &snapshot.KMS
	case EventValueStoreDependency:
		return &snapshot.ValueStore
	case EventSecretOperation:
		return &snapshot.SecretOperation
	case EventEncryption:
		return &snapshot.Encryption
	default:
		return &snapshot.Decryption
	}
}

func tenantDigest(tenantID string) [32]byte {
	return sha256.Sum256([]byte("praxis-secret-monitoring-tenant-v1\x00" + tenantID))
}
