package service

import (
	"context"
	"crypto/aes"
	"crypto/cipher"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"time"

	"github.com/domainry/domainry-secret/internal/persistence"
	secret "github.com/domainry/domainry-secret/sdk"
)

var ErrInvalid = errors.New("invalid request")

const (
	minimumLeaseTTL = 30 * time.Second
	maximumLeaseTTL = 15 * time.Minute
)

type Service struct {
	store      *persistence.Store
	aead       cipher.AEAD
	masterKey  []byte
	keyVersion string
	now        func() time.Time
}

func New(store *persistence.Store, masterKey []byte) (*Service, error) {
	if store == nil || len(masterKey) != 32 {
		return nil, errors.New("store and 32-byte master key are required")
	}
	block, err := aes.NewCipher(masterKey)
	if err != nil {
		return nil, err
	}
	aead, err := cipher.NewGCM(block)
	if err != nil {
		return nil, err
	}
	digest := sha256.Sum256(masterKey)
	return &Service{
		store:      store,
		aead:       aead,
		masterKey:  append([]byte(nil), masterKey...),
		keyVersion: "key_" + hex.EncodeToString(digest[:6]),
		now:        func() time.Time { return time.Now().UTC() },
	}, nil
}

func LoadMasterKey(path string, allowDevelopmentCreate bool) ([]byte, error) {
	path = strings.TrimSpace(path)
	if path == "" {
		return nil, errors.New("master key file is required")
	}
	content, err := os.ReadFile(path)
	if err == nil {
		information, statErr := os.Stat(path)
		if statErr != nil {
			return nil, statErr
		}
		if information.Mode().Perm()&0o037 != 0 {
			return nil, errors.New("master key file must not be writable by its group or accessible by others")
		}
		decoded, decodeErr := base64.StdEncoding.DecodeString(strings.TrimSpace(string(content)))
		if decodeErr != nil || len(decoded) != 32 {
			return nil, errors.New("master key file must contain one base64-encoded 32-byte key")
		}
		return decoded, nil
	}
	if !errors.Is(err, os.ErrNotExist) || !allowDevelopmentCreate {
		return nil, err
	}
	if err := os.MkdirAll(filepath.Dir(path), 0o700); err != nil {
		return nil, err
	}
	key := make([]byte, 32)
	if _, err := rand.Read(key); err != nil {
		return nil, err
	}
	temporary := path + ".new"
	file, err := os.OpenFile(temporary, os.O_WRONLY|os.O_CREATE|os.O_EXCL, 0o600)
	if err != nil {
		return nil, err
	}
	if _, err := file.WriteString(base64.StdEncoding.EncodeToString(key) + "\n"); err != nil {
		file.Close()
		_ = os.Remove(temporary)
		return nil, err
	}
	if err := file.Close(); err != nil {
		_ = os.Remove(temporary)
		return nil, err
	}
	if err := os.Rename(temporary, path); err != nil {
		_ = os.Remove(temporary)
		return nil, err
	}
	return key, nil
}

func (s *Service) List(ctx context.Context, tenantID string) (secret.Page, error) {
	tenantID = strings.TrimSpace(tenantID)
	if tenantID == "" {
		return secret.Page{}, ErrInvalid
	}
	items, err := s.store.List(ctx, tenantID)
	if err != nil {
		return secret.Page{}, err
	}
	return secret.Page{Items: items, Total: len(items)}, nil
}

func (s *Service) Create(ctx context.Context, request secret.CreateSecretRequest, idempotencyKey, callerID string) (secret.Metadata, bool, error) {
	request.TenantID = strings.TrimSpace(request.TenantID)
	request.Name = strings.TrimSpace(request.Name)
	request.Kind = strings.TrimSpace(request.Kind)
	idempotencyKey = strings.TrimSpace(idempotencyKey)
	callerID = strings.TrimSpace(callerID)
	if request.TenantID == "" || request.Name == "" || request.Kind == "" || request.Value == "" || idempotencyKey == "" || callerID == "" {
		return secret.Metadata{}, false, ErrInvalid
	}
	now := s.now()
	secretID, err := randomID("sec")
	if err != nil {
		return secret.Metadata{}, false, err
	}
	metadata := secret.Metadata{
		SecretID:      secretID,
		TenantID:      request.TenantID,
		Name:          request.Name,
		Kind:          request.Kind,
		Scope:         request.Scope,
		Status:        "active",
		Version:       1,
		KeyVersion:    s.keyVersion,
		CreatedAt:     now,
		UpdatedAt:     now,
		LastRotatedAt: now,
	}
	ciphertext, nonce, err := s.encrypt(request.Value, metadata.TenantID, metadata.SecretID, metadata.Version)
	if err != nil {
		return secret.Metadata{}, false, err
	}
	fingerprint, err := s.fingerprint(request)
	if err != nil {
		return secret.Metadata{}, false, err
	}
	eventID, err := randomID("evt")
	if err != nil {
		return secret.Metadata{}, false, err
	}
	return s.store.Create(ctx, persistence.SecretRecord{Metadata: metadata, Ciphertext: ciphertext, Nonce: nonce}, "create:"+callerID, idempotencyKey, fingerprint, callerID, eventID)
}

