package databasehost

import (
	"os"
	"path/filepath"
	"strings"
	"testing"

	mysqldriver "github.com/go-sql-driver/mysql"
)

func TestConfigFromEnvironmentSelectsOneDatabaseContract(t *testing.T) {
	t.Setenv("DATABASE_DRIVER", "sqlite")
	t.Setenv("APP_DB_PATH", "data/praxis.db")
	config, err := ConfigFromEnvironment()
	if err != nil || config.Driver != "sqlite" || config.SQLitePath != "data/praxis.db" {
		t.Fatalf("sqlite config=%+v err=%v", config, err)
	}
	t.Setenv("DATABASE_DSN", "postgres://secret:do-not-leak@database/secret")
	if _, err := ConfigFromEnvironment(); err == nil || strings.Contains(err.Error(), "do-not-leak") {
		t.Fatalf("SQLite accepted or leaked DATABASE_DSN: %v", err)
	}

	t.Setenv("DATABASE_DRIVER", "postgres")
	t.Setenv("APP_DB_PATH", "")
	t.Setenv("DATABASE_SCHEMA", "secret")
	config, err = ConfigFromEnvironment()
	if err != nil || config.Driver != "postgres" || config.Schema != "secret" {
		t.Fatalf("postgres config=%+v err=%v", config, err)
	}

	t.Setenv("DATABASE_DRIVER", "mysql")
	t.Setenv("DATABASE_DSN", "secret:do-not-leak@tcp(database:3306)/secret")
	t.Setenv("DATABASE_SCHEMA", "")
	config, err = ConfigFromEnvironment()
	if err != nil || config.Driver != "mysql" || config.DSN == "" {
		t.Fatalf("mysql config=%+v err=%v", config, err)
	}

	t.Setenv("DATABASE_DRIVER", "tidb")
	config, err = ConfigFromEnvironment()
	if err != nil || config.Driver != "tidb" || config.DSN == "" {
		t.Fatalf("tidb config driver=%s has_dsn=%t err=%v", config.Driver, config.DSN != "", err)
	}
}

func TestTiDBConnectionContractForcesPessimisticMode(t *testing.T) {
	original := "user:do-not-leak@tcp(database:4000)/secret?parseTime=true&tidb_txn_mode=%27optimistic%27"
	profile, driver, dsn, path, err := resolveConnection(Config{Driver: "tidb", DSN: original})
	if err != nil || profile == nil || profile.Name() != "mysql" || driver != "mysql" || path != "" {
		t.Fatalf("TiDB resolution profile=%v driver=%s path=%s err=%v", profile, driver, path, err)
	}
	parsed, err := mysqldriver.ParseDSN(dsn)
	if err != nil {
		t.Fatal(err)
	}
	if parsed.Params["tidb_txn_mode"] != "'pessimistic'" {
		t.Fatalf("TiDB transaction mode=%q", parsed.Params["tidb_txn_mode"])
	}
	if parsed.Passwd != "do-not-leak" {
		t.Fatal("TiDB DSN parser lost its credential")
	}

	_, _, _, _, err = resolveConnection(Config{
		Driver: "tidb",
		DSN:    "user:do-not-leak@tcp(database:4000)/secret?tidb_skip_isolation_level_check=1",
	})
	if err == nil || strings.Contains(err.Error(), "do-not-leak") {
		t.Fatalf("unsafe TiDB isolation bypass accepted or leaked DSN: %v", err)
	}
}

func TestOpenSQLiteUsesOneSecuredFile(t *testing.T) {
	path := filepath.Join(t.TempDir(), "praxis.db")
	host, err := Open(t.Context(), Config{Driver: "sqlite", SQLitePath: path})
	if err != nil {
		t.Fatal(err)
	}
	defer host.Close()
	if host.Database() == nil || host.Profile() == nil || host.FilePath() != path {
		t.Fatalf("incomplete host: %+v", host)
	}
	information, err := os.Stat(path)
	if err != nil || information.Mode().Perm() != 0o600 {
		t.Fatalf("mode=%v err=%v", information.Mode().Perm(), err)
	}
}

func TestOpenRejectsSQLiteSymlinkAndDoesNotLeakDSN(t *testing.T) {
	directory := t.TempDir()
	target := filepath.Join(directory, "target.db")
	if err := os.WriteFile(target, nil, 0o600); err != nil {
		t.Fatal(err)
	}
	link := filepath.Join(directory, "link.db")
	if err := os.Symlink(target, link); err != nil {
		t.Fatal(err)
	}
	if _, err := Open(t.Context(), Config{Driver: "sqlite", SQLitePath: link}); err == nil {
		t.Fatal("SQLite symlink accepted")
	}

	secretDSN := "postgres://secret:do-not-leak@127.0.0.1:1/secret?connect_timeout=1"
	_, err := Open(t.Context(), Config{Driver: "postgres", DSN: secretDSN, Schema: "public"})
	if err == nil {
		t.Fatal("unreachable database unexpectedly opened")
	}
	if strings.Contains(err.Error(), secretDSN) || strings.Contains(err.Error(), "do-not-leak") {
		t.Fatalf("database error leaked DSN: %v", err)
	}
}

func TestOpenRejectsWritableSQLiteDirectory(t *testing.T) {
	directory := filepath.Join(t.TempDir(), "shared")
	if err := os.Mkdir(directory, 0o700); err != nil {
		t.Fatal(err)
	}
	if err := os.Chmod(directory, 0o770); err != nil {
		t.Fatal(err)
	}
	if _, err := Open(t.Context(), Config{Driver: "sqlite", SQLitePath: filepath.Join(directory, "praxis.db")}); err == nil {
		t.Fatal("group-writable SQLite directory accepted")
	}
}

func TestOpenRejectsSQLiteHardLinkAndBroadFile(t *testing.T) {
	directory := t.TempDir()
	path := filepath.Join(directory, "secret.db")
	if err := os.WriteFile(path, nil, 0o600); err != nil {
		t.Fatal(err)
	}
	link := filepath.Join(directory, "secret-hard-link.db")
	if err := os.Link(path, link); err != nil {
		t.Fatal(err)
	}
	if _, err := Open(t.Context(), Config{Driver: "sqlite", SQLitePath: path}); err == nil {
		t.Fatal("SQLite hard link accepted")
	}
	if err := os.Remove(link); err != nil {
		t.Fatal(err)
	}
	if err := os.Chmod(path, 0o640); err != nil {
		t.Fatal(err)
	}
	if _, err := Open(t.Context(), Config{Driver: "sqlite", SQLitePath: path}); err == nil {
		t.Fatal("broad SQLite file accepted")
	}
}
