# Changelog

## [2.5.0] - 2026-12-27

### Changed
- More personal bio: a lighter first line, and a new line about numbers and safety

### Removed
- Job title and company from the header

---

## [2.4.0] - 2026-12-26

### Added
- "Reading now" in the Bookworm row, taken from the Goodreads currently-reading shelf
- `npm run reading` and a "Daily refresh" workflow that keep the books up to date

### Changed
- Content inlined in the page is escaped, so text from outside cannot break the script tag

---

## [2.3.0] - 2026-12-25

### Added
- Name pronunciation in the header
- Playwright tests, required before merging a PR, including a check for broken stylesheets

### Changed
- Surname is now spelled Coşar across the page, title, link previews and manifest
- Header name uses Inter on all screen sizes

---

## [2.2.1] - 2026-12-25

### Fixed
- Stylesheet URLs now include a content hash, so Cloudflare and browsers no longer serve outdated CSS after a release

---

## [2.2.0] - 2026-12-25

### Added
- "Things that stayed with me" section: Ragnar Kjartansson, *Epic Waste of Love and Understanding*
- Favourites list (book, music, game, film) with quotes, links and a lazy-loaded Spotify player
- "Today's artwork": 30 self-hosted public-domain artworks, rotating daily by the visitor's local date
- Animated arrow linking About to the new sections

### Changed
- About: updated bio, personal line replaces the interests list, column centered on desktop

---

## [2.1.0] - 2026-12-21

### Changed
- Header height: fixed 800px → 100vh (full viewport)
- Font: replaced OpenSans with Inter (self-hosted via `@fontsource/inter`) across header, nav, and about section
- About section: centered text, max-width 720px for readability, improved font size and line height
- New background photo: Mt. Fuji, Japan (personal, film photography)
- Updated bio: Option C — concise, DORA metrics + AI era focus, 15+ years

### Removed
- Footer component (social links already in header, "Design by Styleshout" credit removed)
- Top navigation bar (Home/About links — not needed on a one-pager)

---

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
