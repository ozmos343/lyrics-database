# lyrics database

oz's lyrics / ideas database site — 252 lyrics with full bodies, plus
audio. one real file per lyric, readable with javascript disabled.

live: https://lyrics.casuconsulto.click

## files
- `index.html`, `app.js` — the database
- `data.json` — the lyrics data
- `lyrics/` — one page per lyric
- `audio/` — audio
- `build/` — the build scripts

## deploy

static site, no build step. from this directory:

    vercel deploy --prod --yes --scope ozmos

a fresh clone needs `vercel link` first (the `.vercel/` linkage is
per-machine state and is not committed). then point the subdomain at the
project (porkbun CNAME to the per-domain `vercel-dns-017.com` target).
