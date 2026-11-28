# Tessera

A self-hosted dashboard for your self-hosted services. One Go binary, one JSON
file, no database, no JavaScript framework on the read path.

Each service carries **two addresses** — one for your local network, one for the
outside — and the dashboard tells you which of them is answering right now. If
one is down, the tile points at the other.

```
┌──────────────────────────────────────────────────────────────┐
│  Tessera                                                     │
│  Self-hosted services, one tile each              ● 12/13 up │
├──────────────────────────────────────────────────────────────┤
│  MEDIA                                                       │
│  ┌────────────────────┐  ┌────────────────────┐              │
│  │ ▣ Media server     │  │ ▣ Photos           │              │
│  │ Movies and shows   │  │ Family library     │              │
│  │ ● LAN 10.0.0.5:8096│  │ ○ LAN 10.0.0.5:2342│              │
│  │ ● Public media.…   │  │ ● Public photos.…  │              │
│  └────────────────────┘  └────────────────────┘              │
└──────────────────────────────────────────────────────────────┘
```

## Why this one

- **The page is rendered once, not per request.** The whole document is built
  into memory when the config changes — plain bytes and a prebuilt gzip copy —
  and a request is a map lookup, an ETag check and one `Write`. Rendering on a
  Raspberry Pi takes ~1 ms; serving the result takes ~30 µs.
- **No third-party Go dependencies.** The binary is the standard library plus
  the embedded assets. Nothing to audit, nothing to update.
- **Small at rest.** ~12 MB of RSS serving pages, ~18 MB with TLS health checks
  running.
- **Editable from two places.** The browser editor (Svelte, loaded only when you
  click Edit) and the JSON file. Whichever changes, the other sees it: the file
  is polled for external edits and the pages are rebuilt on the spot.
- **Import and export are the same file.** `config.json` is the export; dropping
  a file in place is the import.

## Quick start

```bash
go run ./cmd/tessera -config config.json
# open http://localhost:8484
```

A default `config.json` is created on first start. Edit it, or press **Edit** in
the page.

### Docker

```bash
docker run -d --name tessera \
  -p 8484:8484 \
  -v "$PWD/config.json:/data/config.json" \
  -e TESSERA_CONFIG=/data/config.json \
  ghcr.io/rafaelvieiras/tessera:latest
```

### Docker Compose

```yaml
services:
  tessera:
    image: ghcr.io/rafaelvieiras/tessera:latest
    container_name: tessera
    restart: unless-stopped
    ports: ["8484:8484"]
    volumes: ["./config.json:/data/config.json"]
    environment:
      TESSERA_CONFIG: /data/config.json
```

## Configuration

The file is the whole state. Unknown keys are rejected on purpose — a typo in a
hand-edited file must be reported, not silently dropped on the next save.

```jsonc
{
  "version": 1,
  "title": "Tessera",
  "tagline": "Self-hosted services, one tile each",
  "theme": { "mode": "auto", "accent": "#7dd3fc", "density": "compact" },
  "layout": { "columns": 0 },
  "refresh_seconds": 30,
  "show_status": true,
  "defaults": { "endpoint_kind": "public" },
  "groups": [{ "id": "media", "name": "Media" }],
  "services": [
    {
      "id": "media-server",
      "name": "Media server",
      "group": "media",
      "description": "Movies and shows",
      "icon": "plex",
      "tags": ["nashome", "media"],
      "endpoints": [
        { "kind": "lan", "label": "LAN", "url": "http://10.0.0.5:8096" },
        { "kind": "public", "label": "Public", "url": "https://media.example.com" }
      ],
      "health": { "method": "HEAD", "timeout_ms": 4000 }
    }
  ]
}
```

`docs/CONFIG.md` documents every field, the endpoint kinds and the health-check
rules. `config.example.json` is a starting point with two services.

### Endpoint kinds and which one opens first

| kind | meaning |
|---|---|
| `lan` | private address, only inside the house |
| `mesh` | address inside a VPN overlay (WireGuard, Tailscale, NetBird) |
| `public` | name reachable from the internet |

The card opens the preferred kind first: `services[].endpoint_kind`, otherwise
`defaults.endpoint_kind`, which is **`public`** — an address that works away from
home is worth more than the faster one that does not. Every endpoint is still
rendered, and the status poll points the tile at whichever one answered.

### Logos, tags and filtering

`icon` names either a brand mark (`logos` in `/api/meta`, served as an
immutably cached asset) or a pictogram (inlined SVG). Both come from the binary:
no icon CDN, no URL to rot.

`tags` are free text. The page turns them into a filter bar above the grid
(`#tag=nashome`) and keeps them on the cards, where they are also links. It is
plain HTML plus a few lines of inline script: with JavaScript off every card
stays visible.

### Editing from outside

```bash
# replace the whole document atomically; an invalid one is rejected untouched
curl -X PUT --data-binary @config.json http://localhost:8484/api/config

# validate without writing
curl -X POST --data-binary @config.json http://localhost:8484/api/config/validate

# download the current document
curl -o config.json http://localhost:8484/config.json
```

Writing the file directly works too: the server notices within
`-watch-interval` (2 s by default) and rebuilds the pages.

## HTTP surface

| method | path | purpose |
|---|---|---|
| `GET` | `/` | the prebuilt dashboard |
| `GET` | `/api/status` | reachability of every endpoint (JSON) |
| `GET` | `/api/config` | the current document |
| `PUT` | `/api/config` | replace the document |
| `POST` | `/api/config/import` | same as `PUT`, for a multipart-free upload |
| `POST` | `/api/config/validate` | validate without writing |
| `POST` | `/api/config/reload` | re-read the file now instead of waiting for the poll |
| `GET` | `/config.json` | download the document |
| `GET` | `/api/meta` | the vocabulary this build accepts (icons, kinds, limits) |
| `GET` | `/healthz` | liveness of the dashboard itself |

## Flags and environment

| flag | env | default | meaning |
|---|---|---|---|
| `-addr` | `TESSERA_ADDR` | `:8484` | listen address |
| `-config` | `TESSERA_CONFIG` | `config.json` | path to the JSON document |
| `-read-only` | `TESSERA_READ_ONLY` | `false` | refuse every write, hide the editor |
| `-probe-ttl` | `TESSERA_PROBE_TTL` | `15s` | how long a reachability result is reused |
| `-watch-interval` | `TESSERA_WATCH_INTERVAL` | `2s` | how often the file is checked for external edits |
| `-version` | – | – | print the version and exit |

## Security

**Tessera has no authentication.** It is a dashboard for a network you already
trust: run it on a LAN, on a VPN overlay, or behind a reverse proxy that
authenticates for you. Do not put it on the public internet as-is — the page
lists the internal addresses and ports of everything you run.

`-read-only` is the escape hatch for a shared or public instance: every mutating
route answers `403` and the editor button disappears.

## Development

```bash
make build      # binary with the embedded editor
make web        # rebuild the Svelte editor into internal/assets/dist
make test       # go test ./...
make run        # build and run on :8484
```

The editor bundle is committed so `go build` works without Node. CI rebuilds it
and fails if the committed copy is out of date.

Architecture notes: `docs/ARCHITECTURE.md`. Configuration reference:
`docs/CONFIG.md`.

## License

MIT.
