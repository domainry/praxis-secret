package awssecretsmanager

import (
	"encoding/json"
	"os"
	"path/filepath"
	"strings"
	"testing"

	bindings "github.com/domainry/praxis-secret/internal/runtimebindings/secretvault"
)

const (
	testBootstrapRoleARN = "arn:aws:iam::000000000000:role/praxis-secret-bootstrap"
	testAccessRoleARN    = "arn:aws:iam::000000000000:role/praxis-secret-values"
	testKMSARN           = "arn:aws:kms:us-east-1:000000000000:key/12345678-1234-1234-1234-1234567890ab"
	testSecretARN        = "arn:aws:secretsmanager:us-east-1:000000000000:secret:praxis/example-AbC123"
	testSecretPattern    = "arn:aws:secretsmanager:us-east-1:000000000000:secret:praxis/example-??????"
)

func TestPoliciesUseExactRolesResourcesTagsAndKMSContext(t *testing.T) {
	scope := testSessionScope()
	bootstrap, err := bootstrapPolicy(testAccessRoleARN)
	if err != nil {
		t.Fatal(err)
	}
	assertPolicy(t, bootstrap, []string{
		"sts:AssumeRole", "sts:SetSourceIdentity", "sts:TagSession", testAccessRoleARN,
	}, []string{"Resource\":\"*", "secretsmanager:"})

	provision, err := provisionPolicy(bindings.AWSSecretsManagerProvisionSession{
		Name: "praxis/example", ARNPattern: testSecretPattern, KMSKeyARN: testKMSARN, Scope: scope,
	})
	if err != nil {
		t.Fatal(err)
	}
	assertPolicy(t, provision, []string{
		"secretsmanager:CreateSecret", "secretsmanager:TagResource", "secretsmanager:DescribeSecret",
		"kms:GenerateDataKey", testSecretPattern, testKMSARN,
		"kms:EncryptionContext:SecretARN", "secretsmanager.us-east-1.amazonaws.com",
		"aws:RequestTag/prx_tenant", "aws:ResourceTag/prx_owner", "${aws:PrincipalTag/prx_secret}",
	}, []string{
		"secretsmanager:ListSecrets", "secretsmanager:BatchGetSecretValue", "secretsmanager:PutResourcePolicy",
		"secretsmanager:ReplicateSecretToRegions", "kms:Decrypt", "Resource\":\"*", scope.TenantScope, scope.SecretScope,
	})

	write, err := accessPolicy(bindings.AWSSecretsManagerAccessSession{
		ARN: testSecretARN, KMSKeyARN: testKMSARN, Purpose: bindings.AWSSecretsManagerWritePurpose, Scope: scope,
	})
	if err != nil {
		t.Fatal(err)
	}
	assertPolicy(t, write, []string{
		"secretsmanager:DescribeSecret", "secretsmanager:PutSecretValue", "kms:GenerateDataKey", "kms:Decrypt", testSecretARN, testKMSARN,
	}, []string{"CreateSecret", "DeleteSecret", "GetSecretValue", "ListSecrets", "Resource\":\"*"})

	read, err := accessPolicy(bindings.AWSSecretsManagerAccessSession{
		ARN: testSecretARN, KMSKeyARN: testKMSARN, Purpose: bindings.AWSSecretsManagerReadPurpose, Scope: testSessionScope(),
	})
	if err != nil {
		t.Fatal(err)
	}
	assertPolicy(t, read, []string{
		"secretsmanager:DescribeSecret", "secretsmanager:GetSecretValue", "kms:Decrypt", testSecretARN, testKMSARN,
	}, []string{"CreateSecret", "DeleteSecret", "ListSecrets", "BatchGet", "Resource\":\"*"})

	remove, err := accessPolicy(bindings.AWSSecretsManagerAccessSession{
		ARN: testSecretARN, KMSKeyARN: testKMSARN, Purpose: bindings.AWSSecretsManagerDeletePurpose, Scope: scope,
	})
	if err != nil {
		t.Fatal(err)
	}
	assertPolicy(t, remove, []string{"secretsmanager:DeleteSecret", "secretsmanager:DescribeSecret", testSecretARN},
		[]string{"GetSecretValue", "CreateSecret", "kms:", "Resource\":\"*"})
}

func TestBrokerPinsOfficialEndpointsAndRejectsAmbiguousAuthority(t *testing.T) {
	tokenFile := writeTokenFile(t, 0o600)
	broker, err := NewBroker(Config{
		Region: "us-east-1", BootstrapRoleARN: testBootstrapRoleARN, AccessRoleARN: testAccessRoleARN, TokenFile: tokenFile,
	})
	if err != nil || broker == nil || broker.configuration.partition != "aws" || broker.configuration.accountID != "000000000000" {
		t.Fatalf("broker=%+v err=%v", broker, err)
	}
	authority := broker.Authority()
	if authority.Partition != "aws" || authority.Region != "us-east-1" || authority.AccountID != "000000000000" {
		t.Fatalf("authority=%+v", authority)
	}
	stsEndpoint, serviceEndpoint := endpoints("aws", "us-east-1")
	if stsEndpoint != "https://sts.us-east-1.amazonaws.com" || serviceEndpoint != "https://secretsmanager.us-east-1.amazonaws.com" {
		t.Fatalf("endpoints=%q %q", stsEndpoint, serviceEndpoint)
	}
	chinaSTS, chinaService := endpoints("aws-cn", "cn-north-1")
	if chinaSTS != "https://sts.cn-north-1.amazonaws.com.cn" || chinaService != "https://secretsmanager.cn-north-1.amazonaws.com.cn" {
		t.Fatalf("china endpoints=%q %q", chinaSTS, chinaService)
	}
	for name, mutate := range map[string]func(*Config){
		"region":          func(value *Config) { value.Region = "" },
		"bootstrap role":  func(value *Config) { value.BootstrapRoleARN = "role" },
		"access role":     func(value *Config) { value.AccessRoleARN = "role" },
		"same role":       func(value *Config) { value.AccessRoleARN = value.BootstrapRoleARN },
		"cross account":   func(value *Config) { value.AccessRoleARN = "arn:aws:iam::111111111111:role/praxis-secret-values" },
		"cross partition": func(value *Config) { value.AccessRoleARN = "arn:aws-cn:iam::000000000000:role/praxis-secret-values" },
		"relative token":  func(value *Config) { value.TokenFile = "token" },
		"unclean token":   func(value *Config) { value.TokenFile += "/../token" },
	} {
		t.Run(name, func(t *testing.T) {
			configuration := Config{Region: "us-east-1", BootstrapRoleARN: testBootstrapRoleARN, AccessRoleARN: testAccessRoleARN, TokenFile: tokenFile}
			mutate(&configuration)
			if _, err := NewBroker(configuration); err == nil {
				t.Fatal("invalid AWS authority accepted")
			}
		})
	}
}

