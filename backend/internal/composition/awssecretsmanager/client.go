package awssecretsmanager

import (
	"context"
	"crypto/tls"
	"encoding/json"
	"errors"
	"net"
	"net/http"
	"path/filepath"
	"regexp"
	"sort"
	"strings"
	"time"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/aws/retry"
	"github.com/aws/aws-sdk-go-v2/credentials/stscreds"
	"github.com/aws/aws-sdk-go-v2/service/secretsmanager"
	"github.com/aws/aws-sdk-go-v2/service/sts"
	ststypes "github.com/aws/aws-sdk-go-v2/service/sts/types"
	"github.com/domainry/praxis-secret/internal/composition/awsidentity"
	bindings "github.com/domainry/praxis-secret/internal/runtimebindings/secretvault"
)

const (
	maximumSessionPolicyBytes = 2048
	assumeRoleDuration        = 15 * time.Minute
)

var (
	regionPattern  = regexp.MustCompile(`^[a-z]{2}(-gov)?-[a-z]+-[0-9]$`)
	roleARNPattern = regexp.MustCompile(`^arn:(aws|aws-cn|aws-us-gov):iam::([0-9]{12}):role/[A-Za-z0-9+=,.@_/-]{1,512}$`)
	kmsARNPattern  = regexp.MustCompile(`^arn:(aws|aws-cn|aws-us-gov):kms:([a-z0-9-]{1,32}):([0-9]{12}):key/[0-9a-fA-F-]{36}$`)
	namePattern    = regexp.MustCompile(`^[A-Za-z0-9/_+=.@-]{1,512}$`)
)

type Config struct {
	Region           string
	BootstrapRoleARN string
	AccessRoleARN    string
	TokenFile        string
}

type Broker struct {
	configuration validatedConfig
	base          aws.Config
	sts           *sts.Client
}

type Authority struct {
	Partition string
	Region    string
	AccountID string
}

type validatedConfig struct {
	Config
	partition string
	accountID string
}

func NewBroker(configuration Config) (*Broker, error) {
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
	httpClient := &http.Client{
		Transport: &http.Transport{
			Proxy:             nil,
			DialContext:       (&net.Dialer{Timeout: 5 * time.Second, KeepAlive: 30 * time.Second}).DialContext,
			ForceAttemptHTTP2: true, MaxIdleConns: 16, MaxIdleConnsPerHost: 8,
			IdleConnTimeout: 90 * time.Second, TLSHandshakeTimeout: 5 * time.Second,
			ResponseHeaderTimeout: 15 * time.Second, ExpectContinueTimeout: time.Second,
			TLSClientConfig: &tls.Config{MinVersion: tls.VersionTLS12},
		},
		Timeout: 20 * time.Second,
		CheckRedirect: func(*http.Request, []*http.Request) error {
			return errors.New("AWS redirect is not allowed")
		},
	}
	base := aws.Config{
		Region: validated.Region, Credentials: aws.AnonymousCredentials{}, HTTPClient: httpClient, AppID: "praxis-secret",
		Retryer: func() aws.Retryer {
			return retry.NewStandard(func(options *retry.StandardOptions) { options.MaxAttempts = 3 })
		},
	}
	stsEndpoint, _ := endpoints(validated.partition, validated.Region)
	bootstrapSTS := sts.NewFromConfig(base, func(options *sts.Options) {
		options.BaseEndpoint = aws.String(stsEndpoint)
		options.RetryMaxAttempts = 3
	})
	policy, err := bootstrapPolicy(validated.AccessRoleARN)
	if err != nil {
		return nil, err
	}
	bootstrapCredentials := stscreds.NewWebIdentityRoleProvider(
		bootstrapSTS,
		validated.BootstrapRoleARN,
		token,
		func(options *stscreds.WebIdentityRoleOptions) {
			options.RoleSessionName = "praxis-secret-bootstrap"
			options.Duration = time.Hour
			options.Policy = aws.String(policy)
		},
	)
	base.Credentials = aws.NewCredentialsCache(bootstrapCredentials)
	targetSTS := sts.NewFromConfig(base, func(options *sts.Options) {
		options.BaseEndpoint = aws.String(stsEndpoint)
		options.RetryMaxAttempts = 3
	})
	return &Broker{configuration: validated, base: base, sts: targetSTS}, nil
}

