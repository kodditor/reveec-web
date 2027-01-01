# AGENTS.md — Reveec Web

You are working in **`kodditor/reveec-web`**, the React frontend for Reveec (USMCA / CUSMA origin qualification for customs brokers).

## Shared docs with core

Canonical shared contracts live in **`docs/shared/`**, sourced from **`kodditor/reveec-core`**.
Do not invent divergent API/auth/SSE/routing docs. If you must change shared content, update core first (or in the same change set) and keep paths identical for the drift checker.

## Mandatory first step

1. Read **`docs/README.md`** and the linked docs relevant to your task (`product.md`, `ux/`, `architecture.md`, `api-contract.md`, `conventions.md`).
2. Prefer those docs over inventing product behavior, API shapes, or legal copy.
3. When you change behavior, screens, or contracts, **update `docs/` in the same change**.

## Repo map

- App: `src/` (routes, components, Zod API schemas, mock data)
- Docs (source of truth): `docs/`
- Cursor rules: `.cursor/rules/`
- Sibling backend: `kodditor/reveec-core` (Hono on Cloudflare Workers) — reconcile API with its `docs/api.md` when available

## Commands

```bash
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Non-negotiables

- Do **not** deploy to Cloudflare unless explicitly asked.
- Do **not** invent auth/billing; use/extend documented seams.
- Keep mock data clearly labeled; default mock mode until core is wired.
- Do not reimplement tariff-shift / RVC math in the browser — render engine `StageResult`s.
- Legal citations in UI should come from engine audit notes/flags, not hallucinated text.
