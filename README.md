![CodeQL](https://github.com/emrecosar/portfolio/workflows/CodeQL/badge.svg) ![Build and Deploy](https://github.com/emrecosar/portfolio/actions/workflows/deploy-gh-pages.yml/badge.svg)

# Emre Coşar Portfolio

Personal portfolio website served at [emrecosar.com](https://emrecosar.com).

Source code hosted on GitHub. Domain owned by Emre Coşar. DNS and networking via Cloudflare.

## Stack

- **React 18** + Vite
- **gh-pages** for deployment to GitHub Pages
- **Cloudflare** for DNS → emrecosar.com
- **Google Analytics**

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
npm test          # production build + tests
```

Merging a PR to `main` publishes the site through [GitHub Actions](https://github.com/emrecosar/portfolio/actions).

## Content

All site content (bio, social links, favourites, artwork) lives in `public/resumeData.json`. Edit that file to update content without touching components.

## Agent instructions

See [AGENTS.md](./AGENTS.md) for how the site works, how we release, and what was decided.

## Changelog

See [CHANGELOG.md](./CHANGELOG.md).