func (broker *Broker) Authority() Authority {
	if broker == nil {
		return Authority{}
	}
	return Authority{
		Partition: broker.configuration.partition,
		Region:    broker.configuration.Region,
		AccountID: broker.configuration.accountID,
	}
}

func (broker *Broker) Provision(
	ctx context.Context,
	session bindings.AWSSecretsManagerProvisionSession,
) (bindings.AWSSecretsManagerAPI, error) {
	if err := ctx.Err(); err != nil {
		return nil, err
	}
	if broker == nil || broker.sts == nil || session.Scope.Validate() != nil ||
		!namePattern.MatchString(session.Name) || !broker.validProvisionARN(session.ARNPattern, session.Name) ||
		!broker.validKMSARN(session.KMSKeyARN) {
		return nil, errors.New("AWS Secrets Manager provision session is invalid")
	}
	policy, err := provisionPolicy(session)
	if err != nil {
		return nil, err
	}
	return broker.client(session.Scope, policy), nil
}

func (broker *Broker) Access(
	ctx context.Context,
	session bindings.AWSSecretsManagerAccessSession,
) (bindings.AWSSecretsManagerAPI, error) {
	if err := ctx.Err(); err != nil {
		return nil, err
	}
	if broker == nil || broker.sts == nil || session.Scope.Validate() != nil ||
		!broker.validSecretARN(session.ARN) || !broker.validKMSARN(session.KMSKeyARN) ||
		session.Purpose != bindings.AWSSecretsManagerWritePurpose && session.Purpose != bindings.AWSSecretsManagerReadPurpose &&
			session.Purpose != bindings.AWSSecretsManagerDeletePurpose {
		return nil, errors.New("AWS Secrets Manager access session is invalid")
	}
	policy, err := accessPolicy(session)
	if err != nil {
		return nil, err
	}
	return broker.client(session.Scope, policy), nil
}

func (broker *Broker) client(scope bindings.AWSSecretsManagerSessionScope, policy string) *secretsmanager.Client {
	provider := stscreds.NewAssumeRoleProvider(
		broker.sts,
		broker.configuration.AccessRoleARN,
		func(options *stscreds.AssumeRoleOptions) {
			options.RoleSessionName = "praxis-secret-" + scope.SecretScope[:20]
			options.Duration = assumeRoleDuration
			options.Policy = aws.String(policy)
			options.SourceIdentity = aws.String("praxis-secret-" + scope.TenantScope[:20])
			options.Tags = sessionTags(scope)
		},
	)
	configuration := broker.base
	configuration.Credentials = aws.NewCredentialsCache(provider)
	_, serviceEndpoint := endpoints(broker.configuration.partition, broker.configuration.Region)
	return secretsmanager.NewFromConfig(configuration, func(options *secretsmanager.Options) {
		options.BaseEndpoint = aws.String(serviceEndpoint)
		options.RetryMaxAttempts = 3
	})
}

func validate(configuration Config) (validatedConfig, error) {
	configuration.Region = strings.TrimSpace(configuration.Region)
	configuration.BootstrapRoleARN = strings.TrimSpace(configuration.BootstrapRoleARN)
	configuration.AccessRoleARN = strings.TrimSpace(configuration.AccessRoleARN)
	configuration.TokenFile = strings.TrimSpace(configuration.TokenFile)
	bootstrap := roleARNPattern.FindStringSubmatch(configuration.BootstrapRoleARN)
	access := roleARNPattern.FindStringSubmatch(configuration.AccessRoleARN)
	if !regionPattern.MatchString(configuration.Region) || bootstrap == nil || access == nil ||
		bootstrap[1] != access[1] || bootstrap[2] != access[2] || configuration.BootstrapRoleARN == configuration.AccessRoleARN ||
		!filepath.IsAbs(configuration.TokenFile) || configuration.TokenFile != filepath.Clean(configuration.TokenFile) ||
		strings.ContainsAny(configuration.TokenFile, "\x00\r\n") || len(configuration.TokenFile) > 4096 {
		return validatedConfig{}, errors.New("AWS Secrets Manager session broker configuration is invalid")
	}
	return validatedConfig{Config: configuration, partition: access[1], accountID: access[2]}, nil
}

