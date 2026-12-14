package serviceprincipal

import "testing"

func TestConfigRequiresAbsoluteTrustBundle(t *testing.T) {
	valid := Config{Issuer: "https://identity.example.com/runtime", TrustBundleFile: "/run/praxis/identity-jwks.json"}
	if err := valid.Validate(); err != nil {
		t.Fatal(err)
	}
	for name, mutate := range map[string]func(*Config){
		"issuer":   func(value *Config) { value.Issuer = "" },
		"bundle":   func(value *Config) { value.TrustBundleFile = "" },
		"relative": func(value *Config) { value.TrustBundleFile = "identity-jwks.json" },
	} {
		t.Run(name, func(t *testing.T) {
			candidate := valid
			mutate(&candidate)
			if candidate.Validate() == nil {
				t.Fatal("invalid service principal configuration accepted")
			}
		})
	}
}
