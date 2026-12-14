package httpapi

import (
	"errors"
	"net/http"

	monitoringsdk "github.com/domainry/domainry-monitoring-sdk"
	"github.com/domainry/praxis-identity-sdk/serviceidentity"
	"github.com/domainry/praxis-secret/internal/httpapi/browseridentity"
	"github.com/domainry/praxis-secret/internal/httpapi/frontendmodule"
	"github.com/domainry/praxis-secret/internal/httpapi/secretmonitoring"
	"github.com/domainry/praxis-secret/internal/httpapi/secretvault"
)

type RouterDependencies struct {
	Health           http.Handler
	Monitoring       http.Handler
	Management       http.Handler
	BrowserIdentity  http.Handler
	FrontendModule   http.Handler
	Service          http.Handler
	PermissionUsages http.Handler
}

func NewRouter(dependencies RouterDependencies) (http.Handler, error) {
	if dependencies.Health == nil || dependencies.Monitoring == nil || dependencies.Management == nil ||
		dependencies.BrowserIdentity == nil || dependencies.FrontendModule == nil || dependencies.Service == nil {
		return nil, errors.New("secret HTTP router dependencies are required")
	}
	router := http.NewServeMux()
	router.Handle("/live", dependencies.Health)
	router.Handle("/ready", dependencies.Health)
	router.Handle(secretvault.ManagementBasePath+"/", dependencies.Management)
	router.Handle(browseridentity.BasePath+"/", dependencies.BrowserIdentity)
	router.Handle(secretvault.ServiceUsePath, dependencies.Service)
	router.Handle(frontendmodule.ModuleBasePath+"/", dependencies.FrontendModule)
	router.Handle(secretmonitoring.MetricsPath, dependencies.Monitoring)
	router.Handle(monitoringsdk.InternalDescriptorPath, dependencies.Monitoring)
	router.Handle(monitoringsdk.InternalSnapshotPath, dependencies.Monitoring)
	if dependencies.PermissionUsages != nil {
		router.Handle(serviceidentity.PermissionUsagePath, dependencies.PermissionUsages)
	}
	return router, nil
}
