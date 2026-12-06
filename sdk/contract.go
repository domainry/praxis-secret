package secret

import "time"

const ContractVersion = "domainry-secret-v1"

type Metadata struct {
	SecretID       string            `json:"secret_id"`
	TenantID       string            `json:"tenant_id"`
	Name           string            `json:"name"`
	Kind           string            `json:"kind"`
	Scope          map[string]string `json:"scope,omitempty"`
	Status         string            `json:"status"`
	Version        int64             `json:"version"`
	KeyVersion     string            `json:"key_version"`
	CreatedAt      time.Time         `json:"created_at"`
	UpdatedAt      time.Time         `json:"updated_at"`
	LastRotatedAt  time.Time         `json:"last_rotated_at"`
	LastLeasedAt   *time.Time        `json:"last_leased_at,omitempty"`
	LastRedeemedAt *time.Time        `json:"last_redeemed_at,omitempty"`
}

type CreateSecretRequest struct {
	TenantID string            `json:"tenant_id"`
	Name     string            `json:"name"`
	Kind     string            `json:"kind"`
	Scope    map[string]string `json:"scope,omitempty"`
	Value    string            `json:"value"`
}

type RotateSecretRequest struct {
	TenantID        string `json:"tenant_id"`
	Value           string `json:"value"`
	ExpectedVersion int64  `json:"expected_version"`
}

type RevokeSecretRequest struct {
	TenantID        string `json:"tenant_id"`
	ExpectedVersion int64  `json:"expected_version"`
	Reason          string `json:"reason"`
}

type LeaseRequest struct {
	TenantID   string `json:"tenant_id"`
	SecretID   string `json:"secret_id"`
	Audience   string `json:"audience"`
	Purpose    string `json:"purpose"`
	TTLSeconds int64  `json:"ttl_seconds"`
}

type Lease struct {
	LeaseID   string    `json:"lease_id"`
	SecretID  string    `json:"secret_id"`
	Audience  string    `json:"audience"`
	Purpose   string    `json:"purpose"`
	Token     string    `json:"token"`
	ExpiresAt time.Time `json:"expires_at"`
}

type RedeemRequest struct {
	Token string `json:"token"`
}

type RedeemedSecret struct {
	LeaseID   string            `json:"lease_id"`
	SecretID  string            `json:"secret_id"`
	Name      string            `json:"name"`
	Kind      string            `json:"kind"`
	Scope     map[string]string `json:"scope,omitempty"`
	Value     string            `json:"value"`
	Version   int64             `json:"version"`
	ExpiresAt time.Time         `json:"expires_at"`
}

type Page struct {
	Items []Metadata `json:"items"`
	Total int        `json:"total"`
}
