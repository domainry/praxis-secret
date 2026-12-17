package secretvault

import (
	"bytes"
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"net/http/httptest"
	"os"
	"strconv"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/domainry/praxis-secret/internal/composition/databasehost"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
	handlers "github.com/domainry/praxis-secret/internal/handlers/secretvault"
)

type fakeVaultTransitServer struct {
	mu          sync.Mutex
	token       string
	keyName     string
	keys        map[int][]byte
	latest      int
	sealed      bool
	unavailable bool
}

func newFakeVaultTransitServer(t *testing.T, token, keyName string) (*fakeVaultTransitServer, *httptest.Server) {
	t.Helper()
	key1 := make([]byte, 32)
	if _, err := rand.Read(key1); err != nil {
		t.Fatal(err)
	}
	state := &fakeVaultTransitServer{
		token:   token,
		keyName: keyName,
		keys:    map[int][]byte{1: key1},
		latest:  1,
	}
	server := httptest.NewServer(http.HandlerFunc(state.serveHTTP))
	t.Cleanup(server.Close)
	return state, server
}

func (state *fakeVaultTransitServer) rotate(t *testing.T) int {
	t.Helper()
	key := make([]byte, 32)
	if _, err := rand.Read(key); err != nil {
		t.Fatal(err)
	}
	state.mu.Lock()
	defer state.mu.Unlock()
	state.latest++
	state.keys[state.latest] = key
	return state.latest
}

func (state *fakeVaultTransitServer) serveHTTP(writer http.ResponseWriter, request *http.Request) {
	state.mu.Lock()
	defer state.mu.Unlock()
	if state.unavailable {
		http.Error(writer, `{"errors":["vault unavailable"]}`, http.StatusServiceUnavailable)
		return
	}
	if request.URL.Path == "/v1/sys/health" {
		if state.sealed {
			writer.WriteHeader(http.StatusServiceUnavailable)
			_, _ = writer.Write([]byte(`{"initialized":true,"sealed":true}`))
			return
		}
		writer.WriteHeader(http.StatusOK)
		_, _ = writer.Write([]byte(`{"initialized":true,"sealed":false,"standby":false}`))
		return
	}
	if request.Header.Get("X-Vault-Token") != state.token {
		http.Error(writer, `{"errors":["permission denied"]}`, http.StatusForbidden)
		return
	}
	if state.sealed {
		http.Error(writer, `{"errors":["Vault is sealed"]}`, http.StatusServiceUnavailable)
		return
	}
	switch request.URL.Path {
	case "/v1/transit/encrypt/" + state.keyName:
		var req struct {
			Plaintext string `json:"plaintext"`
		}
		if err := json.NewDecoder(request.Body).Decode(&req); err != nil {
			http.Error(writer, `{"errors":["bad request"]}`, http.StatusBadRequest)
			return
		}
		plaintext, err := base64.StdEncoding.DecodeString(req.Plaintext)
		if err != nil {
			http.Error(writer, `{"errors":["invalid plaintext"]}`, http.StatusBadRequest)
			return
		}
		ct, err := state.encryptWithVersion(state.latest, plaintext)
		if err != nil {
			http.Error(writer, `{"errors":["encrypt failed"]}`, http.StatusInternalServerError)
			return
		}
		_ = json.NewEncoder(writer).Encode(map[string]any{
			"data": map[string]any{"ciphertext": ct, "key_version": state.latest},
		})
	case "/v1/transit/decrypt/" + state.keyName:
		var req struct {
			Ciphertext string `json:"ciphertext"`
		}
		if err := json.NewDecoder(request.Body).Decode(&req); err != nil {
			http.Error(writer, `{"errors":["bad request"]}`, http.StatusBadRequest)
			return
		}
		plaintext, err := state.decrypt(req.Ciphertext)
		if err != nil {
			http.Error(writer, `{"errors":["decrypt failed"]}`, http.StatusBadRequest)
			return
		}
		_ = json.NewEncoder(writer).Encode(map[string]any{
			"data": map[string]any{"plaintext": base64.StdEncoding.EncodeToString(plaintext)},
		})
	case "/v1/transit/rewrap/" + state.keyName:
		var req struct {
			Ciphertext string `json:"ciphertext"`
		}
		if err := json.NewDecoder(request.Body).Decode(&req); err != nil {
			http.Error(writer, `{"errors":["bad request"]}`, http.StatusBadRequest)
			return
		}
		plaintext, err := state.decrypt(req.Ciphertext)
		if err != nil {
			http.Error(writer, `{"errors":["rewrap failed"]}`, http.StatusBadRequest)
			return
		}
		ct, err := state.encryptWithVersion(state.latest, plaintext)
		if err != nil {
			http.Error(writer, `{"errors":["rewrap failed"]}`, http.StatusInternalServerError)
			return
		}
		_ = json.NewEncoder(writer).Encode(map[string]any{
			"data": map[string]any{"ciphertext": ct, "key_version": state.latest},
		})
	default:
		http.NotFound(writer, request)
	}
}

