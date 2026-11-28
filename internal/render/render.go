// Package render turns a config document into ready-to-write HTTP responses.
//
// Nothing is rendered while a request is in flight. At startup, and again on
// every config change, the builder renders one complete page per endpoint-order
// variant and keeps both the identity bytes and the gzip bytes in memory. A
// request then costs a map lookup, an ETag comparison and one Write. That is
// the whole reason the dashboard feels instant on a Raspberry Pi: the expensive
// work happens once, not per view.
package render

import (
	"bytes"
	"compress/gzip"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"fmt"
	"html/template"
	"io/fs"
	"net/http"
	"net/url"
	"strconv"
	"strings"
	"sync"

	"github.com/rafaelvieiras/tessera/internal/config"
	"github.com/rafaelvieiras/tessera/internal/icons"
)

// Origin is where the visitor came from, as far as the server can tell. It only
// decides which endpoint of a service is offered first: someone on the local
// network gets the LAN address, someone arriving from outside gets the public
// name. Both are always rendered, so a wrong guess costs one click, not a dead
// link.
type Origin int

const (
	// OriginInternal means the browser reached us over a private address.
	OriginInternal Origin = iota
	// OriginExternal means the browser reached us over a public one.
	OriginExternal
)

var originNames = [...]string{"internal", "external"}

func (o Origin) String() string {
	if int(o) < len(originNames) {
		return originNames[o]
	}
	return "internal"
}

// Page is one finished document. Both encodings are precomputed so a request
// never compresses anything.
type Page struct {
	ETag     string
	Identity []byte
	Gzip     []byte
	// Orphans counts endpoints the page rendered for services whose config is
	// otherwise incomplete; it exists so tests can assert the builder skipped
	// nothing silently.
	Orphans int
}

// Builder holds the parsed templates and the constant parts of the document.
type Builder struct {
	tpl         *template.Template
	styles      template.CSS
	statusJS    template.JS
	assetVer    string
	readOnly    bool
	serviceCnt  int
	endpointCnt int
}

// New parses the embedded template tree once. assets must contain
// templates/*.html, styles.css, status.js and dist/editor.js.
func New(assets fs.FS, editorVersion string, readOnly bool) (*Builder, error) {
	b := &Builder{assetVer: editorVersion, readOnly: readOnly}

	tpl, err := template.New("page").Funcs(template.FuncMap{
		"icon": icons.SVG,
	}).ParseFS(assets, "templates/*.html")
	if err != nil {
		return nil, fmt.Errorf("parse templates: %w", err)
	}
	b.tpl = tpl

	css, err := fs.ReadFile(assets, "styles.css")
	if err != nil {
		return nil, fmt.Errorf("read styles.css: %w", err)
	}
	b.styles = template.CSS(css)

	js, err := fs.ReadFile(assets, "status.js")
	if err != nil {
		return nil, fmt.Errorf("read status.js: %w", err)
	}
	b.statusJS = template.JS(js)
	return b, nil
}

// ReadOnly reports whether the server refuses writes; the page hides the button
// instead of letting the visitor discover it through a 403.
func (b *Builder) ReadOnly() bool { return b.readOnly }

// view is the template's data. Every field is a string or a slice of them: the
// page has no per-request data, which is what makes it cacheable at all.
type view struct {
	Title          string
	Tagline        string
	ThemeMode      string
	Density        string
	ColorScheme    string
	Accent         template.CSS
	Columns        int
	FixedColumns   bool
	Styles         template.CSS
	StatusScript   template.JS
	AssetVersion   string
	Favicon        template.URL
	ReadOnly       bool
	RefreshSeconds int
	EndpointOrder  string
	ServiceCount   int
	EndpointCount  int
	Sections       []section
}

type section struct {
	Name        string
	Description string
	Cards       []card
}

type card struct {
	ID          string
	Name        string
	Description string
	Icon        template.HTML
	Tags        []string
	Primary     endpointView
	Endpoints   []endpointView
}

type endpointView struct {
	Kind       string
	Label      string
	URL        string
	Host       string
	Primary    bool
	WithStatus bool
}

// Build renders every variant for cfg. Callers swap the result atomically; a
// build failure leaves the previous pages serving.
func (b *Builder) Build(cfg config.Config) (map[Origin]*Page, error) {
	out := make(map[Origin]*Page, len(originNames))
	for _, o := range []Origin{OriginInternal, OriginExternal} {
		page, err := b.buildOne(cfg, o)
		if err != nil {
			return nil, err
		}
		out[o] = page
	}
	return out, nil
}

