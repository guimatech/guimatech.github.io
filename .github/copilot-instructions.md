# Copilot Instructions

## Stack

- Next.js 16 App Router, React 19 and JavaScript.
- GitHub Primer visual language: `@primer/primitives` supplies design tokens, while
  `app/globals.css` defines the repository-specific layout and components.
- English is the default interface language; Portuguese (`pt-BR`) and Spanish
  translations are kept in `app/translations.js`.
- Next.js 16 generated `AGENTS.md` with upgrade-sensitive framework guidance. Before
  changing framework APIs, routes or configuration, read the relevant documentation
  under `node_modules/next/dist/docs/`.

## Build, test, and lint

- `npm install`: install dependencies.
- `npm run dev`: start the local development server.
- `npm run build`: create the production build.
- `GITHUB_PAGES=true npm run build`: export the static GitHub Pages site to `out/`.
- `PLAYWRIGHT_STATIC=true npm run test:e2e`: test the already-built static export.
- `npm start`: serve the production build.
- `npm run lint`: run ESLint for the full application.
- `npm run format:check`: verify Prettier formatting.
- `npm run format`: format the repository.
- `npm run test:e2e`: run the Playwright browser tests. The Playwright MCP server
  is configured for VS Code in `.vscode/mcp.json`.
- `npx playwright test tests/hydration.spec.js`: run one Playwright test file.
- Husky runs lint-staged before commits and validates commit messages with
  commitlint; use Conventional Commits in English.

## Architecture

- `app/layout.js` owns the root document, metadata and global stylesheet.
- `app/page.js` is the client-rendered portfolio composition and language selector;
  it persists the selected language and updates the document language.
- `app/career-counter.js` calculates the
  programming-career duration from the TopSoft start date of January 2015.
- `app/globals.css` contains the complete responsive visual system and animations.
- `public/profile.png` is the profile photo used by the hero.
- `.github/workflows/pages.yml` tests and deploys a static export on pushes to
  `master`. `GITHUB_PAGES=true` enables export mode without changing Vercel builds.

## Repository conventions

- Prefer Server Components; use `"use client"` only for browser-dependent behavior.
- Keep user-facing copy and accessible labels synchronized across all three languages.
- Keep external URLs and career/project information in `app/page.js` grouped with
  the section they belong to.
- Reuse the CSS custom properties in `app/globals.css` instead of introducing
  arbitrary colors for new Primer-style surfaces.
- Preserve responsive behavior and `prefers-reduced-motion` support when changing
  layout or adding animation.
