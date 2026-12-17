package secretvault

import (
	"encoding/base64"
	"net/http"
	"net/http/cgi"
	"net/http/httptest"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"
)

// Exercise actual Smart HTTP reads against disposable, authenticated repositories.
// Git sees only the credential returned by the PostgreSQL secret service for this request.
func TestPostgresPrivateGitCloneAfterBindingRevocation(t *testing.T) {
	git, err := exec.LookPath("git")
	if err != nil {
		t.Skip("git required for private repository test")
	}
	root := t.TempDir()
	run := func(env []string, args ...string) (string, error) {
		cmd := exec.CommandContext(t.Context(), git, args...)
		cmd.Dir = root
		cmd.Env = append([]string{"HOME=" + root, "PATH=" + os.Getenv("PATH"), "GIT_CONFIG_NOSYSTEM=1", "GIT_TERMINAL_PROMPT=0", "GIT_CONFIG_GLOBAL=" + os.DevNull}, env...)
		out, err := cmd.CombinedOutput()
		return strings.TrimSpace(string(out)), err
	}
	mustRun := func(args ...string) string {
		t.Helper()
		out, err := run(nil, args...)
		if err != nil {
			t.Fatal(err, out)
		}
		return out
	}
	backend := filepath.Join(mustRun("--exec-path"), "git-http-backend")
	if _, err = os.Stat(backend); err != nil {
		t.Skip("git-http-backend required")
	}
	for _, id := range []string{"one", "two"} {
		dir := filepath.Join(root, "org", id+".git")
		mustRun("init", "-q", "-b", "main", dir)
		if err := os.WriteFile(filepath.Join(dir, "identity"), []byte(id), 0600); err != nil {
			t.Fatal(err)
		}
		mustRun("-C", dir, "add", "identity")
		mustRun("-C", dir, "-c", "user.name=Test", "-c", "user.email=test@example.invalid", "commit", "-qm", "seed")
	}
	handler := &cgi.Handler{Path: backend, Env: []string{"GIT_PROJECT_ROOT=" + root, "GIT_HTTP_EXPORT_ALL=1"}}
	private := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		user, pass, ok := r.BasicAuth()
		if !ok || user != "git" || pass != "test-repository-token" {
			http.Error(w, "private repository", 403)
			return
		}
		handler.ServeHTTP(w, r)
	}))
	defer private.Close()
	testGitBindingIsolation(t, func(id string, credential []byte) bool {
		dest := filepath.Join(t.TempDir(), "checkout")
		env := []string{"GIT_CONFIG_COUNT=1", "GIT_CONFIG_KEY_0=http.extraHeader", "GIT_CONFIG_VALUE_0=Authorization: Basic " + base64.StdEncoding.EncodeToString(append([]byte("git:"), credential...))}
		out, err := run(env, "clone", "-q", private.URL+"/org/"+id+".git", dest)
		if err != nil {
			if !strings.Contains(out, "403") {
				t.Fatalf("unexpected clone failure: %v %s", err, out)
			}
			return false
		}
		data, err := os.ReadFile(filepath.Join(dest, "identity"))
		if err != nil || string(data) != id {
			t.Fatalf("wrong checkout for %s: %v", id, err)
		}
		return true
	})
}
