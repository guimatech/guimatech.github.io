# Copilot Instructions

## Stack

- Next.js 16 App Router, React 19 and JavaScript.
- GitHub Primer visual language: `@primer/primitives` supplies design tokens, while
  `app/globals.css` defines the repository-specific layout and components.
- Portuguese (`pt-BR`) is the primary interface language.
- Next.js 16 generated `AGENTS.md` with upgrade-sensitive framework guidance. Before
  changing framework APIs, routes or configuration, read the relevant documentation
  under `node_modules/next/dist/docs/`.

## Build, test, and lint

- `npm install`: install dependencies.
- `npm run dev`: start the local development server.
- `npm run build`: create the production build.
- `npm start`: serve the production build.
- `npm run lint`: run ESLint for the full application.
- `npm run format:check`: verify Prettier formatting.
- `npm run format`: format the repository.
- `npm run test:e2e`: run the Playwright browser tests. The Playwright MCP server
  is configured for VS Code in `.vscode/mcp.json`.

There is no test suite or test script in the initial implementation. If tests are
added, document both the full-suite command and the exact single-test command here.

## Architecture

- `app/layout.js` owns the root document, metadata and global stylesheet.
- `app/page.js` is the main portfolio composition: hero, career metrics,
  experience, projects, articles and contact.
- `app/career-counter.js` is the only client component. It calculates the
  programming-career duration from the TopSoft start date of January 2015.
- `app/globals.css` contains the complete responsive visual system and animations.
- `public/profile.png` is the profile photo used by the hero.

## Repository conventions

- Prefer Server Components; use `"use client"` only for browser-dependent behavior.
- Keep user-facing copy in Brazilian Portuguese and preserve accessible labels.
- Keep external URLs and career/project information in `app/page.js` grouped with
  the section they belong to.
- Reuse the CSS custom properties in `app/globals.css` instead of introducing
  arbitrary colors for new Primer-style surfaces.
- Preserve responsive behavior and `prefers-reduced-motion` support when changing
  layout or adding animation.
