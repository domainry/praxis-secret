package secretvault

import "time"

const (
	ManagementRateLimitScopeTenantUserEndpoint = "tenant_user_endpoint"
	MaximumManagementRateLimitRequests         = 10_000
	MaximumManagementRateLimitWindowSeconds    = 3_600
)

type ManagementRateLimitRequest struct {
	TenantID        string
	UserID          string
	EndpointPolicy  string
	Scope           string
	MaximumRequests int64
	WindowSeconds   int64
}

func (request ManagementRateLimitRequest) HasValidScope() bool {
	return Identifier(request.TenantID).IsValid() &&
		Identifier(request.UserID).IsValid() &&
		Identifier(request.EndpointPolicy).IsValid() &&
		request.Scope == ManagementRateLimitScopeTenantUserEndpoint
}

func (request ManagementRateLimitRequest) HasValidQuota() bool {
	return request.MaximumRequests >= 1 && request.MaximumRequests <= MaximumManagementRateLimitRequests
}

func (request ManagementRateLimitRequest) HasValidWindow() bool {
	return request.WindowSeconds >= 1 && request.WindowSeconds <= MaximumManagementRateLimitWindowSeconds
}

func (request ManagementRateLimitRequest) Validate() error {
	if !request.HasValidScope() || !request.HasValidQuota() || !request.HasValidWindow() {
		return ErrInvalid
	}
	return nil
}

type ManagementRateLimitDecision struct {
	Allowed    bool
	RetryAfter time.Duration
}

func (decision ManagementRateLimitDecision) Validate() error {
	if decision.Allowed {
		if decision.RetryAfter != 0 {
			return ErrInvalid
		}
		return nil
	}
	if decision.RetryAfter <= 0 || decision.RetryAfter > time.Hour {
		return ErrInvalid
	}
	return nil
}
