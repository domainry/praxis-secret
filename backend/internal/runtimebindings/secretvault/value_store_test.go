package secretvault

import (
	"fmt"
	"reflect"
	"strings"
	"testing"
)

func TestValueStoragePortsCannotReceiveAuthorizationTypes(t *testing.T) {
	for _, port := range []reflect.Type{
		reflect.TypeOf((*SecretValueStore)(nil)).Elem(),
		reflect.TypeOf((*KeyEncryptionProvider)(nil)).Elem(),
	} {
		for methodIndex := range port.NumMethod() {
			method := port.Method(methodIndex)
			for argumentIndex := 0; argumentIndex < method.Type.NumIn(); argumentIndex++ {
				assertNoAuthorizationType(t, port.Name(), method.Name, method.Type.In(argumentIndex))
			}
			for resultIndex := 0; resultIndex < method.Type.NumOut(); resultIndex++ {
				assertNoAuthorizationType(t, port.Name(), method.Name, method.Type.Out(resultIndex))
			}
		}
	}
}

func assertNoAuthorizationType(t *testing.T, port, method string, value reflect.Type) {
	t.Helper()
	name := value.String()
	for _, forbidden := range []string{"secretvault.Principal", "secretvault.Owner", "secretvault.UseGrant", "secretvault.UseScope", "secretvault.AuditEvent"} {
		if strings.Contains(name, forbidden) {
			t.Fatalf("%s.%s exposes authorization type %s", port, method, name)
		}
	}
}

func TestValueStoreReferenceRedactsFormattingAndSupportsOpaqueLocators(t *testing.T) {
	reference := ValueStoreReference{
		Backend:    "aws_secrets_manager",
		Locator:    "arn:aws:secretsmanager:us-east-1:000000000000:secret:praxis/example",
		KeyVersion: "aws-version-a",
	}
	if reference.Validate() != nil {
		t.Fatal("valid opaque provider locator was rejected")
	}
	if got := fmt.Sprintf("%v %#v %s", reference, reference, reference); got != "[REDACTED] [REDACTED] [REDACTED]" {
		t.Fatalf("value store reference formatting leaked: %q", got)
	}
	invalid := reference
	invalid.Locator += "\nsecret"
	if invalid.Validate() == nil {
		t.Fatal("control characters were accepted in a value store locator")
	}
}
