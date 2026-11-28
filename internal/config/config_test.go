package config

import (
	"context"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

func TestDecodeAppliesDefaults(t *testing.T) {
	raw := []byte(`{
		"version": 1,
		"title": "Home",
		"services": [
			{"name": "Files", "endpoints": [{"url": "http://10.0.0.5:8080"}]}
		]
	}`)
	cfg, err := Decode(raw)
	if err != nil {
		t.Fatalf("Decode: %v", err)
	}
	if cfg.Theme.Mode != ModeAuto {
		t.Errorf("theme.mode = %q, want %q", cfg.Theme.Mode, ModeAuto)
	}
	if cfg.Theme.Density != DensityComfortable {
		t.Errorf("theme.density = %q", cfg.Theme.Density)
	}
	svc := cfg.Services[0]
	if svc.ID != "files" {
		t.Errorf("id = %q, want slug %q", svc.ID, "files")
	}
	// An endpoint without a kind is public: the default is the address that
	// works from anywhere, not the one that only works at home.
	if got := svc.Endpoints[0].Kind; got != KindPublic {
		t.Errorf("endpoint kind = %q, want public", got)
	}
	if got := svc.Endpoints[0].Label; got != "Public" {
		t.Errorf("label = %q, want Public", got)
	}
}

func TestDecodeRejectsUnknownField(t *testing.T) {
	// A typo must be reported: the next save through the UI would erase the
	// field, and the operator would never learn it was ignored.
	raw := []byte(`{"version":1,"titel":"Home","services":[]}`)
	if _, err := Decode(raw); err == nil {
		t.Fatal("expected an error for an unknown field")
	}
}

func TestDecodeRejects(t *testing.T) {
	cases := map[string]string{
		"missing url":      `{"services":[{"name":"a","endpoints":[{"kind":"lan"}]}]}`,
		"bad scheme":       `{"services":[{"name":"a","endpoints":[{"kind":"lan","url":"ftp://x"}]}]}`,
		"no host":          `{"services":[{"name":"a","endpoints":[{"kind":"lan","url":"http:///x"}]}]}`,
		"bad kind":         `{"services":[{"name":"a","endpoints":[{"kind":"vpn","url":"http://x"}]}]}`,
		"no endpoints":     `{"services":[{"name":"a","endpoints":[]}]}`,
		"no name":          `{"services":[{"endpoints":[{"kind":"lan","url":"http://x"}]}]}`,
		"dup service id":   `{"services":[{"id":"a","name":"a","endpoints":[{"kind":"lan","url":"http://x"}]},{"id":"a","name":"b","endpoints":[{"kind":"lan","url":"http://y"}]}]}`,
		"dup kind":         `{"services":[{"name":"a","endpoints":[{"kind":"lan","url":"http://x"},{"kind":"lan","url":"http://y"}]}]}`,
		"bad accent":       `{"theme":{"accent":"blue"},"services":[{"name":"a","endpoints":[{"kind":"lan","url":"http://x"}]}]}`,
		"bad method":       `{"services":[{"name":"a","health":{"method":"POST"},"endpoints":[{"kind":"lan","url":"http://x"}]}]}`,
		"future version":   `{"version":99,"services":[{"name":"a","endpoints":[{"kind":"lan","url":"http://x"}]}]}`,
		"negative column":  `{"layout":{"columns":-1},"services":[{"name":"a","endpoints":[{"kind":"lan","url":"http://x"}]}]}`,
		"duplicate group":  `{"groups":[{"id":"g","name":"G"},{"id":"g","name":"H"}],"services":[]}`,
		"non-http probe":   `{"services":[{"name":"a","endpoints":[{"kind":"lan","url":"http://x","probe":"tcp://y"}]}]}`,
		"dot in bad place": `{"services":[{"name":"a","endpoints":[{"kind":"lan","url":"http:x"}]}]}`,
	}
	for name, raw := range cases {
		t.Run(name, func(t *testing.T) {
			if _, err := Decode([]byte(raw)); err == nil {
				t.Fatalf("expected an error for %s", raw)
			}
		})
	}
}

func TestEncodeRoundTrip(t *testing.T) {
	raw := []byte(`{
		"version": 1,
		"title": "Home",
		"theme": {"mode": "dark", "accent": "#ff8800", "density": "compact"},
		"groups": [{"id": "media", "name": "Media"}],
		"services": [
			{"id": "a", "name": "Zeta", "group": "media", "icon": "film",
			 "endpoints": [{"kind": "lan", "url": "http://10.0.0.2:80"}, {"kind": "public", "url": "https://z.example.com"}]}
		]
	}`)
	cfg, err := Decode(raw)
	if err != nil {
		t.Fatalf("Decode: %v", err)
	}
	out, err := Encode(cfg)
	if err != nil {
		t.Fatalf("Encode: %v", err)
	}
	again, err := Decode(out)
	if err != nil {
		t.Fatalf("Decode(encode): %v\n%s", err, out)
	}
	if again.Theme.Accent != "#ff8800" {
		t.Errorf("accent lost: %q", again.Theme.Accent)
	}
	if !strings.HasSuffix(string(out), "\n") {
		t.Error("encoded document should end with a newline")
	}
	// Idempotent: encoding twice yields the same bytes.
	out2, _ := Encode(again)
	if string(out) != string(out2) {
		t.Error("encode is not idempotent")
	}
}

func TestServicesSortedByGroupOrder(t *testing.T) {
	raw := []byte(`{
		"version": 1,
		"groups": [{"id": "b", "name": "B"}, {"id": "a", "name": "A"}],
		"services": [
			{"name": "Second", "group": "a", "endpoints": [{"kind": "lan", "url": "http://1"}]},
			{"name": "First", "group": "b", "endpoints": [{"kind": "lan", "url": "http://2"}]},
			{"name": "Loose", "endpoints": [{"kind": "lan", "url": "http://3"}]}
		]
	}`)
	cfg, err := Decode(raw)
	if err != nil {
		t.Fatalf("Decode: %v", err)
	}
	got := []string{cfg.Services[0].Name, cfg.Services[1].Name, cfg.Services[2].Name}
	want := []string{"First", "Second", "Loose"}
	for i := range want {
		if got[i] != want[i] {
			t.Fatalf("order = %v, want %v", got, want)
		}
	}
}

func TestStoreCreatesAndReloads(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "config.json")

	store, created, err := Open(path, true)
	if err != nil {
		t.Fatalf("Open: %v", err)
	}
	if !created {
		t.Fatal("expected the file to be created")
	}
	if _, err := os.Stat(path); err != nil {
		t.Fatalf("file missing: %v", err)
	}

	var got string
	store.Subscribe(func(c Config, gen string) { got = c.Title })

	// Simulate an edit made outside the dashboard.
	edited := []byte(`{"version":1,"title":"Edited elsewhere","services":[]}`)
	// A different size guarantees the stamp changes even on a coarse clock.
	if err := os.WriteFile(path, edited, 0o644); err != nil {
		t.Fatal(err)
	}
	changed, err := store.Reload()
	if err != nil {
		t.Fatalf("Reload: %v", err)
	}
	if !changed {
		t.Fatal("Reload reported no change after an external edit")
	}
	if got != "Edited elsewhere" {
		t.Errorf("subscriber saw %q", got)
	}

	// The same content twice must not notify again.
	changed, err = store.Reload()
	if err != nil || changed {
		t.Fatalf("second Reload: changed=%v err=%v", changed, err)
	}
}

