# AGENTS.md — FormCraft

## Architecture

- `/web`: Next.js App Router frontend (TypeScript, Tailwind CSS v4, shadcn/ui-style primitives, Lucide icons, Motion).
- `/api`: Reserved for future REST/GraphQL backend service (auth, forms CRUD, submissions, billing). No implementation in Phase 1.
- `/analysis`: Reserved for future analytics & AI insights service (response trends, drop-off analysis, summaries). No implementation in Phase 1.
- Phase 1 uses client-side demo data only, clearly labeled as `Demo`.

## Design Rules

- **Dark theme**: Background `#08090B`, primary foreground `#FFFFFF`, accent `#FF6B2C`, subtle neutral borders (`rgba(255,255,255,0.1)`).
- **Light theme**: Background `#FFFFFF`, primary foreground `#0B1F42`, subtle blue accents (`#1E40AF` / `#3B82F6` / `#EFF6FF`), crisp light borders.
- **Theme persistence**: Saved in `localStorage` (`formcraft-theme`) with no flash via an inline head script; toggle accessible across landing, auth, and dashboard.
- **Typography**: Clean geometric sans (`Geist` / `Inter` via `next/font/google`) with tight display tracking and generous line height for body copy.
- **Motion**: Restrained, purposeful entrance and hover animations via `motion/react` (respect reduced motion where possible).
- **Accessibility**: Semantic HTML, keyboard-focusable controls, clear focus rings, ARIA labels on icon buttons, responsive mobile layouts.
- **Reuse**: Keep UI primitives in `web/src/components/ui/` and shared pieces (`Logo`, `ThemeToggle`, `Navbar`, `Footer`) in `web/src/components/`.

## API Conventions (Future Phases)

- Base path: `/api/v1`
- Resources: `/auth/*`, `/forms`, `/forms/:id`, `/forms/:id/submissions`, `/analytics/*`
- Auth: Bearer tokens or HTTP-only secure cookies; never commit secrets.
- Responses: Consistent JSON envelope `{ data, meta, error }`.
- Errors: Standard HTTP status codes with machine-readable `code` and human-readable `message`.

## Phase-by-Phase Working Rules

1. Implement only the requested phase; do not prematurely build backend or unrequested features.
2. Inspect only relevant files and reuse existing components before creating new ones.
3. Label all mock/static data clearly as demo data.
4. Do not run Git commands or deploy unless explicitly requested.
5. Always run frontend `npm run lint` and `npm run build` in `/web` and fix all errors before finishing.
6. Update `PROJECT_STATUS.md` at the end of each phase with completed work, tests run, remaining work, and next phase.
