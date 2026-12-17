package secretvault

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/url"
	"regexp"
	"strings"
	"time"
)

// GitHubApp exchanges an authorization code directly into the vault. Neither
// the application secret nor the resulting access token goes to the console.
type GitHubApp struct {
	ClientID, ClientSecret string
	transport              http.RoundTripper
}

type githubCode struct {
	Code     string `json:"code"`
	Verifier string `json:"verifier"`
}

var githubCodePattern = regexp.MustCompile("^[a-zA-Z0-9_-]{8,128}$")
var githubVerifierPattern = regexp.MustCompile("^[a-zA-Z0-9_-]{43}$")

func (app GitHubApp) exchange(ctx context.Context, origin string, input githubCode) ([]byte, error) {
	invalid := errors.New("github authorization unavailable")
	if app.ClientID == "" || app.ClientSecret == "" || origin == "" || !githubCodePattern.MatchString(input.Code) || !githubVerifierPattern.MatchString(input.Verifier) {
		return nil, invalid
	}
	form := url.Values{"code": {input.Code}, "code_verifier": {input.Verifier}, "client_id": {app.ClientID}, "client_secret": {app.ClientSecret}, "redirect_uri": {origin + "/"}}
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://github.com/login/oauth/access_token", strings.NewReader(form.Encode()))
	if err != nil {
		return nil, invalid
	}
	req.Header.Set("Accept", "application/json")
	req.Header.Set("Content-Type", "application/x-www-form-urlencoded")
	client := http.Client{Transport: app.transport, Timeout: 12 * time.Second, CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	res, err := client.Do(req)
	if err != nil {
		return nil, invalid
	}
	defer res.Body.Close()
	if res.StatusCode != 200 {
		return nil, invalid
	}
	var result struct {
		AccessToken string `json:"access_token"`
		TokenType   string `json:"token_type"`
		Scope       string `json:"scope"`
		Error       string `json:"error"`
	}
	body, err := io.ReadAll(io.LimitReader(res.Body, 16385))
	defer erase(body)
	if err != nil || len(body) > 16384 || json.Unmarshal(body, &result) != nil || result.Error != "" || !strings.EqualFold(result.TokenType, "bearer") || result.AccessToken == "" || len(result.AccessToken) > 4096 {
		return nil, invalid
	}
	for _, scope := range strings.Split(result.Scope, ",") {
		if strings.TrimSpace(scope) == "repo" {
			return []byte(result.AccessToken), nil
		}
	}
	return nil, invalid
}
