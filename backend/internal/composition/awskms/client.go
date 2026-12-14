package awskms

import (
	"context"
	"crypto/tls"
	"encoding/json"
	"errors"
	"net"
	"net/http"
	"path/filepath"
	"regexp"
	"strings"
	"time"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/aws/retry"
	"github.com/aws/aws-sdk-go-v2/credentials/stscreds"
	"github.com/aws/aws-sdk-go-v2/service/kms"
	"github.com/aws/aws-sdk-go-v2/service/sts"
	"github.com/domainry/praxis-secret/internal/composition/awsidentity"
)

var (
	regionPattern  = regexp.MustCompile(`^[a-z]{2}(-gov)?-[a-z]+-[0-9]$`)
	roleARNPattern = regexp.MustCompile(`^arn:(aws|aws-cn|aws-us-gov):iam::([0-9]{12}):role/[A-Za-z0-9+=,.@_/-]{1,512}$`)
	keyARNPattern  = regexp.MustCompile(`^arn:(aws|aws-cn|aws-us-gov):kms:([a-z0-9-]{1,32}):([0-9]{12}):key/[0-9a-fA-F-]{36}$`)
)

type WebIdentityConfig struct {
	Region    string
	RoleARN   string
	TokenFile string
	KeyARNs   []string
}

func NewWebIdentityClient(ctx context.Context, configuration WebIdentityConfig) (*kms.Client, error) {
	if err := ctx.Err(); err != nil {
		return nil, err
	}
	validated, err := validate(configuration)
	if err != nil {
		return nil, err
	}
	token := awsidentity.TokenFile{Path: validated.TokenFile}
	content, err := token.GetIdentityToken()
	if err != nil {
		return nil, err
	}
	erase(content)
	transport := &http.Transport{
		Proxy:                 nil,
		DialContext:           (&net.Dialer{Timeout: 5 * time.Second, KeepAlive: 30 * time.Second}).DialContext,
		ForceAttemptHTTP2:     true,
		MaxIdleConns:          16,
		MaxIdleConnsPerHost:   8,
		IdleConnTimeout:       90 * time.Second,
		TLSHandshakeTimeout:   5 * time.Second,
		ResponseHeaderTimeout: 15 * time.Second,
		ExpectContinueTimeout: time.Second,
		TLSClientConfig:       &tls.Config{MinVersion: tls.VersionTLS12},
	}
	httpClient := &http.Client{
		Transport: transport,
		Timeout:   20 * time.Second,
		CheckRedirect: func(*http.Request, []*http.Request) error {
			return errors.New("AWS redirect is not allowed")
		},
	}
	baseConfiguration := aws.Config{
		Region:      validated.Region,
		Credentials: aws.AnonymousCredentials{},
		HTTPClient:  httpClient,
		AppID:       "praxis-secret",
		Retryer: func() aws.Retryer {
			return retry.NewStandard(func(options *retry.StandardOptions) {
				options.MaxAttempts = 3
			})
		},
	}
	stsEndpoint, kmsEndpoint := endpoints(validated.partition, validated.Region)
	stsClient := sts.NewFromConfig(baseConfiguration, func(options *sts.Options) {
		options.BaseEndpoint = aws.String(stsEndpoint)
		options.RetryMaxAttempts = 3
	})
	policy, err := sessionPolicy(validated.KeyARNs)
	if err != nil {
		return nil, err
	}
	credentials := stscreds.NewWebIdentityRoleProvider(
		stsClient,
		validated.RoleARN,
		token,
		func(options *stscreds.WebIdentityRoleOptions) {
			options.RoleSessionName = "praxis-secret"
			options.Duration = time.Hour
			options.Policy = aws.String(policy)
		},
	)
	baseConfiguration.Credentials = aws.NewCredentialsCache(credentials)
	return kms.NewFromConfig(baseConfiguration, func(options *kms.Options) {
		options.BaseEndpoint = aws.String(kmsEndpoint)
		options.RetryMaxAttempts = 3
	}), nil
}