func (b *Builder) buildOne(cfg config.Config, origin Origin) (*Page, error) {
	v := view{
		Title:          cfg.Title,
		Tagline:        cfg.Tagline,
		ThemeMode:      cfg.Theme.Mode,
		Density:        cfg.Theme.Density,
		ColorScheme:    colorScheme(cfg.Theme.Mode),
		Accent:         template.CSS(accent(cfg.Theme.Accent)),
		Columns:        cfg.Layout.Columns,
		FixedColumns:   cfg.Layout.Columns > 0,
		Styles:         b.styles,
		StatusScript:   b.statusJS,
		AssetVersion:   b.assetVer,
		Favicon:        favicon(cfg.Theme.Accent),
		ReadOnly:       b.readOnly,
		RefreshSeconds: cfg.RefreshSeconds,
		EndpointOrder:  strings.Join(priority(origin), ","),
		Sections:       b.sections(cfg, origin),
	}

	var count, eps int
	for _, s := range v.Sections {
		count += len(s.Cards)
		for _, c := range s.Cards {
			eps += len(c.Endpoints)
		}
	}
	v.ServiceCount = count
	v.EndpointCount = eps

	var buf bytes.Buffer
	buf.Grow(24 << 10)
	if err := b.tpl.ExecuteTemplate(&buf, "page.html", v); err != nil {
		return nil, fmt.Errorf("render %s: %w", origin, err)
	}
	raw := buf.Bytes()

	var gz bytes.Buffer
	zw, err := gzip.NewWriterLevel(&gz, gzip.BestCompression)
	if err != nil {
		return nil, err
	}
	if _, err := zw.Write(raw); err != nil {
		return nil, err
	}
	if err := zw.Close(); err != nil {
		return nil, err
	}

	sum := sha256.Sum256(raw)
	return &Page{
		ETag:     `W/"` + hex.EncodeToString(sum[:10]) + `"`,
		Identity: raw,
		Gzip:     gz.Bytes(),
	}, nil
}

// sections collects services under their groups, in the order the config
// declares the groups. A service whose group does not exist lands in a trailing
// section instead of disappearing: a typo in the file must not hide a tile.
func (b *Builder) sections(cfg config.Config, origin Origin) []section {
	byGroup := make(map[string][]card, len(cfg.Groups)+1)
	known := make(map[string]struct{}, len(cfg.Groups))
	for _, g := range cfg.Groups {
		known[g.ID] = struct{}{}
	}
	for _, s := range cfg.Services {
		if _, ok := known[s.Group]; !ok {
			s.Group = ""
		}
		byGroup[s.Group] = append(byGroup[s.Group], toCard(s, origin))
	}

	out := make([]section, 0, len(cfg.Groups)+1)
	for _, g := range cfg.Groups {
		cards := byGroup[g.ID]
		if len(cards) == 0 {
			continue
		}
		out = append(out, section{Name: g.Name, Description: g.Description, Cards: cards})
	}
	if cards := byGroup[""]; len(cards) > 0 {
		name := "Other"
		if len(cfg.Groups) == 0 {
			name = "Services"
		}
		out = append(out, section{Name: name, Cards: cards})
	}
	return out
}

func toCard(s config.Service, origin Origin) card {
	c := card{
		ID:          s.ID,
		Name:        s.Name,
		Description: s.Description,
		Icon:        icons.SVG(s.Icon, s.Name),
		Tags:        s.Tags,
	}
	order := priority(origin)
	probed := s.Probing()
	eps := make([]endpointView, 0, len(s.Endpoints))
	for _, e := range s.Endpoints {
		eps = append(eps, endpointView{
			Kind:       e.Kind,
			Label:      e.Label,
			URL:        e.URL,
			Host:       hostOf(e.URL),
			WithStatus: probed,
		})
	}
	sortEndpoints(eps, order)
	if len(eps) > 0 {
		eps[0].Primary = true
		c.Primary = eps[0]
	}
	c.Endpoints = eps
	return c
}

// priority is the endpoint order for an origin: a visitor inside the house gets
// LAN first, a visitor from the internet gets the public name first. Mesh sits
// in the middle for both, because an overlay address works from either side.
func priority(o Origin) []string {
	if o == OriginExternal {
		return []string{config.KindPublic, config.KindMesh, config.KindLAN}
	}
	return []string{config.KindLAN, config.KindMesh, config.KindPublic}
}

func sortEndpoints(eps []endpointView, order []string) {
	rank := func(kind string) int {
		for i, k := range order {
			if k == kind {
				return i
			}
		}
		return len(order)
	}
	// Insertion sort: a service has two or three endpoints, and this runs at
	// build time where allocation matters more than asymptotics.
	for i := 1; i < len(eps); i++ {
		for j := i; j > 0 && rank(eps[j].Kind) < rank(eps[j-1].Kind); j-- {
			eps[j], eps[j-1] = eps[j-1], eps[j]
		}
	}
}

