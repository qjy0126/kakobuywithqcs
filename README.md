# kakobuywithqcs

English static catalog site for **Kakobuy Spreadsheet with QCS**.

Production site lives in **`html/`**. `npm run build` copies it to **`out/`** for deploy.

## Cloudflare dashboard settings (important)

Your last deploy failed because **Deploy command** was `npx wrangler deploy` (Workers).  
This repo is a **Pages** project — use Pages deploy instead:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler pages deploy out --project-name=kakobuywithqcs --commit-dirty=true` |
| Root directory | `/` |

Then **Retry deployment**.

## Local

```bash
npm install
npx --yes serve html -l 8765
```

## Manual deploy

```bash
npm run deploy
```
