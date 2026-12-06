package persistence

import (
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"time"

	secret "github.com/domainry/domainry-secret/sdk"
	_ "modernc.org/sqlite"
)

var (
	ErrConflict = errors.New("conflict")
	ErrNotFound = errors.New("not found")
	ErrExpired  = errors.New("expired")
	ErrConsumed = errors.New("consumed")
)

type Store struct {
	db *sql.DB
}

type SecretRecord struct {
	Metadata   secret.Metadata
	ScopeJSON  string
	Ciphertext []byte
	Nonce      []byte
}

type LeaseRecord struct {
	LeaseID   string
	SecretID  string
	TenantID  string
	Audience  string
	Purpose   string
	TokenHash []byte
	ExpiresAt time.Time
}

type RedeemRecord struct {
	LeaseID   string
	ExpiresAt time.Time
	Secret    SecretRecord
}

func Open(path string) (*Store, error) {
	if err := os.MkdirAll(filepath.Dir(path), 0o700); err != nil {
		return nil, err
	}
	db, err := sql.Open("sqlite", "file:"+path+"?_pragma=foreign_keys(1)&_pragma=journal_mode(WAL)&_pragma=busy_timeout(5000)")
	if err != nil {
		return nil, err
	}
	db.SetMaxOpenConns(1)
	store := &Store{db: db}
	if err := store.initialize(context.Background()); err != nil {
		db.Close()
		return nil, err
	}
	return store, nil
}

func (s *Store) Close() error { return s.db.Close() }

func (s *Store) Ping(ctx context.Context) error { return s.db.PingContext(ctx) }

func (s *Store) initialize(ctx context.Context) error {
	_, err := s.db.ExecContext(ctx, `
CREATE TABLE IF NOT EXISTS secrets (
  secret_id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL,
  name TEXT NOT NULL,
  kind TEXT NOT NULL,
  scope_json TEXT NOT NULL,
  ciphertext BLOB NOT NULL,
  nonce BLOB NOT NULL,
  status TEXT NOT NULL,
  version INTEGER NOT NULL,
  key_version TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  last_rotated_at TEXT NOT NULL,
  UNIQUE (tenant_id, name)
);
CREATE TABLE IF NOT EXISTS secret_leases (
  lease_id TEXT PRIMARY KEY,
  secret_id TEXT NOT NULL REFERENCES secrets(secret_id),
  tenant_id TEXT NOT NULL,
  audience TEXT NOT NULL,
  purpose TEXT NOT NULL,
  token_hash BLOB NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,
  redeemed_at TEXT,
  revoked_at TEXT,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS idempotency_receipts (
  operation TEXT NOT NULL,
  idempotency_key TEXT NOT NULL,
  fingerprint TEXT NOT NULL,
  response_json TEXT NOT NULL,
  created_at TEXT NOT NULL,
  PRIMARY KEY (operation, idempotency_key)
);
CREATE TABLE IF NOT EXISTS secret_audit_events (
  event_id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL,
  secret_id TEXT NOT NULL,
  lease_id TEXT,
  event TEXT NOT NULL,
  caller_id TEXT NOT NULL,
  reason TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_secrets_tenant ON secrets(tenant_id, updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_secret_leases_secret ON secret_leases(secret_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_secret_audit_tenant ON secret_audit_events(tenant_id, created_at DESC);
`)
	return err
}

func (s *Store) List(ctx context.Context, tenantID string) ([]secret.Metadata, error) {
	rows, err := s.db.QueryContext(ctx, `
SELECT s.secret_id, s.tenant_id, s.name, s.kind, s.scope_json, s.status, s.version, s.key_version,
       s.created_at, s.updated_at, s.last_rotated_at,
       (SELECT MAX(created_at) FROM secret_leases l WHERE l.secret_id=s.secret_id),
       (SELECT MAX(redeemed_at) FROM secret_leases l WHERE l.secret_id=s.secret_id)
FROM secrets s WHERE s.tenant_id=? ORDER BY s.updated_at DESC`, tenantID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	items := []secret.Metadata{}
	for rows.Next() {
		metadata, err := scanMetadata(rows)
		if err != nil {
			return nil, err
		}
		items = append(items, metadata)
	}
	return items, rows.Err()
}

func (s *Store) Create(ctx context.Context, record SecretRecord, operation, key, fingerprint, callerID, eventID string) (secret.Metadata, bool, error) {
	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return secret.Metadata{}, false, err
	}
	defer tx.Rollback()
	if replay, found, err := receipt[secret.Metadata](ctx, tx, operation, key, fingerprint); err != nil || found {
		return replay, found, err
	}
	scope, _ := json.Marshal(record.Metadata.Scope)
	_, err = tx.ExecContext(ctx, `INSERT INTO secrets(secret_id,tenant_id,name,kind,scope_json,ciphertext,nonce,status,version,key_version,created_at,updated_at,last_rotated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)`,
		record.Metadata.SecretID, record.Metadata.TenantID, record.Metadata.Name, record.Metadata.Kind, string(scope), record.Ciphertext, record.Nonce,
		record.Metadata.Status, record.Metadata.Version, record.Metadata.KeyVersion, formatTime(record.Metadata.CreatedAt), formatTime(record.Metadata.UpdatedAt), formatTime(record.Metadata.LastRotatedAt))
	if err != nil {
		return secret.Metadata{}, false, classifyConflict(err)
	}
	if err := insertAudit(ctx, tx, eventID, record.Metadata.TenantID, record.Metadata.SecretID, "", "secret.created", callerID, ""); err != nil {
		return secret.Metadata{}, false, err
	}
	if err := saveReceipt(ctx, tx, operation, key, fingerprint, record.Metadata); err != nil {
		return secret.Metadata{}, false, err
	}
	return record.Metadata, false, tx.Commit()
}