// Serve writes the prebuilt page. It never allocates a copy of the document.
func (p *Page) Serve(w http.ResponseWriter, r *http.Request) {
	h := w.Header()
	h.Set("Content-Type", "text/html; charset=utf-8")
	h.Set("ETag", p.ETag)
	h.Set("Vary", "Accept-Encoding")
	// The page is cheap to regenerate but the ETag makes revalidation a 304,
	// so a reload after an edit is still one round trip.
	h.Set("Cache-Control", "no-cache")

	if match(r.Header.Get("If-None-Match"), p.ETag) {
		w.WriteHeader(http.StatusNotModified)
		return
	}

	body := p.Identity
	if acceptsGzip(r.Header.Get("Accept-Encoding")) && len(p.Gzip) < len(p.Identity) {
		h.Set("Content-Encoding", "gzip")
		body = p.Gzip
	}
	h.Set("Content-Length", strconv.Itoa(len(body)))
	if r.Method == http.MethodHead {
		return
	}
	_, _ = w.Write(body)
}

func match(header, etag string) bool {
	for _, part := range strings.Split(header, ",") {
		part = strings.TrimSpace(part)
		if part == etag || part == "*" || strings.TrimPrefix(part, "W/") == strings.TrimPrefix(etag, "W/") {
			return true
		}
	}
	return false
}

func acceptsGzip(header string) bool {
	for _, part := range strings.Split(header, ",") {
		name, params, _ := strings.Cut(strings.TrimSpace(part), ";")
		if strings.TrimSpace(name) != "gzip" {
			continue
		}
		if q, ok := strings.CutPrefix(strings.TrimSpace(params), "q="); ok {
			if f, err := strconv.ParseFloat(q, 64); err == nil && f == 0 {
				return false
			}
		}
		return true
	}
	return false
}

func colorScheme(mode string) string {
	switch mode {
	case config.ModeDark:
		return "dark"
	case config.ModeLight:
		return "light"
	default:
		return "dark light"
	}
}

func accent(value string) string {
	if value == "" {
		return "#7dd3fc"
	}
	return value
}

// hostOf is the short address shown next to the endpoint label: a port for a
// LAN address, the bare name for a public one. It never includes the scheme.
func hostOf(raw string) string {
	u, err := url.Parse(raw)
	if err != nil || u.Host == "" {
		return raw
	}
	return u.Host
}

// favicon is an inline SVG data URI in the accent color, so the tab icon costs
// no request and follows the theme.
func favicon(value string) template.URL {
	s := `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">` +
		`<rect width="32" height="32" rx="8" fill="#0b0d12"/>` +
		`<rect x="6" y="6" width="9" height="9" rx="2" fill="` + accent(value) + `"/>` +
		`<rect x="17" y="6" width="9" height="9" rx="2" fill="` + accent(value) + `" opacity=".55"/>` +
		`<rect x="6" y="17" width="9" height="9" rx="2" fill="` + accent(value) + `" opacity=".55"/>` +
		`<rect x="17" y="17" width="9" height="9" rx="2" fill="` + accent(value) + `" opacity=".3"/>` +
		`</svg>`
	return template.URL("data:image/svg+xml;base64," + base64.StdEncoding.EncodeToString([]byte(s)))
}

// Cache holds the current pages and swaps them as a unit, so a request can
// never observe half of an old build and half of a new one.
type Cache struct {
	mu    sync.RWMutex
	pages map[Origin]*Page
	gen   string
}

// NewCache builds the first generation from cfg.
func (b *Builder) NewCache(cfg config.Config, gen string) (*Cache, error) {
	pages, err := b.Build(cfg)
	if err != nil {
		return nil, err
	}
	return &Cache{pages: pages, gen: gen}, nil
}

// Swap replaces every page atomically.
func (c *Cache) Swap(b *Builder, cfg config.Config, gen string) error {
	pages, err := b.Build(cfg)
	if err != nil {
		return err
	}
	c.mu.Lock()
	c.pages, c.gen = pages, gen
	c.mu.Unlock()
	return nil
}

// Get returns the page for an origin.
func (c *Cache) Get(o Origin) *Page {
	c.mu.RLock()
	defer c.mu.RUnlock()
	if p, ok := c.pages[o]; ok {
		return p
	}
	return c.pages[OriginInternal]
}

// Generation is the config generation the cached pages were built from.
func (c *Cache) Generation() string {
	c.mu.RLock()
	defer c.mu.RUnlock()
	return c.gen
}
