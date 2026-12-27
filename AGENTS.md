# AGENTS.md: how to work on this repo

Start here, whichever AI agent (or person) you are. This is the single source of truth; `CLAUDE.md` only points to it.
Release history is in [CHANGELOG.md](./CHANGELOG.md).

## What this is

The personal one-page website of Emre Coşar, live at [emrecosar.com](https://emrecosar.com). It shows who Emre is as a person: a short bio, then things Emre loves. It is deliberately not a CV.

React 18 + Vite 5, prerendered to static HTML, served by GitHub Pages behind Cloudflare. There is no backend.

## Page sections, top to bottom

| Section | Component | Content in `public/resumeData.json` |
|---|---|---|
| Header: name, pronunciation | `Header.jsx` | `main` |
| About: bio, social links, personal line, arrow down | `About.jsx` | `main.bio`, `main.joy` |
| Things that stayed with me | `StayedWithMe.jsx` | `stayedWithMe` |
| Favourites: book, music, game, film | `Favourites.jsx` | `favourites` |
| Reading now, inside the Bookworm row | `Favourites.jsx` | `favourites[].currentlyReading` (generated) |
| Today's artwork | `DailyArt.jsx` | `dailyArt` |

## Where things are

- `public/resumeData.json`: all the text. Content changes usually need only this file.
- `public/css/layout.css` and `media-queries.css`: the real styles. `layout.css` uses CRLF line endings; keep them.
- `public/images/art/`: artwork images. `public/images/books/`: book covers (generated).
- `index.html`: page metadata and Google Analytics.
- `scripts/prerender.mjs`: writes the rendered page and its data into `dist/index.html`.
- `scripts/update-reading.mjs`: fetches the Goodreads shelf.
- `vite.config.js`: adds a content hash to stylesheet links.
- `tests/`: Playwright tests. `.github/workflows/`: automation.

## Commands

```bash
npm install
npm run dev        # local site at http://localhost:5173
npm test           # production build + all tests (needs Google Chrome installed)
npm run test:only  # tests only, against the existing dist/
npm run reading    # refresh "Reading now" from Goodreads
```

Use Node 20. Emre's Mac runs macOS 12, which limits both Node and Playwright versions.

## How we work

1. Suggest a few options first when the idea is open. Emre often thinks out loud, and a question is not a request to build.
2. Build it locally and let Emre see it before anything is committed. Check desktop and mobile sizes.
3. Work on a branch. Never push directly to `main`.
4. Update the tests when content or sections change, and run `npm test`.
5. Get Emre's OK before the PR and merge, because **merging to `main` publishes the site**.
6. After merging, check the live site, not only the workflow result.

### Release steps

1. Set the new version in `package.json` and `package-lock.json`, and add a `CHANGELOG.md` entry. Features bump the minor version, fixes the patch version. Docs-only changes need no release.
2. Open a PR to `main`. The `test` check must pass. PRs are squash merged and the branch is deleted automatically.
3. The "Build and Deploy" workflow publishes to the `gh-pages` branch. `npm run deploy` is not needed.
4. Tag the merge commit, for example `git tag -a v2.4.0 -m "v2.4.0: short summary"`, and push the tag.

### Style

- Quiet and personal, museum-label feel: generous type, few colours, no clutter or large empty gaps, especially on mobile.
- Plain, short text in Emre's voice. No em dashes in site text. The surname is spelled **Coşar**.
- Prefer building something native to the site over pasting in a third-party widget.

## Automation

| Workflow | When | What |
|---|---|---|
| Tests | every PR to `main` | `npm test`; required to merge |
| Build and Deploy | every merge to `main` | refreshes books, builds, publishes |
| Daily refresh | daily, 04:17 UTC | the same deploy, to pick up Goodreads changes |

- **Artwork** changes by itself in the visitor's browser, at their local midnight. It loops through `dailyArt`, so adding or removing entries is safe.
- **Books**: don't edit `currentlyReading` or `public/images/books/` by hand. If Goodreads fails, a daily run stops and the live site stays as it is; other deploys use the books saved in the repo.
- **GitHub pauses scheduled workflows after 60 days without repo activity.** If the books stop updating, re-enable "Daily refresh" in the Actions tab.

## Things that will catch you out

- Cloudflare caches `/css/*` for weeks. Stylesheet links must keep their `?v=` hash, or a release can go live unstyled (this happened in v2.2.0).
- The page is prerendered, so the first render can't use `window`, `document` or today's date. Use `useEffect`, as `DailyArt.jsx` does.
- Museum sites block hotlinked images, so artwork is stored in the repo.
- Goodreads caches its widget per `widget_id`, so the script uses a new one each time. The widget's own book links ask visitors to sign in, so we link to the public book pages.
- Goodreads has no RSS feed or open API any more. The shelf widget is the only source.
- The tests block outside requests, so they don't check external links.

## Keep these

- `public/CNAME`: it sets the custom domain.
- Google Analytics (`G-0N5C0TE0HR`), loaded in `index.html`, and the `react-ga4` dependency.
- `gh-pages` as the deploy branch.
- Content in `resumeData.json`. Ask Emre before moving it elsewhere.

## Don't add

- A CV, work history, education or projects section
- Routing or extra pages
- Images we have no right to use. Artwork must be public domain or CC0.
- Email addresses or other private details. This repo is public.

## Decisions so far

| Idea | Decision |
|---|---|
| "Ask me anything" form, AI chat bot | Rejected |
| YouTube link and photo for the Kjartansson piece | Link removed. The photo is copyrighted, so a public-domain landscape is used instead |
| Goodreads widget | Data used, widget box not embedded |
| Spotify "now listening" or top songs | Rejected. The single-song player stays |
| Job title and employer in the header | Removed. The bio only mentions Amsterdam |
| Audio button for the name pronunciation | Not needed; text only |
| Automated commits to avoid GitHub's 60-day pause | Rejected; re-enable by hand |
| Node 20 deprecation warning in GitHub Actions | Known, ignored for now |

## Known leftovers

- The CodeQL workflow is disabled by GitHub for inactivity and uses old action versions.
- `src/Components/Footer.jsx` is not used on the page.
- Dependency alerts are listed in the repo's Security tab.

## Keeping this file useful

Update it in the same PR when you change how the site works, how we release, or when Emre decides for or against an idea.
