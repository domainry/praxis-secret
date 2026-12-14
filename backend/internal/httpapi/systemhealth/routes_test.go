package systemhealth

import (
	"context"
	"errors"
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestHealthHandlerExposesOnlyHealthUntilIdentityBindingIsPublished(t *testing.T) {
	handler := NewHealthHandler(func(_ context.Context) error { return nil })
	for _, path := range []string{"/live", "/ready"} {
		request := httptest.NewRequest(http.MethodGet, path, nil)
		request.Header.Set("Origin", "https://attacker.example")
		response := httptest.NewRecorder()
		handler.ServeHTTP(response, request)
		if response.Code != http.StatusOK || response.Header().Get("Access-Control-Allow-Origin") != "" ||
			response.Header().Get("Content-Security-Policy") == "" {
			t.Fatalf("path=%s status=%d headers=%v", path, response.Code, response.Header())
		}
	}
	request := httptest.NewRequest(http.MethodPost, "/v1/secrets", nil)
	response := httptest.NewRecorder()
	handler.ServeHTTP(response, request)
	if response.Code != http.StatusNotFound {
		t.Fatalf("legacy secret endpoint remained reachable: %d", response.Code)
	}
}

func TestReadinessFailsClosed(t *testing.T) {
	handler := NewHealthHandler(func(_ context.Context) error { return errors.New("database unavailable") })
	response := httptest.NewRecorder()
	handler.ServeHTTP(response, httptest.NewRequest(http.MethodGet, "/ready", nil))
	if response.Code != http.StatusServiceUnavailable {
		t.Fatalf("status=%d", response.Code)
	}
}
