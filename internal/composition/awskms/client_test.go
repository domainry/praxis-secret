package awskms

import (
	"encoding/json"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

const (
	testRoleARN = "arn:aws:iam::000000000000:role/praxis-secret"
	testKeyARN  = "arn:aws:kms:us-east-1:000000000000:key/12345678-1234-1234-1234-1234567890ab"
)

func TestWebIdentityConfigPinsPartitionRegionAndEndpoints(t *testing.T) {
	configuration, err := validate(WebIdentityConfig{
		Region: "us-east-1", RoleARN: testRoleARN, TokenFile: "/var/run/secrets/praxis/web-identity-token", KeyARNs: []string{testKeyARN},
	})
	if err != nil || configuration.partition != "aws" {
		t.Fatalf("configuration=%+v err=%v", configuration, err)
	}
	stsEndpoint, kmsEndpoint := endpoints(configuration.partition, configuration.Region)
	if stsEndpoint != "https://sts.us-east-1.amazonaws.com" || kmsEndpoint != "https://kms.us-east-1.amazonaws.com" {
		t.Fatalf("endpoints=%q %q", stsEndpoint, kmsEndpoint)
	}
	chinaSTS, chinaKMS := endpoints("aws-cn", "cn-north-1")
	if chinaSTS != "https://sts.cn-north-1.amazonaws.com.cn" || chinaKMS != "https://kms.cn-north-1.amazonaws.com.cn" {
		t.Fatalf("china endpoints=%q %q", chinaSTS, chinaKMS)
	}
}

func TestWebIdentityConfigRejectsAmbientOrAmbiguousAWSAuthority(t *testing.T) {
	tests := []WebIdentityConfig{
		{Region: "", RoleARN: testRoleARN, TokenFile: "/token", KeyARNs: []string{testKeyARN}},
		{Region: "us-east-1", RoleARN: "praxis-secret", TokenFile: "/token", KeyARNs: []string{testKeyARN}},
		{Region: "us-east-1", RoleARN: testRoleARN, TokenFile: "token", KeyARNs: []string{testKeyARN}},
		{Region: "us-east-1", RoleARN: testRoleARN, TokenFile: "/token/../identity", KeyARNs: []string{testKeyARN}},
		{Region: "us-east-1", RoleARN: testRoleARN, TokenFile: "/token", KeyARNs: nil},
		{Region: "us-east-1", RoleARN: testRoleARN, TokenFile: "/token", KeyARNs: []string{"alias/praxis-secret"}},
		{Region: "us-west-2", RoleARN: testRoleARN, TokenFile: "/token", KeyARNs: []string{testKeyARN}},
		{Region: "us-east-1", RoleARN: "arn:aws-us-gov:iam::000000000000:role/praxis-secret", TokenFile: "/token", KeyARNs: []string{testKeyARN}},
		{Region: "us-east-1", RoleARN: "arn:aws:iam::111111111111:role/praxis-secret", TokenFile: "/token", KeyARNs: []string{testKeyARN}},
		{Region: "us-east-1", RoleARN: testRoleARN, TokenFile: "/token", KeyARNs: []string{testKeyARN, testKeyARN}},
	}
	for index, test := range tests {
		if _, err := validate(test); err == nil {
			t.Fatalf("invalid configuration %d accepted: %+v", index, test)
		}
	}
}

func TestSessionPolicyNarrowsActionsResourcesAndEncryptionContext(t *testing.T) {
	content, err := sessionPolicy([]string{testKeyARN})
	if err != nil {
		t.Fatal(err)
	}
	if strings.Contains(content, "*") || !strings.Contains(content, "kms:GenerateDataKey") || !strings.Contains(content, "kms:Decrypt") ||
		!strings.Contains(content, testKeyARN) || !strings.Contains(content, "praxis_context_version") {
		t.Fatalf("unsafe session policy: %s", content)
	}
	var decoded any
	if json.Unmarshal([]byte(content), &decoded) != nil {
		t.Fatalf("invalid session policy JSON: %s", content)
	}
}

func TestWebIdentityClientRequiresPrivateRegularTokenAndIgnoresAmbientCredentialConfiguration(t *testing.T) {
	t.Setenv("AWS_ACCESS_KEY_ID", "must-not-be-used")
	t.Setenv("AWS_SECRET_ACCESS_KEY", "must-not-be-used")
	t.Setenv("AWS_ENDPOINT_URL", "https://attacker.invalid")
	tokenFile := filepath.Join(t.TempDir(), "token")
	if err := os.WriteFile(tokenFile, []byte("projected-web-identity-token"), 0o600); err != nil {
		t.Fatal(err)
	}
	client, err := NewWebIdentityClient(t.Context(), WebIdentityConfig{
		Region: "us-east-1", RoleARN: testRoleARN, TokenFile: tokenFile, KeyARNs: []string{testKeyARN},
	})
	if err != nil || client == nil {
		t.Fatalf("client=%v err=%v", client, err)
	}
	if err := os.Chmod(tokenFile, 0o622); err != nil {
		t.Fatal(err)
	}
	if _, err := NewWebIdentityClient(t.Context(), WebIdentityConfig{
		Region: "us-east-1", RoleARN: testRoleARN, TokenFile: tokenFile, KeyARNs: []string{testKeyARN},
	}); err == nil {
		t.Fatal("group/other-writable web identity token was accepted")
	}
	if err := os.Chmod(tokenFile, 0o640); err != nil {
		t.Fatal(err)
	}
	if _, err := NewWebIdentityClient(t.Context(), WebIdentityConfig{
		Region: "us-east-1", RoleARN: testRoleARN, TokenFile: tokenFile, KeyARNs: []string{testKeyARN},
	}); err == nil {
		t.Fatal("group-readable web identity token was accepted")
	}
}
