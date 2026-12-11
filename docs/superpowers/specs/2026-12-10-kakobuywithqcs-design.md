# KakobuywithQCS Site Design

**Date:** 2026-12-10  
**Domain:** kakobuywithqcs.com  
**Reference:** https://www.kakobuywithqc.com/home/

## Goal

Build an English, near-parity marketing + catalog site for **Kakobuy Spreadsheet with QCS**, mirroring the reference site’s structure and conversion funnel, using placeholder product/category data that can later be swapped for real links.

## Decisions

| Topic | Choice |
| --- | --- |
| Scope | Near full-site clone (home, shop, categories, product, blog, legal) |
| Stack | Next.js App Router, static export |
| Language | English only |
| Data | Placeholder categories/products/posts; config-driven site constants |
| Brand | Kakobuy Spreadsheet + domain `www.kakobuywithqcs.com` (QCS accent) |

## Information Architecture

- `/` — Home: announcement, hero, categories, value props, promo code block, link converter explainer, FAQ, tutorial embed placeholder, latest guides
- `/shop` — All finds grid (placeholder products)
- `/category/[slug]` — Category listing
- `/product/[slug]` — Product detail with QC gallery placeholder + buy CTA
- `/blog` — Guide list
- `/blog/[slug]` — Guide article
- `/privacy` — Privacy policy
- `/terms` — Terms & disclaimer

Global chrome: red announcement bar, header/nav (Home, Shop All, Apparel mega, Lifestyle mega, Blog), search placeholder, footer columns, floating support button, bookmark reminder modal/banner.

### Nav categories

**Apparel:** Shoes, T-Shirts, Hoodies/Sweaters, Jackets, Pants/Shorts, Jeans, Sets, Jersey, Underwear/Underpants, Socks  
**Lifestyle:** Headwear, Glasses, Watches, Perfume, Accessories, Lego, Other Stuff

## Visual Design

- **Palette:** primary red `#E11D2E`, near-black text `#1A1A1A`, muted `#666`, link blue `#2563EB`, white surface, light gray section `#F7F7F7`
- **Typography:** Brand wordmark uses a distinctive serif for “Kakobuy”; UI/body uses a clean modern sans (not Inter/Roboto/Arial defaults — e.g. `Source Serif 4` + `DM Sans` via next/font)
- **Hero:** Brand-forward H1, one speed-focused supporting line, primary pill CTA, secondary sheet link
- **Cards:** Category image tiles; product cards only where browsing interaction needs them
- **Motion:** Subtle fade/slide on hero + soft hover scale on category tiles and CTA; no heavy glow/purple themes
- **Mobile-first:** Hamburger nav, stacked sections matching reference mobile layout

## Technical Architecture

- Next.js 15 App Router with `output: 'export'` for static hosting
- Shared layout: `AnnouncementBar`, `SiteHeader`, `SiteFooter`, `SupportFab`
- Data modules under `src/data/` (`site.ts`, `categories.ts`, `products.ts`, `faqs.ts`, `posts.ts`)
- CSS Modules or a single global CSS with CSS variables — prefer global CSS variables + CSS modules per component for isolation without adding a design-system dependency
- Images: local placeholder assets or CSS gradient placeholders with category labels (no dependency on reference CDN)
- SEO: per-page metadata titles/descriptions using brand + domain

## Data Model (placeholders)

```ts
type Category = { slug: string; name: string; group: 'apparel' | 'lifestyle'; image: string; blurb: string };
type Product = { slug: string; name: string; categorySlug: string; priceLabel: string; image: string; qcImages: string[]; buyUrl: string; tags: string[] };
type Post = { slug: string; title: string; date: string; excerpt: string; body: string };
type SiteConfig = { brandName: string; domain: string; promoCode: string; sheetUrl: string; supportUrl: string; itemCountLabel: string };
```

All buy/sheet/support URLs are placeholders (`#` or example paths) until the owner replaces them in `site.ts` / product data.

## Error / edge behavior

- Unknown category/product/post slug → static `not-found` page with link home
- Search input is UI-only (filters client-side on shop page by name/tag; empty query shows all)
- External CTAs open in new tab when URL is absolute; hash placeholders stay same-tab

## Testing / acceptance

- `npm run build` succeeds with static export
- Home shows brand domain `kakobuywithqcs`, hero CTA, category grid, FAQ
- Category and product routes render for every placeholder slug
- Mobile layout usable at ~390px width
- Legal pages include independent-directory disclaimer (not official Kakobuy)

## Out of scope

- Real WooCommerce / CMS / payments
- Live Google Sheet sync
- Auth, cart, real Kakobuy API
- Multi-language
- Exact pixel-perfect asset theft from reference CDN

## Self-review notes

- No TBD sections; placeholder URLs are explicitly config values
- Scope fits one implementation plan (frontend static site only)
- Brand domain consistently `kakobuywithqcs` / `kakobuywithqcs.com`
