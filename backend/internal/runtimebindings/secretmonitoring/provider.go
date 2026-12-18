package secretmonitoring

import (
	"context"
	"errors"
	"strings"
	"time"

	"github.com/domainry/domainry-monitoring-sdk/contract"
	"github.com/domainry/domainry-monitoring-sdk/modulehost"
)

const (
	ownerKey      = "secret"
	windowSeconds = int64(ObservationWindow / time.Second)
)

var descriptor = contract.SealOwnerDescriptor(contract.OwnerDescriptor{
	Owner: ownerKey, Module: "praxis_secret", Service: "praxis_secret", Topology: "saas", FreshnessSeconds: 30,
	CapacityKeys: []string{},
	QueueKeys: []string{
		"secret.lease_queue", "secret.revoke_queue", "secret.rotation_queue",
	},
	DependencyKeys: []string{"secret.kms", "secret.value_store"},
	SLOKeys:        []string{"secret.decryption", "secret.encryption", "secret.operation"},
})

type Configuration struct {
	KMSConfigured bool
	ValueProbe    func(context.Context) error
}

type ProviderFactory struct {
	recorder      *Recorder
	configuration Configuration
}

func NewProviderFactory(recorder *Recorder, configuration Configuration) (*ProviderFactory, error) {
	if recorder == nil {
		return nil, errors.New("Secret monitoring provider factory configuration is invalid")
	}
	return &ProviderFactory{recorder: recorder, configuration: configuration}, nil
}

func (factory *ProviderFactory) TenantProvider(tenantID string) (modulehost.Provider, error) {
	if factory == nil {
		return nil, errors.New("Secret monitoring provider factory is unavailable")
	}
	return NewTenantProvider(factory.recorder, tenantID, factory.configuration)
}

func (factory *ProviderFactory) InstallationProvider() (modulehost.Provider, error) {
	if factory == nil {
		return nil, errors.New("Secret monitoring provider factory is unavailable")
	}
	return NewInstallationProvider(factory.recorder, factory.configuration)
}

type Provider struct {
	readSnapshot  func(time.Time) Snapshot
	kmsConfigured bool
	valueProbe    func(context.Context) error
	now           func() time.Time
}

func NewTenantProvider(recorder *Recorder, tenantID string, configuration Configuration) (*Provider, error) {
	tenantID = strings.TrimSpace(tenantID)
	if recorder == nil || tenantID == "" {
		return nil, errors.New("Secret monitoring provider configuration is invalid")
	}
	return newProvider(func(observedAt time.Time) Snapshot {
		return recorder.Snapshot(tenantID, observedAt)
	}, configuration)
}

func NewInstallationProvider(recorder *Recorder, configuration Configuration) (*Provider, error) {
	if recorder == nil {
		return nil, errors.New("Secret monitoring provider configuration is invalid")
	}
	return newProvider(recorder.InstallationSnapshot, configuration)
}

func newProvider(readSnapshot func(time.Time) Snapshot, configuration Configuration) (*Provider, error) {
	if readSnapshot == nil {
		return nil, errors.New("Secret monitoring provider configuration is invalid")
	}
	return &Provider{
		readSnapshot: readSnapshot, kmsConfigured: configuration.KMSConfigured, valueProbe: configuration.ValueProbe,
		now: func() time.Time { return time.Now().UTC() },
	}, nil
}

func (*Provider) Descriptor() contract.OwnerDescriptor {
	return descriptor
}