type validatedConfig struct {
	WebIdentityConfig
	partition string
}

func validate(configuration WebIdentityConfig) (validatedConfig, error) {
	configuration.Region = strings.TrimSpace(configuration.Region)
	configuration.RoleARN = strings.TrimSpace(configuration.RoleARN)
	configuration.TokenFile = strings.TrimSpace(configuration.TokenFile)
	roleMatch := roleARNPattern.FindStringSubmatch(configuration.RoleARN)
	if !regionPattern.MatchString(configuration.Region) || roleMatch == nil || !filepath.IsAbs(configuration.TokenFile) ||
		configuration.TokenFile != filepath.Clean(configuration.TokenFile) || strings.ContainsAny(configuration.TokenFile, "\x00\r\n") ||
		len(configuration.TokenFile) > 4096 || len(configuration.KeyARNs) == 0 || len(configuration.KeyARNs) > 8 {
		return validatedConfig{}, errors.New("AWS KMS web identity configuration is invalid")
	}
	partition := roleMatch[1]
	seen := make(map[string]struct{}, len(configuration.KeyARNs))
	keyARNs := make([]string, 0, len(configuration.KeyARNs))
	for _, value := range configuration.KeyARNs {
		rawValue := value
		value = strings.TrimSpace(rawValue)
		match := keyARNPattern.FindStringSubmatch(value)
		if rawValue != value || match == nil || match[1] != partition || match[2] != configuration.Region || match[3] != roleMatch[2] {
			return validatedConfig{}, errors.New("AWS KMS web identity configuration is invalid")
		}
		if _, duplicate := seen[value]; duplicate {
			return validatedConfig{}, errors.New("AWS KMS web identity configuration is invalid")
		}
		seen[value] = struct{}{}
		keyARNs = append(keyARNs, value)
	}
	configuration.KeyARNs = keyARNs
	return validatedConfig{WebIdentityConfig: configuration, partition: partition}, nil
}

func erase(value []byte) {
	for index := range value {
		value[index] = 0
	}
}

func endpoints(partition, region string) (string, string) {
	suffix := "amazonaws.com"
	if partition == "aws-cn" {
		suffix = "amazonaws.com.cn"
	}
	return "https://sts." + region + "." + suffix, "https://kms." + region + "." + suffix
}

func sessionPolicy(keyARNs []string) (string, error) {
	policy := struct {
		Version   string `json:"Version"`
		Statement []struct {
			Effect    string                    `json:"Effect"`
			Action    []string                  `json:"Action"`
			Resource  []string                  `json:"Resource"`
			Condition map[string]map[string]any `json:"Condition"`
		} `json:"Statement"`
	}{Version: "2012-10-17"}
	policy.Statement = append(policy.Statement, struct {
		Effect    string                    `json:"Effect"`
		Action    []string                  `json:"Action"`
		Resource  []string                  `json:"Resource"`
		Condition map[string]map[string]any `json:"Condition"`
	}{
		Effect:   "Allow",
		Action:   []string{"kms:Decrypt", "kms:GenerateDataKey"},
		Resource: append([]string(nil), keyARNs...),
		Condition: map[string]map[string]any{
			"StringEquals": {
				"kms:EncryptionContext:praxis_context_version": "secret-data-key-v1",
			},
			"Null": {
				"kms:EncryptionContext:praxis_tenant_digest":  "false",
				"kms:EncryptionContext:praxis_secret_digest":  "false",
				"kms:EncryptionContext:praxis_secret_version": "false",
				"kms:EncryptionContext:praxis_key_version":    "false",
			},
		},
	})
	content, err := json.Marshal(policy)
	if err != nil || len(content) > 2048 {
		return "", errors.New("AWS KMS session policy is invalid")
	}
	return string(content), nil
}
