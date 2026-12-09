package secretvault

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"log/slog"
	"net/http"
	"strconv"
	"strings"
	"time"

	identityhttp "github.com/domainry/domainry-identity-sdk/httpmiddleware"
	"github.com/domainry/praxis-identity/serviceidentity"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
	handlers "github.com/domainry/praxis-secret/internal/handlers/secretvault"
)

const (
	ServiceUsePath                = "/api/secret-service/v1/use"
	serviceUseRequestBodyLimit    = int64(4 << 10)
	maximumServiceTokenTimeToLive = 5*time.Minute + domain.PrincipalClockSkew
)

var useValueGrant = serviceidentity.Grant{Resource: "secret_value", Action: "use"}

type ServicePrincipalVerifier interface {
	Verify(string, string, serviceidentity.Grant, time.Time) (serviceidentity.Principal, error)
}

type ServiceSecurityAuditor interface {
	RecordServiceSecurityEvent(context.Context, domain.ServiceSecurityEvent) error
}

type ServiceDependencies struct {
	Verifier     ServicePrincipalVerifier
	Capabilities handlers.UseCapabilities
	Authorizer   handlers.UseAuthorizer
	Protector    handlers.ValueProtector
	IDs          handlers.IDGenerator
	Clock        handlers.Clock
	Auditor      ServiceSecurityAuditor
}

type serviceHandler struct {
	verifier     ServicePrincipalVerifier
	capabilities handlers.UseCapabilities
	authorizer   handlers.UseAuthorizer
	protector    handlers.ValueProtector
	ids          handlers.IDGenerator
	clock        handlers.Clock
	auditor      ServiceSecurityAuditor
	mux          *http.ServeMux
}

func NewService(dependencies ServiceDependencies) (http.Handler, error) {
	if dependencies.Verifier == nil || dependencies.Capabilities == nil || dependencies.Authorizer == nil || dependencies.Protector == nil ||
		dependencies.IDs == nil || dependencies.Clock == nil || dependencies.Auditor == nil {
		return nil, errors.New("secret service dependencies are required")
	}
	handler := &serviceHandler{
		verifier: dependencies.Verifier, capabilities: dependencies.Capabilities, authorizer: dependencies.Authorizer,
		protector: dependencies.Protector, ids: dependencies.IDs, clock: dependencies.Clock,
		auditor: dependencies.Auditor,
		mux:     http.NewServeMux(),
	}
	handler.mux.HandleFunc(ServiceUsePath, handler.use)
	return handler, nil
}

func (handler *serviceHandler) ServeHTTP(response http.ResponseWriter, request *http.Request) {
	setSecurityHeaders(response)
	handler.mux.ServeHTTP(response, request)
}

type useRequest struct {
	UserID             string `json:"user_id"`
	RuntimeID          string `json:"runtime_id"`
	WorkspaceID        string `json:"workspace_id"`
	GrantID            string `json:"grant_id"`
	SecretID           string `json:"secret_id"`
	RouteKey           string `json:"route_key"`
	RouteRevision      string `json:"route_revision"`
	ConnectionKey      string `json:"connection_key"`
	ConnectionRevision string `json:"connection_revision"`
	Purpose            string `json:"purpose"`
}

