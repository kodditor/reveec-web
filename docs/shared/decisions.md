<!--
  CANONICAL: kodditor/reveec-core (docs/shared/)
  MIRRORED TO: kodditor/reveec-web (docs/shared/)
  Do not edit the web copy as source of truth — change core, then mirror.
-->

# Shared decisions (index)

Full ADR text lives in **`reveec-core/docs/decisions/`**. Shared summary:

| ID  | Decision                                          |
| --- | ------------------------------------------------- |
| 001 | MongoDB Atlas + official driver on Workers        |
| 002 | ~~Upstash Redis~~ — **superseded by 007**         |
| 003 | ~~Biome~~ — **superseded by 008**                 |
| 004 | Same-origin `/api/*` on `reveec.kodditor.co`      |
| 005 | Stage pipeline + inputHash cache                  |
| 006 | Zod-typed Mongo repositories (no Mongoose)        |
| 007 | No Redis; SSE via Durable Object per run          |
| 008 | oxlint + oxfmt                                    |
| 009 | Clerk Organizations + magic link                  |
| 010 | Zod `loadConfig(env)` / default export            |
| 011 | `docs/shared/` canonical in core, mirrored to web |