func TestStoreReplaceKeepsFileOnInvalidInput(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "config.json")
	store, _, err := Open(path, true)
	if err != nil {
		t.Fatal(err)
	}
	before, err := os.ReadFile(path)
	if err != nil {
		t.Fatal(err)
	}
	if _, _, err := store.Replace([]byte(`{"services":[{"name":"x","endpoints":[]}]}`)); err == nil {
		t.Fatal("expected Replace to reject an invalid document")
	}
	after, err := os.ReadFile(path)
	if err != nil {
		t.Fatal(err)
	}
	if string(before) != string(after) {
		t.Error("an invalid document changed the file")
	}
	// And the store still serves the old document.
	cfg, _ := store.Snapshot()
	if len(cfg.Services) == 0 {
		t.Error("store lost the previous document")
	}
}

func TestStoreGenerationChanges(t *testing.T) {
	dir := t.TempDir()
	store, _, err := Open(filepath.Join(dir, "c.json"), true)
	if err != nil {
		t.Fatal(err)
	}
	_, gen1 := store.Snapshot()
	if _, gen2, err := store.Replace([]byte(`{"version":1,"title":"Other","services":[]}`)); err != nil {
		t.Fatal(err)
	} else if gen2 == gen1 {
		t.Error("generation did not change with the content")
	}
}

func TestWatchAppliesExternalChange(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "config.json")
	store, _, err := Open(path, true)
	if err != nil {
		t.Fatal(err)
	}
	done := make(chan string, 1)
	store.Subscribe(func(c Config, gen string) {
		select {
		case done <- c.Title:
		default:
		}
	})

	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()
	go store.Watch(ctx, 20*time.Millisecond, nil)

	if err := os.WriteFile(path, []byte(`{"version":1,"title":"Live","services":[]}`), 0o644); err != nil {
		t.Fatal(err)
	}
	select {
	case title := <-done:
		if title != "Live" {
			t.Errorf("title = %q", title)
		}
	case <-ctx.Done():
		t.Fatal("watcher never applied the external edit")
	}
}

