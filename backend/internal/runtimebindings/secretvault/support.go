package secretvault

import (
	"crypto/rand"
	"encoding/base64"
	"errors"
	"regexp"
	"time"
)

var idPrefixPattern = regexp.MustCompile(`^[a-z][a-z0-9_]{0,31}$`)

type RandomIDGenerator struct{}

func (RandomIDGenerator) NewID(prefix string) (string, error) {
	if !idPrefixPattern.MatchString(prefix) {
		return "", errors.New("identifier prefix is invalid")
	}
	value := make([]byte, 18)
	if _, err := rand.Read(value); err != nil {
		return "", err
	}
	return prefix + "_" + base64.RawURLEncoding.EncodeToString(value), nil
}

type SystemClock struct{}

func (SystemClock) Now() time.Time { return time.Now().UTC() }
