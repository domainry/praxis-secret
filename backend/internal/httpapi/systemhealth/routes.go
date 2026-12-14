package systemhealth

import (
	"context"
	"net/http"

	"github.com/domainry/domainry-foundation/httpresponse"
)

const ContractVersion = "praxis-secret-v2"

type HealthHandler struct {
	ready func(context.Context) error
	mux   *http.ServeMux
}

func NewHealthHandler(ready func(context.Context) error) http.Handler {
	handler := &HealthHandler{ready: ready, mux: http.NewServeMux()}
	handler.mux.HandleFunc("GET /live", handler.live)
	handler.mux.HandleFunc("GET /ready", handler.readiness)
	return handler
}

func (handler *HealthHandler) ServeHTTP(response http.ResponseWriter, request *http.Request) {
	response.Header().Set("Cache-Control", "no-store")
	response.Header().Set("Content-Security-Policy", "default-src 'none'; frame-ancestors 'none'")
	response.Header().Set("Referrer-Policy", "no-referrer")
	response.Header().Set("X-Content-Type-Options", "nosniff")
	handler.mux.ServeHTTP(response, request)
}

func (handler *HealthHandler) live(response http.ResponseWriter, _ *http.Request) {
	writeJSON(response, http.StatusOK, map[string]string{"status": "live", "contract": ContractVersion})
}

func (handler *HealthHandler) readiness(response http.ResponseWriter, request *http.Request) {
	if handler.ready == nil || handler.ready(request.Context()) != nil {
		httpresponse.WriteError(response, request, httpresponse.Failure{
			Status: http.StatusServiceUnavailable, Code: "secret.not_ready", Message: "not_ready",
		})
		return
	}
	writeJSON(response, http.StatusOK, map[string]string{"status": "ready", "contract": ContractVersion})
}

func writeJSON(response http.ResponseWriter, status int, value any) {
	httpresponse.WriteJSON(response, status, value)
}