func TestBrokerRejectsUnscopedProvisionAndAccessSessionsBeforeAWS(t *testing.T) {
	broker, err := NewBroker(Config{
		Region: "us-east-1", BootstrapRoleARN: testBootstrapRoleARN, AccessRoleARN: testAccessRoleARN,
		TokenFile: writeTokenFile(t, 0o600),
	})
	if err != nil {
		t.Fatal(err)
	}
	validProvision := bindings.AWSSecretsManagerProvisionSession{
		Name: "praxis/example", ARNPattern: testSecretPattern, KMSKeyARN: testKMSARN, Scope: testSessionScope(),
	}
	if client, err := broker.Provision(t.Context(), validProvision); err != nil || client == nil {
		t.Fatalf("valid provision rejected: client=%v err=%v", client, err)
	}
	for name, mutate := range map[string]func(*bindings.AWSSecretsManagerProvisionSession){
		"name": func(value *bindings.AWSSecretsManagerProvisionSession) { value.Name = "../secret" },
		"pattern": func(value *bindings.AWSSecretsManagerProvisionSession) {
			value.ARNPattern = strings.ReplaceAll(value.ARNPattern, "??????", "*")
		},
		"kms": func(value *bindings.AWSSecretsManagerProvisionSession) {
			value.KMSKeyARN = strings.Replace(value.KMSKeyARN, "us-east-1", "us-west-2", 1)
		},
		"scope": func(value *bindings.AWSSecretsManagerProvisionSession) { value.Scope.SecretScope = "" },
	} {
		t.Run(name, func(t *testing.T) {
			value := validProvision
			mutate(&value)
			if _, err := broker.Provision(t.Context(), value); err == nil {
				t.Fatal("unscoped provision accepted")
			}
		})
	}
	validAccess := bindings.AWSSecretsManagerAccessSession{
		ARN: testSecretARN, KMSKeyARN: testKMSARN, Purpose: bindings.AWSSecretsManagerReadPurpose, Scope: testSessionScope(),
	}
	if client, err := broker.Access(t.Context(), validAccess); err != nil || client == nil {
		t.Fatalf("valid access rejected: client=%v err=%v", client, err)
	}
	for name, mutate := range map[string]func(*bindings.AWSSecretsManagerAccessSession){
		"partial arn": func(value *bindings.AWSSecretsManagerAccessSession) {
			value.ARN = strings.TrimSuffix(value.ARN, "-AbC123")
		},
		"wildcard arn": func(value *bindings.AWSSecretsManagerAccessSession) {
			value.ARN = strings.ReplaceAll(value.ARN, "AbC123", "*")
		},
		"cross account": func(value *bindings.AWSSecretsManagerAccessSession) {
			value.ARN = strings.Replace(value.ARN, "000000000000", "111111111111", 1)
		},
		"purpose": func(value *bindings.AWSSecretsManagerAccessSession) { value.Purpose = "unknown" },
	} {
		t.Run(name, func(t *testing.T) {
			value := validAccess
			mutate(&value)
			if _, err := broker.Access(t.Context(), value); err == nil {
				t.Fatal("unscoped access accepted")
			}
		})
	}
}

func assertPolicy(t *testing.T, content string, required []string, forbidden []string) {
	t.Helper()
	if len(content) > maximumSessionPolicyBytes {
		t.Fatalf("policy exceeds STS limit: %d", len(content))
	}
	var decoded any
	if err := json.Unmarshal([]byte(content), &decoded); err != nil {
		t.Fatalf("invalid policy JSON: %v", err)
	}
	for _, value := range required {
		if !strings.Contains(content, value) {
			t.Fatalf("policy missing %q: %s", value, content)
		}
	}
	for _, value := range forbidden {
		if strings.Contains(content, value) {
			t.Fatalf("policy contains forbidden %q: %s", value, content)
		}
	}
}

func testSessionScope() bindings.AWSSecretsManagerSessionScope {
	return bindings.AWSSecretsManagerSessionScope{
		TenantScope: strings.Repeat("A", 43), OwnerType: "user", OwnerScope: strings.Repeat("B", 43), SecretScope: strings.Repeat("C", 43),
	}
}

func writeTokenFile(t *testing.T, mode os.FileMode) string {
	t.Helper()
	directory := t.TempDir()
	path := filepath.Join(directory, "token")
	if err := os.WriteFile(path, []byte("projected-web-identity-token\n"), mode); err != nil {
		t.Fatal(err)
	}
	if err := os.Chmod(path, mode); err != nil {
		t.Fatal(err)
	}
	return path
}
