package secretvault

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"errors"
	"io"
	"time"

	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
	handlers "github.com/domainry/praxis-secret/internal/handlers/secretvault"
)

const maximumEncodedCursorBytes = 1024

type opaqueMetadataCursor struct {
	Version     int              `json:"v"`
	Kind        string           `json:"k"`
	OwnerType   domain.OwnerType `json:"owner_type"`
	CreatedAtMS int64            `json:"created_at_ms"`
	SecretID    string           `json:"secret_id"`
}

func encodeMetadataCursor(value *handlers.MetadataCursor, ownerType domain.OwnerType) (string, error) {
	if value == nil {
		return "", nil
	}
	if value.CreatedAt.IsZero() || value.CreatedAt.Nanosecond()%int(time.Millisecond) != 0 ||
		!domain.ValidIdentifier(value.SecretID) || ownerType != domain.OwnerUser && ownerType != domain.OwnerTenant {
		return "", errors.New("metadata cursor is invalid")
	}
	raw, err := json.Marshal(opaqueMetadataCursor{
		Version: 1, Kind: "secret_metadata", OwnerType: ownerType,
		CreatedAtMS: value.CreatedAt.UTC().UnixMilli(), SecretID: value.SecretID,
	})
	if err != nil {
		return "", err
	}
	encoded := base64.RawURLEncoding.EncodeToString(raw)
	if len(encoded) > maximumEncodedCursorBytes {
		return "", errors.New("metadata cursor exceeds maximum size")
	}
	return encoded, nil
}

func decodeMetadataCursor(value string, ownerType domain.OwnerType) (*handlers.MetadataCursor, error) {
	if value == "" {
		return nil, nil
	}
	if len(value) > maximumEncodedCursorBytes {
		return nil, errors.New("metadata cursor size is invalid")
	}
	raw, err := base64.RawURLEncoding.DecodeString(value)
	if err != nil || len(raw) == 0 || len(raw) > maximumEncodedCursorBytes {
		return nil, errors.New("metadata cursor encoding is invalid")
	}
	decoder := json.NewDecoder(bytes.NewReader(raw))
	decoder.DisallowUnknownFields()
	var cursor opaqueMetadataCursor
	if err := decoder.Decode(&cursor); err != nil {
		return nil, errors.New("metadata cursor payload is invalid")
	}
	if err := decoder.Decode(&struct{}{}); !errors.Is(err, io.EOF) {
		return nil, errors.New("metadata cursor payload is ambiguous")
	}
	if cursor.Version != 1 || cursor.Kind != "secret_metadata" || cursor.OwnerType != ownerType ||
		cursor.CreatedAtMS <= 0 || !domain.ValidIdentifier(cursor.SecretID) {
		return nil, errors.New("metadata cursor contract is invalid")
	}
	return &handlers.MetadataCursor{
		CreatedAt: time.UnixMilli(cursor.CreatedAtMS).UTC(), SecretID: cursor.SecretID,
	}, nil
}

type opaqueUseGrantCursor struct {
	Version    int              `json:"v"`
	Kind       string           `json:"k"`
	OwnerType  domain.OwnerType `json:"owner_type"`
	SecretID   string           `json:"secret_id"`
	IssuedAtMS int64            `json:"issued_at_ms"`
	GrantID    string           `json:"grant_id"`
}

func encodeUseGrantCursor(value *handlers.UseGrantCursor, ownerType domain.OwnerType, secretID string) (string, error) {
	if value == nil {
		return "", nil
	}
	if value.IssuedAt.IsZero() || value.IssuedAt.Nanosecond()%int(time.Millisecond) != 0 ||
		!domain.ValidIdentifier(value.GrantID) || !domain.ValidIdentifier(secretID) ||
		ownerType != domain.OwnerUser && ownerType != domain.OwnerTenant {
		return "", errors.New("use grant cursor is invalid")
	}
	raw, err := json.Marshal(opaqueUseGrantCursor{
		Version: 1, Kind: "secret_use_grant", OwnerType: ownerType, SecretID: secretID,
		IssuedAtMS: value.IssuedAt.UTC().UnixMilli(), GrantID: value.GrantID,
	})
	if err != nil {
		return "", err
	}
	encoded := base64.RawURLEncoding.EncodeToString(raw)
	if len(encoded) > maximumEncodedCursorBytes {
		return "", errors.New("use grant cursor exceeds maximum size")
	}
	return encoded, nil
}

func decodeUseGrantCursor(value string, ownerType domain.OwnerType, secretID string) (*handlers.UseGrantCursor, error) {
	if value == "" {
		return nil, nil
	}
	if len(value) > maximumEncodedCursorBytes {
		return nil, errors.New("use grant cursor size is invalid")
	}
	raw, err := base64.RawURLEncoding.DecodeString(value)
	if err != nil || len(raw) == 0 || len(raw) > maximumEncodedCursorBytes {
		return nil, errors.New("use grant cursor encoding is invalid")
	}
	decoder := json.NewDecoder(bytes.NewReader(raw))
	decoder.DisallowUnknownFields()
	var cursor opaqueUseGrantCursor
	if err := decoder.Decode(&cursor); err != nil {
		return nil, errors.New("use grant cursor payload is invalid")
	}
	if err := decoder.Decode(&struct{}{}); !errors.Is(err, io.EOF) {
		return nil, errors.New("use grant cursor payload is ambiguous")
	}
	if cursor.Version != 1 || cursor.Kind != "secret_use_grant" || cursor.OwnerType != ownerType ||
		cursor.SecretID != secretID || cursor.IssuedAtMS <= 0 || !domain.ValidIdentifier(cursor.SecretID) ||
		!domain.ValidIdentifier(cursor.GrantID) {
		return nil, errors.New("use grant cursor contract is invalid")
	}
	return &handlers.UseGrantCursor{IssuedAt: time.UnixMilli(cursor.IssuedAtMS).UTC(), GrantID: cursor.GrantID}, nil
}
