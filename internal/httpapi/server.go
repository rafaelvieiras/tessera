// Package httpapi wires the store, the renderer and the prober into the HTTP
// surface: one prebuilt page, a status endpoint the page polls, and a small API
// the editor island (and anything else) uses to read and replace the config.
package httpapi

import (
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log/slog"
	"net"
	"net/http"
	"strings"
	"time"

	"github.com/rafaelvieiras/tessera/internal/assets"
	"github.com/rafaelvieiras/tessera/internal/config"
	"github.com/rafaelvieiras/tessera/internal/icons"
	"github.com/rafaelvieiras/tessera/internal/probe"
	"github.com/rafaelvieiras/tessera/internal/render"
)

// maxConfigBytes caps an uploaded document. A dashboard config that needs more
// than a megabyte is a database, not a config.
const maxConfigBytes = 1 << 20

// Server holds the dependencies and the route table.
type Server struct {
	store    *config.Store
	builder  *render.Builder
	cache    *render.Cache
	checker  *probe.Checker
	readOnly bool
	version  string
	started  time.Time
	mux      *http.ServeMux
}

// Options is what New needs. Everything is required except Version.
type Options struct {
	Store   *config.Store
	Builder *render.Builder
	Cache   *render.Cache
	Checker *probe.Checker
	Version string
	// ReadOnly refuses every mutating call and hides the edit button.
	ReadOnly bool
}

// New registers the routes and returns the server.
func New(o Options) *Server {
	s := &Server{
		store:    o.Store,
		builder:  o.Builder,
		cache:    o.Cache,
		checker:  o.Checker,
		readOnly: o.ReadOnly,
		version:  o.Version,
		started:  time.Now(),
		mux:      http.NewServeMux(),
	}

	s.mux.HandleFunc("GET /{$}", s.handlePage)
	s.mux.HandleFunc("GET /healthz", s.handleHealth)
	s.mux.HandleFunc("GET /api/status", s.handleStatus)
	s.mux.HandleFunc("GET /api/meta", s.handleMeta)
	s.mux.HandleFunc("GET /api/config", s.handleConfigGet)
	s.mux.HandleFunc("PUT /api/config", s.handleConfigPut)
	s.mux.HandleFunc("POST /api/config/import", s.handleConfigPut)
	s.mux.HandleFunc("POST /api/config/validate", s.handleConfigValidate)
	s.mux.HandleFunc("POST /api/config/reload", s.handleConfigReload)
	s.mux.HandleFunc("GET /config.json", s.handleConfigDownload)
	s.mux.Handle("GET /assets/", s.assetHandler())
	return s
}

// Handler is the server as an http.Handler.
func (s *Server) Handler() http.Handler {
	return s.logRequests(s.mux)
}

// handlePage serves the document that was rendered when the config last
// changed. This is the whole hot path: a map lookup, an ETag check, one Write.
func (s *Server) handlePage(w http.ResponseWriter, r *http.Request) {
	s.cache.Get(originOf(r)).Serve(w, r)
}

func (s *Server) handleHealth(w http.ResponseWriter, r *http.Request) {
	cfg, gen := s.store.Snapshot()
	writeJSON(w, http.StatusOK, map[string]any{
		"status":         "ok",
		"version":        s.version,
		"generation":     gen,
		"services":       len(cfg.Services),
		"read_only":      s.readOnly,
		"uptime_seconds": int(time.Since(s.started).Seconds()),
	}, "")
}

// statusResponse is what the inline script paints. Keys are service ids and
// endpoint kinds, which is exactly what the cards carry as data attributes.
type statusResponse struct {
	Generation string                             `json:"generation"`
	CheckedAt  int64                              `json:"checked_at"`
	Services   map[string]map[string]probe.Result `json:"services"`
}

// handleStatus probes every endpoint of every service. Results are cached by
// the checker for a few seconds, so a burst of page loads collapses into one
// round of probes instead of one per visitor.
func (s *Server) handleStatus(w http.ResponseWriter, r *http.Request) {
	cfg, gen := s.store.Snapshot()

	type pair struct {
		svc    string
		kind   string
		target probe.Target
	}
	pairs := make([]pair, 0, len(cfg.Services)*2)
	targets := make([]probe.Target, 0, len(cfg.Services)*2)
	for _, svc := range cfg.Services {
		if !svc.Probing() {
			continue
		}
		for _, ep := range svc.Endpoints {
			t := probe.Target{URL: ep.URL, Health: svc.Health}
			if ep.Probe != "" {
				t.URL = ep.Probe
			}
			pairs = append(pairs, pair{svc: svc.ID, kind: ep.Kind, target: t})
			targets = append(targets, t)
		}
	}

	results := s.checker.GetAll(r.Context(), targets)

	out := statusResponse{
		Generation: gen,
		CheckedAt:  time.Now().UnixMilli(),
		Services:   make(map[string]map[string]probe.Result, len(cfg.Services)),
	}
	for _, p := range pairs {
		if out.Services[p.svc] == nil {
			out.Services[p.svc] = make(map[string]probe.Result, 2)
		}
		out.Services[p.svc][p.kind] = results[probe.Key(p.target)]
	}
	writeJSON(w, http.StatusOK, out, "")
}

