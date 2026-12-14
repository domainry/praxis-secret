package keymaterial

import (
	"bytes"
	"encoding/base64"
	"os"
	"path/filepath"
	"testing"
)

func TestLoadOrCreateProducesSeparateSecuredKeys(t *testing.T) {
	directory := t.TempDir()
	firstPath := filepath.Join(directory, "envelope.key")
	secondPath := filepath.Join(directory, "idempotency.key")
	first, err := LoadOrCreate(firstPath, true)
	if err != nil {
		t.Fatal(err)
	}
	second, err := LoadOrCreate(secondPath, true)
	if err != nil {
		t.Fatal(err)
	}
	if len(first) != 32 || len(second) != 32 || bytes.Equal(first, second) {
		t.Fatal("development keys were missing, malformed, or reused")
	}
	for _, path := range []string{firstPath, secondPath} {
		information, err := os.Stat(path)
		if err != nil || information.Mode().Perm() != 0o600 {
			t.Fatalf("path=%s mode=%v err=%v", path, information.Mode().Perm(), err)
		}
	}
}

func TestLoadRejectsSymlinkLoosePermissionsAndInvalidMaterial(t *testing.T) {
	directory := t.TempDir()
	path := filepath.Join(directory, "key")
	if err := os.WriteFile(path, []byte(base64.StdEncoding.EncodeToString(bytes.Repeat([]byte{1}, 32))), 0o600); err != nil {
		t.Fatal(err)
	}
	link := filepath.Join(directory, "link")
	if err := os.Symlink(path, link); err != nil {
		t.Fatal(err)
	}
	if _, err := LoadOrCreate(link, false); err == nil {
		t.Fatal("symbolic link key file accepted")
	}
	if err := os.Chmod(path, 0o640); err != nil {
		t.Fatal(err)
	}
	if _, err := LoadOrCreate(path, false); err == nil {
		t.Fatal("group-readable key file accepted")
	}
	if err := os.Chmod(path, 0o600); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(path, []byte("not-a-key"), 0o600); err != nil {
		t.Fatal(err)
	}
	if _, err := LoadOrCreate(path, false); err == nil {
		t.Fatal("invalid key material accepted")
	}
}

func TestLoadRejectsWritableKeyDirectory(t *testing.T) {
	directory := filepath.Join(t.TempDir(), "shared")
	if err := os.Mkdir(directory, 0o700); err != nil {
		t.Fatal(err)
	}
	path := filepath.Join(directory, "key")
	if err := os.WriteFile(path, []byte(base64.StdEncoding.EncodeToString(bytes.Repeat([]byte{1}, 32))), 0o600); err != nil {
		t.Fatal(err)
	}
	if err := os.Chmod(directory, 0o770); err != nil {
		t.Fatal(err)
	}
	if _, err := LoadOrCreate(path, false); err == nil {
		t.Fatal("group-writable key directory accepted")
	}
}
