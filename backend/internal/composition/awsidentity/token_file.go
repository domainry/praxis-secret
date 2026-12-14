package awsidentity

import (
	"errors"
	"io"
	"os"
	"path/filepath"
	"strings"
)

const maximumIdentityTokenBytes = 64 << 10

type TokenFile struct {
	Path string
}

func (value TokenFile) GetIdentityToken() ([]byte, error) {
	path := strings.TrimSpace(value.Path)
	if path == "" || !filepath.IsAbs(path) || path != filepath.Clean(path) ||
		strings.ContainsAny(path, "\x00\r\n") || len(path) > 4096 {
		return nil, errors.New("AWS web identity token file is invalid")
	}
	directoryInformation, err := os.Stat(filepath.Dir(path))
	if err != nil || !directoryInformation.IsDir() || directoryInformation.Mode().Perm()&0o022 != 0 {
		return nil, errors.New("AWS web identity token directory is invalid")
	}
	information, err := os.Lstat(path)
	if err != nil || !information.Mode().IsRegular() || information.Mode()&os.ModeSymlink != 0 ||
		information.Mode().Perm()&0o077 != 0 || information.Size() < 1 || information.Size() > maximumIdentityTokenBytes {
		return nil, errors.New("AWS web identity token file is invalid")
	}
	file, err := os.Open(path)
	if err != nil {
		return nil, errors.New("AWS web identity token file is invalid")
	}
	defer file.Close()
	opened, err := file.Stat()
	if err != nil || !os.SameFile(information, opened) || !opened.Mode().IsRegular() || opened.Mode().Perm()&0o077 != 0 ||
		opened.Size() != information.Size() {
		return nil, errors.New("AWS web identity token file changed while opening")
	}
	content, err := io.ReadAll(io.LimitReader(file, maximumIdentityTokenBytes+1))
	if err != nil || len(content) < 1 || len(content) > maximumIdentityTokenBytes {
		return nil, errors.New("AWS web identity token file is invalid")
	}
	trimmed := strings.TrimSpace(string(content))
	erase(content)
	if trimmed == "" || strings.ContainsAny(trimmed, "\x00\r\n") {
		return nil, errors.New("AWS web identity token is invalid")
	}
	return []byte(trimmed), nil
}

func erase(value []byte) {
	for index := range value {
		value[index] = 0
	}
}
