package awssecretsmanager

import (
	"bytes"
	"encoding/json"
	"errors"
	"io"
	"os"
	"path/filepath"
	"strings"
)

const (
	preprovisionedManifestVersion = 1
	maximumManifestBytes          = 4 << 20
	maximumManifestResources      = 10_000
)

type preprovisionedManifest struct {
	Version   int                              `json:"version"`
	Resources []preprovisionedManifestResource `json:"resources"`
}

type preprovisionedManifestResource struct {
	Name string `json:"name"`
	ARN  string `json:"arn"`
}

func LoadPreprovisionedResources(path string) (map[string]string, error) {
	content, err := readPrivateManifest(path)
	if err != nil {
		return nil, err
	}
	defer erase(content)
	if err := rejectDuplicateJSONNames(content); err != nil {
		return nil, errors.New("AWS Secrets Manager preprovisioned resource manifest is invalid")
	}
	decoder := json.NewDecoder(bytes.NewReader(content))
	decoder.DisallowUnknownFields()
	var manifest preprovisionedManifest
	if err := decoder.Decode(&manifest); err != nil {
		return nil, errors.New("AWS Secrets Manager preprovisioned resource manifest is invalid")
	}
	if err := requireJSONEOF(decoder); err != nil || manifest.Version != preprovisionedManifestVersion ||
		len(manifest.Resources) == 0 || len(manifest.Resources) > maximumManifestResources {
		return nil, errors.New("AWS Secrets Manager preprovisioned resource manifest is invalid")
	}
	resources := make(map[string]string, len(manifest.Resources))
	arns := make(map[string]struct{}, len(manifest.Resources))
	for _, resource := range manifest.Resources {
		if resource.Name == "" || resource.Name != strings.TrimSpace(resource.Name) || len(resource.Name) > 512 ||
			resource.ARN == "" || resource.ARN != strings.TrimSpace(resource.ARN) || len(resource.ARN) > 2048 ||
			strings.ContainsAny(resource.Name, "\x00\r\n") || strings.ContainsAny(resource.ARN, "\x00\r\n") {
			return nil, errors.New("AWS Secrets Manager preprovisioned resource manifest is invalid")
		}
		if _, duplicate := resources[resource.Name]; duplicate {
			return nil, errors.New("AWS Secrets Manager preprovisioned resource manifest is invalid")
		}
		if _, duplicate := arns[resource.ARN]; duplicate {
			return nil, errors.New("AWS Secrets Manager preprovisioned resource manifest is invalid")
		}
		resources[resource.Name] = resource.ARN
		arns[resource.ARN] = struct{}{}
	}
	return resources, nil
}

func readPrivateManifest(path string) ([]byte, error) {
	if path == "" || !filepath.IsAbs(path) || path != filepath.Clean(path) || strings.ContainsAny(path, "\x00\r\n") || len(path) > 4096 {
		return nil, errors.New("AWS Secrets Manager preprovisioned resource manifest path is invalid")
	}
	directory, err := os.Stat(filepath.Dir(path))
	if err != nil || !directory.IsDir() || directory.Mode().Perm()&0o022 != 0 {
		return nil, errors.New("AWS Secrets Manager preprovisioned resource manifest directory is invalid")
	}
	information, err := os.Lstat(path)
	if err != nil || !information.Mode().IsRegular() || information.Mode()&os.ModeSymlink != 0 ||
		information.Mode().Perm()&0o077 != 0 || information.Size() < 1 || information.Size() > maximumManifestBytes {
		return nil, errors.New("AWS Secrets Manager preprovisioned resource manifest file is invalid")
	}
	file, err := os.Open(path)
	if err != nil {
		return nil, errors.New("AWS Secrets Manager preprovisioned resource manifest file is invalid")
	}
	defer file.Close()
	opened, err := file.Stat()
	if err != nil || !os.SameFile(information, opened) || !opened.Mode().IsRegular() || opened.Mode().Perm()&0o077 != 0 ||
		opened.Size() != information.Size() {
		return nil, errors.New("AWS Secrets Manager preprovisioned resource manifest changed while opening")
	}
	content, err := io.ReadAll(io.LimitReader(file, maximumManifestBytes+1))
	if err != nil || len(content) == 0 || len(content) > maximumManifestBytes {
		return nil, errors.New("AWS Secrets Manager preprovisioned resource manifest file is invalid")
	}
	return content, nil
}

func rejectDuplicateJSONNames(content []byte) error {
	decoder := json.NewDecoder(bytes.NewReader(content))
	if err := scanJSONValue(decoder); err != nil {
		return err
	}
	_, err := decoder.Token()
	if errors.Is(err, io.EOF) {
		return nil
	}
	return errors.New("trailing JSON value")
}

func scanJSONValue(decoder *json.Decoder) error {
	token, err := decoder.Token()
	if err != nil {
		return err
	}
	delimiter, compound := token.(json.Delim)
	if !compound {
		return nil
	}
	switch delimiter {
	case '{':
		seen := make(map[string]struct{})
		for decoder.More() {
			nameToken, err := decoder.Token()
			if err != nil {
				return err
			}
			name, ok := nameToken.(string)
			if !ok {
				return errors.New("invalid JSON object name")
			}
			if _, duplicate := seen[name]; duplicate {
				return errors.New("duplicate JSON object name")
			}
			seen[name] = struct{}{}
			if err := scanJSONValue(decoder); err != nil {
				return err
			}
		}
	case '[':
		for decoder.More() {
			if err := scanJSONValue(decoder); err != nil {
				return err
			}
		}
	default:
		return errors.New("invalid JSON delimiter")
	}
	closing, err := decoder.Token()
	if err != nil {
		return err
	}
	expected := json.Delim('}')
	if delimiter == '[' {
		expected = ']'
	}
	if closing != expected {
		return errors.New("invalid JSON delimiter")
	}
	return nil
}

func requireJSONEOF(decoder *json.Decoder) error {
	var trailing interface{}
	if err := decoder.Decode(&trailing); !errors.Is(err, io.EOF) {
		return errors.New("trailing JSON value")
	}
	return nil
}
