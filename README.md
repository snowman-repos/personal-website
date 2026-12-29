# DarrylSnow.com

[![Netlify Status](https://api.netlify.com/api/v1/badges/06a9e159-310c-4e6b-a4f5-d27fd3db5c04/deploy-status)](https://app.netlify.com/sites/upbeat-pike-177d9a/deploys)

This is my personal website ([DarrylSnow.com](https://darrylsnow.com)), built using:

- [Astro](https://astro.build) (static site, deployed on Netlify)
- React for the interactive parts (snowfall, random facts pop-up, live Singapore time)
- TypeScript
- Plain CSS (`src/styles/`)

## Development

Requires Node 22.23 or later (see `.nvmrc`).

```bash
npm install
npm run dev        # local dev server
npm test           # build the site and run the smoke tests
npm run typecheck  # TypeScript check
```

Netlify builds with `npm run build` and publishes `dist/` (see `netlify.toml`).
