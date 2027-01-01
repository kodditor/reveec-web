# ADR 005 — Oxfmt instead of Prettier

## Status

Accepted

## Context

Scaffold used Prettier (+ Tailwind class sorting plugin). Oxc now ships **oxfmt**, Prettier-compatible with built-in Tailwind class sorting.

## Decision

Use **oxlint** for lint and **oxfmt** for format. Remove Prettier dependencies. Scripts: `pnpm format` → `oxfmt`, `pnpm format:check` → `oxfmt --check`.

## Consequences

CI format step uses oxfmt. `.oxfmtrc.json` enables `sortTailwindcss` against `src/styles.css`. `docs/shared/**` is ignored by the formatter so mirrored files stay byte-stable for drift checks.
