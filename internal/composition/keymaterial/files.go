package keymaterial

import (
	"crypto/rand"
	"encoding/base64"
	"errors"
	"io"
	"os"
	"path/filepath"
	"strings"
)

const (
	keyBytes    = 32
	maxFileSize = 256
)

func LoadOrCreate(path string, allowDevelopmentCreate bool) ([]byte, error) {
	path = strings.TrimSpace(path)
	if path == "" {
		return nil, errors.New("key file path is required")
	}
	value, err := load(path)
	if err == nil {
		return value, nil
	}
	if !errors.Is(err, os.ErrNotExist) || !allowDevelopmentCreate {
		return nil, err
	}
	if err := create(path); err != nil && !errors.Is(err, os.ErrExist) {
		return nil, err
	}
	return load(path)
}

func load(path string) ([]byte, error) {
	absolute, err := filepath.Abs(path)
	if err != nil {
		return nil, err
	}
	if err := validateDirectory(filepath.Dir(absolute)); err != nil {
		return nil, err
	}
	information, err := os.Lstat(absolute)
	if err != nil {
		return nil, err
	}
	if !information.Mode().IsRegular() || information.Mode()&os.ModeSymlink != 0 || information.Mode().Perm()&0o077 != 0 ||
		information.Size() < 1 || information.Size() > maxFileSize {
		return nil, errors.New("key file has unsafe type, permissions, or size")
	}
	file, err := os.Open(absolute)
	if err != nil {
		return nil, err
	}
	defer file.Close()
	openedInformation, err := file.Stat()
	if err != nil || !os.SameFile(information, openedInformation) || !openedInformation.Mode().IsRegular() ||
		openedInformation.Mode().Perm()&0o077 != 0 || openedInformation.Size() != information.Size() {
		return nil, errors.New("key file changed while opening")
	}
	content, err := io.ReadAll(io.LimitReader(file, maxFileSize+1))
	if err != nil || len(content) == 0 || len(content) > maxFileSize {
		return nil, errors.New("key file is invalid")
	}
	decoded, err := base64.StdEncoding.Strict().DecodeString(strings.TrimSpace(string(content)))
	if err != nil || len(decoded) != keyBytes {
		return nil, errors.New("key file must contain one base64-encoded 32-byte key")
	}
	return decoded, nil
}

func create(path string) error {
	absolute, err := filepath.Abs(path)
	if err != nil {
		return err
	}
	directory := filepath.Dir(absolute)
	if err := os.MkdirAll(directory, 0o700); err != nil {
		return err
	}
	if err := validateDirectory(directory); err != nil {
		return err
	}
	key := make([]byte, keyBytes)
	if _, err := rand.Read(key); err != nil {
		return err
	}
	defer erase(key)
	file, err := os.CreateTemp(directory, ".praxis-secret-key-*")
	if err != nil {
		return err
	}
	temporary := file.Name()
	defer os.Remove(temporary)
	if err := file.Chmod(0o600); err != nil {
		file.Close()
		return err
	}
	if _, err := file.WriteString(base64.StdEncoding.EncodeToString(key) + "\n"); err != nil {
		file.Close()
		return err
	}
	if err := file.Sync(); err != nil {
		file.Close()
		return err
	}
	if err := file.Close(); err != nil {
		return err
	}
	return os.Link(temporary, absolute)
}

func validateDirectory(path string) error {
	information, err := os.Stat(path)
	if err != nil {
		return err
	}
	if !information.IsDir() || information.Mode().Perm()&0o022 != 0 {
		return errors.New("key directory is not a secured directory")
	}
	return nil
}

func erase(value []byte) {
	for index := range value {
		value[index] = 0
	}
}
