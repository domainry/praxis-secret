package secretmonitoring

import (
	"errors"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	monitoringsdk "github.com/domainry/domainry-monitoring-sdk"
	"github.com/domainry/praxis-identity-sdk/serviceidentity"
	monitoringruntime "github.com/domainry/praxis-secret/internal/runtimebindings/secretmonitoring"
)

var monitoringTestNow = time.Date(2026, time.December, 11, 12, 0, 0, 0, time.UTC)

type verifierStub struct {
	principal serviceidentity.Principal
	err       error
}

func (stub verifierStub) Verify(string, string, serviceidentity.Grant, time.Time) (serviceidentity.Principal, error) {
	return stub.principal, stub.err
}

func monitoringPrincipal(caller string, grant serviceidentity.Grant) serviceidentity.Principal {
	return serviceidentity.Principal{
		Subject: "service:" + caller, Audience: audience, TenantID: "tenant-from-token", ApplicationKey: caller,
		WorkloadKeyID: "workload-key", AuthorizationRevision: "revision-a", Grants: []serviceidentity.Grant{grant},
		Assurance: serviceidentity.WorkloadKeyAssurance, IssuedAt: monitoringTestNow.Add(-time.Minute), ExpiresAt: monitoringTestNow.Add(time.Minute),
	}
}

func monitoringRoutes(t *testing.T, principal serviceidentity.Principal) *Routes {
	t.Helper()
	return monitoringRoutesWithRecorder(t, principal, monitoringruntime.NewRecorder())
}

func monitoringRoutesWithRecorder(t *testing.T, principal serviceidentity.Principal, recorder *monitoringruntime.Recorder) *Routes {
	t.Helper()
	providers, err := monitoringruntime.NewProviderFactory(recorder, monitoringruntime.Configuration{})
	if err != nil {
		t.Fatal(err)
	}
	routes, err := NewRoutes(verifierStub{principal: principal}, providers)
	if err != nil {
		t.Fatal(err)
	}
	routes.now = func() time.Time { return monitoringTestNow }
	return routes
}

func monitoringRequest(path, accept string) *http.Request {
	request := httptest.NewRequest(http.MethodGet, path, nil)
	request.Header.Set("Authorization", "Bearer service-token")
	if accept != "" {
		request.Header.Set("Accept", accept)
	}
	return request
}

func TestSnapshotDoesNotExposePrincipalTenantOrSecretMaterial(t *testing.T) {
	response := httptest.NewRecorder()
	monitoringRoutes(t, monitoringPrincipal(snapshotCaller, snapshotGrant)).ServeHTTP(
		response,
		monitoringRequest(monitoringsdk.InternalSnapshotPath, "application/json"),
	)
	if response.Code != http.StatusOK {
		t.Fatalf("status=%d body=%s", response.Code, response.Body.String())
	}
	lower := strings.ToLower(response.Body.String())
	for _, forbidden := range []string{"tenant-from-token", "secret_id", "key_version", "ciphertext", "credential", "access_token"} {
		if strings.Contains(lower, forbidden) {
			t.Fatalf("snapshot leaked %q: %s", forbidden, response.Body.String())
		}
	}
}

func TestRoutesRejectCallerScopeBrowserContextAndBody(t *testing.T) {
	for _, mutate := range []func(*http.Request){
		func(request *http.Request) { request.Header.Set("X-Praxis-Tenant-ID", "tenant-attacker") },
		func(request *http.Request) { request.Header.Set("Origin", "https://attacker.example") },
		func(request *http.Request) { request.Header.Set("Cookie", "session=ambient") },
		func(request *http.Request) { request.Header.Set("Forwarded", "for=attacker") },
		func(request *http.Request) { request.Header.Set("DPoP", "proof") },
		func(request *http.Request) { request.URL.RawQuery = "tenant=attacker" },
	} {
		request := monitoringRequest(monitoringsdk.InternalSnapshotPath, "application/json")
		mutate(request)
		response := httptest.NewRecorder()
		monitoringRoutes(t, monitoringPrincipal(snapshotCaller, snapshotGrant)).ServeHTTP(response, request)
		if response.Code != http.StatusBadRequest {
			t.Fatalf("status=%d body=%s", response.Code, response.Body.String())
		}
	}
}

