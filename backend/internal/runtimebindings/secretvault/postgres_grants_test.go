package secretvault

import (
	"crypto/rand"
	"database/sql"
	"net/url"
	"os"
	"strings"
	"testing"

	_ "github.com/jackc/pgx/v5/stdlib"
)

func newPostgresGrantService(t *testing.T) (*vaultTestApplication, *SQLRepository) {
	t.Helper()
	const key = "PRAXIS_SECRET_TEST_POSTGRES_DSN"
	raw := os.Getenv(key)
	if raw == "" {
		t.Skip("set PRAXIS_SECRET_TEST_POSTGRES_DSN for PostgreSQL integration tests")
	}
	u, err := url.Parse(raw)
	if err != nil || (u.Scheme != "postgres" && u.Scheme != "postgresql") {
		t.Fatal("invalid test PostgreSQL URL")
	}
	db, err := sql.Open("pgx", raw)
	if err != nil {
		t.Fatal(err)
	}
	schema := "test_" + strings.ToLower(rand.Text())
	if _, err = db.Exec("CREATE SCHEMA " + schema); err != nil {
		db.Close()
		t.Fatal(err)
	}
	t.Cleanup(func() {
		defer db.Close()
		if _, err := db.Exec("DROP SCHEMA " + schema + " CASCADE"); err != nil {
			t.Error(err)
		}
	})
	q := u.Query()
	q.Set("search_path", schema)
	u.RawQuery = q.Encode()
	return newExternalDatabaseService(t, externalDatabaseTarget{name: "postgres", driver: "postgres", dsn: u.String(), schema: schema})
}
