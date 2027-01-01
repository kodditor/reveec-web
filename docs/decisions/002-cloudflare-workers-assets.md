# ADR 002 — Cloudflare Workers static assets (not Pages)

## Status

Accepted (scaffold)

## Context

Host the SPA at `reveec.kodditor.co` beside `reveec-core` on Workers. Cloudflare supports both Pages and Workers static assets for SPAs.

## Decision

Ship the Vite `dist/` output as **Workers static assets** (`wrangler.jsonc` `assets.directory` + SPA `not_found_handling`). Defer deploy until production wiring is ready.

## Consequences

- One platform with the API Worker; custom domain route splitting is straightforward.
- No Pages project required.
- Must document `/api` route ownership separately from this Worker.
