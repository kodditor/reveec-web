# ADR 009 — `docs/shared` mirror from reveec-core

## Status

Accepted

## Context

Product, domain, and API contract docs must stay aligned across web and core. Core is the canonical home.

## Decision

- `docs/shared/` in this repo is a **mirror** of `reveec-core/docs/shared`.
- `pnpm docs:sync` pulls from sibling checkout (`REVEEC_CORE_PATH`, `/agent/repos/reveec-core`, or `../reveec-core`) or GitHub API (`REVEEC_CORE_REF`, default `main`).
- `pnpm docs:sync:check` fails CI on drift when canonical exists.
- Missing token → skip with warning (exit 0). Missing remote folder → skip with warning.
- Agents must **not** edit `docs/shared` here; edit core and sync.
- Provisional web-only drafts were replaced by core’s canonical tree (folded from web PR #1 / core PR #1).

## Consequences

Repo secret `REVEEC_DOCS_TOKEN` (Contents:Read on `kodditor/reveec-core`) recommended for CI on private core. Once core PR #1 merges to `main`, CI drift check against `main` should pass without `REVEEC_CORE_REF`.
