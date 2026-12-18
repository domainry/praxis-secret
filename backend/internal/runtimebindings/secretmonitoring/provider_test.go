package secretmonitoring

import (
	"context"
	"encoding/json"
	"errors"
	"strings"
	"testing"
	"time"
)

func TestProviderDoesNotInventQueuesOrLocalKMS(t *testing.T) {
	recorder := NewRecorder()
	provider, err := NewTenantProvider(recorder, "tenant-a", Configuration{})
	if err != nil {
		t.Fatal(err)
	}
	now := time.Date(2026, 12, 11, 10, 0, 0, 0, time.UTC)
	provider.now = func() time.Time { return now }
	observation, err := provider.Observe(t.Context())
	if err != nil {
		t.Fatal(err)
	}
	for _, queue := range observation.Queues {
		if queue.Meta.Availability != "not_configured" || queue.Depth != nil {
			t.Fatalf("queue=%+v", queue)
		}
	}
	if observation.Dependencies[0].Key != "secret.kms" || observation.Dependencies[0].State != "not_configured" {
		t.Fatalf("dependencies=%+v", observation.Dependencies)
	}
}

func TestProviderSnapshotContainsNoSensitiveIdentifiers(t *testing.T) {
	recorder := NewRecorder()
	now := time.Date(2026, 12, 11, 10, 0, 0, 0, time.UTC)
	recorder.Record(EventKMSDependency, "tenant-sensitive", false, now)
	recorder.Record(EventValueStoreDependency, "tenant-sensitive", true, now)
	provider, err := NewTenantProvider(recorder, "tenant-sensitive", Configuration{KMSConfigured: true})
	if err != nil {
		t.Fatal(err)
	}
	provider.now = func() time.Time { return now }
	observation, err := provider.Observe(t.Context())
	if err != nil {
		t.Fatal(err)
	}
	content, err := json.Marshal(observation)
	if err != nil {
		t.Fatal(err)
	}
	lower := strings.ToLower(string(content))
	for _, forbidden := range []string{"tenant-sensitive", "secret_id", "key_version", "ciphertext", "token", "credential", "authorization_revision"} {
		if strings.Contains(lower, forbidden) {
			t.Fatalf("snapshot leaked %q: %s", forbidden, content)
		}
	}
}

func TestInstallationProviderAggregatesBucketsWithoutIdentifiers(t *testing.T) {
	recorder := NewRecorder()
	now := time.Date(2026, 12, 11, 10, 0, 0, 0, time.UTC)
	recorder.Record(EventSecretOperation, "tenant-a", true, now)
	recorder.Record(EventSecretOperation, "tenant-b", false, now)
	provider, err := NewInstallationProvider(recorder, Configuration{})
	if err != nil {
		t.Fatal(err)
	}
	provider.now = func() time.Time { return now }
	observation, err := provider.Observe(t.Context())
	if err != nil {
		t.Fatal(err)
	}
	content, err := json.Marshal(observation)
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(string(content), `"total":2`) {
		t.Fatalf("installation facts were not aggregated: %s", content)
	}
	for _, forbidden := range []string{"tenant-a", "tenant-b", "secret_id", "ciphertext", "credential", "token"} {
		if strings.Contains(strings.ToLower(string(content)), forbidden) {
			t.Fatalf("installation observation leaked %q: %s", forbidden, content)
		}
	}
}

func TestIdleValueProbeNeverMasksOperations(t *testing.T) {
	rec := NewRecorder()
	calls := 0
	p, err := NewInstallationProvider(rec, Configuration{ValueProbe: func(context.Context) error {
		calls++
		if calls == 1 {
			return nil
		}
		return errors.New("offline")
	}})
	if err != nil {
		t.Fatal(err)
	}
	now := time.Now().UTC()
	p.now = func() time.Time { return now }
	for i, want := range []string{"available", "unavailable", "unavailable"} {
		if i == 2 {
			rec.RecordValueStore("tenant-a", false, now)
		}
		obs, err := p.Observe(t.Context())
		if err != nil || string(obs.Dependencies[1].State) != want {
			t.Fatalf("step %d: %v %+v", i, err, obs.Dependencies)
		}
	}
	if calls != 2 {
		t.Fatal(calls)
	}
}