// handleMeta is the editor's bootstrap: the config vocabulary this build
// understands, so the UI never offers an icon or a kind the server rejects.
func (s *Server) handleMeta(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]any{
		"version":   s.version,
		"read_only": s.readOnly,
		"icons":     icons.Names(),
		"endpoint_kinds": []map[string]string{
			{"kind": config.KindLAN, "label": "LAN", "hint": "An address that only works inside your network."},
			{"kind": config.KindMesh, "label": "Mesh", "hint": "An address inside a private overlay network (WireGuard, Tailscale, NetBird)."},
			{"kind": config.KindPublic, "label": "Public", "hint": "A name or address reachable from the internet."},
		},
		"theme_modes":   []string{config.ModeAuto, config.ModeDark, config.ModeLight},
		"densities":     []string{config.DensityComfortable, config.DensityCompact},
		"config_path":   s.store.Path(),
		"generation":    s.cache.Generation(),
		"max_upload_kb": maxConfigBytes / 1024,
	}, "")
}

func (s *Server) handleConfigGet(w http.ResponseWriter, r *http.Request) {
	cfg, gen := s.store.Snapshot()
	body, err := config.Encode(cfg)
	if err != nil {
		writeError(w, http.StatusInternalServerError, err)
		return
	}
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	w.Header().Set("ETag", `"`+gen+`"`)
	if r.Header.Get("If-None-Match") == `"`+gen+`"` {
		w.WriteHeader(http.StatusNotModified)
		return
	}
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write(body)
}

// handleConfigPut accepts a full document from the editor, a curl call or a
// file import. Validation happens before the file is touched: a rejected
// document leaves the previous one serving.
func (s *Server) handleConfigPut(w http.ResponseWriter, r *http.Request) {
	if s.readOnly {
		writeError(w, http.StatusForbidden, errors.New("server is read-only"))
		return
	}
	body, err := io.ReadAll(io.LimitReader(r.Body, maxConfigBytes+1))
	if err != nil {
		writeError(w, http.StatusBadRequest, err)
		return
	}
	if len(body) > maxConfigBytes {
		writeError(w, http.StatusRequestEntityTooLarge, fmt.Errorf("config is larger than %d bytes", maxConfigBytes))
		return
	}
	cfg, gen, err := s.store.Replace(body)
	if err != nil {
		writeError(w, http.StatusBadRequest, err)
		return
	}
	out, err := config.Encode(cfg)
	if err != nil {
		writeError(w, http.StatusInternalServerError, err)
		return
	}
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	w.Header().Set("ETag", `"`+gen+`"`)
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write(out)
}

func (s *Server) handleConfigValidate(w http.ResponseWriter, r *http.Request) {
	body, err := io.ReadAll(io.LimitReader(r.Body, maxConfigBytes+1))
	if err != nil {
		writeError(w, http.StatusBadRequest, err)
		return
	}
	cfg, err := config.Decode(body)
	if err != nil {
		writeJSON(w, http.StatusOK, map[string]any{"ok": false, "error": err.Error()}, "")
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{
		"ok":       true,
		"services": len(cfg.Services),
		"groups":   len(cfg.Groups),
	}, "")
}

// handleConfigReload re-reads the file from disk. The watcher does this on its
// own every couple of seconds; the endpoint exists so a script that just wrote
// the file can apply it without waiting.
func (s *Server) handleConfigReload(w http.ResponseWriter, r *http.Request) {
	changed, err := s.store.Reload()
	if err != nil {
		writeError(w, http.StatusBadRequest, err)
		return
	}
	cfg, gen := s.store.Snapshot()
	writeJSON(w, http.StatusOK, map[string]any{
		"ok":         true,
		"changed":    changed,
		"generation": gen,
		"services":   len(cfg.Services),
	}, "")
}

// handleConfigDownload is the export: the same bytes that live on disk, sent
// with a filename so the browser saves instead of rendering.
func (s *Server) handleConfigDownload(w http.ResponseWriter, r *http.Request) {
	cfg, gen := s.store.Snapshot()
	body, err := config.Encode(cfg)
	if err != nil {
		writeError(w, http.StatusInternalServerError, err)
		return
	}
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Content-Disposition", `attachment; filename="tessera.json"`)
	w.Header().Set("Cache-Control", "no-store")
	w.Header().Set("ETag", `"`+gen+`"`)
	if r.Header.Get("If-None-Match") == `"`+gen+`"` {
		w.WriteHeader(http.StatusNotModified)
		return
	}
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write(body)
}

