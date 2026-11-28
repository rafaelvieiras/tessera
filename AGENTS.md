# AGENTS.md — guidance for agents (human and LLM)

> Read this before writing code. This file is the entry point: the rules that do
> not bend, the operational practices that avoid rework, and where the
> authoritative details live. When something here disagrees with `docs/`, the
> specific document wins and this file should be corrected.

## What this project is, in one sentence

Tessera is a **self-hosted dashboard** — one Go binary that serves a
pre-rendered page listing self-hosted services, each with a local and an
external address, configurable through the browser and through a JSON file.

## Repository conventions (open source)

This is an open-source project. These rules apply to every contributor, human or
LLM, and to every artifact in the repository:

- **English only.** Code, comments, identifiers, UI strings, log and error
  messages, test names, docs, commit messages, issues and PRs are all written in
  English.
- **Commits are human-owned.** Every commit is authored by, and is the
  responsibility of, a human. Never add AI/LLM/tool co-authorship or
  attribution — no `Co-Authored-By:` naming a tool or model, no "Generated with
  …" footer — even if your tooling adds one by default. Messages are short and
  imperative, in English, with a conventional prefix (`feat:`, `fix:`, `docs:`,
  `test:`, `refactor:`, `chore:`).
- **No personal or infrastructure data.** Nothing in the repository may reveal a
  maintainer's or operator's setup: real names or e-mail addresses (git
  authorship and `LICENSE` are the only places), home directories, hostnames,
  IPs, ports, domain names, service names from somebody's homelab, credentials or
  tokens. Use `example.com`, `10.0.0.x` and synthetic fixtures. This covers
  issues, PR text and commit messages too, and it covers inference: never state
  which hardware, OS or deployment a maintainer runs.
- **Evidence is described, not narrated.** Docs record behaviour, root cause and
  decision, not the story of who noticed what in which session.
- Quick self-check before committing:

  ```bash
  git grep -nIP '[áéíóúâêôãõçÁÉÍÓÚÂÊÔÃÕÇ]'
  git grep -nIE '/home/|/Users/'
  ```

  Both should print nothing.

## Principles that do not bend

1. **The request path never renders.** HTML is built when the config changes and
   served from memory. A change that renders inside an HTTP handler is a
   regression, not a shortcut.
2. **No third-party Go dependency** unless it removes more code than it adds and
   survives a supply-chain question. Today there are zero, and that is the
   expected steady state.
3. **Two endpoints are the point.** A service with one address is a service that
   disappears when you leave the house. The config requires at least one
   endpoint; the UI offers the pair by default; the renderer never hides the
   fallback.
4. **The file is the source of truth.** Anything the UI can do, `curl` can do.
   A feature that only exists in the browser is a feature with a second, hidden
   format.
5. **Nothing is served that a visitor did not ask for.** The editor is a separate
   module loaded on demand; the status script is inline and tiny; there is no
   font file, no icon CDN, no analytics.
6. **A feature is done when its save path is asserted.** A control that posts
   something needs a test that proves what changed outside the page — the file on
   disk, the rebuilt page, the field another route reads back.

## Layout

| path | what lives there |
|---|---|
| `cmd/tessera` | flags, wiring, graceful shutdown |
| `internal/config` | schema, validation, atomic store, external-edit watcher |
| `internal/probe` | reachability checks with TTL cache and single-flight |
| `internal/render` | template tree, page cache, gzip, ETag |
| `internal/httpapi` | routes, origin detection, JSON surface |
| `internal/icons` | inline pictogram set and monogram fallback |
| `internal/logos` | brand marks, one SVG per slug, embedded and served as cached assets |
| `internal/assets` | embedded templates, stylesheet, status script, built editor |
| `web` | Svelte 5 source of the editor island; `npm run build` writes into `internal/assets/dist` |

## Working on the front end

- The dashboard HTML is a Go template (`internal/assets/templates/`). It is
  rendered **once per config change**, so anything you put there must be derivable
  from the config alone. Live data comes from `/api/status`, never from the
  template.
- The editor is Svelte 5 (`web/src`). Its styles live in
  `internal/assets/styles.css` under the `te-` prefix — no component `<style>`
  blocks, because the page inlines one stylesheet and the editor must not add a
  second request.
- After editing `web/src`, run `make web` and commit the rebuilt
  `internal/assets/dist/editor.js`. CI fails when the committed copy does not
  match a fresh build.

## Testing

- Go tests only; no browser automation. `go test ./...` must pass with no
  network access.
- Prefer a real `httptest` server over mocking: the wiring between store,
  renderer and handler is the part that breaks.
- A test that asserts "the page contains the title" is not a test. Assert the
  behaviour under change: the page rebuilt after a `PUT`, the ETag changing, the
  probe cache preventing a second request, the invalid document leaving the file
  untouched.

## Release

- Images are published to GHCR by the `release` workflow on a `v*` tag, for
  `linux/amd64` and `linux/arm64`.
- The template for Unraid lives in a separate repository; it is edited only when
  the configuration surface (flag, env, port, volume) changes.

## Brand marks

- A mark is an **asset** (`internal/logos/logos/<slug>.svg`), never inline
  markup: a few carry gradients and long paths, and repeating them in every
  response costs more than one immutably cached request.
- A pictogram stays **inline**: tiny, inherits `currentColor`, no request.
- Marks are the trademarks of their projects and are used to identify them. They
  are not covered by this repository's MIT license. See
  `internal/logos/README.md` before adding one.
