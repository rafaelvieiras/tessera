// Package config holds the dashboard document: its schema, its validation
// rules and the store that keeps the file on disk and memory in sync.
package config

import (
	"bytes"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"net/url"
	"sort"
	"strings"
)

// SchemaVersion is the version of the document written by this build. A file
// carrying a newer version is refused instead of being silently rewritten,
// because saving it back would drop fields this build does not know about.
const SchemaVersion = 1

// Endpoint kinds. A service normally carries one "lan" endpoint for the local
// network and one "public" endpoint for the outside world; "mesh" is for an
// address that only resolves inside a private overlay network (WireGuard,
// Tailscale, NetBird). The kind decides the priority order and the badge.
const (
	KindLAN    = "lan"
	KindMesh   = "mesh"
	KindPublic = "public"
)

// Theme modes. "auto" follows the visitor's prefers-color-scheme.
const (
	ModeAuto  = "auto"
	ModeDark  = "dark"
	ModeLight = "light"
)

// Densities change the card padding and the gaps of the grid.
const (
	DensityComfortable = "comfortable"
	DensityCompact     = "compact"
)

// Config is the whole document. It is small on purpose: it is parsed once,
// kept in memory and rendered into HTML whenever it changes.
type Config struct {
	Version int    `json:"version"`
	Title   string `json:"title"`
	Tagline string `json:"tagline,omitempty"`

	Theme  Theme  `json:"theme"`
	Layout Layout `json:"layout"`

	// RefreshSeconds is how often the browser asks /api/status again. Zero
	// disables polling: the page then shows the state measured at render time.
	RefreshSeconds int `json:"refresh_seconds"`

	// ShowStatus draws the reachability dot on every card.
	ShowStatus bool `json:"show_status"`

	// Defaults carries what applies to every service unless the service says
	// otherwise. Nil means "use the built-in defaults".
	Defaults *Defaults `json:"defaults,omitempty"`

	Groups   []Group   `json:"groups"`
	Services []Service `json:"services"`
}

// Defaults are the document-wide knobs a service may override.
type Defaults struct {
	// EndpointKind is the endpoint a card offers first. "public" by default:
	// a public name works from anywhere, while a LAN address only works at
	// home, and a dashboard that answers the wrong address half the time is
	// worse than one that takes the slightly slower route always.
	EndpointKind string `json:"endpoint_kind,omitempty"`
}

// Theme carries the visual knobs. Everything here is emitted as CSS custom
// properties, so a theme change never needs a new stylesheet and never reaches
// the client as a flashed default.
type Theme struct {
	Mode    string `json:"mode"`
	Accent  string `json:"accent,omitempty"`
	Density string `json:"density,omitempty"`
}

// Layout controls the responsive grid. Columns 0 means "as many as fit".
type Layout struct {
	Columns int `json:"columns,omitempty"`
}

// Group is an optional heading that clusters services. A service that names a
// group which does not exist still renders, at the end of the page.
type Group struct {
	ID          string `json:"id"`
	Name        string `json:"name"`
	Description string `json:"description,omitempty"`
}

// Service is one card.
type Service struct {
	ID          string `json:"id"`
	Name        string `json:"name"`
	Group       string `json:"group,omitempty"`
	Description string `json:"description,omitempty"`
	Icon        string `json:"icon,omitempty"`
	// EndpointKind overrides defaults.endpoint_kind for this service.
	EndpointKind string     `json:"endpoint_kind,omitempty"`
	Tags         []string   `json:"tags,omitempty"`
	Endpoints    []Endpoint `json:"endpoints"`
	Health       *Health    `json:"health,omitempty"`
}

// Endpoint is one way to reach a service. At least one is required; the usual
// pair is lan + public, so that losing one still leaves a way in.
type Endpoint struct {
	Kind  string `json:"kind"`
	Label string `json:"label,omitempty"`
	URL   string `json:"url"`
	// Probe is optional. When set, reachability is measured against it instead
	// of URL, which is what a service with a landing path and a health path
	// needs (a card may point at /admin while /healthz is the real check).
	Probe string `json:"probe,omitempty"`
}

