package secretvault

import (
	"bytes"
	"context"
	"crypto/rand"
	"crypto/tls"
	"encoding/base64"
	"encoding/json"
	"errors"
	"io"
	"net"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"
	"time"
)

const (
	defaultVaultTransitMount   = "transit"
	defaultVaultRequestTimeout = 10 * time.Second
	maxVaultRequestTimeout     = 30 * time.Second
	maxVaultResponseBytes      = 32 << 10
	vaultCiphertextPrefix      = "vault:v"
)

var (
	vaultKeyNamePattern   = regexp.MustCompile(`^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$`)
	vaultMountPathPattern = regexp.MustCompile(`^[A-Za-z0-9][A-Za-z0-9._/-]{0,127}$`)
)

type VaultTransitConfig struct {
	Address           string
	Token             string
	MountPath         string
	KeyName           string
	Namespace         string
	AllowLoopbackHTTP bool
	Timeout           time.Duration
	HTTPClient        *http.Client
}

type VaultTransitKeyWrapper struct {
	endpoint  *url.URL
	token     string
	mountPath string
	keyName   string
	namespace string
	client    *http.Client
}

func (wrapper *VaultTransitKeyWrapper) String() string   { return "[REDACTED]" }
func (wrapper *VaultTransitKeyWrapper) GoString() string { return "[REDACTED]" }

func NewVaultTransitKeyWrapper(config VaultTransitConfig) (*VaultTransitKeyWrapper, error) {
	endpoint, err := validateVaultEndpoint(config.Address, config.AllowLoopbackHTTP)
	if err != nil {
		return nil, err
	}
	token := strings.TrimSpace(config.Token)
	if token == "" || strings.ContainsAny(token, "\r\n") {
		return nil, errors.New("Vault Transit token is invalid")
	}
	mountPath := strings.Trim(strings.TrimSpace(config.MountPath), "/")
	if mountPath == "" {
		mountPath = defaultVaultTransitMount
	}
	if !vaultMountPathPattern.MatchString(mountPath) || strings.Contains(mountPath, "..") || strings.Contains(mountPath, "//") {
		return nil, errors.New("Vault Transit mount path is invalid")
	}
	keyName := strings.TrimSpace(config.KeyName)
	if !vaultKeyNamePattern.MatchString(keyName) {
		return nil, errors.New("Vault Transit key name is invalid")
	}
	namespace := strings.TrimSpace(config.Namespace)
	if strings.ContainsAny(namespace, "\r\n") {
		return nil, errors.New("Vault Transit namespace is invalid")
	}
	timeout := config.Timeout
	if timeout <= 0 {
		timeout = defaultVaultRequestTimeout
	}
	if timeout > maxVaultRequestTimeout {
		timeout = maxVaultRequestTimeout
	}
	client := config.HTTPClient
	if client == nil {
		transport := &http.Transport{
			Proxy:                 nil,
			DialContext:           (&net.Dialer{Timeout: 5 * time.Second, KeepAlive: 30 * time.Second}).DialContext,
			ForceAttemptHTTP2:     true,
			MaxIdleConns:          16,
			IdleConnTimeout:       60 * time.Second,
			TLSHandshakeTimeout:   5 * time.Second,
			ResponseHeaderTimeout: timeout,
			TLSClientConfig:       &tls.Config{MinVersion: tls.VersionTLS12},
		}
		client = &http.Client{
			Timeout:   timeout,
			Transport: transport,
			CheckRedirect: func(*http.Request, []*http.Request) error {
				return errors.New("Vault redirects are forbidden")
			},
		}
	}
	return &VaultTransitKeyWrapper{
		endpoint:  endpoint,
		token:     token,
		mountPath: mountPath,
		keyName:   keyName,
		namespace: namespace,
		client:    client,
	}, nil
}

