# Changelog

## [2.0.0] - 2026-12-21

### Changed
- Migrated build tooling from Create React App (`react-scripts`) to Vite
- Upgraded React 17 → 18
- Converted all class components to functional components with hooks
- Upgraded `react-ga4` 2.1.0 → 3.0.1

### Removed
- `Resume` component (work history and education sections)
- `react-scripts` dependency

### Added
- Vite config (`vite.config.js`)
- One-pager layout: simplified Header and About into a minimal personal highlight page

### Kept
- `gh-pages` deployment pipeline
- Cloudflare + emrecosar.com domain setup
- Google Analytics via `react-ga4`
- `resumeData.json` as content source

---

## [1.7.0] - previous

Initial versioned state. React 17, CRA, class components. Sections: Header, About, Resume (work + education), Footer.
