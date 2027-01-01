# reveec-web

Frontend for **Reveec** — USMCA / CUSMA origin qualification for customs brokers.

Production: `https://reveec.kodditor.co` (this Worker) with API same-origin at `/api/*` (`reveec-core`).

## Docs

- Index: [`docs/README.md`](./docs/README.md)
- Agents: [`AGENTS.md`](./AGENTS.md)
- Shared (mirrored from core): [`docs/shared/`](./docs/shared/) — **do not edit; sync with `pnpm docs:sync`**

## Develop

```bash
pnpm install
cp .env.example .env   # add VITE_CLERK_PUBLISHABLE_KEY for real auth
pnpm dev
```

Mock API + auth bypass are on by default when no Clerk key is set.

## Verify

```bash
pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm format:check
pnpm docs:sync:check
```

## Owner setup

1. **Clerk** — app with Organizations (membership required) + email magic-link; set `VITE_CLERK_PUBLISHABLE_KEY`.
2. **GitHub secret `REVEEC_DOCS_TOKEN`** — fine-grained PAT with Contents:Read on `kodditor/reveec-core` for CI docs drift checks.
3. Cloudflare routes for `reveec.kodditor.co/*` (web) and `/api/*` (core) — configured in Wrangler; deploy only when ready.