func (s *Store) Rotate(ctx context.Context, record SecretRecord, expected int64, operation, key, fingerprint, callerID, eventID string) (secret.Metadata, bool, error) {
	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return secret.Metadata{}, false, err
	}
	defer tx.Rollback()
	if replay, found, err := receipt[secret.Metadata](ctx, tx, operation, key, fingerprint); err != nil || found {
		return replay, found, err
	}
	result, err := tx.ExecContext(ctx, `UPDATE secrets SET ciphertext=?,nonce=?,version=?,key_version=?,status='active',updated_at=?,last_rotated_at=? WHERE secret_id=? AND tenant_id=? AND version=?`,
		record.Ciphertext, record.Nonce, record.Metadata.Version, record.Metadata.KeyVersion, formatTime(record.Metadata.UpdatedAt), formatTime(record.Metadata.LastRotatedAt), record.Metadata.SecretID, record.Metadata.TenantID, expected)
	if err != nil {
		return secret.Metadata{}, false, err
	}
	changed, _ := result.RowsAffected()
	if changed != 1 {
		return secret.Metadata{}, false, ErrConflict
	}
	if err := insertAudit(ctx, tx, eventID, record.Metadata.TenantID, record.Metadata.SecretID, "", "secret.rotated", callerID, ""); err != nil {
		return secret.Metadata{}, false, err
	}
	if err := saveReceipt(ctx, tx, operation, key, fingerprint, record.Metadata); err != nil {
		return secret.Metadata{}, false, err
	}
	return record.Metadata, false, tx.Commit()
}

func (s *Store) Metadata(ctx context.Context, tenantID, secretID string) (secret.Metadata, error) {
	row := s.db.QueryRowContext(ctx, `
SELECT s.secret_id, s.tenant_id, s.name, s.kind, s.scope_json, s.status, s.version, s.key_version,
       s.created_at, s.updated_at, s.last_rotated_at,
       (SELECT MAX(created_at) FROM secret_leases l WHERE l.secret_id=s.secret_id),
       (SELECT MAX(redeemed_at) FROM secret_leases l WHERE l.secret_id=s.secret_id)
FROM secrets s WHERE s.tenant_id=? AND s.secret_id=?`, tenantID, secretID)
	metadata, err := scanMetadata(row)
	if errors.Is(err, sql.ErrNoRows) {
		return secret.Metadata{}, ErrNotFound
	}
	return metadata, err
}

func (s *Store) Revoke(ctx context.Context, metadata secret.Metadata, reason string, expected int64, operation, key, fingerprint, callerID, eventID string) (secret.Metadata, bool, error) {
	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return secret.Metadata{}, false, err
	}
	defer tx.Rollback()
	if replay, found, err := receipt[secret.Metadata](ctx, tx, operation, key, fingerprint); err != nil || found {
		return replay, found, err
	}
	result, err := tx.ExecContext(ctx, `UPDATE secrets SET status='revoked',version=version+1,updated_at=? WHERE tenant_id=? AND secret_id=? AND version=? AND status!='revoked'`, formatTime(metadata.UpdatedAt), metadata.TenantID, metadata.SecretID, expected)
	if err != nil {
		return secret.Metadata{}, false, err
	}
	changed, _ := result.RowsAffected()
	if changed != 1 {
		return secret.Metadata{}, false, ErrConflict
	}
	if _, err := tx.ExecContext(ctx, `UPDATE secret_leases SET revoked_at=? WHERE secret_id=? AND redeemed_at IS NULL AND revoked_at IS NULL`, formatTime(metadata.UpdatedAt), metadata.SecretID); err != nil {
		return secret.Metadata{}, false, err
	}
	if err := insertAudit(ctx, tx, eventID, metadata.TenantID, metadata.SecretID, "", "secret.revoked", callerID, reason); err != nil {
		return secret.Metadata{}, false, err
	}
	if err := saveReceipt(ctx, tx, operation, key, fingerprint, metadata); err != nil {
		return secret.Metadata{}, false, err
	}
	return metadata, false, tx.Commit()
}

