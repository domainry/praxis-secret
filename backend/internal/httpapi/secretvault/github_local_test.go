package secretvault

import (
	"encoding/json"
	"io"
	"net/http"
	"net/url"
	"os"
	"testing"
)

// The test driver supplies the same code and verifier as the Console popup.
// Never allow the fixture to forward these credentials to a remote host.
func TestLocalOAuthExchange(t *testing.T) {
	endpoint := os.Getenv("PRAXIS_LOCAL_OAUTH_TEST")
	if endpoint == "" {
		t.Skip("run scripts/test-oauth-local.sh")
	}
	target, err := url.Parse(endpoint)
	if err != nil || target.Scheme != "http" || target.Hostname() != "127.0.0.1" || target.User != nil || target.Path != "" || target.Port() == "" {
		t.Fatal("invalid test issuer")
	}
	var input struct{ Origin, Code, Verifier string }
	if err := json.NewDecoder(os.Stdin).Decode(&input); err != nil {
		t.Fatal(err)
	}
	app := GitHubApp{ClientID: "test-client", ClientSecret: "local-test-only", transport: githubExchangeStub(func(req *http.Request) (*http.Response, error) {
		if req.URL.String() != "https://github.com/login/oauth/access_token" {
			t.Fatal("unexpected exchange destination")
		}
		local := req.Clone(req.Context())
		local.URL.Host = target.Host
		local.URL.Scheme = "http"
		local.Host = target.Host
		return http.DefaultTransport.RoundTrip(local)
	})}
	token, err := app.exchange(t.Context(), input.Origin, githubCode{Code: input.Code, Verifier: input.Verifier})
	if err != nil {
		t.Fatal("code exchange failed")
	}
	defer erase(token)
	// A consumed code cannot be used to retrieve a second token.
	if _, err = app.exchange(t.Context(), input.Origin, githubCode{Code: input.Code, Verifier: input.Verifier}); err == nil {
		t.Fatal("accepted replay")
	}
	for _, step := range []struct {
		path   string
		status int
	}{{"/user/repos", 200}, {"/revoke", 204}, {"/user/repos", 401}} {
		req, _ := http.NewRequestWithContext(t.Context(), "POST", endpoint+step.path, nil)
		req.Header.Set("Authorization", "Bearer "+string(token))
		response, err := http.DefaultTransport.RoundTrip(req)
		if err != nil {
			t.Fatal(err)
		}
		io.Copy(io.Discard, response.Body)
		response.Body.Close()
		if response.StatusCode != step.status {
			t.Fatalf("%s: unexpected status %d", step.path, response.StatusCode)
		}
	}
}
