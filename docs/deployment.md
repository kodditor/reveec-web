# Deployment (web)

**Do not deploy from agent scaffolds unless the owner asks.**

## Single-domain routing

| Worker        | Route                      | Zone          |
| ------------- | -------------------------- | ------------- |
| `reveec-web`  | `reveec.kodditor.co/*`     | `kodditor.co` |
| `reveec-core` | `reveec.kodditor.co/api/*` | `kodditor.co` |

Cloudflare picks the **more specific** path route for `/api/*`, so the SPA Worker can safely bind `/*` with SPA fallback (`not_found_handling: single-page-application`).

Configured in `wrangler.jsonc`:

- Top-level / `env.production`: `reveec.kodditor.co/*`
- `env.staging`: `staging.reveec.kodditor.co/*` → Worker name `reveec-web-staging`

Same-origin keeps Clerk session cookies available to `/api/*` without CORS gymnastics.

## Local development

```bash
pnpm install
pnpm dev                 # Vite; proxies /api → VITE_API_PROXY_TARGET (default :8787)
# in reveec-core:
wrangler dev             # default port 8787
```

Copy `.env.example` → `.env` and set `VITE_CLERK_PUBLISHABLE_KEY` for real auth.

## Scripts (packaging only)

- `pnpm cf:preview` — build + `wrangler dev`
- `pnpm cf:deploy` — build + `wrangler deploy` (requires Cloudflare auth; not run in CI)

## Docs drift CI

`docs-sync` job uses optional secret `REVEEC_DOCS_TOKEN` to fetch `reveec-core`'s `docs/shared`. Absent token → warning skip. See [shared/README.md](./shared/README.md).