// assetHandler serves the built editor bundle. The query string carries the
// content hash, so the response can be cached forever.
func (s *Server) assetHandler() http.Handler {
	files := http.FileServerFS(assets.Dist())
	return http.StripPrefix("/assets/", http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "public, max-age=31536000, immutable")
		if strings.HasSuffix(r.URL.Path, ".js") {
			w.Header().Set("Content-Type", "text/javascript; charset=utf-8")
		}
		if strings.HasSuffix(r.URL.Path, ".css") {
			w.Header().Set("Content-Type", "text/css; charset=utf-8")
		}
		files.ServeHTTP(w, r)
	}))
}

// originOf decides which endpoint order the page uses. Private and overlay
// addresses count as internal; everything else is treated as external, which is
// the safer guess: a public visitor must never be handed an address that only
// exists in someone's house.
//
// The visitor's own address wins over the Host header, because behind a reverse
// proxy the Host is always the public name while the visitor may well be sitting
// on the same LAN or overlay as the dashboard.
func originOf(r *http.Request) render.Origin {
	if hops := r.Header.Get("X-Forwarded-For"); hops != "" {
		first, _, _ := strings.Cut(hops, ",")
		if host := normalizeHost(first); host != "" {
			if isPrivateHost(host) {
				return render.OriginInternal
			}
			return render.OriginExternal
		}
	}
	if host := normalizeHost(r.RemoteAddr); host != "" && isPrivateHost(host) {
		return render.OriginInternal
	}
	if isPrivateHost(normalizeHost(r.Host)) {
		return render.OriginInternal
	}
	return render.OriginExternal
}

func normalizeHost(value string) string {
	value = strings.TrimSpace(value)
	if value == "" {
		return ""
	}
	if h, _, err := net.SplitHostPort(value); err == nil {
		return h
	}
	return strings.Trim(value, "[]")
}

func isPrivateHost(host string) bool {
	if host == "" {
		return false
	}
	if strings.EqualFold(host, "localhost") || strings.HasSuffix(host, ".local") || strings.HasSuffix(host, ".internal") {
		return true
	}
	ip := net.ParseIP(host)
	if ip == nil {
		return false
	}
	return ip.IsPrivate() || ip.IsLoopback() || ip.IsLinkLocalUnicast() || isOverlay(ip)
}

// isOverlay reports whether ip belongs to 100.64.0.0/10 (RFC 6598), the range
// overlay networks such as Tailscale and NetBird hand out. Go's IsPrivate does
// not cover it.
func isOverlay(ip net.IP) bool {
	v4 := ip.To4()
	if v4 == nil {
		return false
	}
	return v4[0] == 100 && v4[1]&0xc0 == 64
}

func (s *Server) logRequests(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// Assets and the status poll are noisy and carry no signal; log the
		// rest. One line per real navigation keeps the container log useful.
		if strings.HasPrefix(r.URL.Path, "/assets/") || r.URL.Path == "/api/status" {
			next.ServeHTTP(w, r)
			return
		}
		start := time.Now()
		rec := &statusRecorder{ResponseWriter: w, status: http.StatusOK}
		next.ServeHTTP(rec, r)
		slog.Info("request",
			"method", r.Method,
			"path", r.URL.Path,
			"status", rec.status,
			"bytes", rec.bytes,
			"duration_ms", time.Since(start).Milliseconds(),
		)
	})
}

type statusRecorder struct {
	http.ResponseWriter
	status int
	bytes  int
}

func (r *statusRecorder) WriteHeader(code int) {
	r.status = code
	r.ResponseWriter.WriteHeader(code)
}

func (r *statusRecorder) Write(b []byte) (int, error) {
	n, err := r.ResponseWriter.Write(b)
	r.bytes += n
	return n, err
}

func writeJSON(w http.ResponseWriter, status int, v any, etag string) {
	body, err := json.Marshal(v)
	if err != nil {
		http.Error(w, `{"error":"encode failed"}`, http.StatusInternalServerError)
		return
	}
	if etag == "" {
		sum := sha256.Sum256(body)
		etag = `"` + hex.EncodeToString(sum[:8]) + `"`
	}
	h := w.Header()
	h.Set("Content-Type", "application/json; charset=utf-8")
	h.Set("Cache-Control", "no-store")
	h.Set("ETag", etag)
	w.WriteHeader(status)
	_, _ = w.Write(body)
}

func writeError(w http.ResponseWriter, status int, err error) {
	writeJSON(w, status, map[string]string{"error": err.Error()}, "")
}