func TestProbingHonoursEnabled(t *testing.T) {
	on, off := true, false
	cases := []struct {
		name   string
		health *Health
		want   bool
	}{
		{"no health block", nil, true},
		{"health without enabled", &Health{TimeoutMS: 900}, true},
		{"enabled true", &Health{Enabled: &on}, true},
		{"enabled false", &Health{Enabled: &off}, false},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			if got := (Service{Health: tc.health}).Probing(); got != tc.want {
				t.Fatalf("Probing() = %v, want %v", got, tc.want)
			}
		})
	}
}

func TestPreferredKindIsPublicByDefault(t *testing.T) {
	cfg, err := Decode([]byte(`{"version":1,"services":[
		{"name":"A","endpoints":[{"kind":"lan","url":"http://10.0.0.1"},{"kind":"public","url":"https://a.example"}]}]}`))
	if err != nil {
		t.Fatalf("Decode: %v", err)
	}
	if got := cfg.PreferredKind(); got != KindPublic {
		t.Fatalf("preferred kind = %q, want public", got)
	}
	if got := cfg.Services[0].PreferredKind(cfg.PreferredKind()); got != KindPublic {
		t.Fatalf("service preferred kind = %q, want public", got)
	}
}

func TestDefaultKindIsGlobalAndPerService(t *testing.T) {
	raw := []byte(`{
		"version": 1,
		"defaults": {"endpoint_kind": "lan"},
		"services": [
			{"name":"home","endpoints":[{"kind":"lan","url":"http://10.0.0.1"},{"kind":"public","url":"https://a.example"}]},
			{"name":"away","endpoint_kind":"public","endpoints":[{"kind":"lan","url":"http://10.0.0.2"},{"kind":"public","url":"https://b.example"}]},
			{"name":"bare","endpoint_kind":"LAN","endpoints":[{"url":"http://10.0.0.3"}]}
		]
	}`)
	cfg, err := Decode(raw)
	if err != nil {
		t.Fatalf("Decode: %v", err)
	}
	if got := cfg.PreferredKind(); got != KindLAN {
		t.Fatalf("global preferred kind = %q, want lan", got)
	}
	byID := map[string]Service{}
	for _, s := range cfg.Services {
		byID[s.ID] = s
	}
	if got := byID["home"].PreferredKind(cfg.PreferredKind()); got != KindLAN {
		t.Errorf("home = %q, want lan (inherited)", got)
	}
	if got := byID["away"].PreferredKind(cfg.PreferredKind()); got != KindPublic {
		t.Errorf("away = %q, want public (override)", got)
	}
	// The kind is folded to lower case, and a lone endpoint inherits it.
	bare := byID["bare"]
	if bare.EndpointKind != KindLAN {
		t.Errorf("bare endpoint_kind = %q, want lan", bare.EndpointKind)
	}
	if bare.Endpoints[0].Kind != KindLAN {
		t.Errorf("bare endpoint kind = %q, want lan", bare.Endpoints[0].Kind)
	}
}

func TestEndpointKindMustExistOnTheService(t *testing.T) {
	_, err := Decode([]byte(`{"version":1,"services":[
		{"name":"A","endpoint_kind":"lan","endpoints":[{"kind":"public","url":"https://a.example"}]}]}`))
	if err == nil {
		t.Fatal("a service pointing at a kind it does not have was accepted")
	}
	if !strings.Contains(err.Error(), "no such endpoint") {
		t.Fatalf("error is not the expected one: %v", err)
	}
}

func TestDefaultKindRejectsUnknownValue(t *testing.T) {
	_, err := Decode([]byte(`{"version":1,"defaults":{"endpoint_kind":"wan"},"services":[]}`))
	if err == nil {
		t.Fatal("defaults.endpoint_kind=wan was accepted")
	}
}

func TestKindOrderPutsThePreferredKindFirst(t *testing.T) {
	cases := map[string][]string{
		KindPublic: {KindPublic, KindLAN, KindMesh},
		KindLAN:    {KindLAN, KindPublic, KindMesh},
		KindMesh:   {KindMesh, KindPublic, KindLAN},
	}
	for preferred, want := range cases {
		got := KindOrder(preferred)
		if strings.Join(got, ",") != strings.Join(want, ",") {
			t.Errorf("KindOrder(%q) = %v, want %v", preferred, got, want)
		}
	}
}
