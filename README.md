# kakobuywithqcs

English static catalog site for **Kakobuy Spreadsheet with QCS**.

Production site lives in **`html/`**.

## Live

https://kakobuywithqcs.qq977180510.workers.dev

## Deploy

This project is a **Cloudflare Worker (static assets)**.

```bash
npm install
npx wrangler deploy
```

### Cloudflare Git Builds settings

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` |

`npm run build` only copies `html/` → `out/` for Pages experiments.  
Worker deploy serves **`html/`** via `wrangler.toml` `[assets]`.

## Local preview

```bash
npx --yes serve html -l 8765
```
