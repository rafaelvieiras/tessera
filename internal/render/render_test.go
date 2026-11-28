package render

import (
	"compress/gzip"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/rafaelvieiras/tessera/internal/assets"
	"github.com/rafaelvieiras/tessera/internal/config"
)

func testConfig() config.Config {
	c := config.Config{
		Version: 1,
		Title:   "Home",
		Tagline: "Tiles",
		Theme:   config.Theme{Mode: config.ModeDark, Accent: "#22d3ee"},
		Groups:  []config.Group{{ID: "media", Name: "Media"}},
		Services: []config.Service{
			{
				ID:    "left",
				Name:  "Left",
				Group: "media",
				Icon:  "film",
				Endpoints: []config.Endpoint{
					{Kind: config.KindLAN, URL: "http://10.0.0.5:8096"},
					{Kind: config.KindPublic, URL: "https://left.example.com"},
				},
			},
			{
				ID:    "orphan",
				Name:  "Orphan",
				Group: "does-not-exist",
				Endpoints: []config.Endpoint{
					{Kind: config.KindMesh, URL: "http://100.64.0.9:80"},
				},
			},
		},
	}
	if err := c.Normalize(); err != nil {
		panic(err)
	}
	return c
}

func newBuilder(t *testing.T) *Builder {
	t.Helper()
	b, err := New(assets.FS, "testhash", false)
	if err != nil {
		t.Fatalf("New: %v", err)
	}
	return b
}

func TestBuildPrefersPublicByDefault(t *testing.T) {
	page, err := newBuilder(t).Build(testConfig())
	if err != nil {
		t.Fatalf("Build: %v", err)
	}
	body := string(page.Identity)

	if !strings.Contains(body, `data-primary="public"`) {
		t.Error("a card should offer the public endpoint first by default")
	}
	// The other address is still rendered: losing one must not mean a dead tile.
	for _, want := range []string{"http://10.0.0.5:8096", "https://left.example.com"} {
		if !strings.Contains(body, want) {
			t.Errorf("page is missing %s", want)
		}
	}
}

func TestBuildHonoursPerServiceAndGlobalKind(t *testing.T) {
	cfg := testConfig()
	cfg.Defaults = &config.Defaults{EndpointKind: config.KindLAN}
	// "left" overrides the global default; "right" inherits it.
	cfg.Services[0].EndpointKind = config.KindPublic
	cfg.Services = append(cfg.Services, config.Service{
		ID:    "right",
		Name:  "Right",
		Group: "media",
		Endpoints: []config.Endpoint{
			{Kind: config.KindLAN, URL: "http://10.0.0.8:9000"},
			{Kind: config.KindPublic, URL: "https://right.example.com"},
		},
	})
	if err := cfg.Normalize(); err != nil {
		t.Fatalf("normalize: %v", err)
	}
	page, err := newBuilder(t).Build(cfg)
	if err != nil {
		t.Fatalf("Build: %v", err)
	}
	body := string(page.Identity)

	left := cardSection(t, body, "left")
	if !strings.Contains(left, `data-primary="public"`) {
		t.Errorf("the overriding service should offer public first:\n%s", left)
	}
	right := cardSection(t, body, "right")
	if !strings.Contains(right, `data-primary="lan"`) {
		t.Errorf("the inheriting service should offer LAN first:\n%s", right)
	}
	// The order travels with the card so the script can pick a fallback.
	if !strings.Contains(right, `data-order="lan,public,mesh"`) {
		t.Errorf("the inherited order is missing from the card:\n%s", right)
	}
}

// cardSection cuts one <article> out of the page, so an assertion about one
// card cannot pass on markup that belongs to another.
func cardSection(t *testing.T, body, id string) string {
	t.Helper()
	start := strings.Index(body, `data-svc="`+id+`"`)
	if start < 0 {
		t.Fatalf("card %q is not on the page", id)
	}
	start = strings.LastIndex(body[:start], "<article")
	end := strings.Index(body[start:], "</article>")
	if end < 0 {
		t.Fatalf("card %q has no closing tag", id)
	}
	return body[start : start+end]
}

