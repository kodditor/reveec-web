# ADR 007 — Typed `src/config.ts`

## Status

Accepted

## Context

Env access was scattered (`import.meta.env.VITE_USE_MOCK`, etc.).

## Decision

Default-export a Zod-validated structured config from `src/config.ts` grouped as `app`, `api`, `clerk`, `features`, plus non-env `format` (e.g. `format.date` for dayjs display tokens). Fail fast with path-scoped error messages. All runtime feature flags and API base paths read from this module.

## Consequences

`.env.example` documents every key. Vitest/CI can run with defaults (mock + auth bypass when Clerk key absent).
