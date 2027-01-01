<!--
  CANONICAL: kodditor/reveec-core (docs/shared/)
  MIRRORED TO: kodditor/reveec-web (docs/shared/)
  Do not edit the web copy as source of truth — change core, then mirror.
-->

# Shared docs (core ↔ web)

This folder is the **canonical shared contract** between `reveec-core` and `reveec-web`.  
**Source of truth: `kodditor/reveec-core`.** Mirror every change into `kodditor/reveec-web` in the same change set. Path must stay `docs/shared/` for the web sync/CI drift check.

| File                                   | Purpose                                   |
| -------------------------------------- | ----------------------------------------- |
| [product.md](./product.md)             | What Reveec is, customers, pricing        |
| [domain-primer.md](./domain-primer.md) | USMCA primer for engineers/UI             |
| [glossary.md](./glossary.md)           | Shared terms                              |
| [api.md](./api.md)                     | HTTP API contract                         |
| [auth.md](./auth.md)                   | Clerk Organizations + magic link          |
| [sse.md](./sse.md)                     | SSE event contract for qualification runs |
| [routing.md](./routing.md)             | DNS, Worker routes, precedence            |
| [conventions.md](./conventions.md)     | Cross-repo conventions                    |
| [decisions.md](./decisions.md)         | Shared decision index                     |
