package httpapi

import (
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/rafaelvieiras/tessera/internal/assets"
	"github.com/rafaelvieiras/tessera/internal/config"
	"github.com/rafaelvieiras/tessera/internal/probe"
	"github.com/rafaelvieiras/tessera/internal/render"
)

type harness struct {
	srv    *httptest.Server
	store  *config.Store
	cache  *render.Cache
	client *http.Client
}

func newHarness(t *testing.T, readOnly bool) *harness {
	t.Helper()

	// The store is always writable here: read-only is a property of the HTTP
	// surface, and the file has to exist before a read-only process can start.
	store, _, err := config.Open(filepath.Join(t.TempDir(), "config.json"), true)
	if err != nil {
		t.Fatalf("config.Open: %v", err)
	}
	builder, err := render.New(assets.FS, "testhash", readOnly)
	if err != nil {
		t.Fatalf("render.New: %v", err)
	}
	cfg, gen := store.Snapshot()
	cache, err := builder.NewCache(cfg, gen)
	if err != nil {
		t.Fatalf("NewCache: %v", err)
	}
	store.Subscribe(func(next config.Config, newGen string) {
		if err := cache.Swap(builder, next, newGen); err != nil {
			t.Fatalf("swap: %v", err)
		}
	})

	s := New(Options{
		Store:    store,
		Builder:  builder,
		Cache:    cache,
		Checker:  probe.New(30*time.Second, 4),
		Version:  "test",
		ReadOnly: readOnly,
	})
	ts := httptest.NewServer(s.Handler())
	t.Cleanup(ts.Close)
	return &harness{srv: ts, store: store, cache: cache, client: ts.Client()}
}

func (h *harness) do(t *testing.T, method, path string, body string, headers map[string]string) *http.Response {
	t.Helper()
	var rdr io.Reader
	if body != "" {
		rdr = strings.NewReader(body)
	}
	req, err := http.NewRequest(method, h.srv.URL+path, rdr)
	if err != nil {
		t.Fatal(err)
	}
	for k, v := range headers {
		req.Header.Set(k, v)
	}
	resp, err := h.client.Do(req)
	if err != nil {
		t.Fatalf("%s %s: %v", method, path, err)
	}
	return resp
}

func readBody(t *testing.T, resp *http.Response) string {
	t.Helper()
	defer resp.Body.Close()
	b, err := io.ReadAll(resp.Body)
	if err != nil {
		t.Fatal(err)
	}
	return string(b)
}

func TestPageIsServedFromCache(t *testing.T) {
	h := newHarness(t, false)
	resp := h.do(t, http.MethodGet, "/", "", nil)
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("status = %d", resp.StatusCode)
	}
	if ct := resp.Header.Get("Content-Type"); !strings.HasPrefix(ct, "text/html") {
		t.Fatalf("Content-Type = %q", ct)
	}
	body := readBody(t, resp)
	if !strings.Contains(body, "Tessera") {
		t.Error("page does not carry the title")
	}
	if !strings.Contains(body, "/api/status") {
		t.Error("page does not poll the status endpoint")
	}
	if etag := resp.Header.Get("ETag"); etag == "" {
		t.Error("page has no ETag")
	}
}

func TestPageOffersThePreferredEndpointWhoeverAsks(t *testing.T) {
	h := newHarness(t, false)
	// The preference is a property of the config, not of who is looking: the
	// same document is served to every visitor.
	first := readBody(t, h.do(t, http.MethodGet, "/", "", nil))
	second := readBody(t, h.do(t, http.MethodGet, "/", "", map[string]string{
		"X-Forwarded-For": "203.0.113.7",
	}))
	if first != second {
		t.Error("the page still depends on the visitor address")
	}
	if !strings.Contains(first, `data-primary="public"`) {
		t.Error("the default card should offer the public endpoint first")
	}
}

