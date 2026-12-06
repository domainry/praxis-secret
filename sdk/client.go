package secret

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strings"
	"time"
)

type Client struct {
	endpoint string
	token    string
	http     *http.Client
}

func NewClient(endpoint, token string, client *http.Client) (*Client, error) {
	parsed, err := url.Parse(strings.TrimSpace(endpoint))
	if err != nil || parsed.Scheme == "" || parsed.Host == "" || strings.TrimSpace(token) == "" {
		return nil, fmt.Errorf("secret client endpoint and token are required")
	}
	if client == nil {
		client = &http.Client{Timeout: 5 * time.Second}
	}
	return &Client{endpoint: strings.TrimRight(parsed.String(), "/"), token: token, http: client}, nil
}

func (c *Client) List(ctx context.Context, tenantID string) (Page, error) {
	var page Page
	err := c.request(ctx, http.MethodGet, "/v1/secrets?tenant_id="+url.QueryEscape(tenantID), nil, &page)
	return page, err
}

func (c *Client) Create(ctx context.Context, request CreateSecretRequest, idempotencyKey string) (Metadata, error) {
	var metadata Metadata
	err := c.requestWithKey(ctx, http.MethodPost, "/v1/secrets", request, idempotencyKey, &metadata)
	return metadata, err
}

func (c *Client) Rotate(ctx context.Context, secretID string, request RotateSecretRequest, idempotencyKey string) (Metadata, error) {
	var metadata Metadata
	err := c.requestWithKey(ctx, http.MethodPost, "/v1/secrets/"+url.PathEscape(secretID)+"/rotate", request, idempotencyKey, &metadata)
	return metadata, err
}

func (c *Client) Revoke(ctx context.Context, secretID string, request RevokeSecretRequest, idempotencyKey string) (Metadata, error) {
	var metadata Metadata
	err := c.requestWithKey(ctx, http.MethodPost, "/v1/secrets/"+url.PathEscape(secretID)+"/revoke", request, idempotencyKey, &metadata)
	return metadata, err
}

func (c *Client) Lease(ctx context.Context, request LeaseRequest, idempotencyKey string) (Lease, error) {
	var lease Lease
	err := c.requestWithKey(ctx, http.MethodPost, "/v1/secret-leases", request, idempotencyKey, &lease)
	return lease, err
}

func (c *Client) Redeem(ctx context.Context, token string) (RedeemedSecret, error) {
	var redeemed RedeemedSecret
	err := c.request(ctx, http.MethodPost, "/v1/secret-leases/redeem", RedeemRequest{Token: token}, &redeemed)
	return redeemed, err
}

func (c *Client) requestWithKey(ctx context.Context, method, path string, input any, key string, output any) error {
	headers := http.Header{}
	headers.Set("Idempotency-Key", strings.TrimSpace(key))
	return c.do(ctx, method, path, input, output, headers)
}

func (c *Client) request(ctx context.Context, method, path string, input, output any) error {
	return c.do(ctx, method, path, input, output, nil)
}

func (c *Client) do(ctx context.Context, method, path string, input, output any, headers http.Header) error {
	var body io.Reader
	if input != nil {
		content, err := json.Marshal(input)
		if err != nil {
			return err
		}
		body = bytes.NewReader(content)
	}
	request, err := http.NewRequestWithContext(ctx, method, c.endpoint+path, body)
	if err != nil {
		return err
	}
	request.Header.Set("Authorization", "Bearer "+c.token)
	request.Header.Set("Accept", "application/json")
	if input != nil {
		request.Header.Set("Content-Type", "application/json")
	}
	for name, values := range headers {
		for _, value := range values {
			request.Header.Add(name, value)
		}
	}
	response, err := c.http.Do(request)
	if err != nil {
		return err
	}
	defer response.Body.Close()
	if response.StatusCode < 200 || response.StatusCode >= 300 {
		failure, _ := io.ReadAll(io.LimitReader(response.Body, 4096))
		return fmt.Errorf("secret service returned %d: %s", response.StatusCode, strings.TrimSpace(string(failure)))
	}
	if output == nil || response.StatusCode == http.StatusNoContent {
		return nil
	}
	return json.NewDecoder(io.LimitReader(response.Body, 1<<20)).Decode(output)
}
