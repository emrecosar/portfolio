![CodeQL](https://github.com/emrecosar/portfolio/workflows/CodeQL/badge.svg) ![Build and Deploy](https://github.com/emrecosar/portfolio/actions/workflows/deploy-gh-pages.yml/badge.svg)

# Emre Cosar Portfolio

Personal portfolio website served at [emrecosar.com](https://emrecosar.com).

Source code hosted on GitHub. Domain owned by Emre Cosar. DNS and networking via Cloudflare.

## Stack

- **React 18** + Vite
- **gh-pages** for deployment to GitHub Pages
- **Cloudflare** for DNS → emrecosar.com
- **Google Analytics** via react-ga4

## Prerequisites

- Node 20 (`nvm` recommended)
- git

## Run locally

```bash
git clone git@github.com:emrecosar/portfolio.git
npm install
npm run dev
```

## Build and deploy

```bash
npm run build     # build production bundle to /dist
npm run deploy    # build + push to gh-pages branch
```

Or trigger the [GitHub Action](https://github.com/emrecosar/portfolio/actions) manually.

## Content

All site content (bio, social links, highlights) lives in `public/resumeData.json`. Edit that file to update content without touching components.

## Agent instructions

See [CLAUDE.md](./CLAUDE.md) for AI agent guidance.

## Changelog

See [CHANGELOG.md](./CHANGELOG.md).
