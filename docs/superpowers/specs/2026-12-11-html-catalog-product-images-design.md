# kakobuywithqcs HTML Catalog + Product Images

**Date:** 2026-12-11  
**Scope:** `kakobuywithqcs/html/` only (Next.js `src/` / `out/` out of scope)  
**Decision:** Full local catalog copy (approach 2), category tiles use real product photos

## Goal

Replace placeholder / line-icon category tiles and stub product data with a full local product library copied from Kakobuy Hunt, so `kakobuywithqcs` can browse finds on-site with real product images.

## Decisions

| Topic | Choice |
| --- | --- |
| Delivery surface | Static HTML under `html/` only |
| Catalog source | Copy `kakobuyhunt/js/catalog.js` → `html/js/catalog.js` |
| Product images | Copy Hunt (or fuller qcsheets) `img/products/*.webp` → `html/img/products/` |
| Category covers | Real product webps (not red line-art in `img/cats/`) |
| Shop / category / product | Render locally; stop full-page redirect to Hunt |
| Buy CTA | Keep opening Kakobuy via invite / product `sourceUrl` |
| Production images | Local files for preview; optional CDN rewrite on non-localhost (same pattern as Hunt) if Cloudflare file limits bite |

## Information architecture (HTML)

- `index.html` — Home: hero unchanged in purpose; **Explore Our Categories** cards show product photos; links go to local category/shop pages
- `shop.html` — Local searchable grid over full catalog
- `category.html?slug=…` — Local filtered grid (map home slugs → Hunt catalog slugs)
- `product.html?id=…` or slug — Local detail: main image, gallery, QC flag, buy CTA
- Blog / privacy / terms — Unchanged except nav links that currently point at Hunt for Shop/categories should point local

## Category cover mapping

Home order stays (or keeps current `HOME_CATEGORY_ORDER`), but each card’s `image` becomes `img/products/<id>.webp`.

Suggested cover set (swap only if a file is missing after copy — pick another ID from the same Hunt category):

| Home slug | Hunt catalog slug | Cover source pattern |
| --- | --- | --- |
| shoes | shoes | product webp |
| jackets | jackets | product webp |
| hoodies | hoodies | product webp |
| t-shirts | t-shirts | product webp |
| sets | sets | product webp |
| pants-shorts | pants | product webp |
| shorts | shorts | product webp |
| headwear | headwear | product webp |
| bags | bags | product webp |
| accessories | accessories | product webp |
| other-stuff | other | product webp |
| ALL PRODUCT | — | one featured product webp |

Reuse proven cover IDs from sister sites (`kakobuysheetqc.com` / `kakobuysheetlink`) when those files exist in the copied products folder.

## Data / JS shape

- Load order: `data.js` → `catalog.js` → `app.js`
- Retire placeholder `window.PRODUCTS` array; shop/category/product read `KF.products` (or assign `window.PRODUCTS = KF.products` after catalog loads)
- Categories keep display names used by withqcs marketing, but store `catalogSlug` / `huntPath` for filtering
- Image helper: resolve `img/products/…` relative for localhost; on deployed host optionally prefix Fastly jsDelivr qcsheets CDN with onerror fallbacks (copy Hunt’s `KF.asset` / `KF.imgError` pattern into `data.js` or a tiny shared helper)

## Visual behavior

- Category `.media` tiles: object-fit cover product photos (no line-art overlay)
- Product cards: thumb + title + USD/¥ price label consistent with catalog fields (`price` number → display string)
- Keep existing withqcs chrome (red bar, brand, invite `9v88f`, promo `QCSCARE`)

## Copy / deploy notes

- Prefer `rsync -a` for `img/products/` (large: ~13k files / ~400MB+)
- Add/adjust `.assetsignore` or deploy docs if Cloudflare Pages free tier file limits are exceeded: keep local copy for development; production may serve product images from CDN while catalog.js stays local
- Do not commit secrets; catalog and images are already used on sibling sites

## Out of scope

- Reworking Next.js App Router / regenerating `out/`
- Exact pixel clone of kakobuywithqc.com WooCommerce theme
- Auth, cart, payments, live Google Sheet sync
- Brand landing pages / PL locale (unless already present in html/)

## Acceptance

- Home category cards show real product photos for the highlighted categories (no grey+red line icons)
- Opening Shop / a category lists many real finds from the copied catalog with working thumbs (localhost)
- Product detail shows image(s) and a Kakobuy buy path
- Blog/legal pages still load; no dependency on Next build for this feature

## Self-review

- No TBD placeholders left for required behavior
- HTML-only scope is explicit; Next excluded
- Full local copy vs CDN-on-deploy tradeoff is stated without contradicting approach 2
- Category slug mapping between marketing names and Hunt catalog is explicit
