# Technoclasm

Website for Technoclasm Limited, built with [Astro](https://astro.build) and deployed to Netlify.

## Running locally

```bash
nvm use          # Node 24, from .nvmrc
npm ci
npm run dev      # http://localhost:4321
```

`npm run build` type-checks with `astro check`, then builds static HTML into `dist/`.

## Structure

- `src/site.ts`: site name, contact details and footer navigation
- `src/layouts/Layout.astro`: page shell, meta tags and canonical URLs
- `src/components/`: header, footer, content sections, image banners and the four-stage approach
- `src/pages/`: one file per page
- `src/assets/`: images processed at build time into AVIF, WebP and JPEG
- `public/`: copied as-is (font, logo, robots.txt)

## Deploying

Netlify reads `netlify.toml`: it builds with Node 24 and publishes `dist/`.
`/gds-service-design` redirects permanently to `/service-design`.

## Install scripts

npm blocks unreviewed dependency install scripts (advisory in npm 11, enforced in npm 12).
sharp and esbuild ship prebuilt binaries as optional packages, so they need no approval.
The only package flagged is `fsevents` (macOS file watching), which also ships a prebuilt
binary, so it is denied in `allowScripts`. If `npm run dev` stops noticing file changes
on macOS, approve it instead:

```bash
npm install-scripts approve fsevents
```