func (wrapper *VaultTransitKeyWrapper) GenerateDataKey(ctx context.Context, keyContext KeyContext) (DataKey, error) {
	if wrapper == nil || wrapper.client == nil || ctx == nil || validateKeyContext(keyContext) != nil {
		return DataKey{}, ErrProtection
	}
	plaintext := make([]byte, dataKeyBytes)
	if _, err := rand.Read(plaintext); err != nil {
		return DataKey{}, ErrProtection
	}
	encodedPlaintext := base64.StdEncoding.EncodeToString(plaintext)
	payload := struct {
		Plaintext string `json:"plaintext"`
	}{
		Plaintext: encodedPlaintext,
	}
	var response struct {
		Data struct {
			Ciphertext string `json:"ciphertext"`
			KeyVersion int    `json:"key_version"`
		} `json:"data"`
	}
	path := "/v1/" + wrapper.mountPath + "/encrypt/" + wrapper.keyName
	if err := wrapper.postJSON(ctx, path, payload, &response); err != nil {
		erase(plaintext)
		return DataKey{}, ErrProtection
	}
	version, err := parseVaultCiphertextVersion(response.Data.Ciphertext)
	if err != nil || len(response.Data.Ciphertext) > maxEncryptedDataKeyLen ||
		(response.Data.KeyVersion != 0 && response.Data.KeyVersion != version) {
		erase(plaintext)
		return DataKey{}, ErrProtection
	}
	return DataKey{
		Plaintext:  plaintext,
		Ciphertext: []byte(response.Data.Ciphertext),
		KeyVersion: formatVaultKeyVersion(version),
	}, nil
}

func (wrapper *VaultTransitKeyWrapper) DecryptDataKey(
	ctx context.Context,
	keyContext KeyContext,
	keyVersion string,
	encrypted []byte,
) ([]byte, error) {
	if wrapper == nil || wrapper.client == nil || ctx == nil || validateKeyContext(keyContext) != nil ||
		!keyContextIdentifierPattern.MatchString(keyVersion) || len(encrypted) == 0 || len(encrypted) > maxEncryptedDataKeyLen {
		return nil, ErrProtection
	}
	ciphertext := string(encrypted)
	version, err := parseVaultCiphertextVersion(ciphertext)
	if err != nil || formatVaultKeyVersion(version) != keyVersion {
		return nil, ErrProtection
	}
	payload := struct {
		Ciphertext string `json:"ciphertext"`
	}{
		Ciphertext: ciphertext,
	}
	var response struct {
		Data struct {
			Plaintext string `json:"plaintext"`
		} `json:"data"`
	}
	path := "/v1/" + wrapper.mountPath + "/decrypt/" + wrapper.keyName
	if err := wrapper.postJSON(ctx, path, payload, &response); err != nil {
		return nil, ErrProtection
	}
	decoded, err := base64.StdEncoding.DecodeString(response.Data.Plaintext)
	if err != nil || len(decoded) != dataKeyBytes {
		erase(decoded)
		return nil, ErrProtection
	}
	return decoded, nil
}

func (wrapper *VaultTransitKeyWrapper) RewrapDataKey(
	ctx context.Context,
	keyContext KeyContext,
	encrypted []byte,
) ([]byte, string, error) {
	if wrapper == nil || wrapper.client == nil || ctx == nil || validateKeyContext(keyContext) != nil ||
		len(encrypted) == 0 || len(encrypted) > maxEncryptedDataKeyLen {
		return nil, "", ErrProtection
	}
	ciphertext := string(encrypted)
	if _, err := parseVaultCiphertextVersion(ciphertext); err != nil {
		return nil, "", ErrProtection
	}
	payload := struct {
		Ciphertext string `json:"ciphertext"`
	}{
		Ciphertext: ciphertext,
	}
	var response struct {
		Data struct {
			Ciphertext string `json:"ciphertext"`
			KeyVersion int    `json:"key_version"`
		} `json:"data"`
	}
	path := "/v1/" + wrapper.mountPath + "/rewrap/" + wrapper.keyName
	if err := wrapper.postJSON(ctx, path, payload, &response); err != nil {
		return nil, "", ErrProtection
	}
	version, err := parseVaultCiphertextVersion(response.Data.Ciphertext)
	if err != nil || len(response.Data.Ciphertext) > maxEncryptedDataKeyLen ||
		(response.Data.KeyVersion != 0 && response.Data.KeyVersion != version) {
		return nil, "", ErrProtection
	}
	return []byte(response.Data.Ciphertext), formatVaultKeyVersion(version), nil
}