func TestConfigRoundTripThroughAPI(t *testing.T) {
	h := newHarness(t, false)

	got := readBody(t, h.do(t, http.MethodGet, "/api/config", "", nil))
	var doc map[string]any
	if err := json.Unmarshal([]byte(got), &doc); err != nil {
		t.Fatalf("GET /api/config is not JSON: %v", err)
	}

	updated := `{"version":1,"title":"Renamed","services":[
		{"id":"a","name":"A","endpoints":[{"kind":"lan","url":"http://10.0.0.9:80"}]}]}`
	resp := h.do(t, http.MethodPut, "/api/config", updated, map[string]string{"Content-Type": "application/json"})
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("PUT status = %d: %s", resp.StatusCode, readBody(t, resp))
	}
	_ = readBody(t, resp)

	// The change is visible in the prebuilt page without a restart.
	page := readBody(t, h.do(t, http.MethodGet, "/", "", nil))
	if !strings.Contains(page, "Renamed") {
		t.Error("page was not rebuilt after the config change")
	}
	if strings.Contains(page, "http://192.168.1.10:8080") {
		t.Error("page still carries the previous endpoint")
	}

	// And a reload of the file on disk keeps the same document.
	changed, err := h.store.Reload()
	if err != nil {
		t.Fatal(err)
	}
	if changed {
		t.Error("the store should already reflect what it just wrote")
	}
}

func TestInvalidConfigIsRejected(t *testing.T) {
	h := newHarness(t, false)
	before := readBody(t, h.do(t, http.MethodGet, "/api/config", "", nil))

	resp := h.do(t, http.MethodPut, "/api/config", `{"services":[{"name":"x"}]}`, nil)
	if resp.StatusCode != http.StatusBadRequest {
		t.Fatalf("status = %d, want 400", resp.StatusCode)
	}
	body := readBody(t, resp)
	if !strings.Contains(body, "endpoint") {
		t.Errorf("error should name the problem, got %s", body)
	}

	after := readBody(t, h.do(t, http.MethodGet, "/api/config", "", nil))
	if before != after {
		t.Error("a rejected document changed the config")
	}
}

func TestReadOnlyRefusesWrites(t *testing.T) {
	h := newHarness(t, true)
	resp := h.do(t, http.MethodPut, "/api/config", `{"version":1,"services":[]}`, nil)
	if resp.StatusCode != http.StatusForbidden {
		t.Fatalf("status = %d, want 403", resp.StatusCode)
	}
	_ = readBody(t, resp)

	// The page hides the edit button instead of failing later.
	page := readBody(t, h.do(t, http.MethodGet, "/", "", nil))
	if strings.Contains(page, `id="tessera-edit" type="button">`) {
		t.Error("the edit button should be hidden in read-only mode")
	}
	meta := readBody(t, h.do(t, http.MethodGet, "/api/meta", "", nil))
	if !strings.Contains(meta, `"read_only":true`) {
		t.Error("meta should report read_only")
	}
}

func TestConfigDownloadIsAnAttachment(t *testing.T) {
	h := newHarness(t, false)
	resp := h.do(t, http.MethodGet, "/config.json", "", nil)
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("status = %d", resp.StatusCode)
	}
	if cd := resp.Header.Get("Content-Disposition"); !strings.Contains(cd, "attachment") {
		t.Fatalf("Content-Disposition = %q", cd)
	}
	body := readBody(t, resp)
	var doc config.Config
	if err := json.Unmarshal([]byte(body), &doc); err != nil {
		t.Fatalf("download is not a valid config: %v", err)
	}
}

func TestValidateDoesNotWrite(t *testing.T) {
	h := newHarness(t, false)
	before := readBody(t, h.do(t, http.MethodGet, "/api/config", "", nil))

	ok := readBody(t, h.do(t, http.MethodPost, "/api/config/validate", before, nil))
	if !strings.Contains(ok, `"ok":true`) {
		t.Fatalf("valid document rejected: %s", ok)
	}
	bad := readBody(t, h.do(t, http.MethodPost, "/api/config/validate", `{"services":[{"name":"x"}]}`, nil))
	if !strings.Contains(bad, `"ok":false`) {
		t.Fatalf("invalid document accepted: %s", bad)
	}
	if after := readBody(t, h.do(t, http.MethodGet, "/api/config", "", nil)); after != before {
		t.Error("validate wrote to the store")
	}
}

func TestStatusReportsEveryEndpoint(t *testing.T) {
	h := newHarness(t, false)
	// Point the example service at a local server so the result is deterministic.
	backend := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusNoContent)
	}))
	defer backend.Close()

	cfg := `{"version":1,"title":"T","services":[
		{"id":"a","name":"A","endpoints":[
			{"kind":"lan","url":"` + backend.URL + `"},
			{"kind":"public","url":"http://127.0.0.1:1/none"}]}]}`
	resp := h.do(t, http.MethodPut, "/api/config", cfg, nil)
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("PUT: %d", resp.StatusCode)
	}
	_ = readBody(t, resp)

	body := readBody(t, h.do(t, http.MethodGet, "/api/status", "", nil))
	var status statusResponse
	if err := json.Unmarshal([]byte(body), &status); err != nil {
		t.Fatalf("status is not JSON: %v\n%s", err, body)
	}
	if len(status.Services["a"]) != 2 {
		t.Fatalf("expected two endpoints, got %+v", status.Services["a"])
	}
	if !status.Services["a"]["lan"].OK {
		t.Error("the reachable endpoint was reported down")
	}
	if status.Services["a"]["public"].OK {
		t.Error("the unreachable endpoint was reported up")
	}
	if status.CheckedAt == 0 {
		t.Error("checked_at is missing")
	}
}