func (broker *Broker) validProvisionARN(value string, name string) bool {
	expected := "arn:" + broker.configuration.partition + ":secretsmanager:" + broker.configuration.Region + ":" +
		broker.configuration.accountID + ":secret:" + name + "-??????"
	return value == expected
}

func (broker *Broker) validSecretARN(value string) bool {
	prefix := "arn:" + broker.configuration.partition + ":secretsmanager:" + broker.configuration.Region + ":" +
		broker.configuration.accountID + ":secret:"
	if !strings.HasPrefix(value, prefix) {
		return false
	}
	resource := strings.TrimPrefix(value, prefix)
	separator := strings.LastIndexByte(resource, '-')
	return separator > 0 && separator == len(resource)-7 && namePattern.MatchString(resource[:separator]) &&
		regexp.MustCompile(`^[A-Za-z0-9]{6}$`).MatchString(resource[separator+1:])
}

func (broker *Broker) validKMSARN(value string) bool {
	match := kmsARNPattern.FindStringSubmatch(value)
	return match != nil && match[1] == broker.configuration.partition && match[2] == broker.configuration.Region &&
		match[3] == broker.configuration.accountID
}

type policyDocument struct {
	Version   string            `json:"Version"`
	Statement []policyStatement `json:"Statement"`
}

type policyStatement struct {
	Effect    string                            `json:"Effect"`
	Action    []string                          `json:"Action"`
	Resource  string                            `json:"Resource"`
	Condition map[string]map[string]interface{} `json:"Condition,omitempty"`
}

func bootstrapPolicy(accessRoleARN string) (string, error) {
	return marshalPolicy(policyDocument{Version: "2012-10-17", Statement: []policyStatement{{
		Effect: "Allow", Action: []string{"sts:AssumeRole", "sts:SetSourceIdentity", "sts:TagSession"}, Resource: accessRoleARN,
	}}})
}

func provisionPolicy(session bindings.AWSSecretsManagerProvisionSession) (string, error) {
	tagKeys, requestTags, resourceTags := policyTags(session.Scope)
	createConditions := cloneConditions(requestTags)
	createConditions["StringEquals"]["secretsmanager:KmsKeyArn"] = session.KMSKeyARN
	createConditions["ForAllValues:StringEquals"] = map[string]interface{}{"aws:TagKeys": tagKeys}
	tagConditions := cloneConditions(requestTags)
	tagConditions["ForAllValues:StringEquals"] = map[string]interface{}{"aws:TagKeys": tagKeys}
	return marshalPolicy(policyDocument{Version: "2012-10-17", Statement: []policyStatement{
		{Effect: "Allow", Action: []string{"secretsmanager:CreateSecret"}, Resource: session.ARNPattern, Condition: createConditions},
		{Effect: "Allow", Action: []string{"secretsmanager:TagResource"}, Resource: session.ARNPattern, Condition: tagConditions},
		{Effect: "Allow", Action: []string{"secretsmanager:DescribeSecret"}, Resource: session.ARNPattern, Condition: resourceTags},
		kmsStatement(session.KMSKeyARN, session.ARNPattern, []string{"kms:GenerateDataKey"}),
	}})
}

