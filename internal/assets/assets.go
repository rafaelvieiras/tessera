// Package assets holds everything that is shipped inside the binary: the page
// templates, the stylesheet, the status script and the built editor bundle.
//
// They live under //go:embed on purpose. The dashboard has no data directory to
// mount, no CDN to reach and no build step at deploy time: copying one file to
// a machine is a complete installation.
package assets

import (
	"embed"
	"io/fs"
)

// FS is the embedded tree.
//
//go:embed templates/*.html styles.css status.js dist/*
var FS embed.FS

// Dist is the built editor bundle only. Its filenames carry no hash, so the
// cache buster is a query string derived from the bytes instead.
func Dist() fs.FS {
	sub, err := fs.Sub(FS, "dist")
	if err != nil {
		panic(err)
	}
	return sub
}
