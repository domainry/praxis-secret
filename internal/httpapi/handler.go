package httpapi

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"strings"

	"github.com/domainry/domainry-secret/internal/persistence"
	"github.com/domainry/domainry-secret/internal/service"
	"github.com/domainry/domainry-secret/internal/serviceauth"
	secret "github.com/domainry/domainry-secret/sdk"
)

type Handler struct {
	service *service.Service
	auth    *serviceauth.Registry
	ready   func(context.Context) error
	mux     *http.ServeMux
}

func New(app *service.Service, auth *serviceauth.Registry, ready func(context.Context) error) http.Handler {
	handler := &Handler{service: app, auth: auth, ready: ready, mux: http.NewServeMux()}
	handler.mux.HandleFunc("GET /live", handler.live)
	handler.mux.HandleFunc("GET /ready", handler.readiness)
	handler.mux.HandleFunc("GET /v1/secrets", handler.authorize(serviceauth.OperationMetadata, handler.list))
	handler.mux.HandleFunc("POST /v1/secrets", handler.authorize(serviceauth.OperationWrite, handler.create))
	handler.mux.HandleFunc("POST /v1/secrets/{secretID}/rotate", handler.authorize(serviceauth.OperationWrite, handler.rotate))
	handler.mux.HandleFunc("POST /v1/secrets/{secretID}/revoke", handler.authorize(serviceauth.OperationWrite, handler.revoke))
	handler.mux.HandleFunc("POST /v1/secret-leases", handler.authorize(serviceauth.OperationLease, handler.lease))
	handler.mux.HandleFunc("POST /v1/secret-leases/redeem", handler.authorize(serviceauth.OperationRedeem, handler.redeem))
	return handler
}

func (h *Handler) ServeHTTP(response http.ResponseWriter, request *http.Request) {
	response.Header().Set("Cache-Control", "no-store")
	response.Header().Set("X-Content-Type-Options", "nosniff")
	h.mux.ServeHTTP(response, request)
}

func (h *Handler) live(response http.ResponseWriter, _ *http.Request) {
	writeJSON(response, http.StatusOK, map[string]string{"status": "live", "contract": secret.ContractVersion})
}

func (h *Handler) readiness(response http.ResponseWriter, request *http.Request) {
	if h.ready == nil || h.ready(request.Context()) != nil {
		writeError(response, http.StatusServiceUnavailable, "not_ready")
		return
	}
	writeJSON(response, http.StatusOK, map[string]string{"status": "ready", "contract": secret.ContractVersion})
}

func (h *Handler) list(response http.ResponseWriter, request *http.Request, _ serviceauth.Principal) {
	page, err := h.service.List(request.Context(), request.URL.Query().Get("tenant_id"))
	if err != nil {
		writeServiceError(response, err)
		return
	}
	writeJSON(response, http.StatusOK, page)
}

func (h *Handler) create(response http.ResponseWriter, request *http.Request, principal serviceauth.Principal) {
	var input secret.CreateSecretRequest
	if err := decodeJSON(request, &input); err != nil {
		writeError(response, http.StatusBadRequest, "invalid_json")
		return
	}
	metadata, replayed, err := h.service.Create(request.Context(), input, request.Header.Get("Idempotency-Key"), principal.CallerID)
	if err != nil {
		writeServiceError(response, err)
		return
	}
	writeReplay(response, replayed)
	writeJSON(response, http.StatusCreated, metadata)
}

func (h *Handler) rotate(response http.ResponseWriter, request *http.Request, principal serviceauth.Principal) {
	var input secret.RotateSecretRequest
	if err := decodeJSON(request, &input); err != nil {
		writeError(response, http.StatusBadRequest, "invalid_json")
		return
	}
	metadata, replayed, err := h.service.Rotate(request.Context(), request.PathValue("secretID"), input, request.Header.Get("Idempotency-Key"), principal.CallerID)
	if err != nil {
		writeServiceError(response, err)
		return
	}
	writeReplay(response, replayed)
	writeJSON(response, http.StatusOK, metadata)
}

