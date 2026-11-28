# Architecture

Three sentences: the config is a JSON document; a change to it (from the API, the
editor, or an editor on disk) builds a complete HTML page into memory; requests
are served from that memory. Everything else in this document is a consequence.

## The request path

```
config change ──▶ render.Build ──▶ page = {identity, gzip, etag}
                                          │
GET /  ──▶ cache.Get() ──▶ Write(cached bytes)
```

One page is prebuilt, not one per visitor. Which endpoint a tile opens first is a
property of the **config** (`services[].endpoint_kind`, then
`defaults.endpoint_kind`), not of who is looking, so there is nothing left to
vary at request time. The order still travels with each card as `data-order`, so
the script can fall back to the endpoint that answered.

An earlier version guessed from the visitor address (`X-Forwarded-For`, peer
address, `Host`) and prebuilt two variants. It was removed with the default kind
becoming `public`: a guess that is wrong half the time is worse than a rule that
is the same for everyone, and the guess cost a second rendering path, a second
cache slot and a class of bugs that only showed behind a proxy.

## Why render at build/boot instead of per request

Executing a template per request on a small ARM board costs ~1 ms and allocates
tens of kilobytes; at 20 cards it is the slowest part of the page by an order of
magnitude. Prebuilding moves that cost to a moment that happens a few times a day.
The trade is memory: one page, two encodings — about 30 KB in total.

Gzip is prebuilt for the same reason: compressing on the fly would spend CPU per
visitor to save bytes that are already compressed in memory.

## Status is a separate, cacheable question

The page cannot be prebuilt with live reachability, so it carries the peak of
what is knowable at build time (the preferred endpoint) and the rest is resolved
by a small inline script against `/api/status`:

- `probe.Checker` keeps the last result per URL for `-probe-ttl` (15 s default),
  so N page loads inside one TTL produce one round of probes.
- Concurrent calls for the same URL are collapsed into a single request
  (single-flight), so a burst of reloads cannot multiply the load on the
  monitored services.
- The probe is a `HEAD`, falling back to `GET` when the server answers `405` or
  `501`. A redirect is not followed: the first answer already proves something is
  listening.
- Anything below `500` counts as alive, which makes `401` and `403` alive: a
  login wall is a running service. `health.expect_status` overrides that rule.
- One probe gets 4 s by default (`health.timeout_ms` overrides it). A container
  on a spinning disk, or behind a TLS handshake it has to redo, can easily take
  two seconds for the first byte; a tighter cap turns a busy service red.
- `health.enabled: false` takes a service out of the poll entirely: the card
  keeps its links and shows no dot, and `/api/status` never mentions it. That is
  the honest answer for a service that scales to zero — probing it would keep it
  awake, and reporting it down would be noise.

`show_status: false` and `refresh_seconds: 0` switch the whole mechanism off,
including the poll.

## Editing, from both sides

`config.Store` owns the file. Two writers exist by design, so the file's identity
— modification time plus size — is tracked:

- `PUT /api/config` validates, writes through a temp file and `rename(2)`, then
  adopts the new document;
- the watcher runs a `stat` every `-watch-interval`; when the stamp does not match
  what the store last read or wrote, the file is re-read and adopted.

Both paths end in the same `adopt`, which bumps the generation and calls the
single subscriber that rebuilds the pages. There is exactly one place where a
cache can go stale, and it is that one line.

Validation runs **before** the write: an invalid document changes nothing — not
the file, not the memory, not the page. `Decode` refuses unknown fields, so a
typo in a hand-edited file is reported instead of being silently dropped by the
next save from the UI.

## The editor island

Svelte 5, built by Vite into one ES module (~34 KB gzipped) and embedded with
`//go:embed`. The page does **not** load it: the inline status script imports it
when someone clicks Edit. Consequences:

- a read-only visit downloads no editor code;
- the URL carries the content hash, so the module is cached for a year;
- `mount()` happens on click, so the component tree, its state and its listeners
  cost nothing until the drawer is open.

The module has no `<style>` blocks. Its rules live in the same stylesheet the page
inlines, so opening the editor never triggers a second stylesheet request.

## Brand marks are assets, pictograms are inline

Every tile shows either a brand mark or a pictogram:

- **Marks** (`internal/logos/logos/*.svg`, embedded) are served from
  `/assets/logos/<name>.svg?v=<hash of the set>` with `immutable` caching. They
  are files because a few carry gradients and long paths; repeating them inside
  every response would cost more than one cached request. The tile behind a mark
  stays light in both themes, because a mark drawn for a white page disappears on
  a dark one.
- **Pictograms** (`internal/icons`) are inlined, because they are a hundred bytes
  each, they inherit `currentColor`, and an icon font or icon CDN would put a
  third party on the critical path of a page whose whole point is to load now.

The page therefore has no icon request in its critical path, and behaves the same
with the network cut, which is what happens the day a dashboard is the only thing
answering.

## Filtering is a link, not a framework

Tags produce a chip bar of anchors to `#tag=<name>`, and the same anchors on each
card. An inline script reads the hash and hides what does not match — including
the group headings left empty. Nothing is fetched, nothing is stored, the back
button works, and with JavaScript off every card is visible.

## Memory budget

| what | cost |
|---|---|
| Go runtime + HTTP server | ~11 MB |
| one prebuilt page, two encodings | ~30 KB |
| parsed templates, inline pictograms and brand marks | ~85 KB |
| probe cache (20 services) | a few KB |
| editor module (loaded, not mounted) | ~1 MB of compiled code pages |

Measured: 12 MB RSS idle, 18 MB with TLS health checks and idle connections.

## What is deliberately absent

- **No database.** The document is small and read-mostly; SQLite would add a file,
  a schema and a migration path for no gain.
- **No authentication.** Documented as a constraint, not an oversight: the
  dashboard belongs behind a network boundary. `-read-only` exists for the case
  where it does not.
- **No plugin system.** Extensibility is the JSON schema: `icon` is a name, `tags`
  are free text, `health` is a tunable per service. Anything beyond that is a
  different project.