// Health tunes the reachability check for one service.
type Health struct {
	// Enabled turns the probe off for a service that is down on purpose, such
	// as one that scales to zero when idle: probing it would wake it up every
	// minute and its dot would be red the rest of the time. Nil means on.
	Enabled *bool `json:"enabled,omitempty"`
	// Method is HEAD by default, falling back to GET when the server refuses
	// HEAD. Set it to GET to skip the first attempt.
	Method string `json:"method,omitempty"`
	// ExpectStatus lists the status codes that count as alive. Empty means
	// "anything below 500", which treats 401 and 403 as alive because a login
	// wall is still a running service.
	ExpectStatus []int `json:"expect_status,omitempty"`
	// TimeoutMS caps a single probe. Zero means DefaultTimeoutMS.
	TimeoutMS int `json:"timeout_ms,omitempty"`
}

// Probing reports whether the service should be checked. A service that is
// down on purpose (scale-to-zero, a machine switched off) is not checked.
func (s Service) Probing() bool {
	return s.Health == nil || s.Health.Enabled == nil || *s.Health.Enabled
}

// PreferredKind is the endpoint kind a card offers first.
func (c Config) PreferredKind() string {
	if c.Defaults != nil && c.Defaults.EndpointKind != "" {
		return c.Defaults.EndpointKind
	}
	return KindPublic
}

// PreferredKind is the endpoint this service offers first, falling back to the
// document default.
func (s Service) PreferredKind(fallback string) string {
	if s.EndpointKind != "" && s.HasKind(s.EndpointKind) {
		return s.EndpointKind
	}
	return fallback
}

// HasKind reports whether the service carries an endpoint of that kind.
func (s Service) HasKind(kind string) bool {
	for _, e := range s.Endpoints {
		if e.Kind == kind {
			return true
		}
	}
	return false
}

// KindOrder is the order endpoints are offered in: the preferred kind first,
// then the rest in a fixed order, so the page never depends on how the file
// happened to list them.
func KindOrder(preferred string) []string {
	out := make([]string, 0, 3)
	for _, k := range []string{preferred, KindPublic, KindLAN, KindMesh} {
		dup := false
		for _, seen := range out {
			if seen == k {
				dup = true
				break
			}
		}
		if !dup {
			out = append(out, k)
		}
	}
	return out
}

// Default returns a document with one example group and one example service,
// used when no file exists yet. It is deliberately tiny and generic: it must
// not look like anyone's homelab.
func Default() Config {
	return Config{
		Version:        SchemaVersion,
		Title:          "Tessera",
		Tagline:        "Self-hosted services, one tile each",
		Theme:          Theme{Mode: ModeAuto, Density: DensityComfortable},
		Layout:         Layout{},
		RefreshSeconds: 30,
		ShowStatus:     true,
		Groups: []Group{
			{ID: "media", Name: "Media"},
		},
		Services: []Service{
			{
				ID:          "example",
				Name:        "Example",
				Group:       "media",
				Description: "Replace this service with your own. Keep both endpoints: the pair is what keeps the tile usable.",
				Icon:        "server",
				Endpoints: []Endpoint{
					{Kind: KindLAN, Label: "LAN", URL: "http://192.168.1.10:8080"},
					{Kind: KindPublic, Label: "Public", URL: "https://example.com"},
				},
			},
		},
	}
}

// Decode reads a document, applies defaults and validates it. It is strict
// about unknown fields: a typo in a hand-edited file must be reported, not
// quietly ignored, because the next save through the UI would erase it.
func Decode(data []byte) (Config, error) {
	// Decode into the zero value, not into Default: a document that omits a
	// field must not silently inherit the example content. Defaults that are
	// safe to imply (theme mode, labels, ids) are applied by Normalize.
	var cfg Config
	dec := json.NewDecoder(bytes.NewReader(data))
	dec.DisallowUnknownFields()
	if err := dec.Decode(&cfg); err != nil {
		return Config{}, fmt.Errorf("parse config: %w", err)
	}
	if err := cfg.Normalize(); err != nil {
		return Config{}, err
	}
	return cfg, nil
}

// Encode writes the document as indented JSON with a trailing newline, the
// form a human is expected to edit by hand.
func Encode(cfg Config) ([]byte, error) {
	normalized := cfg
	if err := normalized.Normalize(); err != nil {
		return nil, err
	}
	out, err := json.MarshalIndent(normalized, "", "  ")
	if err != nil {
		return nil, err
	}
	return append(out, '\n'), nil
}