func (state *fakeVaultTransitServer) encryptWithVersion(version int, plaintext []byte) (string, error) {
	block, err := aes.NewCipher(state.keys[version])
	if err != nil {
		return "", err
	}
	aead, err := cipher.NewGCM(block)
	if err != nil {
		return "", err
	}
	nonce := make([]byte, aead.NonceSize())
	if _, err := rand.Read(nonce); err != nil {
		return "", err
	}
	sealed := aead.Seal(nonce, nonce, plaintext, nil)
	return "vault:v" + strconv.Itoa(version) + ":" + base64.StdEncoding.EncodeToString(sealed), nil
}

func (state *fakeVaultTransitServer) decrypt(ciphertext string) ([]byte, error) {
	version, err := parseVaultCiphertextVersion(ciphertext)
	if err != nil {
		return nil, err
	}
	key, ok := state.keys[version]
	if !ok {
		return nil, errors.New("unknown version")
	}
	parts := strings.SplitN(ciphertext, ":", 3)
	raw, err := base64.StdEncoding.DecodeString(parts[2])
	if err != nil {
		return nil, err
	}
	block, err := aes.NewCipher(key)
	if err != nil {
		return nil, err
	}
	aead, err := cipher.NewGCM(block)
	if err != nil {
		return nil, err
	}
	if len(raw) <= aead.NonceSize() {
		return nil, errors.New("short ciphertext")
	}
	return aead.Open(nil, raw[:aead.NonceSize()], raw[aead.NonceSize():], nil)
}

