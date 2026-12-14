package secretvault

import (
	"context"
	"crypto/aes"
	"crypto/cipher"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/binary"
	"encoding/hex"
	"errors"
	"regexp"
	"strings"

	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
	handlers "github.com/domainry/praxis-secret/internal/handlers/secretvault"
)

const (
	dataKeyBytes           = 32
	maxEncryptedDataKeyLen = 8 << 10
	maxFingerprintFields   = 32
	maxFingerprintBytes    = 128 << 10
)

var ErrProtection = errors.New("secret value protection failed")

var keyContextIdentifierPattern = regexp.MustCompile(`^[A-Za-z0-9][A-Za-z0-9._:-]{0,190}$`)

type KeyContext struct {
	TenantID string
	SecretID string
	Version  int64
}

type DataKey struct {
	Plaintext  []byte
	Ciphertext []byte
	KeyVersion string
}

func (value *DataKey) Destroy() {
	if value == nil {
		return
	}
	erase(value.Plaintext)
	value.Plaintext = nil
}

func (value DataKey) String() string   { return "[REDACTED]" }
func (value DataKey) GoString() string { return "[REDACTED]" }

type KeyEncryptionProvider interface {
	GenerateDataKey(context.Context, KeyContext) (DataKey, error)
	DecryptDataKey(context.Context, KeyContext, string, []byte) ([]byte, error)
}

type KeyRewrapProvider interface {
	RewrapDataKey(context.Context, KeyContext, []byte) ([]byte, string, error)
}

type EnvelopeProtector struct {
	keys KeyEncryptionProvider
}

func NewEnvelopeProtector(keys KeyEncryptionProvider) (*EnvelopeProtector, error) {
	if keys == nil {
		return nil, errors.New("key encryption provider is required")
	}
	return &EnvelopeProtector{keys: keys}, nil
}

func (protector *EnvelopeProtector) Seal(ctx context.Context, binding handlers.ProtectionBinding, value domain.SecretValue) (domain.Envelope, error) {
	if protector == nil || protector.keys == nil || value.Validate() != nil || validateBinding(binding) != nil {
		return domain.Envelope{}, ErrProtection
	}
	keyContext := KeyContext{TenantID: binding.TenantID, SecretID: binding.SecretID, Version: binding.Version}
	dataKey, err := protector.keys.GenerateDataKey(ctx, keyContext)
	if err != nil {
		return domain.Envelope{}, ErrProtection
	}
	defer dataKey.Destroy()
	if len(dataKey.Plaintext) != dataKeyBytes || len(dataKey.Ciphertext) == 0 || len(dataKey.Ciphertext) > maxEncryptedDataKeyLen ||
		strings.TrimSpace(dataKey.KeyVersion) == "" {
		return domain.Envelope{}, ErrProtection
	}
	aead, err := newAEAD(dataKey.Plaintext)
	if err != nil {
		return domain.Envelope{}, ErrProtection
	}
	nonce := make([]byte, aead.NonceSize())
	if _, err := rand.Read(nonce); err != nil {
		return domain.Envelope{}, ErrProtection
	}
	plaintext := value.Bytes()
	defer erase(plaintext)
	ciphertext := aead.Seal(nil, nonce, plaintext, additionalData(keyContext))
	envelope := domain.Envelope{
		Ciphertext: ciphertext, Nonce: nonce, EncryptedDataKey: append([]byte(nil), dataKey.Ciphertext...),
		KeyVersion: dataKey.KeyVersion,
	}
	if envelope.Validate() != nil {
		return domain.Envelope{}, ErrProtection
	}
	return envelope, nil
}

func (protector *EnvelopeProtector) Open(ctx context.Context, binding handlers.ProtectionBinding, envelope domain.Envelope) (domain.SecretValue, error) {
	if protector == nil || protector.keys == nil || validateBinding(binding) != nil || envelope.Validate() != nil ||
		len(envelope.Ciphertext) > domain.MaxSecretValueBytes+128 || len(envelope.EncryptedDataKey) > maxEncryptedDataKeyLen {
		return domain.SecretValue{}, ErrProtection
	}
	keyContext := KeyContext{TenantID: binding.TenantID, SecretID: binding.SecretID, Version: binding.Version}
	dataKey, err := protector.keys.DecryptDataKey(ctx, keyContext, envelope.KeyVersion, envelope.EncryptedDataKey)
	if err != nil {
		return domain.SecretValue{}, ErrProtection
	}
	defer erase(dataKey)
	aead, err := newAEAD(dataKey)
	if err != nil || len(envelope.Nonce) != aead.NonceSize() {
		return domain.SecretValue{}, ErrProtection
	}
	plaintext, err := aead.Open(nil, envelope.Nonce, envelope.Ciphertext, additionalData(keyContext))
	if err != nil {
		return domain.SecretValue{}, ErrProtection
	}
	defer erase(plaintext)
	value, err := domain.NewSecretValue(plaintext)
	if err != nil {
		return domain.SecretValue{}, ErrProtection
	}
	return value, nil
}