func (wrapper *VaultTransitKeyWrapper) Health(ctx context.Context) error {
	if wrapper == nil || wrapper.client == nil || ctx == nil {
		return ErrProtection
	}
	requestURL := wrapper.resolvePath("/v1/sys/health")
	request, err := http.NewRequestWithContext(ctx, http.MethodGet, requestURL, nil)
	if err != nil {
		return ErrProtection
	}
	wrapper.applyHeaders(request, false)
	response, err := wrapper.client.Do(request)
	if err != nil {
		return ErrProtection
	}
	defer response.Body.Close()
	body, err := io.ReadAll(io.LimitReader(response.Body, maxVaultResponseBytes+1))
	if err != nil || len(body) > maxVaultResponseBytes {
		return ErrProtection
	}
	if response.StatusCode != http.StatusOK && response.StatusCode != http.StatusTooManyRequests {
		return ErrProtection
	}
	var status struct {
		Initialized bool `json:"initialized"`
		Sealed      bool `json:"sealed"`
	}
	if err := json.Unmarshal(body, &status); err != nil || !status.Initialized || status.Sealed {
		return ErrProtection
	}
	return nil
}

func (wrapper *VaultTransitKeyWrapper) postJSON(ctx context.Context, path string, input any, output any) error {
	encoded, err := json.Marshal(input)
	if err != nil {
		return ErrProtection
	}
	defer erase(encoded)
	request, err := http.NewRequestWithContext(ctx, http.MethodPost, wrapper.resolvePath(path), bytes.NewReader(encoded))
	if err != nil {
		return ErrProtection
	}
	wrapper.applyHeaders(request, true)
	response, err := wrapper.client.Do(request)
	if err != nil {
		return ErrProtection
	}
	defer response.Body.Close()
	body, err := io.ReadAll(io.LimitReader(response.Body, maxVaultResponseBytes+1))
	defer erase(body)
	if err != nil || len(body) > maxVaultResponseBytes || response.StatusCode != http.StatusOK {
		return ErrProtection
	}
	if err := json.Unmarshal(body, output); err != nil {
		return ErrProtection
	}
	return nil
}

func (wrapper *VaultTransitKeyWrapper) applyHeaders(request *http.Request, hasBody bool) {
	request.Header.Set("X-Vault-Token", wrapper.token)
	request.Header.Set("Accept", "application/json")
	if hasBody {
		request.Header.Set("Content-Type", "application/json")
	}
	if wrapper.namespace != "" {
		request.Header.Set("X-Vault-Namespace", wrapper.namespace)
	}
}

func (wrapper *VaultTransitKeyWrapper) resolvePath(path string) string {
	resolved := *wrapper.endpoint
	resolved.Path = strings.TrimRight(resolved.Path, "/") + path
	resolved.RawQuery = ""
	resolved.Fragment = ""
	return resolved.String()
}

func validateVaultEndpoint(raw string, allowLoopbackHTTP bool) (*url.URL, error) {
	raw = strings.TrimSpace(raw)
	parsed, err := url.Parse(raw)
	if err != nil || parsed.Host == "" || parsed.User != nil || parsed.RawQuery != "" || parsed.Fragment != "" {
		return nil, errors.New("Vault Transit address is invalid")
	}
	switch strings.ToLower(parsed.Scheme) {
	case "https":
		return parsed, nil
	case "http":
		if !allowLoopbackHTTP || !isVaultLoopbackHost(parsed.Hostname()) {
			return nil, errors.New("Vault Transit requires HTTPS outside development loopback")
		}
		return parsed, nil
	default:
		return nil, errors.New("Vault Transit scheme is invalid")
	}
}

func isVaultLoopbackHost(host string) bool {
	host = strings.TrimSpace(strings.ToLower(host))
	if host == "localhost" {
		return true
	}
	ip := net.ParseIP(host)
	return ip != nil && ip.IsLoopback()
}

func parseVaultCiphertextVersion(ciphertext string) (int, error) {
	if !strings.HasPrefix(ciphertext, vaultCiphertextPrefix) {
		return 0, ErrProtection
	}
	rest := strings.TrimPrefix(ciphertext, vaultCiphertextPrefix)
	versionPart, payloadPart, found := strings.Cut(rest, ":")
	if !found || versionPart == "" || payloadPart == "" || strings.ContainsAny(payloadPart, " \t\r\n") {
		return 0, ErrProtection
	}
	version, err := strconv.Atoi(versionPart)
	if err != nil || version < 1 || strconv.Itoa(version) != versionPart {
		return 0, ErrProtection
	}
	return version, nil
}

func formatVaultKeyVersion(version int) string {
	return "vault:v" + strconv.Itoa(version)
}
