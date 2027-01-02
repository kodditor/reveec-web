# Conventions

## Docs

- Shared docs: only via `pnpm docs:sync` from `reveec-core`.
- Web-only docs: update in the same PR as code.
- ADRs under `docs/decisions/` for durable choices.

## TypeScript / React

- Strict TS; Zod at API/SSE boundaries.
- UI follows root `DESIGN.md` and `src/components/ui`.
- Env only through `src/config.ts`.
- Dates: use `formatDate` from `src/lib/date.ts` (dayjs). Default pattern is `config.format.date` (`D MMM, YYYY` → `1 Feb, 2026`). Do not use `toLocaleDateString` / `Intl.DateTimeFormat` for display dates.
- TanStack Query for server state; SSE updates the cache (no poll loops).

## Tooling

```bash
pnpm lint           # oxlint
pnpm format         # oxfmt
pnpm format:check   # oxfmt --check
pnpm typecheck
pnpm test
pnpm build
pnpm docs:sync
pnpm docs:sync:check
```

## Auth

- Do not reintroduce a custom auth provider.
- Keep auth-bypass limited to local/CI; never enable in production builds.

## Git

- pnpm lockfile committed.
- Do not commit `.env`, `.wrangler/`, or secrets.