func (protector *EnvelopeProtector) Rewrap(ctx context.Context, binding handlers.ProtectionBinding, envelope domain.Envelope) (domain.Envelope, error) {
	if protector == nil || protector.keys == nil || validateBinding(binding) != nil || envelope.Validate() != nil ||
		len(envelope.EncryptedDataKey) > maxEncryptedDataKeyLen {
		return domain.Envelope{}, ErrProtection
	}
	rewrapper, ok := protector.keys.(KeyRewrapProvider)
	if !ok {
		return domain.Envelope{}, ErrProtection
	}
	keyContext := KeyContext{TenantID: binding.TenantID, SecretID: binding.SecretID, Version: binding.Version}
	rewrappedKey, keyVersion, err := rewrapper.RewrapDataKey(ctx, keyContext, envelope.EncryptedDataKey)
	if err != nil || len(rewrappedKey) == 0 || len(rewrappedKey) > maxEncryptedDataKeyLen ||
		strings.TrimSpace(keyVersion) == "" {
		return domain.Envelope{}, ErrProtection
	}
	updated := domain.Envelope{
		Ciphertext:       append([]byte(nil), envelope.Ciphertext...),
		Nonce:            append([]byte(nil), envelope.Nonce...),
		EncryptedDataKey: append([]byte(nil), rewrappedKey...),
		KeyVersion:       keyVersion,
	}
	if updated.Validate() != nil {
		return domain.Envelope{}, ErrProtection
	}
	return updated, nil
}

type LocalKeyEncryptionProvider struct {
	activeKeyVersion string
	keys             map[string][]byte
}

func (provider *LocalKeyEncryptionProvider) String() string   { return "[REDACTED]" }
func (provider *LocalKeyEncryptionProvider) GoString() string { return "[REDACTED]" }

func NewLocalKeyEncryptionProvider(activeKeyVersion string, keys map[string][]byte) (*LocalKeyEncryptionProvider, error) {
	activeKeyVersion = strings.TrimSpace(activeKeyVersion)
	if activeKeyVersion == "" || len(keys) == 0 || len(keys) > 8 {
		return nil, errors.New("local key encryption configuration is invalid")
	}
	copied := make(map[string][]byte, len(keys))
	for version, key := range keys {
		version = strings.TrimSpace(version)
		if !keyContextIdentifierPattern.MatchString(version) || len(key) != dataKeyBytes {
			return nil, errors.New("local key encryption key is invalid")
		}
		copied[version] = append([]byte(nil), key...)
	}
	if _, exists := copied[activeKeyVersion]; !exists {
		return nil, errors.New("active local key encryption key is missing")
	}
	return &LocalKeyEncryptionProvider{activeKeyVersion: activeKeyVersion, keys: copied}, nil
}

func (provider *LocalKeyEncryptionProvider) GenerateDataKey(_ context.Context, keyContext KeyContext) (DataKey, error) {
	if provider == nil || validateKeyContext(keyContext) != nil {
		return DataKey{}, ErrProtection
	}
	wrappingKey, exists := provider.keys[provider.activeKeyVersion]
	if !exists {
		return DataKey{}, ErrProtection
	}
	plaintext := make([]byte, dataKeyBytes)
	if _, err := rand.Read(plaintext); err != nil {
		return DataKey{}, ErrProtection
	}
	aead, err := newAEAD(wrappingKey)
	if err != nil {
		erase(plaintext)
		return DataKey{}, ErrProtection
	}
	nonce := make([]byte, aead.NonceSize())
	if _, err := rand.Read(nonce); err != nil {
		erase(plaintext)
		return DataKey{}, ErrProtection
	}
	wrapped := aead.Seal(nil, nonce, plaintext, keyWrappingData(keyContext, provider.activeKeyVersion))
	return DataKey{
		Plaintext: plaintext, Ciphertext: append(nonce, wrapped...), KeyVersion: provider.activeKeyVersion,
	}, nil
}

