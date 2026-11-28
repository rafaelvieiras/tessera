// Package icons carries the built-in pictograms as inline SVG.
//
// Inline is not a style choice: fetching an icon font or an icon CDN would add
// a request per page and a third party to the critical path, which is exactly
// what a dashboard meant to load instantly cannot afford. The set is small and
// curated; anything missing falls back to a monogram of the service name, so an
// unknown value in the config never produces a blank square.
package icons

import (
	"html/template"
	"sort"
	"strings"
)

// names is deliberately short. Each entry is the inner markup of a 24x24
// viewBox drawn with a 1.75 stroke, so every icon shares weight and alignment.
var names = map[string]string{
	"server":   `<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>`,
	"database": `<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/><path d="M4 11.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>`,
	"film":     `<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>`,
	"tv":       `<rect x="2.5" y="7" width="19" height="13" rx="2"/><path d="m8 3 4 4 4-4"/>`,
	"music":    `<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>`,
	"network":  `<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M5 16v-2h14v2"/>`,
	"shield":   `<path d="M12 3 5 6v5c0 4.4 3 8.2 7 10 4-1.8 7-5.6 7-10V6l-7-3Z"/>`,
	"camera":   `<path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.5"/>`,
	"git":      `<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="15" r="2.5"/><path d="M6 8.5v7M18 12.5V11a5 5 0 0 0-5-5H8.5"/>`,
	"book":     `<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5V5.5Z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/>`,
	"home":     `<path d="m3 10.5 9-7 9 7V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z"/>`,
	"cloud":    `<path d="M17.5 19a4.5 4.5 0 0 0 .3-9 6 6 0 0 0-11.6 1.6A3.7 3.7 0 0 0 7 19h10.5Z"/>`,
	"lock":     `<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>`,
	"globe":    `<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18-2.5-2.6-2.5-15.4 0-18Z"/>`,
	"activity": `<path d="M3 12h4l3-7 4 14 3-7h4"/>`,
	"terminal": `<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/>`,
	"box":      `<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>`,
	"code":     `<path d="m9 8-5 4 5 4M15 8l5 4-5 4"/>`,
	"wrench":   `<path d="M15.5 3a5.5 5.5 0 0 0-5 8L3 18.5 5.5 21l7.5-7.5a5.5 5.5 0 0 0 7-7l-3 3-3-1-1-3 3-2.5Z"/>`,
	"chart":    `<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>`,
	"chat":     `<path d="M21 12a8 8 0 0 1-8 8H8l-5 3 1.5-5A8 8 0 1 1 21 12Z"/>`,
	"mail":     `<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6 8.5-6"/>`,
	"download": `<path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5"/><path d="M4 17v3h16v-3"/>`,
	"gamepad":  `<rect x="2.5" y="8" width="19" height="9" rx="4.5"/><path d="M7.5 11v3M6 12.5h3M15.5 12h.01M18 14h.01"/>`,
	"robot":    `<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01M9.5 16h5"/>`,
	"monitor":  `<rect x="2.5" y="4" width="19" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>`,
	"layers":   `<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>`,
	"wifi":     `<path d="M1.5 9.5a15 15 0 0 1 21 0M5 12.5a10 10 0 0 1 14 0M8 15.5a6 6 0 0 1 8 0"/><path d="M12 19h.01"/>`,
	"key":      `<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l2 2M14 9l2 2"/>`,
	"folder":   `<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>`,
	"cpu":      `<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M10 2v3M14 2v3M10 19v3M14 19v3M2 10h3M2 14h3M19 10h3M19 14h3"/>`,
	"gauge":    `<path d="M12 20a8 8 0 1 1 8-8"/><path d="m12 12 4-4"/>`,
}

// Names lists every icon the config may name, in a stable order. The editor
// uses it to offer a picker instead of free text.
func Names() []string {
	out := make([]string, 0, len(names))
	for name := range names {
		out = append(out, name)
	}
	sort.Strings(out)
	return out
}

// SVG returns the inline markup for name, or a monogram of fallback when the
// name is unknown or empty.
func SVG(name, fallback string) template.HTML {
	inner, ok := names[strings.ToLower(strings.TrimSpace(name))]
	if !ok {
		return monogram(fallback)
	}
	return template.HTML(`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">` + inner + `</svg>`)
}

// monogram draws the first letter of name as text, sized to sit inside the same
// 24x24 box as the icons.
func monogram(name string) template.HTML {
	letter := ""
	for _, r := range strings.TrimSpace(name) {
		letter = strings.ToUpper(string(r))
		break
	}
	if letter == "" {
		letter = "·"
	}
	esc := template.HTMLEscapeString(letter)
	return template.HTML(`<svg viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="17.5" text-anchor="middle" font-size="15" font-family="system-ui, sans-serif" font-weight="600" fill="currentColor">` + esc + `</text></svg>`)
}
