package awssecretsmanager

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestLoadPreprovisionedResourcesRequiresPrivateStrictUniqueManifest(t *testing.T) {
	directory := t.TempDir()
	path := filepath.Join(directory, "resources.json")
	name := "praxis/" + strings.Repeat("A", 43) + "/user/" + strings.Repeat("B", 43) + "/" + strings.Repeat("C", 43) + "/v1"
	arn := "arn:aws:secretsmanager:us-east-1:000000000000:secret:" + name + "-AbC123"
	writePreprovisionedManifest(t, path, `{"version":1,"resources":[{"name":"`+name+`","arn":"`+arn+`"}]}`, 0o600)
	resources, err := LoadPreprovisionedResources(path)
	if err != nil || len(resources) != 1 || resources[name] != arn {
		t.Fatalf("resources=%v err=%v", resources, err)
	}

	for testName, content := range map[string]string{
		"unknown field":   `{"version":1,"resources":[],"fallback":"` + arn + `"}`,
		"duplicate field": `{"version":1,"version":1,"resources":[{"name":"` + name + `","arn":"` + arn + `"}]}`,
		"duplicate name":  `{"version":1,"resources":[{"name":"` + name + `","arn":"` + arn + `"},{"name":"` + name + `","arn":"` + strings.Replace(arn, "AbC123", "XyZ789", 1) + `"}]}`,
		"duplicate arn":   `{"version":1,"resources":[{"name":"` + name + `","arn":"` + arn + `"},{"name":"` + strings.Replace(name, "/v1", "/v2", 1) + `","arn":"` + arn + `"}]}`,
		"trailing value":  `{"version":1,"resources":[{"name":"` + name + `","arn":"` + arn + `"}]} {}`,
	} {
		t.Run(testName, func(t *testing.T) {
			candidate := filepath.Join(directory, strings.ReplaceAll(testName, " ", "-")+".json")
			writePreprovisionedManifest(t, candidate, content, 0o600)
			if _, err := LoadPreprovisionedResources(candidate); err == nil {
				t.Fatal("invalid manifest accepted")
			}
		})
	}

	broad := filepath.Join(directory, "broad.json")
	writePreprovisionedManifest(t, broad, `{"version":1,"resources":[{"name":"`+name+`","arn":"`+arn+`"}]}`, 0o644)
	if _, err := LoadPreprovisionedResources(broad); err == nil {
		t.Fatal("broad manifest permissions accepted")
	}
	symlink := filepath.Join(directory, "symlink.json")
	if err := os.Symlink(path, symlink); err != nil {
		t.Fatal(err)
	}
	if _, err := LoadPreprovisionedResources(symlink); err == nil {
		t.Fatal("manifest symlink accepted")
	}
}

func writePreprovisionedManifest(t *testing.T, path string, content string, mode os.FileMode) {
	t.Helper()
	if err := os.WriteFile(path, []byte(content), mode); err != nil {
		t.Fatal(err)
	}
	if err := os.Chmod(path, mode); err != nil {
		t.Fatal(err)
	}
}