func (handler *serviceHandler) use(response http.ResponseWriter, request *http.Request) {
	token, status, reason, ok := validateServiceRequestShape(request)
	if !ok {
		publicCode := "invalid_request"
		if status == http.StatusUnauthorized {
			publicCode = "unauthorized"
		}
		handler.reject(response, request, status, publicCode, reason, nil)
		return
	}
	now := handler.clock.Now().UTC()
	verified, err := handler.verifier.Verify(token, domain.SecretAudience, useValueGrant, now)
	if err != nil {
		handler.reject(response, request, http.StatusUnauthorized, "unauthorized", domain.ServiceRejectAuthentication, nil)
		return
	}
	principal := domain.Principal{
		Type: domain.PrincipalService, TenantID: verified.TenantID, SubjectID: verified.Subject,
		ApplicationKey: verified.ApplicationKey, Audience: verified.Audience,
		AuthorizationRevision: verified.AuthorizationRevision, Capabilities: []domain.Capability{domain.CapabilityUseValue},
		IssuedAt: verified.IssuedAt.UTC(), ExpiresAt: verified.ExpiresAt.UTC(),
	}
	if strings.TrimSpace(verified.WorkloadKeyID) == "" || verified.Assurance != serviceidentity.WorkloadKeyAssurance ||
		len(verified.Grants) != 1 || verified.Grants[0] != useValueGrant || principal.TenantID == "" ||
		principal.SubjectID != "service:"+principal.ApplicationKey ||
		(principal.ApplicationKey != domain.GatewayApplication && principal.ApplicationKey != domain.GitBrokerApplication) ||
		principal.Audience != domain.SecretAudience || principal.AuthorizationRevision == "" ||
		!principal.ValidAt(now) || principal.ExpiresAt.After(now.Add(maximumServiceTokenTimeToLive)) {
		handler.reject(response, request, http.StatusForbidden, "forbidden", domain.ServiceRejectPrincipalScope, &principal)
		return
	}
	var input useRequest
	if err := decodeServiceJSON(response, request, &input); err != nil {
		handler.reject(response, request, http.StatusBadRequest, "invalid_request", domain.ServiceRejectRequestBody, &principal)
		return
	}
	if !domain.ValidUseProfile(principal.ApplicationKey, principal.Audience, strings.TrimSpace(input.Purpose)) {
		handler.reject(response, request, http.StatusForbidden, "forbidden", domain.ServiceRejectPrincipalScope, &principal)
		return
	}
	value, err := handlers.Use(request.Context(), handler.capabilities, handler.authorizer, handler.protector, handler.ids, handler.clock, handlers.UseCommand{
		Principal: principal, UserID: input.UserID, RuntimeID: input.RuntimeID, WorkspaceID: input.WorkspaceID,
		GrantID: input.GrantID, SecretID: input.SecretID,
		RouteKey: input.RouteKey, RouteRevision: input.RouteRevision, ConnectionKey: input.ConnectionKey,
		ConnectionRevision: input.ConnectionRevision, Purpose: input.Purpose,
	})
	if err != nil {
		handler.reject(response, request, serviceErrorStatus(err), serviceErrorCode(err), serviceRejectionReason(err), &principal)
		return
	}
	defer value.Destroy()
	content := value.Bytes()
	defer erase(content)
	response.Header().Set("Content-Type", "application/octet-stream")
	response.Header().Set("Content-Length", strconv.Itoa(len(content)))
	response.Header().Set("Cache-Control", "no-store, no-transform")
	response.WriteHeader(http.StatusOK)
	_, _ = response.Write(content)
}

func validateServiceRequestShape(request *http.Request) (string, int, domain.ServiceSecurityReason, bool) {
	if request == nil || request.Method != http.MethodPost || request.URL.Path != ServiceUsePath ||
		request.URL.RawQuery != "" || request.ContentLength > serviceUseRequestBodyLimit || len(request.TransferEncoding) != 0 {
		return "", http.StatusBadRequest, domain.ServiceRejectRequestShape, false
	}
	for _, header := range []string{
		"Origin", "Cookie", "Referer", "Forwarded", "X-Forwarded-For", "X-Forwarded-Host", "X-Forwarded-Proto",
		"X-Tenant-ID", "X-Domainry-Tenant-ID", "X-Praxis-Tenant-ID", "X-User-ID", "X-Domainry-User-ID",
		"X-Principal-ID", "X-Authorization-Revision", "DPoP", "Idempotency-Key", "Content-Encoding",
	} {
		if len(request.Header.Values(header)) != 0 {
			return "", http.StatusBadRequest, domain.ServiceRejectRequestShape, false
		}
	}
	contentTypes := request.Header.Values("Content-Type")
	accepts := request.Header.Values("Accept")
	if len(contentTypes) != 1 || strings.ToLower(strings.TrimSpace(contentTypes[0])) != "application/json" ||
		len(accepts) != 1 || strings.ToLower(strings.TrimSpace(accepts[0])) != "application/octet-stream" {
		return "", http.StatusBadRequest, domain.ServiceRejectRequestShape, false
	}
	values := request.Header.Values("Authorization")
	if len(values) != 1 || strings.Contains(values[0], ",") {
		return "", http.StatusUnauthorized, domain.ServiceRejectAuthorization, false
	}
	token, ok := identityhttp.BearerToken(request)
	if !ok {
		return "", http.StatusUnauthorized, domain.ServiceRejectAuthorization, false
	}
	return token, http.StatusOK, "", true
}

