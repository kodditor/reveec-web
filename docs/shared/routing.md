<!--
  CANONICAL: kodditor/reveec-core (docs/shared/)
  MIRRORED TO: kodditor/reveec-web (docs/shared/)
  Do not edit the web copy as source of truth — change core, then mirror.
-->

# Routing & deployment topology

**Do not deploy from agents unless the owner explicitly asks.**

## Hostnames

| Surface | Worker        | Route                      |
| ------- | ------------- | -------------------------- |
| Web app | `reveec-web`  | `reveec.kodditor.co/*`     |
| API     | `reveec-core` | `reveec.kodditor.co/api/*` |

Same origin → no CORS for cookie sessions. Nested `api.reveec.kodditor.co` would need an Advanced Certificate; we do **not** use it.

## DNS (zone `kodditor.co`)

One proxied record for the `reveec` hostname is enough for both Workers:

| Type     | Name     | Content | Proxy                  |
| -------- | -------- | ------- | ---------------------- |
| **AAAA** | `reveec` | `100::` | Proxied (orange cloud) |

(`A` `192.0.2.1` is an equivalent Cloudflare “discard” placeholder pattern; AAAA `100::` is the documented Workers custom-domain style placeholder.)

Optional staging:

| Type | Name             | Content | Proxy   |
| ---- | ---------------- | ------- | ------- |
| AAAA | `staging.reveec` | `100::` | Proxied |

## Route precedence

Cloudflare evaluates **more specific path routes** ahead of catch-alls:

1. `reveec.kodditor.co/api/*` → **reveec-core**
2. `reveec.kodditor.co/*` → **reveec-web**

Core’s Hono app is mounted under **`/api`** (`/api/health`, `/api/v1/...`) so the public path matches the route pattern without rewrite tricks.

## Wrangler environments (core)

- Default / local: `APP_ENV=development`, queues/buckets `*-dev`
- `env.staging`: route `staging.reveec.kodditor.co/api/*`
- `env.production`: route `reveec.kodditor.co/api/*`

See root `wrangler.jsonc` and core `docs/deployment.md`.
