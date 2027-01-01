# Reveec Web — documentation index

This `docs/` folder guides work on `kodditor/reveec-web`. **Shared product/domain/API docs** live under `docs/shared/` as a mirror of **`kodditor/reveec-core/docs/shared`** (canonical). Do not edit `docs/shared` here — change core and run `pnpm docs:sync`.

## Start here

| Doc                                                                              | Purpose                                                |
| -------------------------------------------------------------------------------- | ------------------------------------------------------ |
| [shared/product.md](./shared/product.md)                                         | What Reveec is (mirrored)                              |
| [shared/domain-primer.md](./shared/domain-primer.md)                             | USMCA primer + glossary (mirrored)                     |
| [shared/api-contract.md](./shared/api-contract.md)                               | Draft API expectations (mirrored; reconcile with core) |
| [ux/README.md](./ux/README.md)                                                   | Users, flows, screens, stage states, reactive re-runs  |
| [architecture.md](./architecture.md)                                             | Frontend stack, routing, config, Clerk, SSE            |
| [frontend-from-backend-architecture.md](./frontend-from-backend-architecture.md) | Backend pipeline implications for UI                   |
| [deployment.md](./deployment.md)                                                 | Workers routes + local `/api` proxy                    |
| [conventions.md](./conventions.md)                                               | Coding & docs conventions                              |
| [roadmap.md](./roadmap.md)                                                       | Phased plan                                            |
| [decisions/](./decisions/)                                                       | Web ADRs                                               |
| [open-questions.md](./open-questions.md)                                         | Unresolved questions                                   |
| [shared/README.md](./shared/README.md)                                           | Mirror rules + sync                                    |

## Working rule for agents

1. Read docs before coding; never hand-edit `docs/shared/`.
2. Update web-only docs in the same change as code.
3. Keep mock data labeled; use `src/config.ts` for env.
4. Do not invent legal citations — render engine notes/flags.