// Normalize fills defaults, trims spaces and sorts services by group order, so
// that two documents with the same content always render identically.
func (c *Config) Normalize() error {
	if c.Version == 0 {
		c.Version = SchemaVersion
	}
	if c.Version > SchemaVersion {
		return fmt.Errorf("config version %d is newer than this build (%d)", c.Version, SchemaVersion)
	}
	c.Title = strings.TrimSpace(c.Title)
	if c.Title == "" {
		c.Title = "Tessera"
	}
	c.Tagline = strings.TrimSpace(c.Tagline)

	switch c.Theme.Mode {
	case "":
		c.Theme.Mode = ModeAuto
	case ModeAuto, ModeDark, ModeLight:
	default:
		return fmt.Errorf("theme.mode %q: use auto, dark or light", c.Theme.Mode)
	}
	switch c.Theme.Density {
	case "":
		c.Theme.Density = DensityComfortable
	case DensityComfortable, DensityCompact:
	default:
		return fmt.Errorf("theme.density %q: use comfortable or compact", c.Theme.Density)
	}
	if c.Theme.Accent != "" && !isHexColor(c.Theme.Accent) {
		return fmt.Errorf("theme.accent %q: use a hex color like #7dd3fc", c.Theme.Accent)
	}
	if c.Layout.Columns < 0 || c.Layout.Columns > 12 {
		return fmt.Errorf("layout.columns %d: use 0 (auto) or 1 to 12", c.Layout.Columns)
	}
	if c.RefreshSeconds < 0 {
		c.RefreshSeconds = 0
	}
	if c.RefreshSeconds > 3600 {
		c.RefreshSeconds = 3600
	}

	if c.Defaults != nil {
		c.Defaults.EndpointKind = strings.ToLower(strings.TrimSpace(c.Defaults.EndpointKind))
		switch c.Defaults.EndpointKind {
		case "":
			c.Defaults.EndpointKind = KindPublic
		case KindLAN, KindMesh, KindPublic:
		default:
			return fmt.Errorf("defaults.endpoint_kind %q: use lan, mesh or public", c.Defaults.EndpointKind)
		}
	}

	seenGroup := make(map[string]struct{}, len(c.Groups))
	for i := range c.Groups {
		g := &c.Groups[i]
		g.ID = strings.TrimSpace(g.ID)
		g.Name = strings.TrimSpace(g.Name)
		if g.ID == "" {
			return fmt.Errorf("groups[%d]: id is required", i)
		}
		if g.Name == "" {
			g.Name = g.ID
		}
		if _, dup := seenGroup[g.ID]; dup {
			return fmt.Errorf("groups[%d]: duplicate id %q", i, g.ID)
		}
		seenGroup[g.ID] = struct{}{}
	}

	seenService := make(map[string]struct{}, len(c.Services))
	for i := range c.Services {
		s := &c.Services[i]
		s.ID = strings.TrimSpace(s.ID)
		s.Name = strings.TrimSpace(s.Name)
		if s.Name == "" {
			return fmt.Errorf("services[%d]: name is required", i)
		}
		if s.ID == "" {
			s.ID = slug(s.Name)
		}
		if _, dup := seenService[s.ID]; dup {
			return fmt.Errorf("services[%d]: duplicate id %q", i, s.ID)
		}
		seenService[s.ID] = struct{}{}
		if len(s.Endpoints) == 0 {
			return fmt.Errorf("services[%d] (%s): at least one endpoint is required", i, s.Name)
		}
		seenKind := make(map[string]struct{}, len(s.Endpoints))
		for j := range s.Endpoints {
			e := &s.Endpoints[j]
			e.Kind = strings.TrimSpace(e.Kind)
			switch e.Kind {
			case "":
				// An endpoint without a kind is the default one: it keeps a
				// one-endpoint service working without a kind to think about.
				e.Kind = c.PreferredKind()
			case KindLAN, KindMesh, KindPublic:
			default:
				return fmt.Errorf("services[%d].endpoints[%d]: kind %q: use lan, mesh or public", i, j, e.Kind)
			}
			if _, dup := seenKind[e.Kind]; dup {
				return fmt.Errorf("services[%d] (%s): two endpoints of kind %q", i, s.Name, e.Kind)
			}
			seenKind[e.Kind] = struct{}{}
			e.URL = strings.TrimSpace(e.URL)
			if err := checkURL(e.URL); err != nil {
				return fmt.Errorf("services[%d].endpoints[%d].url: %w", i, j, err)
			}
			e.Probe = strings.TrimSpace(e.Probe)
			if e.Probe != "" {
				if err := checkURL(e.Probe); err != nil {
					return fmt.Errorf("services[%d].endpoints[%d].probe: %w", i, j, err)
				}
			}
			if e.Label == "" {
				e.Label = DefaultLabel(e.Kind)
			}
		}
		s.EndpointKind = strings.ToLower(strings.TrimSpace(s.EndpointKind))
		switch s.EndpointKind {
		case "":
		case KindLAN, KindMesh, KindPublic:
			if !s.HasKind(s.EndpointKind) {
				return fmt.Errorf("services[%d] (%s): endpoint_kind %q but the service has no such endpoint", i, s.Name, s.EndpointKind)
			}
		default:
			return fmt.Errorf("services[%d] (%s): endpoint_kind %q: use lan, mesh or public", i, s.Name, s.EndpointKind)
		}
		if s.Health != nil {
			switch strings.ToUpper(strings.TrimSpace(s.Health.Method)) {
			case "":
				s.Health.Method = ""
			case "HEAD", "GET":
				s.Health.Method = strings.ToUpper(strings.TrimSpace(s.Health.Method))
			default:
				return fmt.Errorf("services[%d] (%s): health.method %q: use HEAD or GET", i, s.Name, s.Health.Method)
			}
			if s.Health.TimeoutMS < 0 || s.Health.TimeoutMS > 30000 {
				return fmt.Errorf("services[%d] (%s): health.timeout_ms must be 0 to 30000", i, s.Name)
			}
			for _, code := range s.Health.ExpectStatus {
				if code < 100 || code > 599 {
					return fmt.Errorf("services[%d] (%s): health.expect_status %d is not a status code", i, s.Name, code)
				}
			}
		}
		for k := range s.Tags {
			s.Tags[k] = strings.TrimSpace(s.Tags[k])
		}
	}

	sortStable(c.Services, c.Groups)
	return nil
}