func (provider *LocalKeyEncryptionProvider) DecryptDataKey(
	_ context.Context,
	keyContext KeyContext,
	keyVersion string,
	encrypted []byte,
) ([]byte, error) {
	if provider == nil || validateKeyContext(keyContext) != nil || len(encrypted) > maxEncryptedDataKeyLen {
		return nil, ErrProtection
	}
	wrappingKey, exists := provider.keys[keyVersion]
	if !keyContextIdentifierPattern.MatchString(keyVersion) || !exists {
		return nil, ErrProtection
	}
	aead, err := newAEAD(wrappingKey)
	if err != nil || len(encrypted) <= aead.NonceSize() {
		return nil, ErrProtection
	}
	plaintext, err := aead.Open(nil, encrypted[:aead.NonceSize()], encrypted[aead.NonceSize():], keyWrappingData(keyContext, keyVersion))
	if err != nil || len(plaintext) != dataKeyBytes {
		erase(plaintext)
		return nil, ErrProtection
	}
	return plaintext, nil
}

type HMACFingerprinter struct {
	key []byte
}

func (fingerprinter *HMACFingerprinter) String() string   { return "[REDACTED]" }
func (fingerprinter *HMACFingerprinter) GoString() string { return "[REDACTED]" }

func NewHMACFingerprinter(key []byte) (*HMACFingerprinter, error) {
	if len(key) != dataKeyBytes {
		return nil, errors.New("fingerprint key must contain 32 bytes")
	}
	return &HMACFingerprinter{key: append([]byte(nil), key...)}, nil
}

func (fingerprinter *HMACFingerprinter) Fingerprint(operation string, fields ...[]byte) (string, error) {
	operation = strings.TrimSpace(operation)
	if fingerprinter == nil || len(fingerprinter.key) != dataKeyBytes || operation == "" || len(fields) == 0 || len(fields) > maxFingerprintFields {
		return "", ErrProtection
	}
	mac := hmac.New(sha256.New, fingerprinter.key)
	mac.Write([]byte("praxis-secret-idempotency-v1"))
	writeLengthPrefixed(mac, []byte(operation))
	total := 0
	for _, field := range fields {
		total += len(field)
		if total > maxFingerprintBytes {
			return "", ErrProtection
		}
		writeLengthPrefixed(mac, field)
	}
	return hex.EncodeToString(mac.Sum(nil)), nil
}

func newAEAD(key []byte) (cipher.AEAD, error) {
	if len(key) != dataKeyBytes {
		return nil, ErrProtection
	}
	block, err := aes.NewCipher(key)
	if err != nil {
		return nil, ErrProtection
	}
	return cipher.NewGCM(block)
}

func validateBinding(binding handlers.ProtectionBinding) error {
	return validateKeyContext(KeyContext{TenantID: binding.TenantID, SecretID: binding.SecretID, Version: binding.Version})
}

func validateKeyContext(value KeyContext) error {
	if !keyContextIdentifierPattern.MatchString(value.TenantID) || !keyContextIdentifierPattern.MatchString(value.SecretID) || value.Version < 1 {
		return ErrProtection
	}
	return nil
}

func additionalData(value KeyContext) []byte {
	return canonicalContext("praxis-secret-value-v1", value, "")
}

func keyWrappingData(value KeyContext, keyVersion string) []byte {
	return canonicalContext("praxis-secret-data-key-v1", value, keyVersion)
}

func canonicalContext(label string, value KeyContext, keyVersion string) []byte {
	result := make([]byte, 0, len(label)+len(value.TenantID)+len(value.SecretID)+len(keyVersion)+40)
	result = appendLengthPrefixed(result, []byte(label))
	result = appendLengthPrefixed(result, []byte(value.TenantID))
	result = appendLengthPrefixed(result, []byte(value.SecretID))
	var version [8]byte
	binary.BigEndian.PutUint64(version[:], uint64(value.Version))
	result = append(result, version[:]...)
	result = appendLengthPrefixed(result, []byte(keyVersion))
	return result
}

func appendLengthPrefixed(target []byte, value []byte) []byte {
	var length [8]byte
	binary.BigEndian.PutUint64(length[:], uint64(len(value)))
	target = append(target, length[:]...)
	return append(target, value...)
}

func writeLengthPrefixed(mac interface{ Write([]byte) (int, error) }, value []byte) {
	var length [8]byte
	binary.BigEndian.PutUint64(length[:], uint64(len(value)))
	_, _ = mac.Write(length[:])
	_, _ = mac.Write(value)
}

func erase(value []byte) {
	for index := range value {
		value[index] = 0
	}
}
