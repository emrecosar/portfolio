# CLAUDE.md — Agent Instructions

This file tells AI agents how to work with this repository.

## What this repo is

Personal portfolio website for Emre Cosar, served at [emrecosar.com](https://emrecosar.com).
Built with React + Vite, deployed to GitHub Pages via `gh-pages`, DNS via Cloudflare.

## Stack

| Layer | Tool |
|---|---|
| Framework | React 18 (functional components + hooks) |
| Build | Vite |
| Styling | CSS (App.css, index.css) |
| Analytics | react-ga4 |
| Deployment | gh-pages → GitHub Pages |
| DNS | Cloudflare → emrecosar.com |

## Project structure

```
/public/
  resumeData.json   — all site content lives here (name, bio, social links etc.)
  images/           — profile picture and assets
/src/
  App.js            — root component, fetches resumeData.json
  Components/
    Header.js       — hero section with name, bio, social links
    About.js        — about/highlights section
    Footer.js       — footer with social links
  App.css           — main styles
  index.css         — base styles
```

## Content

All content is in `public/resumeData.json`. To update bio, social links, or highlights — edit that file only. No component changes needed.

## Running locally

```bash
npm install
npm run dev      # starts Vite dev server
```

## Testing

```bash
npm test           # production build + all tests (needs Google Chrome installed)
npm run test:only  # tests only, against the existing /dist
```

Playwright tests live in `/tests` and run against the production build. The `test` check must pass before a PR can merge to `main`. When you change content or sections, update the tests if they no longer match.

## Building and deploying

```bash
npm run build    # builds to /dist
npm run deploy   # builds + pushes to gh-pages branch
```

The `gh-pages` branch is what GitHub Pages serves. Cloudflare points emrecosar.com to it.

## Constraints — do not change these

- `CNAME` file in `/public/` must stay — it sets the custom domain on GitHub Pages
- `react-ga4` and the GA tracking ID in `App.js` must be preserved
- Deploy target must remain the `gh-pages` branch
- Do not restructure the content away from `resumeData.json` without asking Emre

## What NOT to do

- Do not add a Resume/CV section — it was intentionally removed in v2.0.0
- Do not add routing or multiple pages — this is a one-pager by design
- Do not upgrade Node beyond what macOS 12 Monterey supports (Node 20 max)