func TestBuildRendersBrandMarkAndTags(t *testing.T) {
	cfg := testConfig()
	cfg.Services[0].Icon = "gitea"
	cfg.Services[0].Tags = []string{"nashome", "sala"}
	if err := cfg.Normalize(); err != nil {
		t.Fatalf("normalize: %v", err)
	}
	page, err := newBuilder(t).Build(cfg)
	if err != nil {
		t.Fatalf("Build: %v", err)
	}
	body := string(page.Identity)

	if !strings.Contains(body, "/assets/logos/gitea.svg?v=") {
		t.Errorf("the brand mark is missing from the card:\n%s", body)
	}
	if !strings.Contains(body, `data-tags="nashome sala"`) {
		t.Error("the tag list is not on the card, so the filter cannot work")
	}
	// The chips carry the tag and how many services hold it.
	if !strings.Contains(body, `id="tessera-tags"`) || !strings.Contains(body, `data-tag="nashome"`) {
		t.Error("the filter bar is missing")
	}
	if !strings.Contains(body, ">nashome<span class=\"chip__n\">1</span>") {
		t.Errorf("the chip should carry its count:\n%s", body)
	}
}

func TestCardWithoutMarkFallsBackToPictogram(t *testing.T) {
	cfg := testConfig()
	cfg.Services[0].Icon = "film"
	if err := cfg.Normalize(); err != nil {
		t.Fatalf("normalize: %v", err)
	}
	page, err := newBuilder(t).Build(cfg)
	if err != nil {
		t.Fatalf("Build: %v", err)
	}
	body := string(page.Identity)
	if strings.Contains(body, "/assets/logos/") && strings.Contains(body, "logos/film.svg") {
		t.Error("a pictogram name was turned into an asset URL")
	}
	if !strings.Contains(body, `class="card__icon"`) {
		t.Error("the fallback tile is missing")
	}
}

func TestBuildFallsBackToTrailingSection(t *testing.T) {
	b := newBuilder(t)
	page, err := b.Build(testConfig())
	if err != nil {
		t.Fatal(err)
	}
	body := string(page.Identity)
	if !strings.Contains(body, ">Other<") {
		t.Error("a service with an unknown group should land in the trailing section")
	}
	if !strings.Contains(body, ">Orphan<") && !strings.Contains(body, "Orphan") {
		t.Error("the orphaned service disappeared from the page")
	}
}

func TestGzipIsSmallerAndValid(t *testing.T) {
	b := newBuilder(t)
	page, err := b.Build(testConfig())
	if err != nil {
		t.Fatal(err)
	}
	p := page
	if len(p.Gzip) >= len(p.Identity) {
		t.Fatalf("gzip (%d) is not smaller than identity (%d)", len(p.Gzip), len(p.Identity))
	}
	zr, err := gzip.NewReader(strings.NewReader(string(p.Gzip)))
	if err != nil {
		t.Fatalf("gzip.NewReader: %v", err)
	}
	raw, err := io.ReadAll(zr)
	if err != nil {
		t.Fatalf("gunzip: %v", err)
	}
	if string(raw) != string(p.Identity) {
		t.Error("gzip payload does not decode to the identity bytes")
	}
}

func TestETagIsStableAndContentAddressed(t *testing.T) {
	b := newBuilder(t)
	cfg := testConfig()
	first, err := b.Build(cfg)
	if err != nil {
		t.Fatal(err)
	}
	second, err := b.Build(cfg)
	if err != nil {
		t.Fatal(err)
	}
	if first.ETag != second.ETag {
		t.Error("ETag changed without a config change")
	}

	cfg.Title = "Changed"
	third, err := b.Build(cfg)
	if err != nil {
		t.Fatal(err)
	}
	if third.ETag == first.ETag {
		t.Error("ETag did not change with the content")
	}
}

