package main

import (
	"context"
	"errors"
	"log/slog"
	"net"
	"net/http"
	"os"
	"os/signal"
	"path/filepath"
	"strings"
	"syscall"
	"time"

	"github.com/domainry/domainry-secret/internal/httpapi"
	"github.com/domainry/domainry-secret/internal/persistence"
	"github.com/domainry/domainry-secret/internal/service"
	"github.com/domainry/domainry-secret/internal/serviceauth"
)

const servicePort = "31942"

func main() {
	if err := run(); err != nil {
		slog.Error("domainry-secret stopped", "error", err)
		os.Exit(1)
	}
}

func run() error {
	dataDirectory := environment("DOMAINRY_SECRET_DATA_DIRECTORY", "data")
	store, err := persistence.Open(filepath.Join(dataDirectory, "secret.db"))
	if err != nil {
		return err
	}
	defer store.Close()

	masterKey, err := service.LoadMasterKey(
		environment("DOMAINRY_SECRET_MASTER_KEY_FILE", filepath.Join(dataDirectory, "master.key")),
		strings.EqualFold(os.Getenv("DOMAINRY_SECRET_DEVELOPMENT"), "true"),
	)
	if err != nil {
		return err
	}
	app, err := service.New(store, masterKey)
	if err != nil {
		return err
	}
	auth, err := serviceauth.Load(environment("DOMAINRY_SECRET_CALLERS_FILE", "config/service-callers.json"))
	if err != nil {
		return err
	}

	host := environment("DOMAINRY_SECRET_BIND_HOST", "0.0.0.0")
	server := &http.Server{
		Addr:              net.JoinHostPort(host, servicePort),
		Handler:           httpapi.New(app, auth, store.Ping),
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       10 * time.Second,
		WriteTimeout:      10 * time.Second,
		IdleTimeout:       60 * time.Second,
	}

	shutdownContext, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)
	defer stop()
	go func() {
		<-shutdownContext.Done()
		context, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancel()
		_ = server.Shutdown(context)
	}()

	slog.Info("domainry-secret listening", "address", server.Addr)
	if err := server.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
		return err
	}
	return nil
}

func environment(name, fallback string) string {
	value := strings.TrimSpace(os.Getenv(name))
	if value == "" {
		return fallback
	}
	return value
}
