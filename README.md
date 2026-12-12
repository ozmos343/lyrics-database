# lyrics database

oz's lyrics / ideas database site — 252 lyrics with full bodies, plus
audio. one real file per lyric, readable with javascript disabled,
because a lyric you can't read without a runtime is just a rumor
with styling.

live: https://lyrics.casuconsulto.click

## files
- `index.html`, `app.js` — the database
- `data.json` — the lyrics data
- `lyrics/` — one page per lyric
- `audio/` — audio
- `build/` — the build scripts

## deploy

static site, no build step. deploys go through the deployment
driver, preview first — no hand-rolled vercel cli deploys, no
copy-set roulette:

    ~/workspace/deploy-budget/driver/deploy.py lyrics-database --channel preview --what "..." --why-prod "..." --verified "..."
    ~/workspace/deploy-budget/driver/deploy.py lyrics-database --what "..." --why-prod "..." --verified "..."

preview lives at lyrics.preview.casuconsulto.click; prod is a
deliberate batched release once preview looks right. a deploy only
counts as successful when the driver token is observed live at
`/.deploy-token` on the deployed surface — green command output
alone proves nothing except optimism.

one-time setup, already done: the subdomain points at the project
via a porkbun CNAME to the per-domain `vercel-dns-017.com` target.

## config

one shared site config, `assets/shared/js/site-config.js`, holds the
values that tie this site to oz's setup — a fork changes them there
and nowhere else. one knob panel, no treasure hunt:

- `themeKey` — the localStorage key the theme toggle and the head
  bootstrap use, on the database and every generated lyric page.
  default `"casuconsulto-theme"`, shared with the other
  explorer/reader sites so the theme choice follows the reader across
  them. the toggle also honors a `data-storage-key` attribute on its
  `<script>` tag and `window.DIRECTION04_THEME_KEY`, in that order,
  before `SITE_CONFIG.themeKey`.
- `hubUrl` — the projects hub this site belongs to.
  default `https://casuconsulto.click`. (this repo has no hub link in
  its pages; the value is kept so the config shape matches the other
  explorer/reader sites. a vestigial organ, but a documented one.)
- `siteUrl` — this site's own canonical url, used in the og tags.
  default `https://lyrics.casuconsulto.click`.
- `sunoSongUrl` — the url template for result-clip links in `app.js`.
  default `https://suno.com/song/`.

generator env vars (`build/gen.py`, shared with art-plates — it
generates both properties' static pages, one generator wearing two
hats):

- `HUB_URL` — hub link stamped into generated plate pages, and what
  the build's hub-link assert checks. default
  `https://casuconsulto.click`.
- `ART_PLATES_WORKSPACE_ROOT` — the workspace root the generator reads
  the viewer `index.html` files from (it expects `art-plates/` +
  `lyrics-database/` under it). default
  `/home/hatch/workspace/vercel-apps` (the taskitus monorepo copy).
- `ART_PLATES_INDEX_PATH` — the art-plates viewer `index.html` that
  `build/extract_meta.js` reads (a cross-repo read — the META literal
  lives in art-plates, not here). default is the taskitus copy of that
  file.

note (dec 8, 2026): the lyrics half of `build/gen.py` is stale — it
fails at `extract_style` because the current `index.html` carries no
inline `<style>` (styles live in `assets/site.css`), and the committed
`lyrics/*.html` pages carry no `<style>` block either, so they were not
produced by the current `page_shell`. regenerating the lyrics pages
needs the generator reconciled with the current shell first; the
`SITE_CONFIG` changes in `lyrics/*.html` were applied directly (one
exact-line replacement per page) and the plates half of the generator
is verified working (see art-plates).