func TestServeNegotiatesEncodingAndETag(t *testing.T) {
	b := newBuilder(t)
	page, err := b.Build(testConfig())
	if err != nil {
		t.Fatal(err)
	}

	t.Run("gzip", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodGet, "/", nil)
		req.Header.Set("Accept-Encoding", "gzip")
		rec := httptest.NewRecorder()
		page.Serve(rec, req)
		if rec.Code != http.StatusOK {
			t.Fatalf("status = %d", rec.Code)
		}
		if got := rec.Header().Get("Content-Encoding"); got != "gzip" {
			t.Fatalf("Content-Encoding = %q", got)
		}
		if got := rec.Body.Len(); got != len(page.Gzip) {
			t.Fatalf("body = %d bytes, want the prebuilt gzip length %d", got, len(page.Gzip))
		}
	})

	t.Run("identity", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodGet, "/", nil)
		req.Header.Set("Accept-Encoding", "br")
		rec := httptest.NewRecorder()
		page.Serve(rec, req)
		if got := rec.Header().Get("Content-Encoding"); got != "" {
			t.Fatalf("Content-Encoding = %q, want none", got)
		}
		if rec.Body.Len() != len(page.Identity) {
			t.Fatalf("body = %d, want %d", rec.Body.Len(), len(page.Identity))
		}
	})

	t.Run("gzip with q=0", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodGet, "/", nil)
		req.Header.Set("Accept-Encoding", "gzip;q=0, identity")
		rec := httptest.NewRecorder()
		page.Serve(rec, req)
		if got := rec.Header().Get("Content-Encoding"); got != "" {
			t.Fatalf("Content-Encoding = %q, want none", got)
		}
	})

	t.Run("revalidate", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodGet, "/", nil)
		req.Header.Set("If-None-Match", page.ETag)
		rec := httptest.NewRecorder()
		page.Serve(rec, req)
		if rec.Code != http.StatusNotModified {
			t.Fatalf("status = %d, want 304", rec.Code)
		}
		if rec.Body.Len() != 0 {
			t.Error("304 must not carry a body")
		}
	})

	t.Run("head", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodHead, "/", nil)
		rec := httptest.NewRecorder()
		page.Serve(rec, req)
		if rec.Body.Len() != 0 {
			t.Error("HEAD must not carry a body")
		}
		if rec.Header().Get("Content-Length") == "" {
			t.Error("HEAD should still advertise Content-Length")
		}
	})
}

func TestCacheSwapIsAtomic(t *testing.T) {
	b := newBuilder(t)
	cfg := testConfig()
	cache, err := b.NewCache(cfg, "gen-1")
	if err != nil {
		t.Fatal(err)
	}
	if cache.Generation() != "gen-1" {
		t.Fatalf("generation = %q", cache.Generation())
	}
	before := cache.Get()

	cfg.Title = "Second"
	if err := cache.Swap(b, cfg, "gen-2"); err != nil {
		t.Fatal(err)
	}
	if cache.Generation() != "gen-2" {
		t.Fatalf("generation after swap = %q", cache.Generation())
	}
	if cache.Get().ETag == before.ETag {
		t.Error("page did not change after the swap")
	}
}

func TestHostsAreShort(t *testing.T) {
	cases := map[string]string{
		"http://10.0.0.5:8096":         "10.0.0.5:8096",
		"https://tv.example.com":       "tv.example.com",
		"https://a.example.com:8443/x": "a.example.com:8443",
	}
	for raw, want := range cases {
		if got := hostOf(raw); got != want {
			t.Errorf("hostOf(%q) = %q, want %q", raw, got, want)
		}
	}
}

func TestServiceWithoutProbeHasNoStatusDot(t *testing.T) {
	c := testConfig()
	off := false
	c.Services = append(c.Services, config.Service{
		ID:        "sleeps",
		Name:      "Sleeps",
		Group:     "media",
		Endpoints: []config.Endpoint{{Kind: config.KindLAN, URL: "http://10.0.0.7:3000"}},
		Health:    &config.Health{Enabled: &off},
	})
	if err := c.Normalize(); err != nil {
		t.Fatalf("normalize: %v", err)
	}
	page, err := newBuilder(t).Build(c)
	if err != nil {
		t.Fatalf("build: %v", err)
	}
	html := string(page.Identity)

	// The card is still there, with a working link.
	if !strings.Contains(html, `data-svc="sleeps"`) {
		t.Fatalf("the card vanished:\n%s", html)
	}
	// A probed card carries the dot; this one must not.
	if strings.Contains(html, `data-svc="left"`) && !strings.Contains(html, `class="ep__dot" data-dot="lan"`) {
		t.Error("the probed service lost its dot")
	}
	start := strings.Index(html, `data-svc="sleeps"`)
	end := strings.Index(html[start:], "</article>")
	if section := html[start : start+end]; strings.Contains(section, "ep__dot") {
		t.Errorf("a service with health.enabled=false still got a dot:\n%s", section)
	}
}
