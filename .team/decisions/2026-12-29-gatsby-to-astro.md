# Move the site from Gatsby 2 to Astro

**Date:** 2026-12-29
**Status:** Accepted

## Context

The site ran on Gatsby 2 (2021) with React 16 and styled-components. GitHub reported well over 100 open
Dependabot alerts on it. A trial install of the latest Gatsby 5 stack still showed 75 known
vulnerabilities (1,437 packages), so upgrading Gatsby alone would not stop the alerts.

## Decision

Rebuild on Astro 7 with React 19 islands. The site only used Gatsby for one image query and site
metadata, so the move was small. styled-components was replaced by plain CSS so pages render fully
styled at build time.

Result: about 210 packages and 0 known vulnerabilities (with npm `overrides` pinning patched
`css-select`, `css-what` and `domutils` inside Astro's `svgo`).

## Other changes made along the way

- Removed Google Analytics: it used a Universal Analytics ID (`UA-…`), which Google switched off in
  July 2024, so it was collecting nothing.
- Replaced the Gatsby offline service worker with a self-removing `sw.js` so returning visitors are not
  stuck on a cached copy of the old site.
- Fixed the email icon link (`malto:` → `mailto:`), invalid JSON in the structured data, the
  pop-up not locking page scroll, and a timer leak in the live clock.
- Dropped the unused ESLint 6 / Stylelint 12 setup (a large source of alerts). `npm run typecheck`
  and `npm test` replace it.