// sortStable orders services by the group order and, inside a group, by name.
// It keeps the loader's own order as the tie-breaker, so editing the file does
// not shuffle the page for no reason.
func sortStable(services []Service, groups []Group) {
	rank := make(map[string]int, len(groups))
	for i, g := range groups {
		rank[g.ID] = i
	}
	type keyed struct {
		svc  Service
		rank int
		name string
	}
	tmp := make([]keyed, len(services))
	for i, s := range services {
		r, ok := rank[s.Group]
		if !ok {
			r = len(groups) + 1
		}
		tmp[i] = keyed{svc: s, rank: r, name: strings.ToLower(s.Name)}
	}
	sort.SliceStable(tmp, func(i, j int) bool {
		if tmp[i].rank != tmp[j].rank {
			return tmp[i].rank < tmp[j].rank
		}
		return tmp[i].name < tmp[j].name
	})
	for i := range tmp {
		services[i] = tmp[i].svc
	}
}

// DefaultLabel is the badge text for an endpoint kind.
func DefaultLabel(kind string) string {
	switch kind {
	case KindLAN:
		return "LAN"
	case KindMesh:
		return "Mesh"
	default:
		return "Public"
	}
}

func checkURL(raw string) error {
	if raw == "" {
		return errors.New("url is required")
	}
	u, err := url.Parse(raw)
	if err != nil {
		return err
	}
	if u.Scheme != "http" && u.Scheme != "https" {
		return fmt.Errorf("%q: scheme must be http or https", raw)
	}
	if u.Host == "" {
		return fmt.Errorf("%q: missing host", raw)
	}
	return nil
}

func isHexColor(s string) bool {
	if len(s) != 7 && len(s) != 4 {
		return false
	}
	if s[0] != '#' {
		return false
	}
	for _, r := range s[1:] {
		switch {
		case r >= '0' && r <= '9':
		case r >= 'a' && r <= 'f':
		case r >= 'A' && r <= 'F':
		default:
			return false
		}
	}
	return true
}

func slug(s string) string {
	var b strings.Builder
	lastDash := true
	for _, r := range strings.ToLower(s) {
		switch {
		case r >= 'a' && r <= 'z', r >= '0' && r <= '9':
			b.WriteRune(r)
			lastDash = false
		default:
			if !lastDash {
				b.WriteByte('-')
				lastDash = true
			}
		}
	}
	out := strings.Trim(b.String(), "-")
	if out == "" {
		sum := sha256.Sum256([]byte(s))
		out = "svc-" + hex.EncodeToString(sum[:4])
	}
	return out
}
