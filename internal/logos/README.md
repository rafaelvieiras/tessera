# Brand marks

One SVG per service slug, served from `/assets/logos/<slug>.svg` and offered in
the editor's logo picker. A service whose `icon` matches one of these names gets
the mark; any other name falls back to the pictogram set in `internal/icons`.

| slug | project | source |
|---|---|---|
| `authelia` | Authelia | dashboard-icons |
| `frigate` | Frigate | dashboard-icons |
| `gitea` | Gitea | dashboard-icons |
| `home-assistant` | Home Assistant | dashboard-icons |
| `m3m0s` | M3m0s | project brand asset |
| `matrix` | Matrix | dashboard-icons |
| `mymediadb` | MyMediaDB | project brand asset |
| `open-webui` | Open WebUI | dashboard-icons |
| `playheadtv` | PlayheadTV | project brand asset (mark cropped from the wordmark) |
| `lyrion` | Lyrion Music Server | dashboard-icons |
| `router9` | 9router | project brand asset |
| `tdarr` | Tdarr | dashboard-icons |
| `tinyfin` | Tinyfin | project brand asset (mark cropped from the wordmark) |
| `unraid` | Unraid | dashboard-icons |
| `warrent` | Warren | project brand asset |

Marks from [dashboard-icons](https://github.com/homarr-labs/dashboard-icons) keep
the upstream files and their per-icon licenses; the project assets come from the
respective repositories of the same author.

Every mark here is the trademark of its project and is used only to identify that
project in a self-hosted dashboard. Nothing in this directory implies
endorsement, and nothing here is covered by Tessera's MIT license.

Adding one: drop `<slug>.svg`, run `npx svgo --multipass` on it, and commit. The
set version is a hash of the bytes, so the cache busts itself.
