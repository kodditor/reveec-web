# AGENTS.md — Reveec Web

You are working in **`kodditor/reveec-web`**, the React frontend for Reveec.

## Mandatory first steps

1. Read **`docs/README.md`** and the docs relevant to your task.
2. Before any UI work, read **[`DESIGN.md`](./DESIGN.md)**.
3. **Never edit `docs/shared/` in this repo.** Canonical shared docs live in **`kodditor/reveec-core/docs/shared`**. Change them there, then run `pnpm docs:sync`.
4. Prefer docs over inventing product behavior, API shapes, or legal copy.
5. When you change web-only behavior, update web docs/ADRs in the same change.

## Commands

```bash
pnpm install
pnpm dev
pnpm lint
pnpm format
pnpm typecheck
pnpm test
pnpm build
pnpm docs:sync
pnpm docs:sync:check
```

## Non-negotiables

- Do **not** deploy unless explicitly asked.
- Use `src/config.ts` for all env/feature flags.
- Auth is Clerk Organizations; do not invent another provider.
- Stage progress is SSE (`useRunEvents`) — no polling.
- Do not reimplement tariff-shift / RVC math in the browser.