func (s *Store) CreateLease(ctx context.Context, record LeaseRecord, operation, key, fingerprint, callerID, eventID string, response secret.Lease) (secret.Lease, bool, error) {
	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return secret.Lease{}, false, err
	}
	defer tx.Rollback()
	if replay, found, err := receipt[secret.Lease](ctx, tx, operation, key, fingerprint); err != nil || found {
		return replay, found, err
	}
	var status string
	if err := tx.QueryRowContext(ctx, `SELECT status FROM secrets WHERE tenant_id=? AND secret_id=?`, record.TenantID, record.SecretID).Scan(&status); errors.Is(err, sql.ErrNoRows) {
		return secret.Lease{}, false, ErrNotFound
	} else if err != nil {
		return secret.Lease{}, false, err
	} else if status != "active" {
		return secret.Lease{}, false, ErrConflict
	}
	_, err = tx.ExecContext(ctx, `INSERT INTO secret_leases(lease_id,secret_id,tenant_id,audience,purpose,token_hash,expires_at,created_at) VALUES(?,?,?,?,?,?,?,?)`,
		record.LeaseID, record.SecretID, record.TenantID, record.Audience, record.Purpose, record.TokenHash, formatTime(record.ExpiresAt), formatTime(time.Now().UTC()))
	if err != nil {
		return secret.Lease{}, false, classifyConflict(err)
	}
	if err := insertAudit(ctx, tx, eventID, record.TenantID, record.SecretID, record.LeaseID, "secret.lease_issued", callerID, record.Purpose); err != nil {
		return secret.Lease{}, false, err
	}
	if err := saveReceipt(ctx, tx, operation, key, fingerprint, response); err != nil {
		return secret.Lease{}, false, err
	}
	return response, false, tx.Commit()
}

func (s *Store) Redeem(ctx context.Context, tokenHash []byte, audience, callerID, eventID string) (RedeemRecord, error) {
	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return RedeemRecord{}, err
	}
	defer tx.Rollback()
	var record RedeemRecord
	var expiresAt, redeemedAt, revokedAt sql.NullString
	var scopeJSON string
	err = tx.QueryRowContext(ctx, `
SELECT l.lease_id,l.expires_at,l.redeemed_at,l.revoked_at,
       s.secret_id,s.tenant_id,s.name,s.kind,s.scope_json,s.ciphertext,s.nonce,s.status,s.version,s.key_version,s.created_at,s.updated_at,s.last_rotated_at
FROM secret_leases l JOIN secrets s ON s.secret_id=l.secret_id
WHERE l.token_hash=? AND l.audience=?`, tokenHash, audience).Scan(
		&record.LeaseID, &expiresAt, &redeemedAt, &revokedAt,
		&record.Secret.Metadata.SecretID, &record.Secret.Metadata.TenantID, &record.Secret.Metadata.Name, &record.Secret.Metadata.Kind, &scopeJSON,
		&record.Secret.Ciphertext, &record.Secret.Nonce, &record.Secret.Metadata.Status, &record.Secret.Metadata.Version, &record.Secret.Metadata.KeyVersion,
		newTimeScanner(&record.Secret.Metadata.CreatedAt), newTimeScanner(&record.Secret.Metadata.UpdatedAt), newTimeScanner(&record.Secret.Metadata.LastRotatedAt))
	if errors.Is(err, sql.ErrNoRows) {
		return RedeemRecord{}, ErrNotFound
	}
	if err != nil {
		return RedeemRecord{}, err
	}
	_ = json.Unmarshal([]byte(scopeJSON), &record.Secret.Metadata.Scope)
	record.ExpiresAt, _ = time.Parse(time.RFC3339Nano, expiresAt.String)
	if record.Secret.Metadata.Status != "active" || revokedAt.Valid {
		return RedeemRecord{}, ErrConflict
	}
	if redeemedAt.Valid {
		return RedeemRecord{}, ErrConsumed
	}
	if !record.ExpiresAt.After(time.Now().UTC()) {
		return RedeemRecord{}, ErrExpired
	}
	now := time.Now().UTC()
	result, err := tx.ExecContext(ctx, `UPDATE secret_leases SET redeemed_at=? WHERE lease_id=? AND redeemed_at IS NULL AND revoked_at IS NULL`, formatTime(now), record.LeaseID)
	if err != nil {
		return RedeemRecord{}, err
	}
	changed, _ := result.RowsAffected()
	if changed != 1 {
		return RedeemRecord{}, ErrConsumed
	}
	if err := insertAudit(ctx, tx, eventID, record.Secret.Metadata.TenantID, record.Secret.Metadata.SecretID, record.LeaseID, "secret.lease_redeemed", callerID, ""); err != nil {
		return RedeemRecord{}, err
	}
	return record, tx.Commit()
}

