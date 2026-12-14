package databasehost

import (
	"context"
	"errors"
	"path/filepath"
	"strings"
	"testing"
)

func TestMigrationCoordinatorRecordsOneChecksumAndRejectsDrift(t *testing.T) {
	host, err := Open(t.Context(), Config{Driver: "sqlite", SQLitePath: filepath.Join(t.TempDir(), "praxis.db")})
	if err != nil {
		t.Fatal(err)
	}
	defer host.Close()
	coordinator, err := NewMigrationCoordinator(host)
	if err != nil {
		t.Fatal(err)
	}
	applied := 0
	apply := func(_ context.Context) error {
		applied++
		return nil
	}
	if err := coordinator.ApplyOwnedMigration(t.Context(), "secret_vault", 1, "baseline", "checksum-a", apply); err != nil {
		t.Fatal(err)
	}
	if err := coordinator.ApplyOwnedMigration(t.Context(), "secret_vault", 1, "baseline", "checksum-a", apply); err != nil {
		t.Fatal(err)
	}
	if applied != 1 {
		t.Fatalf("migration applied %d times", applied)
	}
	if err := coordinator.ApplyOwnedMigration(t.Context(), "secret_vault", 1, "baseline", "checksum-b", apply); err == nil ||
		!strings.Contains(err.Error(), "checksum_drift") {
		t.Fatalf("checksum drift accepted: %v", err)
	}
}

func TestMigrationCoordinatorLeavesFailedMigrationDirty(t *testing.T) {
	host, err := Open(t.Context(), Config{Driver: "sqlite", SQLitePath: filepath.Join(t.TempDir(), "praxis.db")})
	if err != nil {
		t.Fatal(err)
	}
	defer host.Close()
	coordinator, _ := NewMigrationCoordinator(host)
	failure := errors.New("broken baseline")
	if err := coordinator.ApplyOwnedMigration(t.Context(), "secret_vault", 1, "baseline", "checksum-a", func(context.Context) error {
		return failure
	}); !errors.Is(err, failure) {
		t.Fatalf("migration failure lost: %v", err)
	}
	if err := coordinator.ApplyOwnedMigration(t.Context(), "secret_vault", 1, "baseline", "checksum-a", func(context.Context) error {
		return nil
	}); err == nil || !strings.Contains(err.Error(), "migration.dirty") {
		t.Fatalf("dirty migration was retried: %v", err)
	}
}
