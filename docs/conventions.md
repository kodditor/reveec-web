# Conventions

## Docs first

- Read `docs/` before implementing features.
- Update docs in the same PR when UX, API expectations, or architecture change.
- Prefer linking to existing docs over duplicating long explanations in code comments.

## TypeScript / React

- Strict TypeScript; no `any` unless isolated and justified.
- Validate external data with Zod at the API boundary.
- Prefer TanStack Query for server state; avoid premature global stores.
- Keep components presentational when possible; data loading in route components is fine for now.

## Mock data

- All fixtures live under `src/lib/mock/` and must be labeled **mock** in UI (`MockBanner`) and comments.
- Default to mock mode so the app runs without `reveec-core`.
- Do not silently mix mock and live data in one view.

## Styling

- Tailwind utility classes; shared tokens in `src/styles.css` `@theme`.
- Calm, tool-like UI (deep teal header, warm paper background, gold accent). Avoid generic purple AI aesthetics.
- No card explosion: use borders/spacing for tables and stage lists.

## Git / PR

- `pnpm` only; commit `pnpm-lock.yaml`.
- Before merge: `pnpm lint && pnpm typecheck && pnpm test && pnpm build`.
- Do not commit secrets, `.env`, or `.wrangler/`.
- Generated `src/routeTree.gen.ts` **is** committed so CI/typecheck work without a prior Vite generate step.

## Auth seam

- Do not invent an auth provider. Extend `src/lib/auth/seam.ts` and document the decision when chosen.
