# Mr Nibbles website

Static marketing site for https://mrnibblesbakery.com (Astro).

## Develop
    npm install
    npm run dev       # http://localhost:4321
    npm run build     # outputs ./dist

## Edit content
- Business details (phone, WhatsApp, app store links): `src/site.ts`. Blank fields hide their buttons.
- Photos: drop files into `public/images/` (see the README there). Missing photos show a placeholder.
- Pages: `src/pages/`. Styles and brand colours: `src/styles/global.css`.

## Deploy (DigitalOcean App Platform, static site)
1. Push this repo to GitHub.
2. App Platform: Create App, pick the repo, type Static Site.
3. Build command `npm ci && npm run build`, output directory `dist`.
4. Settings, Domains: add `mrnibblesbakery.com` and `www.mrnibblesbakery.com`.
   Mail records (MX, mail, smtp, pop) are separate and keep working.