func TestVaultTransitKeyWrapperEncryptRotateRewrapAndFailClosed(t *testing.T) {
	state, server := newFakeVaultTransitServer(t, "test-vault-token", "praxis-secret-root")
	wrapper, err := NewVaultTransitKeyWrapper(VaultTransitConfig{
		Address:           server.URL,
		Token:             "test-vault-token",
		MountPath:         "transit",
		KeyName:           "praxis-secret-root",
		AllowLoopbackHTTP: true,
	})
	if err != nil {
		t.Fatal(err)
	}
	if formatted := fmt.Sprintf("%v %#v", wrapper, wrapper); formatted != "[REDACTED] [REDACTED]" {
		t.Fatalf("Vault wrapper leaked formatting: %q", formatted)
	}
	if err := wrapper.Health(t.Context()); err != nil {
		t.Fatalf("health check failed: %v", err)
	}

	protector, err := NewEnvelopeProtector(wrapper)
	if err != nil {
		t.Fatal(err)
	}
	binding := handlers.ProtectionBinding{TenantID: "tenant-a", SecretID: "secret-a", Version: 1}
	value, err := domain.NewSecretValue([]byte("vault-protected-credential-v1"))
	if err != nil {
		t.Fatal(err)
	}
	defer value.Destroy()

	envV1, err := protector.Seal(t.Context(), binding, value)
	if err != nil {
		t.Fatal(err)
	}
	if envV1.KeyVersion != "vault:v1" || !strings.HasPrefix(string(envV1.EncryptedDataKey), "vault:v1:") {
		t.Fatalf("unexpected v1 envelope key metadata: version=%q prefix=%q", envV1.KeyVersion, string(envV1.EncryptedDataKey))
	}
	if bytes.Contains(envV1.Ciphertext, []byte("vault-protected-credential-v1")) {
		t.Fatal("plaintext leaked into ciphertext")
	}
	openedV1, err := protector.Open(t.Context(), binding, envV1)
	if err != nil || string(openedV1.Bytes()) != "vault-protected-credential-v1" {
		t.Fatalf("open v1 failed: err=%v", err)
	}
	openedV1.Destroy()

	// Wrong context fails closed (associated_data + payload AAD binding).
	wrongBinding := binding
	wrongBinding.TenantID = "tenant-b"
	if _, err := protector.Open(t.Context(), wrongBinding, envV1); !errors.Is(err, ErrProtection) {
		t.Fatalf("cross-tenant decrypt accepted: %v", err)
	}

	// Rotate key to v2: v1 decrypt still works, new seal uses v2, rewrap upgrades v1 -> v2.
	if newVer := state.rotate(t); newVer != 2 {
		t.Fatalf("unexpected rotated version %d", newVer)
	}
	openedAfterRotate, err := protector.Open(t.Context(), binding, envV1)
	if err != nil || string(openedAfterRotate.Bytes()) != "vault-protected-credential-v1" {
		t.Fatalf("open v1 after rotation failed: err=%v", err)
	}
	openedAfterRotate.Destroy()

	bindingV2 := handlers.ProtectionBinding{TenantID: "tenant-a", SecretID: "secret-b", Version: 1}
	envV2, err := protector.Seal(t.Context(), bindingV2, value)
	if err != nil {
		t.Fatal(err)
	}
	if envV2.KeyVersion != "vault:v2" || !strings.HasPrefix(string(envV2.EncryptedDataKey), "vault:v2:") {
		t.Fatalf("new seal did not use v2: version=%q", envV2.KeyVersion)
	}

	rewrapped, err := protector.Rewrap(t.Context(), binding, envV1)
	if err != nil {
		t.Fatal(err)
	}
	if rewrapped.KeyVersion != "vault:v2" || !strings.HasPrefix(string(rewrapped.EncryptedDataKey), "vault:v2:") {
		t.Fatalf("rewrap did not upgrade to v2: version=%q", rewrapped.KeyVersion)
	}
	openedRewrapped, err := protector.Open(t.Context(), binding, rewrapped)
	if err != nil || string(openedRewrapped.Bytes()) != "vault-protected-credential-v1" {
		t.Fatalf("open rewrapped failed: err=%v", err)
	}
	openedRewrapped.Destroy()

	// Sealed / unavailable Vault fails closed.
	state.mu.Lock()
	state.sealed = true
	state.mu.Unlock()
	if err := wrapper.Health(t.Context()); !errors.Is(err, ErrProtection) {
		t.Fatalf("sealed Vault health did not fail closed: %v", err)
	}
	if _, err := protector.Seal(t.Context(), binding, value); !errors.Is(err, ErrProtection) {
		t.Fatalf("seal succeeded while Vault sealed: %v", err)
	}
	if _, err := protector.Open(t.Context(), binding, rewrapped); !errors.Is(err, ErrProtection) {
		t.Fatalf("open succeeded while Vault sealed: %v", err)
	}
}

func TestVaultTransitConfigValidation(t *testing.T) {
	if _, err := NewVaultTransitKeyWrapper(VaultTransitConfig{
		Address:           "http://127.0.0.1:8200",
		Token:             "tok",
		KeyName:           "praxis-secret-root",
		AllowLoopbackHTTP: false,
	}); err == nil {
		t.Fatal("accepted HTTP address without AllowLoopbackHTTP")
	}
	if _, err := NewVaultTransitKeyWrapper(VaultTransitConfig{
		Address:           "http://vault.example.com:8200",
		Token:             "tok",
		KeyName:           "praxis-secret-root",
		AllowLoopbackHTTP: true,
	}); err == nil {
		t.Fatal("accepted non-loopback HTTP address")
	}
	if _, err := NewVaultTransitKeyWrapper(VaultTransitConfig{
		Address: "https://vault.example.com:8200",
		Token:   "tok",
		KeyName: "../bad",
	}); err == nil {
		t.Fatal("accepted path-traversal key name")
	}
	if _, err := NewVaultTransitKeyWrapper(VaultTransitConfig{
		Address:   "https://vault.example.com:8200",
		Token:     "tok",
		MountPath: "transit/../sys",
		KeyName:   "praxis-secret-root",
	}); err == nil {
		t.Fatal("accepted path-traversal mount path")
	}
}