func accessPolicy(session bindings.AWSSecretsManagerAccessSession) (string, error) {
	_, _, resourceTags := policyTags(session.Scope)
	statements := []policyStatement{{
		Effect: "Allow", Resource: session.ARN, Condition: resourceTags,
	}}
	switch session.Purpose {
	case bindings.AWSSecretsManagerWritePurpose:
		statements[0].Action = []string{"secretsmanager:DescribeSecret", "secretsmanager:PutSecretValue"}
		statements = append(statements, kmsStatement(session.KMSKeyARN, session.ARN, []string{"kms:Decrypt", "kms:GenerateDataKey"}))
	case bindings.AWSSecretsManagerReadPurpose:
		statements[0].Action = []string{"secretsmanager:DescribeSecret", "secretsmanager:GetSecretValue"}
		statements = append(statements, kmsStatement(session.KMSKeyARN, session.ARN, []string{"kms:Decrypt"}))
	case bindings.AWSSecretsManagerDeletePurpose:
		statements[0].Action = []string{"secretsmanager:DeleteSecret", "secretsmanager:DescribeSecret"}
	default:
		return "", errors.New("AWS Secrets Manager access policy is invalid")
	}
	return marshalPolicy(policyDocument{Version: "2012-10-17", Statement: statements})
}

func policyTags(scope bindings.AWSSecretsManagerSessionScope) ([]string, map[string]map[string]interface{}, map[string]map[string]interface{}) {
	tags := scope.Tags()
	keys := make([]string, 0, len(tags))
	request := make(map[string]interface{}, len(tags))
	resource := make(map[string]interface{}, len(tags))
	for key := range tags {
		keys = append(keys, key)
		variable := "${aws:PrincipalTag/" + key + "}"
		request["aws:RequestTag/"+key] = variable
		resource["aws:ResourceTag/"+key] = variable
	}
	sort.Strings(keys)
	return keys,
		map[string]map[string]interface{}{"StringEquals": request},
		map[string]map[string]interface{}{"StringEquals": resource}
}

func cloneConditions(value map[string]map[string]interface{}) map[string]map[string]interface{} {
	result := make(map[string]map[string]interface{}, len(value)+1)
	for operator, conditions := range value {
		copied := make(map[string]interface{}, len(conditions)+1)
		for key, condition := range conditions {
			copied[key] = condition
		}
		result[operator] = copied
	}
	return result
}

func kmsStatement(kmsARN string, secretARN string, actions []string) policyStatement {
	match := kmsARNPattern.FindStringSubmatch(kmsARN)
	viaService := "invalid"
	if match != nil {
		suffix := "amazonaws.com"
		if match[1] == "aws-cn" {
			suffix = "amazonaws.com.cn"
		}
		viaService = "secretsmanager." + match[2] + "." + suffix
	}
	contextOperator := "StringEquals"
	if strings.ContainsAny(secretARN, "*?") {
		contextOperator = "StringLike"
	}
	conditions := map[string]map[string]interface{}{
		"StringEquals": {"kms:ViaService": viaService},
	}
	if contextOperator == "StringEquals" {
		conditions["StringEquals"]["kms:EncryptionContext:SecretARN"] = secretARN
	} else {
		conditions[contextOperator] = map[string]interface{}{"kms:EncryptionContext:SecretARN": secretARN}
	}
	return policyStatement{
		Effect: "Allow", Action: actions, Resource: kmsARN,
		Condition: conditions,
	}
}

func marshalPolicy(policy policyDocument) (string, error) {
	content, err := json.Marshal(policy)
	if err != nil || len(content) > maximumSessionPolicyBytes {
		return "", errors.New("AWS Secrets Manager session policy is invalid")
	}
	return string(content), nil
}

func sessionTags(scope bindings.AWSSecretsManagerSessionScope) []ststypes.Tag {
	tags := scope.Tags()
	keys := make([]string, 0, len(tags))
	for key := range tags {
		keys = append(keys, key)
	}
	sort.Strings(keys)
	result := make([]ststypes.Tag, 0, len(keys))
	for _, key := range keys {
		result = append(result, ststypes.Tag{Key: aws.String(key), Value: aws.String(tags[key])})
	}
	return result
}

func endpoints(partition string, region string) (string, string) {
	suffix := "amazonaws.com"
	if partition == "aws-cn" {
		suffix = "amazonaws.com.cn"
	}
	return "https://sts." + region + "." + suffix, "https://secretsmanager." + region + "." + suffix
}

func erase(value []byte) {
	for index := range value {
		value[index] = 0
	}
}
