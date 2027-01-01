# ADR 004 — Single domain routes (`reveec.kodditor.co`)

## Status

Accepted

## Context

Web and API must share an origin for Clerk session cookies and simple client fetches. Cloudflare Advanced Certificates complicate `api.reveec.*` subdomains.

## Decision

- **`reveec-web` Worker** serves `reveec.kodditor.co/*` (zone `kodditor.co`) with SPA `not_found_handling`.
- **`reveec-core` Worker** owns the more specific route `reveec.kodditor.co/api/*` (more specific route wins).
- Configure routes per Wrangler environment (`production`, `staging` → `staging.reveec.kodditor.co/*`).
- Local Vite keeps proxy `/api` → `127.0.0.1:8787`.
- Do not deploy from this change set.

## Consequences

Documented in `docs/deployment.md`. Staging hostname must exist in DNS when used.
