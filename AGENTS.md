# Portfolio Workspace Guidelines

## Stack & Architecture

- Static client-rendered React 19 + strict TypeScript + Vite + React Router (data mode) + Tailwind CSS v4 + native CSS/SVG.
- No backend, CMS, or environment secrets. Keep portfolio content typed and centralized in `src/content/` so adding or updating projects, skills, experience, or education does not require editing presentation components.
- Separate layout (`src/app/`), reusable UI primitives (`src/components/`), domain sections and interactive visuals (`src/features/`), and custom hooks (`src/hooks/`).

## UI & Content Preservation

- Preserve existing visual design, layout, typography, colors, animations, responsive behavior, URLs, and accurate personal/project information unless explicitly asked to change them.
- Never invent experience, metrics, testimonials, or unverified claims.

## Verification Commands

- `npm run typecheck` — TypeScript check (`tsc --noEmit`)
- `npm run lint` — ESLint
- `npm run format:check` — Prettier check
- `npm test` — Vitest unit/component tests
- `npm run build` — Typecheck + Vite production build
- `npm run test:e2e` — Playwright E2E + axe-core accessibility tests (set `PLAYWRIGHT_CHANNEL=chrome` on Windows if bundled headless shell is absent)
