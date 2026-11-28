# Configuration reference

The dashboard is a single JSON document. This page documents every field, the
rules that are enforced and the defaults that are implied.

## Top level

| field | type | default | notes |
|---|---|---|---|
| `version` | int | `1` | Schema version. A file declaring a newer version than the binary is refused, because saving it back would drop fields the build does not know. |
| `title` | string | `Tessera` | Page title and the text in the header. |
| `tagline` | string | – | One line under the title. |
| `theme` | object | see below | Visual settings. |
| `layout` | object | see below | Grid settings. |
| `refresh_seconds` | int | `30` | How often the page asks `/api/status` again. `0` disables polling. Capped at `3600`. |
| `show_status` | bool | `true` | Draw the reachability dot on each endpoint. |
| `groups` | array | `[]` | Optional headings. |
| `services` | array | `[]` | The tiles. |

Unknown fields are **rejected**. A typo is an error, not a silent drop — the next
save from the UI would otherwise erase it and nobody would notice.

## `theme`

| field | values | default |
|---|---|---|
| `mode` | `auto`, `dark`, `light` | `auto` |
| `accent` | hex color, `#rgb` or `#rrggbb` | `#7dd3fc` |
| `density` | `comfortable`, `compact` | `comfortable` |

`auto` follows the visitor's `prefers-color-scheme`. The accent is emitted as a
CSS custom property, so changing it does not regenerate the stylesheet.

## `layout`

| field | values | default |
|---|---|---|
| `columns` | `0` (as many as fit) or `1`–`12` | `0` |

A fixed count is a promise the screen may not keep on a phone: below 560 px the
grid always collapses to one column.

## `groups[]`

| field | required | notes |
|---|---|---|
| `id` | yes | Referenced by `services[].group`. Must be unique. |
| `name` | no | Defaults to `id`. |
| `description` | no | Shown under the heading. |

Groups render in the order they are declared. A service naming a group that does
not exist is not dropped: it lands in a trailing section (`Other`). A group with
no services is not rendered at all.

## `services[]`

| field | required | notes |
|---|---|---|
| `name` | yes | Card title. |
| `id` | no | Derived from the name (lowercase, dashes) when omitted. Must be unique; it is the key the status poll uses. |
| `group` | no | A `groups[].id`. Empty means the trailing section. |
| `description` | no | One or two lines; clamped to two in the card. |
| `icon` | no | A name from `/api/meta`. An unknown name renders a monogram of the service name, never a blank square. |
| `tags` | no | Free text, rendered as small chips. |
| `endpoints` | yes | At least one, see below. |
| `health` | no | Per-service health-check tuning. |

Services are sorted by group order, then by name (case-insensitive). The order of
the document is the tie-breaker, so editing the file does not shuffle the page.

## `services[].endpoints[]`

| field | required | notes |
|---|---|---|
| `kind` | no | `lan`, `mesh` or `public`. Defaults to `lan` for the first endpoint and `public` for the rest. |
| `url` | yes | `http` or `https`, with a host. Trailing paths and query strings are allowed. |
| `label` | no | Defaults to `LAN`, `Mesh` or `Public`. |
| `probe` | no | Check this URL for reachability instead of `url`. Useful when the card opens a UI but the service exposes `/healthz`. |

Two endpoints of the same `kind` on one service are rejected: the kind is the key
the status poll reports on, and duplicate kinds would leave no answer to
"is this one up".

### Which endpoint opens first

| visitor | order |
|---|---|
| from a private or overlay address | `lan` → `mesh` → `public` |
| from anywhere else | `public` → `mesh` → `lan` |

Both are always rendered in the card. The order decides the tile's main link; the
status poll overrides it when the preferred endpoint does not answer.

## `services[].health`

| field | default | notes |
|---|---|---|
| `enabled` | `true` | `false` stops the probe: the card keeps its links and loses the dot. Use it for a service that is down on purpose, such as one that scales to zero when idle — probing it would wake it every minute and the dot would be red the rest of the time. |
| `method` | `HEAD`, then `GET` | `HEAD`, `GET` or empty. An empty value tries `HEAD` and retries with `GET` when the server answers `405`/`501`. |
| `timeout_ms` | `4000` | `0`–`30000`. A cold container behind a TLS handshake can take seconds for the first byte; too small a value paints a healthy service red. |
| `expect_status` | – | List of accepted codes. When empty, **anything below 500 counts as alive** — a login wall (401/403) is a running service. |

## Endpoint ordering inside a card

Endpoints of one service are sorted by the visitor's priority order, so the
preferred one is always first and marked as primary.

## Examples

### A service reached three ways

```json
{
  "name": "Media server",
  "group": "media",
  "icon": "film",
  "endpoints": [
    { "kind": "lan", "url": "http://10.0.0.5:8096" },
    { "kind": "mesh", "url": "http://100.64.0.5:8096" },
    { "kind": "public", "url": "https://media.example.com" }
  ]
}
```

### A service whose health page is not its landing page

```json
{
  "name": "Dashboard",
  "endpoints": [
    { "kind": "lan", "url": "http://10.0.0.5/admin", "probe": "http://10.0.0.5/healthz" }
  ],
  "health": { "expect_status": [200] }
}
```

### A service that is down on purpose

```json
{
  "name": "Scales to zero",
  "endpoints": [{ "kind": "public", "url": "https://chat.example.com" }],
  "health": { "enabled": false }
}
```

The card shows the link and no dot, and `/api/status` does not mention the
service at all.

### A service that is slow on purpose

```json
{
  "name": "Cold storage",
  "endpoints": [{ "kind": "lan", "url": "http://10.0.0.9" }],
  "health": { "method": "GET", "timeout_ms": 8000 }
}
```

## Editing through the API

```bash
curl -X PUT --data-binary @config.json http://localhost:8484/api/config
curl -X POST --data-binary @config.json http://localhost:8484/api/config/validate
curl http://localhost:8484/config.json > config.json
```

`PUT` is atomic: the document is validated first, written through a temp file and
renamed into place, then the pages are rebuilt. An invalid document leaves the
previous one serving and returns `400` with the reason.