func TestLiveVaultTransitPostgresIntegration(t *testing.T) {
	vaultAddr := strings.TrimSpace(os.Getenv("PRAXIS_SECRET_TEST_VAULT_ADDR"))
	vaultTokenFile := strings.TrimSpace(os.Getenv("PRAXIS_SECRET_TEST_VAULT_TOKEN_FILE"))
	vaultKey := strings.TrimSpace(os.Getenv("PRAXIS_SECRET_TEST_VAULT_KEY"))
	pgDSN := strings.TrimSpace(os.Getenv("PRAXIS_SECRET_TEST_VAULT_PG_DSN"))
	if vaultAddr == "" || vaultTokenFile == "" || vaultKey == "" || pgDSN == "" {
		t.Skip("live Vault Transit + Postgres test requires explicit test environment")
	}
	tokenBytes, err := os.ReadFile(vaultTokenFile)
	if err != nil {
		t.Fatalf("read test vault token file: %v", err)
	}
	defer erase(tokenBytes)
	vaultToken := strings.TrimSpace(string(tokenBytes))

	wrapper, err := NewVaultTransitKeyWrapper(VaultTransitConfig{
		Address:           vaultAddr,
		Token:             vaultToken,
		MountPath:         "transit",
		KeyName:           vaultKey,
		AllowLoopbackHTTP: true,
	})
	if err != nil {
		t.Fatalf("create VaultTransitKeyWrapper: %v", err)
	}
	if err := wrapper.Health(t.Context()); err != nil {
		t.Fatalf("Vault health check failed: %v", err)
	}

	host, err := databasehost.Open(t.Context(), databasehost.Config{
		Driver: "postgres",
		DSN:    pgDSN,
		Schema: "public",
	})
	if err != nil {
		t.Fatalf("open postgres: %v", err)
	}
	defer host.Close()

	migrations, err := databasehost.NewMigrationCoordinator(host)
	if err != nil {
		t.Fatal(err)
	}
	valueStore, err := NewEncryptedDatabaseStore(host.Database(), host.Profile(), host.Renderer())
	if err != nil {
		t.Fatal(err)
	}
	if err := valueStore.Prepare(t.Context(), migrations); err != nil {
		t.Fatal(err)
	}
	repository, err := NewSQLRepository(host.Database(), host.Profile(), host.Renderer(), valueStore)
	if err != nil {
		t.Fatal(err)
	}
	if err := repository.Prepare(t.Context(), migrations); err != nil {
		t.Fatal(err)
	}
	protector, err := NewEnvelopeProtector(wrapper)
	if err != nil {
		t.Fatal(err)
	}
	fingerprinter, err := NewHMACFingerprinter(bytes.Repeat([]byte{7}, 32))
	if err != nil {
		t.Fatal(err)
	}
	app := &vaultTestApplication{
		repository:    repository,
		protector:     protector,
		fingerprinter: fingerprinter,
		ids:           &testIDs{},
		clock:         testClock{now: time.Date(2026, 12, 8, 16, 0, 0, 0, time.UTC)},
	}

	owner := testHuman("tenant-default", "user-a", domain.CapabilityManageOwn)
	secretPlaintext := "svc-cred-vault-transit-e1-022-secret"
	created := createSecret(t, app, owner, "vault-e1-022-v1", secretPlaintext)
	if created.KeyVersion != "vault:v1" {
		t.Fatalf("expected vault:v1 key version, got %q", created.KeyVersion)
	}

	var storedKeyVersion string
	var storedCiphertext, storedNonce, storedEncryptedDEK []byte
	if err := host.Database().QueryRowContext(
		t.Context(),
		`SELECT key_version, ciphertext, nonce, encrypted_data_key FROM praxis_secret_encrypted_values WHERE tenant_id = $1 AND secret_id = $2 AND secret_version = $3`,
		created.TenantID, created.SecretID, created.Version,
	).Scan(&storedKeyVersion, &storedCiphertext, &storedNonce, &storedEncryptedDEK); err != nil {
		t.Fatalf("query stored encrypted value: %v", err)
	}
	if storedKeyVersion != "vault:v1" || !strings.HasPrefix(string(storedEncryptedDEK), "vault:v1:") {
		t.Fatalf("PG did not store vault:v1 wrapped DEK: key_version=%q", storedKeyVersion)
	}
	if bytes.Contains(storedCiphertext, []byte(secretPlaintext)) || bytes.Contains(storedEncryptedDEK, []byte(secretPlaintext)) {
		t.Fatal("plaintext secret appeared in PostgreSQL storage")
	}

	// Verify use-grant decrypts v1 secret cleanly.
	grantV1, _, err := app.IssueUseGrant(t.Context(), handlers.IssueUseGrantCommand{
		Principal: owner, SecretID: created.SecretID,
		RouteKey: "route-vault", RouteRevision: "rev-1",
		ConnectionKey: "conn-vault", ConnectionRevision: "conn-rev-1",
		Purpose: domain.NativeModelPurpose, TTL: time.Hour, IdempotencyKey: "vault-grant-v1",
	})
	if err != nil {
		t.Fatal(err)
	}
	assertUseValue(t, app, grantV1, secretPlaintext)

	// Rotate Vault Transit key from v1 -> v2 via Vault HTTP API.
	rotateReq, err := http.NewRequestWithContext(t.Context(), http.MethodPost, strings.TrimRight(vaultAddr, "/")+"/v1/transit/keys/"+vaultKey+"/rotate", nil)
	if err != nil {
		t.Fatal(err)
	}
	rotateReq.Header.Set("X-Vault-Token", vaultToken)
	rotateResp, err := http.DefaultClient.Do(rotateReq)
	if err != nil {
		t.Fatalf("rotate vault key: %v", err)
	}
	rotateResp.Body.Close()
	if rotateResp.StatusCode != http.StatusNoContent && rotateResp.StatusCode != http.StatusOK {
		t.Fatalf("unexpected rotate status: %d", rotateResp.StatusCode)
	}

	// Verify decrypting v1 secret STILL works after key rotation!
	assertUseValue(t, app, grantV1, secretPlaintext)

	// Verify encrypting a new secret uses vault:v2:...
	secret2Plaintext := "svc-cred-vault-transit-e1-022-v2-secret"
	createdV2 := createOwnedSecret(t, app, testHuman("tenant-default", "user-admin", domain.CapabilityManageTenant), domain.Owner{Type: domain.OwnerTenant}, "vault-e1-022-v2", secret2Plaintext)
	if createdV2.KeyVersion != "vault:v2" {
		t.Fatalf("expected vault:v2 after rotation, got %q", createdV2.KeyVersion)
	}
	var storedV2KeyVersion string
	var storedV2DEK []byte
	if err := host.Database().QueryRowContext(
		t.Context(),
		`SELECT key_version, encrypted_data_key FROM praxis_secret_encrypted_values WHERE tenant_id = $1 AND secret_id = $2 AND secret_version = $3`,
		createdV2.TenantID, createdV2.SecretID, createdV2.Version,
	).Scan(&storedV2KeyVersion, &storedV2DEK); err != nil {
		t.Fatalf("query stored v2 encrypted value: %v", err)
	}
	if storedV2KeyVersion != "vault:v2" || !strings.HasPrefix(string(storedV2DEK), "vault:v2:") {
		t.Fatalf("PG did not store vault:v2 wrapped DEK: key_version=%q", storedV2KeyVersion)
	}

	// Verify rewrap upgrades v1 envelope -> v2 and still opens to identical plaintext.
	bindingV1 := handlers.ProtectionBinding{TenantID: created.TenantID, SecretID: created.SecretID, Version: created.Version}
	envFromPG := domain.Envelope{
		Ciphertext:       storedCiphertext,
		Nonce:            storedNonce,
		EncryptedDataKey: storedEncryptedDEK,
		KeyVersion:       storedKeyVersion,
	}
	rewrapped, err := protector.Rewrap(t.Context(), bindingV1, envFromPG)
	if err != nil {
		t.Fatalf("rewrap v1 -> v2 failed: %v", err)
	}
	if rewrapped.KeyVersion != "vault:v2" || !strings.HasPrefix(string(rewrapped.EncryptedDataKey), "vault:v2:") {
		t.Fatalf("rewrap did not upgrade to vault:v2: key_version=%q", rewrapped.KeyVersion)
	}
	openedRewrapped, err := protector.Open(t.Context(), bindingV1, rewrapped)
	if err != nil || string(openedRewrapped.Bytes()) != secretPlaintext {
		t.Fatalf("open rewrapped v2 envelope failed: err=%v", err)
	}
	openedRewrapped.Destroy()

	// Verify storing a service credential secret in praxis-secret encrypted under Vault Transit v2
	// while praxis-identity holds only public workload key metadata/key_id.
	svcSecretValue := newTestSecretValue(t, "ephemeral-downstream-service-credential-material")
	defer svcSecretValue.Destroy()
	svcMeta, svcReplay, err := app.Create(t.Context(), handlers.CreateCommand{
		Principal:      testHuman("tenant-default", "user-admin", domain.CapabilityManageTenant),
		Owner:          domain.Owner{Type: domain.OwnerTenant},
		Name:           "Service Account External Credential (praxis-monitoring)",
		Kind:           "service_credential",
		Value:          svcSecretValue,
		IdempotencyKey: "vault-e1-022-service-credential",
	})
	if err != nil || svcReplay || svcMeta.KeyVersion != "vault:v2" {
		t.Fatalf("service credential create failed: meta=%+v replay=%t err=%v", svcMeta, svcReplay, err)
	}
	var svcKeyVer string
	var svcDEK, svcCT []byte
	if err := host.Database().QueryRowContext(
		t.Context(),
		`SELECT key_version, encrypted_data_key, ciphertext FROM praxis_secret_encrypted_values WHERE tenant_id = $1 AND secret_id = $2 AND secret_version = $3`,
		svcMeta.TenantID, svcMeta.SecretID, svcMeta.Version,
	).Scan(&svcKeyVer, &svcDEK, &svcCT); err != nil {
		t.Fatalf("query stored service credential: %v", err)
	}
	if svcKeyVer != "vault:v2" || !strings.HasPrefix(string(svcDEK), "vault:v2:") ||
		bytes.Contains(svcCT, []byte("ephemeral-downstream-service-credential-material")) {
		t.Fatalf("service credential was not Vault Transit encrypted in PG: key_version=%q", svcKeyVer)
	}
	t.Logf("verified Vault Transit v1=%s -> rotate -> v2=%s -> rewrap=%s -> service_credential=%s (zero plaintext in PG)",
		storedKeyVersion, storedV2KeyVersion, rewrapped.KeyVersion, svcKeyVer)
}

