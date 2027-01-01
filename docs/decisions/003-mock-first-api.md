# ADR 003 — Mock-first API client

## Status

Accepted (scaffold)

## Context

`reveec-core` is a sibling empty/new repo; no stable `docs/api.md` yet. The web scaffold must still build, demo, and guide UX work.

## Decision

- Default `VITE_USE_MOCK` to mock fixtures.
- Keep a single client module that switches mock vs `fetch('/api/...')`.
- Treat `docs/api-contract.md` + Zod schemas as the draft expectation to reconcile with core.

## Consequences

- UI development unblocked.
- Risk of drift vs core — mitigate via reconciliation checklist in the API contract doc.
- Mock banner keeps demos honest.
