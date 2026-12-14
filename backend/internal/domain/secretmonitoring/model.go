package secretmonitoring

import "time"

const (
	ObservationWindow      = 5 * time.Minute
	MaximumEventsPerTenant = 2048
	MaximumTenantBuckets   = 256
)

type EventKind uint8

const (
	EventKMSDependency EventKind = iota + 1
	EventValueStoreDependency
	EventSecretOperation
	EventEncryption
	EventDecryption
)

func (kind EventKind) Valid() bool {
	return kind >= EventKMSDependency && kind <= EventDecryption
}

type OutcomeFacts struct {
	Total int64
	Good  int64
	Bad   int64
}

func (facts OutcomeFacts) HasNonNegativeCounts() bool {
	return facts.Total >= 0 && facts.Good >= 0 && facts.Bad >= 0
}

func (facts OutcomeFacts) Valid() bool {
	return facts.HasNonNegativeCounts() && facts.Total == facts.Good+facts.Bad
}

type Snapshot struct {
	KMS             OutcomeFacts
	ValueStore      OutcomeFacts
	SecretOperation OutcomeFacts
	Encryption      OutcomeFacts
	Decryption      OutcomeFacts
}

func (snapshot Snapshot) Valid() bool {
	return snapshot.KMS.Valid() && snapshot.ValueStore.Valid() && snapshot.SecretOperation.Valid() &&
		snapshot.Encryption.Valid() && snapshot.Decryption.Valid()
}