func decodeServiceJSON(response http.ResponseWriter, request *http.Request, target any) error {
	request.Body = http.MaxBytesReader(response, request.Body, serviceUseRequestBodyLimit)
	decoder := json.NewDecoder(request.Body)
	decoder.DisallowUnknownFields()
	if err := decoder.Decode(target); err != nil {
		return err
	}
	if err := decoder.Decode(&struct{}{}); err != io.EOF {
		return errors.New("service request body contains trailing data")
	}
	return nil
}

func (handler *serviceHandler) reject(
	response http.ResponseWriter,
	request *http.Request,
	status int,
	publicCode string,
	reason domain.ServiceSecurityReason,
	principal *domain.Principal,
) {
	if status == http.StatusUnauthorized {
		response.Header().Set("WWW-Authenticate", "Bearer")
	}
	handler.recordRejection(request, reason, principal)
	writeServiceError(response, status, publicCode)
}

func (handler *serviceHandler) recordRejection(
	request *http.Request,
	reason domain.ServiceSecurityReason,
	principal *domain.Principal,
) {
	if request == nil {
		return
	}
	eventID, err := handler.ids.NewID("event")
	if err != nil {
		slog.Error("secret service security audit identifier unavailable")
		return
	}
	event := domain.ServiceSecurityEvent{
		EventID: eventID, Event: domain.ServiceSecurityEventRejected,
		EndpointPolicy: domain.ServiceUseEndpointPolicy, Method: domain.ServiceUseMethod,
		Reason: reason, OccurredAt: handler.clock.Now().UTC(),
	}
	if principal != nil && principal.Validate() == nil {
		event.TenantID = principal.TenantID
		event.ApplicationKey = principal.ApplicationKey
		event.AuthorizationRevision = principal.AuthorizationRevision
	}
	if event.Validate() != nil {
		return
	}
	auditContext, cancel := context.WithTimeout(context.WithoutCancel(request.Context()), 500*time.Millisecond)
	defer cancel()
	if err := handler.auditor.RecordServiceSecurityEvent(auditContext, event); err != nil {
		slog.Error("secret service security audit failed")
	}
}

func serviceErrorStatus(err error) int {
	switch {
	case errors.Is(err, domain.ErrForbidden):
		return http.StatusForbidden
	case errors.Is(err, domain.ErrNotFound):
		return http.StatusNotFound
	case errors.Is(err, domain.ErrInvalid), errors.Is(err, domain.ErrConflict):
		return http.StatusConflict
	default:
		return http.StatusServiceUnavailable
	}
}

func serviceErrorCode(err error) string {
	if errors.Is(err, domain.ErrForbidden) {
		return "forbidden"
	}
	if errors.Is(err, domain.ErrNotFound) {
		return "not_found"
	}
	if errors.Is(err, domain.ErrInvalid) || errors.Is(err, domain.ErrConflict) {
		return "conflict"
	}
	return "unavailable"
}

func serviceRejectionReason(err error) domain.ServiceSecurityReason {
	switch {
	case errors.Is(err, domain.ErrForbidden):
		return domain.ServiceRejectGrantScope
	case errors.Is(err, domain.ErrNotFound):
		return domain.ServiceRejectSecretNotFound
	case errors.Is(err, domain.ErrInvalid), errors.Is(err, domain.ErrConflict):
		return domain.ServiceRejectGrantStateConflict
	default:
		return domain.ServiceRejectDependencyUnavailable
	}
}

func setSecurityHeaders(response http.ResponseWriter) {
	response.Header().Set("Cache-Control", "no-store")
	response.Header().Set("Content-Security-Policy", "default-src 'none'; frame-ancestors 'none'")
	response.Header().Set("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
	response.Header().Set("Referrer-Policy", "no-referrer")
	response.Header().Set("X-Content-Type-Options", "nosniff")
}

func writeServiceError(response http.ResponseWriter, status int, code string) {
	response.Header().Set("Content-Type", "application/json")
	response.Header().Set("Cache-Control", "no-store")
	response.WriteHeader(status)
	_ = json.NewEncoder(response).Encode(map[string]string{"error": code})
}

func erase(value []byte) {
	for index := range value {
		value[index] = 0
	}
}
