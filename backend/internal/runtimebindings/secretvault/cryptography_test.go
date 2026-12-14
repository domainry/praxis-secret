package secretvault

import (
	"bytes"
	"errors"
	"fmt"
	"testing"

	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
	handlers "github.com/domainry/praxis-secret/internal/handlers/secretvault"
)

func TestEnvelopeProtectorUsesRandomDataKeyAndBindsFullOwnerContext(t *testing.T) {
	provider, err := NewLocalKeyEncryptionProvider("kek-a", map[string][]byte{"kek-a": bytes.Repeat([]byte{1}, 32)})
	if err != nil {
		t.Fatal(err)
	}
	protector, err := NewEnvelopeProtector(provider)
	if err != nil {
		t.Fatal(err)
	}
	value, _ := domain.NewSecretValue([]byte("provider-token-must-not-leak"))
	binding := handlers.ProtectionBinding{TenantID: "tenant-a", SecretID: "secret-a", Version: 1}
	first, err := protector.Seal(t.Context(), binding, value)
	if err != nil {
		t.Fatal(err)
	}
	second, err := protector.Seal(t.Context(), binding, value)
	if err != nil {
		t.Fatal(err)
	}
	if bytes.Equal(first.Ciphertext, second.Ciphertext) || bytes.Equal(first.EncryptedDataKey, second.EncryptedDataKey) {
		t.Fatal("two versions reused ciphertext or encrypted data key")
	}
	opened, err := protector.Open(t.Context(), binding, first)
	if err != nil || string(opened.Bytes()) != "provider-token-must-not-leak" {
		t.Fatalf("opened=%v err=%v", opened, err)
	}

	for name, mutate := range map[string]func(*handlers.ProtectionBinding){
		"tenant":  func(value *handlers.ProtectionBinding) { value.TenantID = "tenant-b" },
		"secret":  func(value *handlers.ProtectionBinding) { value.SecretID = "secret-b" },
		"version": func(value *handlers.ProtectionBinding) { value.Version = 2 },
	} {
		t.Run(name, func(t *testing.T) {
			candidate := binding
			mutate(&candidate)
			if _, err := protector.Open(t.Context(), candidate, first); !errors.Is(err, ErrProtection) {
				t.Fatalf("context substitution accepted: %v", err)
			}
		})
	}
	invalid := binding
	invalid.TenantID = "tenant-a\x00secret-a"
	if _, err := protector.Open(t.Context(), invalid, first); !errors.Is(err, ErrProtection) {
		t.Fatalf("ambiguous binding accepted: %v", err)
	}
}

func TestLocalKeyProviderCanReadOldVersionAfterRotation(t *testing.T) {
	oldKey := bytes.Repeat([]byte{1}, 32)
	newKey := bytes.Repeat([]byte{2}, 32)
	oldProvider, _ := NewLocalKeyEncryptionProvider("kek-a", map[string][]byte{"kek-a": oldKey})
	oldProtector, _ := NewEnvelopeProtector(oldProvider)
	value, _ := domain.NewSecretValue([]byte("provider-token"))
	binding := handlers.ProtectionBinding{TenantID: "tenant-a", SecretID: "secret-a", Version: 1}
	envelope, err := oldProtector.Seal(t.Context(), binding, value)
	if err != nil {
		t.Fatal(err)
	}

	rotatedProvider, _ := NewLocalKeyEncryptionProvider("kek-b", map[string][]byte{"kek-a": oldKey, "kek-b": newKey})
	rotatedProtector, _ := NewEnvelopeProtector(rotatedProvider)
	opened, err := rotatedProtector.Open(t.Context(), binding, envelope)
	if err != nil || string(opened.Bytes()) != "provider-token" {
		t.Fatalf("old envelope unavailable after rotation: %v", err)
	}
	newEnvelope, err := rotatedProtector.Seal(t.Context(), binding, value)
	if err != nil || newEnvelope.KeyVersion != "kek-b" {
		t.Fatalf("new key version not selected: %+v err=%v", newEnvelope, err)
	}
}

func TestDataKeyAndErrorsNeverFormatSecretMaterial(t *testing.T) {
	key := DataKey{Plaintext: []byte("provider-token-must-not-leak"), Ciphertext: []byte{1}, KeyVersion: "kek-a"}
	if formatted := fmt.Sprintf("%v %#v", key, key); formatted != "[REDACTED] [REDACTED]" {
		t.Fatalf("data key leaked through formatting: %q", formatted)
	}
	key.Destroy()
	if len(key.Plaintext) != 0 {
		t.Fatal("data key was not destroyed")
	}
}

func TestKeyBearingServicesRedactFormatting(t *testing.T) {
	provider, err := NewLocalKeyEncryptionProvider("kek-a", map[string][]byte{"kek-a": bytes.Repeat([]byte{1}, 32)})
	if err != nil {
		t.Fatal(err)
	}
	fingerprinter, err := NewHMACFingerprinter(bytes.Repeat([]byte{2}, 32))
	if err != nil {
		t.Fatal(err)
	}
	if formatted := fmt.Sprintf("%v %#v %v %#v", provider, provider, fingerprinter, fingerprinter); formatted !=
		"[REDACTED] [REDACTED] [REDACTED] [REDACTED]" {
		t.Fatalf("key-bearing service leaked through formatting: %q", formatted)
	}
}

func TestFingerprintUsesSeparateKeyAndUnambiguousFields(t *testing.T) {
	first, _ := NewHMACFingerprinter(bytes.Repeat([]byte{3}, 32))
	second, _ := NewHMACFingerprinter(bytes.Repeat([]byte{4}, 32))
	firstValue, err := first.Fingerprint("secret.create", []byte("ab"), []byte("c"))
	if err != nil {
		t.Fatal(err)
	}
	boundaryValue, _ := first.Fingerprint("secret.create", []byte("a"), []byte("bc"))
	emptyOwnerValue, emptyOwnerErr := first.Fingerprint("secret.create", []byte("tenant"), nil, []byte("name"))
	omittedOwnerValue, omittedOwnerErr := first.Fingerprint("secret.create", []byte("tenant"), []byte("name"))
	otherKeyValue, _ := second.Fingerprint("secret.create", []byte("ab"), []byte("c"))
	if emptyOwnerErr != nil || omittedOwnerErr != nil || emptyOwnerValue == omittedOwnerValue || firstValue == boundaryValue || firstValue == otherKeyValue {
		t.Fatal("fingerprint did not separate field boundaries or key purpose")
	}
	for index := 0; index < 512; index++ {
		fingerprint, err := first.Fingerprint("secret.create", []byte(fmt.Sprintf("tenant-%d", index)), []byte("value"))
		if err != nil || !keyContextIdentifierPattern.MatchString(fingerprint) {
			t.Fatalf("fingerprint %q rejected by key context identifier pattern (err=%v)", fingerprint, err)
		}
	}
}
