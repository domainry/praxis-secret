package awsidentity

import (
	"os"
	"path/filepath"
	"testing"
)

func TestTokenFileRejectsSymlinksPermissionsWritableDirectoriesAndInvalidContent(t *testing.T) {
	private := writeTokenFile(t, 0o600, "projected-web-identity-token\n")
	content, err := (TokenFile{Path: private}).GetIdentityToken()
	if err != nil || string(content) != "projected-web-identity-token" {
		t.Fatalf("content=%q err=%v", content, err)
	}
	for name, path := range map[string]string{
		"readable": writeTokenFile(t, 0o640, "token"),
		"writable": writeTokenFile(t, 0o620, "token"),
		"newline":  writeTokenFile(t, 0o600, "first\nsecond"),
		"symlink": func() string {
			link := filepath.Join(t.TempDir(), "token-link")
			if err := os.Symlink(private, link); err != nil {
				t.Fatal(err)
			}
			return link
		}(),
		"writable directory": func() string {
			directory := t.TempDir()
			if err := os.Chmod(directory, 0o777); err != nil {
				t.Fatal(err)
			}
			path := filepath.Join(directory, "token")
			if err := os.WriteFile(path, []byte("token"), 0o600); err != nil {
				t.Fatal(err)
			}
			return path
		}(),
	} {
		t.Run(name, func(t *testing.T) {
			if _, err := (TokenFile{Path: path}).GetIdentityToken(); err == nil {
				t.Fatal("unsafe token file accepted")
			}
		})
	}
}

func writeTokenFile(t *testing.T, mode os.FileMode, content string) string {
	t.Helper()
	path := filepath.Join(t.TempDir(), "token")
	if err := os.WriteFile(path, []byte(content), mode); err != nil {
		t.Fatal(err)
	}
	if err := os.Chmod(path, mode); err != nil {
		t.Fatal(err)
	}
	return path
}