func (h *Handler) revoke(response http.ResponseWriter, request *http.Request, principal serviceauth.Principal) {
	var input secret.RevokeSecretRequest
	if err := decodeJSON(request, &input); err != nil {
		writeError(response, http.StatusBadRequest, "invalid_json")
		return
	}
	metadata, replayed, err := h.service.Revoke(request.Context(), request.PathValue("secretID"), input, request.Header.Get("Idempotency-Key"), principal.CallerID)
	if err != nil {
		writeServiceError(response, err)
		return
	}
	writeReplay(response, replayed)
	writeJSON(response, http.StatusOK, metadata)
}

func (h *Handler) lease(response http.ResponseWriter, request *http.Request, principal serviceauth.Principal) {
	var input secret.LeaseRequest
	if err := decodeJSON(request, &input); err != nil {
		writeError(response, http.StatusBadRequest, "invalid_json")
		return
	}
	lease, replayed, err := h.service.Lease(request.Context(), input, request.Header.Get("Idempotency-Key"), principal.CallerID)
	if err != nil {
		writeServiceError(response, err)
		return
	}
	writeReplay(response, replayed)
	writeJSON(response, http.StatusCreated, lease)
}

func (h *Handler) redeem(response http.ResponseWriter, request *http.Request, principal serviceauth.Principal) {
	var input secret.RedeemRequest
	if err := decodeJSON(request, &input); err != nil {
		writeError(response, http.StatusBadRequest, "invalid_json")
		return
	}
	redeemed, err := h.service.Redeem(request.Context(), input, principal.CallerID)
	if err != nil {
		writeServiceError(response, err)
		return
	}
	writeJSON(response, http.StatusOK, redeemed)
}

type authorizedHandler func(http.ResponseWriter, *http.Request, serviceauth.Principal)

func (h *Handler) authorize(operation serviceauth.Operation, next authorizedHandler) http.HandlerFunc {
	return func(response http.ResponseWriter, request *http.Request) {
		token := strings.TrimSpace(strings.TrimPrefix(request.Header.Get("Authorization"), "Bearer "))
		principal, ok := h.auth.Authenticate(token, operation)
		if !ok {
			response.Header().Set("WWW-Authenticate", "Bearer")
			writeError(response, http.StatusUnauthorized, "unauthorized")
			return
		}
		next(response, request, principal)
	}
}

func decodeJSON(request *http.Request, target any) error {
	decoder := json.NewDecoder(io.LimitReader(request.Body, 1<<20))
	decoder.DisallowUnknownFields()
	if err := decoder.Decode(target); err != nil {
		return err
	}
	if err := decoder.Decode(&struct{}{}); !errors.Is(err, io.EOF) {
		return errors.New("request body must contain one JSON value")
	}
	return nil
}

func writeReplay(response http.ResponseWriter, replayed bool) {
	if replayed {
		response.Header().Set("Idempotency-Replayed", "true")
	}
}

func writeServiceError(response http.ResponseWriter, err error) {
	switch {
	case errors.Is(err, service.ErrInvalid):
		writeError(response, http.StatusBadRequest, "invalid_request")
	case errors.Is(err, persistence.ErrNotFound):
		writeError(response, http.StatusNotFound, "not_found")
	case errors.Is(err, persistence.ErrConflict):
		writeError(response, http.StatusConflict, "conflict")
	case errors.Is(err, persistence.ErrExpired):
		writeError(response, http.StatusGone, "lease_expired")
	case errors.Is(err, persistence.ErrConsumed):
		writeError(response, http.StatusGone, "lease_consumed")
	default:
		writeError(response, http.StatusInternalServerError, "internal_error")
	}
}

func writeError(response http.ResponseWriter, status int, code string) {
	writeJSON(response, status, map[string]string{"error": code})
}

func writeJSON(response http.ResponseWriter, status int, value any) {
	response.Header().Set("Content-Type", "application/json")
	response.WriteHeader(status)
	_ = json.NewEncoder(response).Encode(value)
}
