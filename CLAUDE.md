# EmberTerm website

Static landing page and docs (`/docs/`) for https://github.com/emberterm/emberterm (open source Windows terminal; macOS builds too).
Live at https://emberterm.github.io (GitHub Pages; this repo is `emberterm/emberterm.github.io`).

Stack: Astro 7, static output, TypeScript, pnpm. Small vanilla scripts for the demo, the theme picker and the docs; no UI framework.

## Commands
- `pnpm dev` · `pnpm build` · `pnpm check` (astro check; must be 0 errors before committing)
- Deploy: `.github/workflows/deploy.yml` runs on push to `main`, on the `release-published` dispatch from the emberterm
  Release workflow, daily, and manually. No local deploy command.

## Layout
- `src/release.ts`: single source of truth for the version. Fetches the latest GitHub release at build time, derives
  all download URLs and installer sizes, fails the build if an expected asset is missing, falls back to a pinned
  version only when the API is unreachable. Never import it from a client `<script>`.
- `src/lib/content.ts`: landing page copy, the demo's tabs, and themes (from the app's real theme files). Follows the
  emberterm README; update both together.
- `src/lib/docs.ts`: docs pages in order. The sidebar and the previous/next links come from it, so a new
  `src/pages/docs/*.md` page must be added here too.
- `src/layouts/Docs.astro`: sidebar (a `<details>` menu on a phone), "On this page", copy buttons. Styles in
  `src/styles/docs.css`.
- `src/components/`: landing page sections. `Demo.astro` is the interactive terminal in the hero.
  `src/styles/global.css`: tokens for light and dark, buttons.
- Docs facts come from the emberterm repo (README, docs, code). Check the code when they disagree.

## Rules
- No tracking, no external requests except Google Fonts. Build-time GitHub API calls are fine.
- Colors and spacing via CSS variables; never invent stats, star counts or testimonials.
- Honor `prefers-reduced-motion`; nothing loops except the coal's sparks while the demo is closed.
- Keep contrast at 4.5:1+, touch targets 44px, no horizontal scroll from 360px, files under ~300 lines.
- The build's `GITHUB_TOKEN` (Actions-provided) only raises the API rate limit. Never prefix it `PUBLIC_`.
- Conventional Commits; branch off `main`; commit and push only when asked.

## Local-only files
`HANDOFF.md` (original spec) and `design/` (design-tool reference and hero screenshot) are gitignored. If present,
`design/Main.dc.html` is the visual reference; it is design-tool markup, not code to ship.
