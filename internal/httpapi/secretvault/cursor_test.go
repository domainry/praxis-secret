package secretvault

import (
	"encoding/base64"
	"strings"
	"testing"
	"time"

	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
	handlers "github.com/domainry/praxis-secret/internal/handlers/secretvault"
)

func TestMetadataCursorIsStrictOpaqueAndOwnerBound(t *testing.T) {
	createdAt := time.Date(2026, 12, 8, 16, 0, 0, 123_000_000, time.UTC)
	encoded, err := encodeMetadataCursor(
		&handlers.MetadataCursor{CreatedAt: createdAt, SecretID: "secret-a"},
		domain.OwnerUser,
	)
	if err != nil || encoded == "" || strings.Contains(encoded, "secret-a") {
		t.Fatalf("encoded=%q err=%v", encoded, err)
	}
	decoded, err := decodeMetadataCursor(encoded, domain.OwnerUser)
	if err != nil || decoded.SecretID != "secret-a" || !decoded.CreatedAt.Equal(createdAt) {
		t.Fatalf("decoded=%+v err=%v", decoded, err)
	}
	if _, err := decodeMetadataCursor(encoded, domain.OwnerTenant); err == nil {
		t.Fatal("user cursor accepted by tenant route")
	}
	for name, value := range map[string]string{
		"invalid encoding": "not-base64!",
		"unknown field": base64.RawURLEncoding.EncodeToString([]byte(
			`{"v":1,"k":"secret_metadata","owner_type":"user","created_at_ms":1000,"secret_id":"secret-a","tenant_id":"tenant-b"}`,
		)),
		"trailing payload": base64.RawURLEncoding.EncodeToString([]byte(
			`{"v":1,"k":"secret_metadata","owner_type":"user","created_at_ms":1000,"secret_id":"secret-a"}{}`,
		)),
		"oversized": strings.Repeat("a", maximumEncodedCursorBytes+1),
	} {
		t.Run(name, func(t *testing.T) {
			if _, err := decodeMetadataCursor(value, domain.OwnerUser); err == nil {
				t.Fatalf("invalid cursor accepted: %q", value)
			}
		})
	}
	if _, err := encodeMetadataCursor(
		&handlers.MetadataCursor{CreatedAt: createdAt.Add(time.Nanosecond), SecretID: "secret-a"},
		domain.OwnerUser,
	); err == nil {
		t.Fatal("sub-millisecond cursor encoded")
	}
}

func TestUseGrantCursorIsStrictOwnerAndSecretBound(t *testing.T) {
	issuedAt := time.Date(2026, 12, 8, 16, 0, 0, 123_000_000, time.UTC)
	encoded, err := encodeUseGrantCursor(
		&handlers.UseGrantCursor{IssuedAt: issuedAt, GrantID: "grant-a"}, domain.OwnerUser, "secret-a",
	)
	if err != nil || encoded == "" || strings.Contains(encoded, "grant-a") {
		t.Fatalf("encoded=%q err=%v", encoded, err)
	}
	decoded, err := decodeUseGrantCursor(encoded, domain.OwnerUser, "secret-a")
	if err != nil || decoded.GrantID != "grant-a" || !decoded.IssuedAt.Equal(issuedAt) {
		t.Fatalf("decoded=%+v err=%v", decoded, err)
	}
	if _, err := decodeUseGrantCursor(encoded, domain.OwnerTenant, "secret-a"); err == nil {
		t.Fatal("user cursor accepted by tenant route")
	}
	if _, err := decodeUseGrantCursor(encoded, domain.OwnerUser, "secret-b"); err == nil {
		t.Fatal("secret cursor accepted by another secret route")
	}
	unknown := base64.RawURLEncoding.EncodeToString([]byte(
		`{"v":1,"k":"secret_use_grant","owner_type":"user","secret_id":"secret-a","issued_at_ms":1000,"grant_id":"grant-a","tenant_id":"tenant-b"}`,
	))
	if _, err := decodeUseGrantCursor(unknown, domain.OwnerUser, "secret-a"); err == nil {
		t.Fatal("cursor with unknown tenant field accepted")
	}
}
