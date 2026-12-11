# kakobuywithqcs

English static catalog site for **Kakobuy Spreadsheet with QCS**, inspired by kakobuywithqc.com.

## Stack

- Next.js 15 (App Router) + static export
- TypeScript
- Placeholder product / category / blog data in `src/data/`

## Commands

```bash
npm install
npm run dev
npm run build
```

Static files are written to `out/`.

## Replace placeholders

- Brand / promo / sheet / support URLs: `src/data/site.ts`
- Categories: `src/data/categories.ts`
- Products + buy links: `src/data/products.ts`