func TestRoutesRejectWrongCallerGrantLifetimeAndAmbiguousBearer(t *testing.T) {
	tests := map[string]func(*serviceidentity.Principal){
		"caller": func(principal *serviceidentity.Principal) { principal.ApplicationKey = "attacker" },
		"grant":  func(principal *serviceidentity.Principal) { principal.Grants = []serviceidentity.Grant{metricsGrant} },
		"lifetime": func(principal *serviceidentity.Principal) {
			principal.ExpiresAt = monitoringTestNow.Add(6 * time.Minute)
		},
	}
	for name, mutate := range tests {
		t.Run(name, func(t *testing.T) {
			principal := monitoringPrincipal(snapshotCaller, snapshotGrant)
			mutate(&principal)
			response := httptest.NewRecorder()
			monitoringRoutes(t, principal).ServeHTTP(response, monitoringRequest(monitoringsdk.InternalSnapshotPath, "application/json"))
			if response.Code != http.StatusForbidden {
				t.Fatalf("status=%d body=%s", response.Code, response.Body.String())
			}
		})
	}
	request := monitoringRequest(monitoringsdk.InternalSnapshotPath, "application/json")
	request.Header.Add("Authorization", "Bearer second")
	response := httptest.NewRecorder()
	monitoringRoutes(t, monitoringPrincipal(snapshotCaller, snapshotGrant)).ServeHTTP(response, request)
	if response.Code != http.StatusUnauthorized {
		t.Fatalf("duplicate bearer status=%d body=%s", response.Code, response.Body.String())
	}
}

func TestMetricsUseInstallationFactsAndDedicatedCaller(t *testing.T) {
	now := time.Now().UTC()
	recorder := monitoringruntime.NewRecorder()
	recorder.Record(monitoringruntime.EventSecretOperation, "tenant-a", true, now)
	recorder.Record(monitoringruntime.EventSecretOperation, "tenant-b", false, now)
	principal := monitoringPrincipal(metricsCaller, metricsGrant)
	principal.IssuedAt = now.Add(-time.Minute)
	principal.ExpiresAt = now.Add(time.Minute)
	routes := monitoringRoutesWithRecorder(t, principal, recorder)
	routes.now = func() time.Time { return now }
	response := httptest.NewRecorder()
	routes.ServeHTTP(response, monitoringRequest(MetricsPath, "application/openmetrics-text"))
	if response.Code != http.StatusOK {
		t.Fatalf("status=%d body=%s", response.Code, response.Body.String())
	}
	body := response.Body.String()
	if !strings.Contains(body, `domainry_owner_slo_total{owner="secret",key="operation"} 2`) {
		t.Fatalf("metrics did not aggregate installation facts: %s", body)
	}
	for _, forbidden := range []string{"tenant-a", "tenant-b", "tenant-from-token", "secret_id", "ciphertext", "credential", "token"} {
		if strings.Contains(strings.ToLower(body), forbidden) {
			t.Fatalf("metrics leaked %q: %s", forbidden, body)
		}
	}
}

func TestSnapshotAndMetricsCallersCannotCrossRoutes(t *testing.T) {
	tests := []struct {
		name      string
		path      string
		accept    string
		principal serviceidentity.Principal
	}{
		{
			name: "scraper cannot read snapshot", path: monitoringsdk.InternalSnapshotPath, accept: "application/json",
			principal: monitoringPrincipal(metricsCaller, snapshotGrant),
		},
		{
			name: "monitoring cannot scrape metrics", path: MetricsPath, accept: "application/openmetrics-text",
			principal: monitoringPrincipal(snapshotCaller, metricsGrant),
		},
	}
	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			response := httptest.NewRecorder()
			monitoringRoutes(t, test.principal).ServeHTTP(response, monitoringRequest(test.path, test.accept))
			if response.Code != http.StatusForbidden {
				t.Fatalf("status=%d body=%s", response.Code, response.Body.String())
			}
		})
	}
}

func TestRoutesRedactVerifierFailure(t *testing.T) {
	recorder := monitoringruntime.NewRecorder()
	providers, err := monitoringruntime.NewProviderFactory(recorder, monitoringruntime.Configuration{})
	if err != nil {
		t.Fatal(err)
	}
	routes, err := NewRoutes(
		verifierStub{err: errors.New("raw token and key parser detail")},
		providers,
	)
	if err != nil {
		t.Fatal(err)
	}
	routes.now = func() time.Time { return monitoringTestNow }
	response := httptest.NewRecorder()
	routes.ServeHTTP(response, monitoringRequest(monitoringsdk.InternalSnapshotPath, "application/json"))
	if response.Code != http.StatusForbidden || strings.Contains(response.Body.String(), "raw token") {
		t.Fatalf("status=%d body=%s", response.Code, response.Body.String())
	}
}
