// Package logos carries the brand marks of the services the dashboard knows
// about, embedded in the binary.
//
// Why files and not paths in somebody's config: a dashboard whose icons come
// from a URL is a dashboard that shows a broken square the day that URL moves,
// and one whose icons are typed into the config by hand drifts from the service
// it points at. Shipping the marks means the picker in the editor offers them,
// the page names them by slug, and an offline machine still draws every tile.
//
// The marks are served as separate, immutably cached assets instead of being
// inlined: a few of them carry gradients and every path, and repeating that in
// every copy of the page would cost more than one cached request. A service
// without a mark falls back to the curated pictogram in the icons package.
package logos

import (
	"crypto/sha256"
	"embed"
	"encoding/hex"
	"io/fs"
	"path"
	"sort"
	"strings"
	"sync"
)

// FS holds the marks, one file per slug.
//
//go:embed logos/*.svg
var FS embed.FS

var (
	once    sync.Once
	names   []string
	version string
)

func load() {
	once.Do(func() {
		entries, err := fs.ReadDir(FS, "logos")
		if err != nil {
			return
		}
		h := sha256.New()
		for _, e := range entries {
			if e.IsDir() || !strings.HasSuffix(e.Name(), ".svg") {
				continue
			}
			name := strings.TrimSuffix(e.Name(), ".svg")
			data, err := FS.ReadFile(path.Join("logos", e.Name()))
			if err != nil {
				continue
			}
			names = append(names, name)
			h.Write([]byte(name))
			h.Write(data)
		}
		sort.Strings(names)
		// The version is the cache buster for /assets/logos: add, change or
		// remove a mark and every URL changes at once, with no manual bump.
		version = hex.EncodeToString(h.Sum(nil))[:10]
	})
}

// Dir is the embedded tree rooted at the marks, ready for http.FileServerFS.
func Dir() fs.FS {
	sub, err := fs.Sub(FS, "logos")
	if err != nil {
		panic(err)
	}
	return sub
}

// Names lists every slug that has a mark, in a stable order.
func Names() []string {
	load()
	out := make([]string, len(names))
	copy(out, names)
	return out
}

// Version is a short hash of the whole set, used as a query string so a cached
// mark is never served after it changed.
func Version() string {
	load()
	return version
}

// Has reports whether slug has a mark.
func Has(slug string) bool {
	load()
	slug = normalize(slug)
	i := sort.SearchStrings(names, slug)
	return i < len(names) && names[i] == slug
}

// Bytes returns the mark for slug.
func Bytes(slug string) ([]byte, bool) {
	load()
	slug = normalize(slug)
	if !Has(slug) {
		return nil, false
	}
	data, err := FS.ReadFile(path.Join("logos", slug+".svg"))
	if err != nil {
		return nil, false
	}
	return data, true
}

func normalize(slug string) string {
	return strings.ToLower(strings.TrimSpace(slug))
}