func TestLiveVaultTransitFailClosed(t *testing.T) {
	vaultAddr := strings.TrimSpace(os.Getenv("PRAXIS_SECRET_TEST_VAULT_CLOSED_ADDR"))
	vaultKey := strings.TrimSpace(os.Getenv("PRAXIS_SECRET_TEST_VAULT_KEY"))
	if vaultAddr == "" || vaultKey == "" {
		t.Skip("live Vault fail-closed test requires PRAXIS_SECRET_TEST_VAULT_CLOSED_ADDR")
	}
	wrapper, err := NewVaultTransitKeyWrapper(VaultTransitConfig{
		Address:           vaultAddr,
		Token:             "ephemeral-closed-check",
		MountPath:         "transit",
		KeyName:           vaultKey,
		AllowLoopbackHTTP: true,
		Timeout:           2 * time.Second,
	})
	if err != nil {
		t.Fatal(err)
	}
	protector, err := NewEnvelopeProtector(wrapper)
	if err != nil {
		t.Fatal(err)
	}
	if err := wrapper.Health(t.Context()); !errors.Is(err, ErrProtection) {
		t.Fatalf("stopped Vault health check did not fail closed: %v", err)
	}
	value, _ := domain.NewSecretValue([]byte("must-fail-closed"))
	defer value.Destroy()
	binding := handlers.ProtectionBinding{TenantID: "tenant-default", SecretID: "sec-closed", Version: 1}
	if _, err := protector.Seal(t.Context(), binding, value); !errors.Is(err, ErrProtection) {
		t.Fatalf("seal did not fail closed when Vault stopped: %v", err)
	}
	fakeEnv := domain.Envelope{
		Ciphertext:       []byte("ciphertext"),
		Nonce:            make([]byte, 12),
		EncryptedDataKey: []byte("vault:v1:dGVzdA=="),
		KeyVersion:       "vault:v1",
	}
	if _, err := protector.Open(t.Context(), binding, fakeEnv); !errors.Is(err, ErrProtection) {
		t.Fatalf("open did not fail closed when Vault stopped: %v", err)
	}
}