func (s *Service) Rotate(ctx context.Context, secretID string, request secret.RotateSecretRequest, idempotencyKey, callerID string) (secret.Metadata, bool, error) {
	secretID = strings.TrimSpace(secretID)
	request.TenantID = strings.TrimSpace(request.TenantID)
	idempotencyKey = strings.TrimSpace(idempotencyKey)
	callerID = strings.TrimSpace(callerID)
	if secretID == "" || request.TenantID == "" || request.Value == "" || request.ExpectedVersion < 1 || idempotencyKey == "" || callerID == "" {
		return secret.Metadata{}, false, ErrInvalid
	}
	metadata, err := s.store.Metadata(ctx, request.TenantID, secretID)
	if err != nil {
		return secret.Metadata{}, false, err
	}
	if metadata.Status != "active" {
		return secret.Metadata{}, false, persistence.ErrConflict
	}
	now := s.now()
	metadata.Version = request.ExpectedVersion + 1
	metadata.KeyVersion = s.keyVersion
	metadata.UpdatedAt = now
	metadata.LastRotatedAt = now
	ciphertext, nonce, err := s.encrypt(request.Value, metadata.TenantID, metadata.SecretID, metadata.Version)
	if err != nil {
		return secret.Metadata{}, false, err
	}
	fingerprint, err := s.fingerprint(struct {
		SecretID string                     `json:"secret_id"`
		Request  secret.RotateSecretRequest `json:"request"`
	}{SecretID: secretID, Request: request})
	if err != nil {
		return secret.Metadata{}, false, err
	}
	eventID, err := randomID("evt")
	if err != nil {
		return secret.Metadata{}, false, err
	}
	return s.store.Rotate(ctx, persistence.SecretRecord{Metadata: metadata, Ciphertext: ciphertext, Nonce: nonce}, request.ExpectedVersion, "rotate:"+callerID, idempotencyKey, fingerprint, callerID, eventID)
}

func (s *Service) Revoke(ctx context.Context, secretID string, request secret.RevokeSecretRequest, idempotencyKey, callerID string) (secret.Metadata, bool, error) {
	secretID = strings.TrimSpace(secretID)
	request.TenantID = strings.TrimSpace(request.TenantID)
	request.Reason = strings.TrimSpace(request.Reason)
	idempotencyKey = strings.TrimSpace(idempotencyKey)
	callerID = strings.TrimSpace(callerID)
	if secretID == "" || request.TenantID == "" || request.ExpectedVersion < 1 || request.Reason == "" || idempotencyKey == "" || callerID == "" {
		return secret.Metadata{}, false, ErrInvalid
	}
	metadata, err := s.store.Metadata(ctx, request.TenantID, secretID)
	if err != nil {
		return secret.Metadata{}, false, err
	}
	metadata.Status = "revoked"
	metadata.Version = request.ExpectedVersion + 1
	metadata.UpdatedAt = s.now()
	fingerprint, err := s.fingerprint(struct {
		SecretID string                     `json:"secret_id"`
		Request  secret.RevokeSecretRequest `json:"request"`
	}{SecretID: secretID, Request: request})
	if err != nil {
		return secret.Metadata{}, false, err
	}
	eventID, err := randomID("evt")
	if err != nil {
		return secret.Metadata{}, false, err
	}
	return s.store.Revoke(ctx, metadata, request.Reason, request.ExpectedVersion, "revoke:"+callerID, idempotencyKey, fingerprint, callerID, eventID)
}

