# Reveec Web — documentation index

This `docs/` folder guides work on `kodditor/reveec-web`. **Shared contracts** live under `docs/shared/` as a mirror of **`kodditor/reveec-core/docs/shared`** (canonical). Do not edit `docs/shared` here — change core and run `pnpm docs:sync`.

## Start here

| Doc                                                                              | Purpose                                                  |
| -------------------------------------------------------------------------------- | -------------------------------------------------------- |
| [shared/product.md](./shared/product.md)                                         | What Reveec is (mirrored)                                |
| [shared/domain-primer.md](./shared/domain-primer.md)                             | USMCA primer (mirrored)                                  |
| [shared/glossary.md](./shared/glossary.md)                                       | Shared terms (mirrored)                                  |
| [shared/api.md](./shared/api.md)                                                 | HTTP API contract (mirrored)                             |
| [shared/auth.md](./shared/auth.md)                                               | Clerk Organizations (mirrored)                           |
| [shared/sse.md](./shared/sse.md)                                                 | SSE run events (mirrored)                                |
| [shared/routing.md](./shared/routing.md)                                         | DNS / Worker routes (mirrored)                           |
| [api-contract.md](./api-contract.md)                                             | Pointer to `shared/api.md`                               |
| [../DESIGN.md](../DESIGN.md)                                                     | Design tokens, voice, components — read before UI work   |
| [ux/README.md](./ux/README.md)                                                   | Users, flows, screens, stage states, re-runs             |
| [marketing/landing-copy.md](./marketing/landing-copy.md)                         | Public landing copy (mirror of `src/content/landing.ts`) |
| [architecture.md](./architecture.md)                                             | Frontend stack, routing, config, Clerk, SSE              |
| [onboarding.md](./onboarding.md)                                                 | `/get-started` flow + Clerk Dashboard settings           |
| [frontend-from-backend-architecture.md](./frontend-from-backend-architecture.md) | Backend pipeline implications for UI                     |
| [deployment.md](./deployment.md)                                                 | Workers routes + local `/api` proxy                      |
| [conventions.md](./conventions.md)                                               | Web coding & docs conventions                            |
| [roadmap.md](./roadmap.md)                                                       | Phased plan                                              |
| [decisions/](./decisions/)                                                       | Web ADRs                                                 |
| [open-questions.md](./open-questions.md)                                         | Unresolved questions                                     |
| [shared/README.md](./shared/README.md)                                           | Mirror rules                                             |

## Working rule for agents

1. Read docs before coding; never hand-edit `docs/shared/`.
2. Update web-only docs in the same change as code.
3. Keep mock data labeled; use `src/config.ts` for env.
4. Do not invent legal citations — render engine notes/flags.
