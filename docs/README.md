# Reveec Web — documentation index

This `docs/` folder is the **source of truth** for building and extending `kodditor/reveec-web`, the broker-facing frontend for Reveec (USMCA / CUSMA origin qualification).

Any Cursor agent (or human) working in this repo should **read this folder first**, implement against it, and **update it** when product, UX, API, or architecture decisions change.

## Start here

| Doc                                                                              | Purpose                                               |
| -------------------------------------------------------------------------------- | ----------------------------------------------------- |
| [product.md](./product.md)                                                       | What Reveec is, who pays, pricing, hosting            |
| [domain-primer.md](./domain-primer.md)                                           | Short USMCA primer + glossary for UI copy             |
| [ux/README.md](./ux/README.md)                                                   | Users, flows, screens, stage states, reactive re-runs |
| [architecture.md](./architecture.md)                                             | Frontend stack, routing, data fetching, folders       |
| [frontend-from-backend-architecture.md](./frontend-from-backend-architecture.md) | Backend pipeline implications for UI                  |
| [api-contract.md](./api-contract.md)                                             | **Draft** endpoints/types expected from `reveec-core` |
| [deployment.md](./deployment.md)                                                 | Cloudflare Workers static assets + local `/api` proxy |
| [conventions.md](./conventions.md)                                               | Coding, docs, mock-data, and PR conventions           |
| [roadmap.md](./roadmap.md)                                                       | Phased plan (backend-first, then broker UI)           |
| [decisions/](./decisions/)                                                       | ADR-style decisions                                   |
| [open-questions.md](./open-questions.md)                                         | Unresolved product/tech questions                     |

## Sibling systems

- **Backend:** `kodditor/reveec-core` — Hono on Cloudflare Workers, qualification pipeline, dossier generation.
- **This repo:** React SPA for broker workspaces. Same production origin: `https://reveec.kodditor.co` with API under `/api/*`.

## Working rule for agents

1. Read `docs/` (at least product, UX, architecture, api-contract) before coding.
2. Prefer updating docs in the same change as code when behavior or contracts shift.
3. Keep mock data clearly labeled until the core API is reconciled.
4. Do not invent auth, billing, or legal certainty—track unknowns in `open-questions.md`.
