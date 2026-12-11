# kakobuywithqcs

English static catalog site for **Kakobuy Spreadsheet with QCS**.

## Live site

The production site is the static folder **`html/`** (7,000+ finds, product detail pages, search).

Product photos load from the `kakobuyqcsheets` CDN on non-localhost hosts.

## Commands

```bash
# Local preview of the real site
npx --yes serve html -l 8765

# What Cloudflare Pages runs (copies html/ → out/)
npm run build
```

## Cloudflare Pages

Set these in **Settings → Builds & deployments**:

| Setting | Value |
| --- | --- |
| Framework preset | **None** |
| Build command | `npm run build` |
| Build output directory | `out` |
| Root directory | `/` (repo root) |

Do **not** use the Next.js framework preset — it expects a Workers adapter and will fail at Deploying even if `next build` compiles.

## Optional Next scaffold

`src/` still has an older Next.js placeholder app. Use `npm run build:next` only if you need that export; production deploys use `html/`.