func (s *Service) Lease(ctx context.Context, request secret.LeaseRequest, idempotencyKey, callerID string) (secret.Lease, bool, error) {
	request.TenantID = strings.TrimSpace(request.TenantID)
	request.SecretID = strings.TrimSpace(request.SecretID)
	request.Audience = strings.TrimSpace(request.Audience)
	request.Purpose = strings.TrimSpace(request.Purpose)
	idempotencyKey = strings.TrimSpace(idempotencyKey)
	callerID = strings.TrimSpace(callerID)
	ttl := time.Duration(request.TTLSeconds) * time.Second
	if request.TenantID == "" || request.SecretID == "" || request.Audience == "" || request.Purpose == "" || idempotencyKey == "" || callerID == "" || ttl < minimumLeaseTTL || ttl > maximumLeaseTTL {
		return secret.Lease{}, false, ErrInvalid
	}
	fingerprint, err := s.fingerprint(request)
	if err != nil {
		return secret.Lease{}, false, err
	}
	token := s.leaseToken(callerID, idempotencyKey, fingerprint)
	tokenHash := sha256.Sum256([]byte(token))
	leaseID, err := randomID("lease")
	if err != nil {
		return secret.Lease{}, false, err
	}
	expiresAt := s.now().Add(ttl)
	stored := secret.Lease{
		LeaseID:   leaseID,
		SecretID:  request.SecretID,
		Audience:  request.Audience,
		Purpose:   request.Purpose,
		ExpiresAt: expiresAt,
	}
	eventID, err := randomID("evt")
	if err != nil {
		return secret.Lease{}, false, err
	}
	lease, replayed, err := s.store.CreateLease(ctx, persistence.LeaseRecord{
		LeaseID:   leaseID,
		SecretID:  request.SecretID,
		TenantID:  request.TenantID,
		Audience:  request.Audience,
		Purpose:   request.Purpose,
		TokenHash: tokenHash[:],
		ExpiresAt: expiresAt,
	}, "lease:"+callerID, idempotencyKey, fingerprint, callerID, eventID, stored)
	if err != nil {
		return secret.Lease{}, false, err
	}
	lease.Token = token
	return lease, replayed, nil
}

func (s *Service) Redeem(ctx context.Context, request secret.RedeemRequest, callerID string) (secret.RedeemedSecret, error) {
	request.Token = strings.TrimSpace(request.Token)
	callerID = strings.TrimSpace(callerID)
	if request.Token == "" || callerID == "" {
		return secret.RedeemedSecret{}, ErrInvalid
	}
	tokenHash := sha256.Sum256([]byte(request.Token))
	eventID, err := randomID("evt")
	if err != nil {
		return secret.RedeemedSecret{}, err
	}
	record, err := s.store.Redeem(ctx, tokenHash[:], callerID, callerID, eventID)
	if err != nil {
		return secret.RedeemedSecret{}, err
	}
	value, err := s.decrypt(record.Secret.Ciphertext, record.Secret.Nonce, record.Secret.Metadata.TenantID, record.Secret.Metadata.SecretID, record.Secret.Metadata.Version)
	if err != nil {
		return secret.RedeemedSecret{}, err
	}
	return secret.RedeemedSecret{
		LeaseID:   record.LeaseID,
		SecretID:  record.Secret.Metadata.SecretID,
		Name:      record.Secret.Metadata.Name,
		Kind:      record.Secret.Metadata.Kind,
		Scope:     record.Secret.Metadata.Scope,
		Value:     value,
		Version:   record.Secret.Metadata.Version,
		ExpiresAt: record.ExpiresAt,
	}, nil
}

func (s *Service) encrypt(value, tenantID, secretID string, version int64) ([]byte, []byte, error) {
	nonce := make([]byte, s.aead.NonceSize())
	if _, err := rand.Read(nonce); err != nil {
		return nil, nil, err
	}
	ciphertext := s.aead.Seal(nil, nonce, []byte(value), additionalData(tenantID, secretID, version))
	return ciphertext, nonce, nil
}

func (s *Service) decrypt(ciphertext, nonce []byte, tenantID, secretID string, version int64) (string, error) {
	value, err := s.aead.Open(nil, nonce, ciphertext, additionalData(tenantID, secretID, version))
	if err != nil {
		return "", errors.New("secret ciphertext authentication failed")
	}
	return string(value), nil
}

func (s *Service) fingerprint(value any) (string, error) {
	content, err := json.Marshal(value)
	if err != nil {
		return "", err
	}
	mac := hmac.New(sha256.New, s.masterKey)
	mac.Write([]byte("idempotency\x00"))
	mac.Write(content)
	return hex.EncodeToString(mac.Sum(nil)), nil
}

func (s *Service) leaseToken(callerID, idempotencyKey, fingerprint string) string {
	mac := hmac.New(sha256.New, s.masterKey)
	mac.Write([]byte("lease\x00"))
	mac.Write([]byte(callerID))
	mac.Write([]byte{0})
	mac.Write([]byte(idempotencyKey))
	mac.Write([]byte{0})
	mac.Write([]byte(fingerprint))
	return base64.RawURLEncoding.EncodeToString(mac.Sum(nil))
}

func additionalData(tenantID, secretID string, version int64) []byte {
	return []byte(fmt.Sprintf("%s\x00%s\x00%d", tenantID, secretID, version))
}

func randomID(prefix string) (string, error) {
	value := make([]byte, 16)
	if _, err := rand.Read(value); err != nil {
		return "", err
	}
	return prefix + "_" + base64.RawURLEncoding.EncodeToString(value), nil
}
