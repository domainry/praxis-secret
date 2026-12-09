package main

import (
	"context"
	"crypto/hmac"
	"encoding/json"
	"errors"
	"io"
	"os"
	"path/filepath"
	"sort"
	"strings"

	"github.com/domainry/praxis-secret/internal/composition/awskms"
	"github.com/domainry/praxis-secret/internal/composition/keymaterial"
	bindings "github.com/domainry/praxis-secret/internal/runtimebindings/secretvault"
)

const (
	localKeyProvider  = "local"
	awsKMSKeyProvider = "aws_kms"
)

func keyEncryptionProvider(
	ctx context.Context,
	development bool,
	dataDirectory string,
	fingerprintKey []byte,
) (bindings.KeyEncryptionProvider, error) {
	provider := strings.TrimSpace(os.Getenv("PRAXIS_SECRET_KEY_PROVIDER"))
	if provider == "" && development {
		provider = localKeyProvider
	}
	switch provider {
	case localKeyProvider:
		if !development {
			return nil, errors.New("local key encryption provider is restricted to development")
		}
		envelopeKey, err := keymaterial.LoadOrCreate(
			environment("PRAXIS_SECRET_KEK_FILE", filepath.Join(dataDirectory, "envelope.key")),
			true,
		)
		if err != nil {
			return nil, err
		}
		defer erase(envelopeKey)
		if hmac.Equal(envelopeKey, fingerprintKey) {
			return nil, errors.New("envelope and idempotency keys must be different")
		}
		keyVersion := environment("PRAXIS_SECRET_KEK_VERSION", "local-kek-v1")
		return bindings.NewLocalKeyEncryptionProvider(keyVersion, map[string][]byte{keyVersion: envelopeKey})
	case awsKMSKeyProvider:
		activeVersion := strings.TrimSpace(os.Getenv("PRAXIS_SECRET_KMS_ACTIVE_KEY_VERSION"))
		keyARNs, err := decodeKeyARNs(os.Getenv("PRAXIS_SECRET_KMS_KEYS_JSON"))
		if err != nil {
			return nil, err
		}
		orderedARNs := make([]string, 0, len(keyARNs))
		versions := make([]string, 0, len(keyARNs))
		for version := range keyARNs {
			versions = append(versions, version)
		}
		sort.Strings(versions)
		for _, version := range versions {
			orderedARNs = append(orderedARNs, keyARNs[version])
		}
		client, err := awskms.NewWebIdentityClient(ctx, awskms.WebIdentityConfig{
			Region:    strings.TrimSpace(os.Getenv("PRAXIS_SECRET_AWS_REGION")),
			RoleARN:   strings.TrimSpace(os.Getenv("PRAXIS_SECRET_AWS_ROLE_ARN")),
			TokenFile: strings.TrimSpace(os.Getenv("PRAXIS_SECRET_AWS_WEB_IDENTITY_TOKEN_FILE")),
			KeyARNs:   orderedARNs,
		})
		if err != nil {
			return nil, err
		}
		return bindings.NewAWSKMSKeyEncryptionProvider(client, activeVersion, keyARNs)
	default:
		return nil, errors.New("production key encryption provider is required")
	}
}

func decodeKeyARNs(content string) (map[string]string, error) {
	if len(content) == 0 || len(content) > 16<<10 {
		return nil, errors.New("AWS KMS key mapping is invalid")
	}
	decoder := json.NewDecoder(strings.NewReader(content))
	opening, err := decoder.Token()
	if err != nil || opening != json.Delim('{') {
		return nil, errors.New("AWS KMS key mapping is invalid")
	}
	result := make(map[string]string)
	for decoder.More() {
		nameToken, err := decoder.Token()
		name, valid := nameToken.(string)
		if err != nil || !valid || name != strings.TrimSpace(name) || len(result) >= 8 {
			return nil, errors.New("AWS KMS key mapping is invalid")
		}
		if _, duplicate := result[name]; duplicate {
			return nil, errors.New("AWS KMS key mapping is invalid")
		}
		var keyARN string
		if err := decoder.Decode(&keyARN); err != nil {
			return nil, errors.New("AWS KMS key mapping is invalid")
		}
		if keyARN != strings.TrimSpace(keyARN) {
			return nil, errors.New("AWS KMS key mapping is invalid")
		}
		result[name] = keyARN
	}
	closing, err := decoder.Token()
	if err != nil || closing != json.Delim('}') || len(result) == 0 {
		return nil, errors.New("AWS KMS key mapping is invalid")
	}
	if token, err := decoder.Token(); err != io.EOF || token != nil {
		return nil, errors.New("AWS KMS key mapping is invalid")
	}
	return result, nil
}
