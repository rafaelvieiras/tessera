// Command tessera serves a self-hosted dashboard of self-hosted services.
//
// One binary, one JSON file, no database. The page is rendered when the config
// changes and then served straight from memory, so the process stays small and
// answers in microseconds.
package main

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"flag"
	"fmt"
	"io"
	"io/fs"
	"log/slog"
	"net/http"
	"os"
	"os/signal"
	"strconv"
	"syscall"
	"time"
	// Embed the IANA time zone database: the container image is scratch, so
	// without it TZ= would silently fall back to UTC.
	_ "time/tzdata"

	"github.com/rafaelvieiras/tessera/internal/assets"
	"github.com/rafaelvieiras/tessera/internal/config"
	"github.com/rafaelvieiras/tessera/internal/httpapi"
	"github.com/rafaelvieiras/tessera/internal/probe"
	"github.com/rafaelvieiras/tessera/internal/render"
)

// version is stamped by the release build through -ldflags.
var version = "dev"

func main() {
	if err := run(); err != nil {
		slog.Error("fatal", "err", err)
		os.Exit(1)
	}
}

func run() error {
	var (
		addr      = flag.String("addr", envOr("TESSERA_ADDR", ":8484"), "address to listen on")
		cfgPath   = flag.String("config", envOr("TESSERA_CONFIG", "config.json"), "path to the JSON config file")
		readOnly  = flag.Bool("read-only", envBool("TESSERA_READ_ONLY"), "refuse every config write")
		probeTTL  = flag.Duration("probe-ttl", envDuration("TESSERA_PROBE_TTL", 15*time.Second), "how long a reachability result is reused")
		watchTick = flag.Duration("watch-interval", envDuration("TESSERA_WATCH_INTERVAL", 2*time.Second), "how often the config file is checked for external edits")
		showVer   = flag.Bool("version", false, "print the version and exit")
	)
	flag.Parse()

	if *showVer {
		fmt.Println(version)
		return nil
	}

	slog.SetDefault(slog.New(slog.NewTextHandler(os.Stderr, &slog.HandlerOptions{Level: slog.LevelInfo})))
	slog.Info("starting", "version", version, "config", *cfgPath, "read_only", *readOnly)

	store, created, err := config.Open(*cfgPath, !*readOnly)
	if err != nil {
		return err
	}
	if created {
		slog.Info("config created from defaults", "path", *cfgPath)
	}

	editorVersion, err := editorHash()
	if err != nil {
		return err
	}

	builder, err := render.New(assets.FS, editorVersion, *readOnly)
	if err != nil {
		return err
	}

	cfg, gen := store.Snapshot()
	cache, err := builder.NewCache(cfg, gen)
	if err != nil {
		return err
	}

	// One subscription rebuilds the pages whenever the config changes, no
	// matter who changed it: the API, the editor island or an editor on disk.
	store.Subscribe(func(next config.Config, newGen string) {
		if err := cache.Swap(builder, next, newGen); err != nil {
			slog.Error("render failed, keeping previous pages", "err", err)
			return
		}
		slog.Info("config applied", "generation", newGen, "services", len(next.Services), "groups", len(next.Groups))
	})

	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()

	go store.Watch(ctx, *watchTick, func(err error) {
		// A file caught mid-save parses as invalid; the next tick reads the
		// finished one. Never fatal.
		slog.Warn("config reload skipped", "err", err)
	})

	srv := httpapi.New(httpapi.Options{
		Store:    store,
		Builder:  builder,
		Cache:    cache,
		Checker:  probe.New(*probeTTL, 8),
		Version:  version,
		ReadOnly: *readOnly,
	})

	httpSrv := &http.Server{
		Addr:    *addr,
		Handler: srv.Handler(),
		// No WriteTimeout: a probe-heavy /api/status must be allowed to answer.
		ReadHeaderTimeout: 5 * time.Second,
		IdleTimeout:       60 * time.Second,
		MaxHeaderBytes:    32 << 10,
	}

	errCh := make(chan error, 1)
	go func() {
		slog.Info("listening", "addr", *addr, "services", len(cfg.Services))
		if err := httpSrv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
			errCh <- err
		}
	}()

	select {
	case err := <-errCh:
		return err
	case <-ctx.Done():
		slog.Info("shutting down")
		shutCtx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
		defer cancel()
		return httpSrv.Shutdown(shutCtx)
	}
}

// editorHash is the cache buster of the built bundle: the query string changes
// whenever the bytes do, so the immutable cache header is safe.
func editorHash() (string, error) {
	f, err := assets.Dist().Open("editor.js")
	if err != nil {
		return "", fmt.Errorf("editor bundle missing from the binary: %w", err)
	}
	defer f.Close()
	h := sha256.New()
	if _, err := io.Copy(h, f); err != nil {
		return "", err
	}
	return hex.EncodeToString(h.Sum(nil)[:6]), nil
}

func envOr(key, fallback string) string {
	if v, ok := os.LookupEnv(key); ok && v != "" {
		return v
	}
	return fallback
}

func envBool(key string) bool {
	v, ok := os.LookupEnv(key)
	if !ok || v == "" {
		return false
	}
	b, err := strconv.ParseBool(v)
	return err == nil && b
}

func envDuration(key string, fallback time.Duration) time.Duration {
	v, ok := os.LookupEnv(key)
	if !ok || v == "" {
		return fallback
	}
	d, err := time.ParseDuration(v)
	if err != nil {
		return fallback
	}
	return d
}

// keep fs imported for the embed contract documented in the assets package.
var _ fs.FS = assets.FS