func (provider *Provider) Observe(ctx context.Context) (contract.OwnerObservation, error) {
	if provider == nil || provider.readSnapshot == nil || provider.now == nil {
		return contract.OwnerObservation{}, errors.New("Secret monitoring provider is unavailable")
	}
	now := provider.now().UTC()
	facts := provider.readSnapshot(now)
	if !facts.Valid() {
		return contract.OwnerObservation{}, errors.New("Secret monitoring snapshot is unavailable")
	}
	kms := notConfiguredDependency("secret.kms", "key_management")
	if provider.kmsConfigured {
		kms = observedDependency("secret.kms", "key_management", facts.KMS, now)
	}
	observation := contract.OwnerObservation{
		Descriptor: descriptor,
		ObservedAt: now,
		Capacities: []contract.CapacityObservation{},
		Queues: []contract.QueueObservation{
			notConfiguredQueue("secret.lease_queue"),
			notConfiguredQueue("secret.revoke_queue"),
			notConfiguredQueue("secret.rotation_queue"),
		},
		Dependencies: []contract.DependencyObservation{
			kms,
			provider.valueDependency(ctx, facts.ValueStore, now),
		},
		SLOInputs: []contract.SLOInput{
			slo("secret.decryption", facts.Decryption, now),
			slo("secret.encryption", facts.Encryption, now),
			slo("secret.operation", facts.SecretOperation, now),
		},
		Controls: []contract.ControlDescriptor{},
	}
	observation.Status = ownerStatus(observation)
	observation = observation.Normalize()
	if err := observation.Validate(); err != nil {
		return contract.OwnerObservation{}, err
	}
	return observation, nil
}

func notConfiguredQueue(key string) contract.QueueObservation {
	return contract.QueueObservation{
		Key: key, Owner: ownerKey,
		Meta: contract.NotConfiguredMeta("secret_configuration", "operations"), State: contract.QueueStateUnknown,
	}
}

func observedDependency(key, kind string, facts OutcomeFacts, observedAt time.Time) contract.DependencyObservation {
	value := contract.DependencyObservation{Key: key, Owner: ownerKey, Kind: kind, Required: true}
	if facts.Total == 0 {
		value.Meta = contract.UnknownMeta("secret_dependency_outcomes", "availability", "dependency_not_observed")
		value.State = contract.DependencyUnknown
		return value
	}
	value.Meta = contract.AvailableMeta(observedAt, "secret_dependency_outcomes", "availability", windowSeconds)
	value.ErrorRatio = contract.Number(float64(facts.Bad) / float64(facts.Total))
	switch {
	case facts.Bad == 0:
		value.State = contract.DependencyAvailable
	case facts.Good == 0:
		value.State = contract.DependencyUnavailable
	default:
		value.State = contract.DependencyDegraded
	}
	return value
}

func notConfiguredDependency(key, kind string) contract.DependencyObservation {
	return contract.DependencyObservation{
		Key: key, Owner: ownerKey, Kind: kind,
		Meta: contract.NotConfiguredMeta("secret_configuration", "availability"), State: contract.DependencyNotConfigured,
	}
}

func slo(key string, facts OutcomeFacts, observedAt time.Time) contract.SLOInput {
	return contract.SLOInput{
		Key: key, Owner: ownerKey,
		Meta:      contract.AvailableMeta(observedAt, "secret_operation_outcomes", "events", windowSeconds),
		Objective: contract.Number(.99), Total: contract.Number(float64(facts.Total)),
		Good: contract.Number(float64(facts.Good)), Bad: contract.Number(float64(facts.Bad)),
	}
}

func ownerStatus(observation contract.OwnerObservation) contract.OwnerStatus {
	status := contract.OwnerStatusHealthy
	for _, dependency := range observation.Dependencies {
		if dependency.Required && dependency.State == contract.DependencyUnavailable {
			return contract.OwnerStatusUnavailable
		}
		if dependency.State == contract.DependencyDegraded || dependency.Required && dependency.State == contract.DependencyUnknown {
			status = contract.OwnerStatusDegraded
		}
	}
	for _, input := range observation.SLOInputs {
		if input.Bad != nil && *input.Bad > 0 {
			status = contract.OwnerStatusDegraded
		}
	}
	return status
}

// Preserve passive failures. Only probe when the entire window has no operations.
func (provider *Provider) valueDependency(ctx context.Context, facts OutcomeFacts, now time.Time) contract.DependencyObservation {
	value := observedDependency("secret.value_store", "value_store", facts, now)
	if facts.Total != 0 || provider.valueProbe == nil {
		return value
	}
	ctx, cancel := context.WithTimeout(ctx, time.Second)
	defer cancel()
	err := provider.valueProbe(ctx)
	value.Meta = contract.AvailableMeta(now, "secret_value_read_probe", "availability", 0)
	value.State = contract.DependencyAvailable
	if err != nil {
		value.State = contract.DependencyUnavailable
	}
	return value
}
