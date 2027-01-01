# Deployment

## Choice: Cloudflare Workers static assets (not Pages)

This SPA builds to `dist/` and is served by a Worker configured with:

```jsonc
{
  "name": "reveec-web",
  "compatibility_date": "2027-01-01",
  "assets": {
    "directory": "./dist",
    "not_found_handling": "single-page-application",
  },
}
```

**Why Workers assets instead of Pages:** production already centers on Workers (`reveec-core` on Hono). Static assets on Workers keep one platform, simpler custom-domain routing next to `/api/*`, and matches current Cloudflare direction for SPAs. Pages remains viable but would split hosting models.

**Do not deploy from this scaffold until the owner is ready.** Scripts exist for local packaging only:

- `pnpm cf:preview` — build + `wrangler dev` serving assets
- `pnpm cf:deploy` — build + `wrangler deploy` (requires Cloudflare auth; not run in CI yet)

## Production topology (target)

```
https://reveec.kodditor.co/          → reveec-web assets (this Worker)
https://reveec.kodditor.co/api/*     → reveec-core Worker
```

Options to implement later (pick one in an ADR when wiring prod):

1. **Two Workers + route rules** on the same zone (`/api*` → core, default → web).
2. **Service binding / dispatcher Worker** that serves assets and forwards `/api` to core.
3. Core Worker mounts assets (less isolation; probably avoid).

## Local development

```bash
pnpm install
pnpm dev                 # Vite on :5173, proxies /api → :8787
# in reveec-core:
pnpm wrangler dev        # or project-equivalent, port 8787
```

Set `VITE_USE_MOCK=false` in `.env` only when core responds with the draft contract.

## CI

GitHub Actions runs `lint`, `typecheck`, `test`, and `build` on PRs and `main`. Deploy job is intentionally omitted.
