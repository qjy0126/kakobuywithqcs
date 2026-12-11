# KakobuywithQCS Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a static Next.js English catalog site for kakobuywithqcs that closely mirrors the reference Kakobuy Spreadsheet home/funnel with placeholder data.

**Architecture:** Next.js App Router + `output: 'export'`. Shared layout chrome; route pages compose presentational components; all content from typed modules in `src/data/`.

**Tech Stack:** Next.js 15, React 19, TypeScript, next/font (Source Serif 4 + DM Sans), CSS Modules + global CSS variables, placeholder SVG/CSS imagery.

## Global Constraints

- Brand domain copy must use `kakobuywithqcs` / `www.kakobuywithqcs.com`
- English-only UI copy
- No purple gradient / Inter-default look; use red primary `#E11D2E`
- Placeholder data only; configurable URLs in `src/data/site.ts`
- Static export must succeed (`next build` + `out/`)
- Independent-directory disclaimer required in footer and legal pages

## File Structure

- `package.json`, `next.config.ts`, `tsconfig.json`, `next-env.d.ts`
- `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `src/app/not-found.tsx`
- `src/app/shop/page.tsx`
- `src/app/category/[slug]/page.tsx`
- `src/app/product/[slug]/page.tsx`
- `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx`
- `src/app/privacy/page.tsx`, `src/app/terms/page.tsx`
- `src/data/site.ts`, `categories.ts`, `products.ts`, `faqs.ts`, `posts.ts`
- `src/lib/search.ts`
- `src/components/AnnouncementBar.tsx` + `.module.css`
- `src/components/SiteHeader.tsx` + `.module.css`
- `src/components/SiteFooter.tsx` + `.module.css`
- `src/components/SupportFab.tsx` + `.module.css`
- `src/components/Hero.tsx` + `.module.css`
- `src/components/CategoryGrid.tsx` + `.module.css`
- `src/components/ValueProps.tsx` + `.module.css`
- `src/components/PromoBlock.tsx` + `.module.css`
- `src/components/LinkConverter.tsx` + `.module.css`
- `src/components/FaqList.tsx` + `.module.css`
- `src/components/ProductCard.tsx` + `.module.css`
- `src/components/ProductGrid.tsx` + `.module.css`
- `src/components/BlogList.tsx` + `.module.css`
- `src/components/BookmarkReminder.tsx` + `.module.css`
- `src/components/ShopSearch.tsx` + `.module.css`
- `public/placeholders/*.svg` (category tiles)

---

### Task 1: Scaffold Next.js static project + site config

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `src/app/globals.css`, `src/app/layout.tsx`, `src/data/site.ts`, `src/data/categories.ts`, `src/data/products.ts`, `src/data/faqs.ts`, `src/data/posts.ts`, `src/lib/search.ts`

**Interfaces:**
- Produces: `siteConfig`, `categories`, `getCategory`, `products`, `getProduct`, `getProductsByCategory`, `faqs`, `posts`, `getPost`, `filterProducts(query: string): Product[]`

- [ ] **Step 1: Initialize package and Next config**

```json
{
  "name": "kakobuywithqcs",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}
```

`next.config.ts` must set `output: 'export'` and `images.unoptimized: true`.

- [ ] **Step 2: Add typed placeholder data modules** matching the design `Category` / `Product` / `Post` / `SiteConfig` shapes. Include ≥12 categories and ≥24 products, ≥6 FAQs, ≥4 posts. `siteConfig.domain = 'www.kakobuywithqcs.com'`.

- [ ] **Step 3: Implement `filterProducts`**

```ts
export function filterProducts(query: string, items: Product[]): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return items;
  return items.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q)) ||
      p.categorySlug.toLowerCase().includes(q)
  );
}
```

- [ ] **Step 4: Add root layout shell with fonts/CSS variables** (no page content yet beyond `{children}`).

- [ ] **Step 5: Verify** `npx tsc --noEmit` passes after files exist (or `npm run build` once pages exist in later tasks).

- [ ] **Step 6: Commit** `chore: scaffold next static site and placeholder data`

---

### Task 2: Global chrome components

**Files:**
- Create: `AnnouncementBar`, `SiteHeader`, `SiteFooter`, `SupportFab`, `BookmarkReminder` (+ CSS modules)
- Modify: `src/app/layout.tsx` to mount chrome around `{children}`

**Interfaces:**
- Consumes: `siteConfig`, `categories`
- Produces: reusable chrome used by all routes

- [ ] **Step 1: Build AnnouncementBar** — red bar, bookmark warning copy.
- [ ] **Step 2: Build SiteHeader** — logo Kakobuy (serif) Spreadsheet, domain with `qcs` red, desktop nav + mobile hamburger drawing from apparel/lifestyle groups.
- [ ] **Step 3: Build SiteFooter** — Categories / Browse / Help columns + disclaimer text naming kakobuywithqcs as independent directory.
- [ ] **Step 4: Build SupportFab + BookmarkReminder**.
- [ ] **Step 5: Wire into layout**.
- [ ] **Step 6: Commit** `feat: add site chrome header footer and announcement`

---

### Task 3: Home page sections

**Files:**
- Create: `Hero`, `CategoryGrid`, `ValueProps`, `PromoBlock`, `LinkConverter`, `FaqList`, `BlogList`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Hero** with H1, speed subcopy, CTA to `/shop`, secondary sheet link from `siteConfig.sheetUrl`.
- [ ] **Step 2: CategoryGrid** linking to `/category/[slug]`.
- [ ] **Step 3: ValueProps + PromoBlock + LinkConverter + FaqList + latest BlogList + tutorial placeholder section**.
- [ ] **Step 4: Assemble home page metadata** title including `Kakobuy Spreadsheet` and `QC`.
- [ ] **Step 5: Commit** `feat: build home funnel sections`

---

### Task 4: Shop, category, product routes

**Files:**
- Create: `ProductCard`, `ProductGrid`, `ShopSearch`, `src/app/shop/page.tsx`, `src/app/category/[slug]/page.tsx`, `src/app/product/[slug]/page.tsx`, `src/app/not-found.tsx`

- [ ] **Step 1: ProductCard/Grid** linking to `/product/[slug]`.
- [ ] **Step 2: Shop page** with client `ShopSearch` using `filterProducts`.
- [ ] **Step 3: Category page** with `generateStaticParams` from categories; 404 via `notFound()` if missing.
- [ ] **Step 4: Product page** with QC image placeholders, tags, buy CTA (`product.buyUrl`).
- [ ] **Step 5: Commit** `feat: add shop category and product pages`

---

### Task 5: Blog + legal + polish

**Files:**
- Create: `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx`, `src/app/privacy/page.tsx`, `src/app/terms/page.tsx`, `public/placeholders/*.svg`

- [ ] **Step 1: Blog index + post pages** with `generateStaticParams`.
- [ ] **Step 2: Privacy + Terms** pages with independent-directory / non-affiliation language.
- [ ] **Step 3: Add simple SVG placeholders** for categories missing images.
- [ ] **Step 4: Run `npm run build`** — expect success and `out/` generated.
- [ ] **Step 5: Smoke-check** home brand domain string appears in built HTML.
- [ ] **Step 6: Commit** `feat: add blog legal pages and static export polish`

---

## Spec coverage check

- IA routes → Tasks 3–5
- Visual chrome/hero/categories/FAQ/promo → Tasks 2–3
- Placeholder data + config → Task 1
- Search UI → Task 4
- Disclaimer → Tasks 2 & 5
- Static export → Tasks 1 & 5
