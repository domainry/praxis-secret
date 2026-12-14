package secretvault

import (
	"errors"
	"net/http"
	"strings"

	"github.com/domainry/domainry-foundation/action"
	identitysdk "github.com/domainry/domainry-identity-sdk"
	"github.com/domainry/praxis-identity-sdk/serviceidentity"
	domain "github.com/domainry/praxis-secret/internal/domain/secretvault"
)

const PermissionSourceOwner = "service:" + domain.SecretAudience

func PermissionDefinitions() []identitysdk.PermissionDefinition {
	return []identitysdk.PermissionDefinition{
		permissionDefinition(string(domain.CapabilityManageOwn), "Manage personal secrets", "管理个人密钥", "個人シークレットを管理"),
		permissionDefinition(string(domain.CapabilityManageTenant), "Manage organization secrets", "管理组织密钥", "組織シークレットを管理"),
		permissionDefinition(string(domain.CapabilityUseValue), "Use secret values", "使用密钥值", "シークレット値を使用"),
	}
}

func permissionDefinition(capability, english, chinese, japanese string) identitysdk.PermissionDefinition {
	separator := strings.LastIndexByte(capability, '.')
	resource, operation := capability[:separator], capability[separator+1:]
	return identitysdk.PermissionDefinition{
		PermissionKey: capability, ModuleKey: "secret", GroupKey: resource,
		ResourceKey: resource, OperationKey: operation, Label: english,
		Description: english, Category: "Secret Management", SourceKind: "module_http",
		GrantMode: "direct", ScopeKind: "none", DefaultLocale: "en",
		I18n: identitysdk.PermissionLocalizedText{
			"en":    {ModuleLabel: "Secrets", GroupLabel: "Secret management", ResourceLabel: english, OperationLabel: operation, Label: english, Description: english},
			"zh-CN": {ModuleLabel: "密钥", GroupLabel: "密钥管理", ResourceLabel: chinese, OperationLabel: "管理", Label: chinese, Description: chinese},
			"ja":    {ModuleLabel: "シークレット", GroupLabel: "シークレット管理", ResourceLabel: japanese, OperationLabel: "管理", Label: japanese, Description: japanese},
		},
	}
}

func NewPermissionUsageRoutes(verifier *serviceidentity.Verifier, catalogTenant string) (http.Handler, error) {
	registry := action.NewRegistry()
	for _, definition := range PermissionDefinitions() {
		usage, err := permissionUsage(definition)
		if err != nil {
			return nil, err
		}
		if err := registry.Register(usage); err != nil {
			return nil, err
		}
	}
	if err := registry.Freeze(); err != nil {
		return nil, err
	}
	return serviceidentity.NewPermissionUsageHandler(verifier, registry, domain.SecretAudience, catalogTenant)
}

func permissionUsage(definition identitysdk.PermissionDefinition) (action.ActionDefinition, error) {
	for _, policy := range managementEndpointPolicyTemplates {
		if string(policy.Capability) == definition.PermissionKey {
			return serviceidentity.PermissionAction(PermissionSourceOwner, definition, string(policy.Method), policy.PathPattern, string(policy.Method) != http.MethodGet), nil
		}
	}
	if definition.PermissionKey == string(domain.CapabilityUseValue) {
		usage := serviceidentity.PermissionAction(PermissionSourceOwner, definition, http.MethodPost, ServiceUsePath, true)
		usage.Exposures = []action.Exposure{action.ExposureOps}
		usage.IdempotencyDecision = "not_applicable"
		return usage, nil
	}
	return action.ActionDefinition{}, errors.New("Secret permission has no executable usage")
}
