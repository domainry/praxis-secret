package secretvault

import (
	"strings"
	"testing"

	ormdialect "github.com/domainry/domainry-orm/dialect"
	ormdriver "github.com/domainry/domainry-orm/driver"
	ormmysql "github.com/domainry/domainry-orm/mysql"
	ormpostgres "github.com/domainry/domainry-orm/postgres"
	ormsqlite "github.com/domainry/domainry-orm/sqlite"
)

func TestBaselineSchemaBuildsForEverySupportedDialect(t *testing.T) {
	tests := []struct {
		name    string
		dialect string
		schema  string
		profile ormdriver.Profile
	}{
		{name: "sqlite", dialect: "sqlite", profile: ormsqlite.NewProfile()},
		{name: "postgres", dialect: "postgres", schema: "secret", profile: ormpostgres.NewProfile()},
		{name: "mysql", dialect: "mysql", profile: ormmysql.NewProfile()},
	}
	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			renderer, err := ormdialect.ParseRenderer(test.dialect, test.schema, "")
			if err != nil {
				t.Fatal(err)
			}
			repository := &SQLRepository{profile: test.profile, renderer: renderer}
			statements, err := repository.baselineStatements()
			if err != nil {
				t.Fatal(err)
			}
			if len(statements) != 14 {
				t.Fatalf("got %d statements", len(statements))
			}
			joined := strings.Join(statements, "\n")
			for _, required := range []string{
				secretTable, useGrantTable, receiptTable, auditTable, managementSecurityTable, serviceSecurityTable, managementRateLimitTable,
				"value_store_backend", "value_store_reference", "authorization_revision", "endpoint_policy", "origin_digest", "request_count",
				"owner_type", "owner_tenant_id", "owner_user_id", "secret_version", "audience", "issued_at_ms", "expires_at_ms", "revoked_at_ms",
				"user_id", "runtime_id", "application_key", "route_key", "route_revision", "connection_key", "connection_revision", "result",
			} {
				if !strings.Contains(joined, required) {
					t.Fatalf("%s schema missing %s: %s", test.name, required, joined)
				}
			}
			if strings.Contains(joined, "secret_leases") || strings.Contains(joined, "redeemed_at") {
				t.Fatalf("obsolete lease schema survived: %s", joined)
			}
			for _, forbidden := range []string{"ciphertext", "nonce", "encrypted_data_key"} {
				if strings.Contains(joined, forbidden) {
					t.Fatalf("metadata/grant schema contains value payload column %s: %s", forbidden, joined)
				}
			}
			for _, forbidden := range []string{"access_token", "secret_value", "request_body", "cookie", "ip_address", "email"} {
				if strings.Contains(joined, forbidden) {
					t.Fatalf("management security schema contains sensitive column %s: %s", forbidden, joined)
				}
			}
			serviceSecuritySchema := ""
			for _, statement := range statements {
				if strings.Contains(strings.ToLower(statement), "create table") && strings.Contains(statement, serviceSecurityTable) {
					serviceSecuritySchema = statement
					break
				}
			}
			if serviceSecuritySchema == "" {
				t.Fatalf("%s service security table statement missing", test.name)
			}
			for _, forbidden := range []string{
				"access_token", "credential", "secret_value", "request_body", "response_body", "cookie", "ip_address", "email",
				"secret_id", "grant_id", "route_key", "connection_key", "origin",
			} {
				if strings.Contains(serviceSecuritySchema, forbidden) {
					t.Fatalf("service security schema contains sensitive column %s: %s", forbidden, serviceSecuritySchema)
				}
			}

			valueStore := &EncryptedDatabaseStore{profile: test.profile, renderer: renderer}
			valueStatements, err := valueStore.baselineStatements()
			if err != nil {
				t.Fatal(err)
			}
			if len(valueStatements) != 2 {
				t.Fatalf("got %d value store statements", len(valueStatements))
			}
			valueSchema := strings.Join(valueStatements, "\n")
			for _, required := range []string{
				encryptedValueTable, "store_reference", "tenant_id", "secret_id", "secret_version", "key_version",
				"ciphertext", "nonce", "encrypted_data_key",
			} {
				if !strings.Contains(valueSchema, required) {
					t.Fatalf("%s value store schema missing %s: %s", test.name, required, valueSchema)
				}
			}
			for _, forbidden := range []string{"owner_type", "owner_tenant_id", "owner_user_id", "grant_id", "route_key", "user_id", "runtime_id"} {
				if strings.Contains(valueSchema, forbidden) {
					t.Fatalf("value store schema contains authorization field %s: %s", forbidden, valueSchema)
				}
			}
		})
	}
}