type scanner interface{ Scan(...any) error }

func scanMetadata(row scanner) (secret.Metadata, error) {
	var metadata secret.Metadata
	var scopeJSON string
	var created, updated, rotated string
	var leased, redeemed sql.NullString
	if err := row.Scan(&metadata.SecretID, &metadata.TenantID, &metadata.Name, &metadata.Kind, &scopeJSON, &metadata.Status, &metadata.Version, &metadata.KeyVersion, &created, &updated, &rotated, &leased, &redeemed); err != nil {
		return secret.Metadata{}, err
	}
	_ = json.Unmarshal([]byte(scopeJSON), &metadata.Scope)
	metadata.CreatedAt, _ = time.Parse(time.RFC3339Nano, created)
	metadata.UpdatedAt, _ = time.Parse(time.RFC3339Nano, updated)
	metadata.LastRotatedAt, _ = time.Parse(time.RFC3339Nano, rotated)
	metadata.LastLeasedAt = optionalTime(leased)
	metadata.LastRedeemedAt = optionalTime(redeemed)
	return metadata, nil
}

func receipt[T any](ctx context.Context, tx *sql.Tx, operation, key, fingerprint string) (T, bool, error) {
	var zero T
	var storedFingerprint, responseJSON string
	err := tx.QueryRowContext(ctx, `SELECT fingerprint,response_json FROM idempotency_receipts WHERE operation=? AND idempotency_key=?`, operation, key).Scan(&storedFingerprint, &responseJSON)
	if errors.Is(err, sql.ErrNoRows) {
		return zero, false, nil
	}
	if err != nil {
		return zero, false, err
	}
	if storedFingerprint != fingerprint {
		return zero, false, ErrConflict
	}
	if err := json.Unmarshal([]byte(responseJSON), &zero); err != nil {
		return zero, false, err
	}
	return zero, true, nil
}

func saveReceipt(ctx context.Context, tx *sql.Tx, operation, key, fingerprint string, response any) error {
	content, err := json.Marshal(response)
	if err != nil {
		return err
	}
	_, err = tx.ExecContext(ctx, `INSERT INTO idempotency_receipts(operation,idempotency_key,fingerprint,response_json,created_at) VALUES(?,?,?,?,?)`, operation, key, fingerprint, string(content), formatTime(time.Now().UTC()))
	return err
}

func insertAudit(ctx context.Context, tx *sql.Tx, eventID, tenantID, secretID, leaseID, event, callerID, reason string) error {
	_, err := tx.ExecContext(ctx, `INSERT INTO secret_audit_events(event_id,tenant_id,secret_id,lease_id,event,caller_id,reason,created_at) VALUES(?,?,?,?,?,?,?,?)`, eventID, tenantID, secretID, nullable(leaseID), event, callerID, reason, formatTime(time.Now().UTC()))
	return err
}

func classifyConflict(err error) error {
	if err != nil && (strings.Contains(err.Error(), "UNIQUE constraint") || strings.Contains(err.Error(), "PRIMARY KEY")) {
		return ErrConflict
	}
	return err
}

func formatTime(value time.Time) string {
	return value.UTC().Format(time.RFC3339Nano)
}

func nullable(value string) any {
	if value == "" {
		return nil
	}
	return value
}

func optionalTime(value sql.NullString) *time.Time {
	if !value.Valid {
		return nil
	}
	parsed, err := time.Parse(time.RFC3339Nano, value.String)
	if err != nil {
		return nil
	}
	return &parsed
}

type timeScanner struct {
	target *time.Time
}

func newTimeScanner(target *time.Time) *timeScanner {
	return &timeScanner{target: target}
}

func (s *timeScanner) Scan(value any) error {
	text, ok := value.(string)
	if !ok {
		bytes, valid := value.([]byte)
		if !valid {
			return fmt.Errorf("invalid time value")
		}
		text = string(bytes)
	}
	parsed, err := time.Parse(time.RFC3339Nano, text)
	if err == nil {
		*s.target = parsed
	}
	return err
}