func TestHealthEndpoint(t *testing.T) {
	h := newHarness(t, false)
	body := readBody(t, h.do(t, http.MethodGet, "/healthz", "", nil))
	if !strings.Contains(body, `"status":"ok"`) {
		t.Fatalf("healthz = %s", body)
	}
	if !strings.Contains(body, `"version":"test"`) {
		t.Fatalf("healthz is missing the version: %s", body)
	}
}

func TestAssetIsCachedForever(t *testing.T) {
	h := newHarness(t, false)
	resp := h.do(t, http.MethodGet, "/assets/editor.js", "", nil)
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("status = %d", resp.StatusCode)
	}
	if cc := resp.Header.Get("Cache-Control"); !strings.Contains(cc, "immutable") {
		t.Fatalf("Cache-Control = %q", cc)
	}
	if ct := resp.Header.Get("Content-Type"); !strings.Contains(ct, "javascript") {
		t.Fatalf("Content-Type = %q", ct)
	}
	_ = readBody(t, resp)
}

func TestStatusSkipsServicesThatOptOut(t *testing.T) {
	h := newHarness(t, false)
	backend := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusNoContent)
	}))
	defer backend.Close()

	cfg := `{"version":1,"title":"T","services":[
		{"id":"checked","name":"Checked","endpoints":[{"kind":"lan","url":"` + backend.URL + `"}]},
		{"id":"asleep","name":"Asleep","health":{"enabled":false},
		 "endpoints":[{"kind":"lan","url":"` + backend.URL + `"}]}]}`
	resp := h.do(t, http.MethodPut, "/api/config", cfg, nil)
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("PUT: %d", resp.StatusCode)
	}
	_ = readBody(t, resp)

	body := readBody(t, h.do(t, http.MethodGet, "/api/status", "", nil))
	var status statusResponse
	if err := json.Unmarshal([]byte(body), &status); err != nil {
		t.Fatalf("status is not JSON: %v\n%s", err, body)
	}
	if _, ok := status.Services["checked"]; !ok {
		t.Error("the checked service is missing from the status")
	}
	if got, ok := status.Services["asleep"]; ok {
		t.Errorf("a service with health.enabled=false was probed: %+v", got)
	}
}

func TestLogoIsServedAndCachedForever(t *testing.T) {
	h := newHarness(t, false)
	resp := h.do(t, http.MethodGet, "/assets/logos/gitea.svg", "", nil)
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("status = %d", resp.StatusCode)
	}
	if ct := resp.Header.Get("Content-Type"); !strings.Contains(ct, "image/svg+xml") {
		t.Fatalf("Content-Type = %q", ct)
	}
	if cc := resp.Header.Get("Cache-Control"); !strings.Contains(cc, "immutable") {
		t.Fatalf("Cache-Control = %q", cc)
	}
	if body := readBody(t, resp); !strings.Contains(body, "<svg") {
		t.Fatalf("body is not an SVG: %q", body)
	}
}

func TestUnknownLogoIs404(t *testing.T) {
	h := newHarness(t, false)
	resp := h.do(t, http.MethodGet, "/assets/logos/nope.svg", "", nil)
	if resp.StatusCode != http.StatusNotFound {
		t.Fatalf("status = %d, want 404", resp.StatusCode)
	}
}

func TestMetaOffersMarksAndPictograms(t *testing.T) {
	h := newHarness(t, false)
	body := readBody(t, h.do(t, http.MethodGet, "/api/meta", "", nil))
	var meta map[string]any
	if err := json.Unmarshal([]byte(body), &meta); err != nil {
		t.Fatalf("meta is not JSON: %v", err)
	}
	logos, _ := meta["logos"].([]any)
	if len(logos) == 0 {
		t.Fatal("the editor cannot offer brand marks")
	}
	icons, _ := meta["icons"].([]any)
	if len(icons) == 0 {
		t.Fatal("the editor cannot offer pictograms")
	}
}
