# ADR 001 — Frontend stack

## Status

Accepted (scaffold)

## Context

Need a maintainable SPA for broker workspaces that talks to a Hono Worker API, with strong TypeScript types and file-based routing. Product docs already named React + Vite + TanStack Router.

## Decision

Use **React 19 + Vite + TanStack Router (file routes) + TanStack Query + Zod + Tailwind v4 + Vitest + pnpm**. Lint with **oxlint**; format with **Prettier**.

## Consequences

- Aligns with backend TypeScript world and stated architecture canvas.
- File routes generate `routeTree.gen.ts` (committed).
- Zod schemas in-app are the temporary contract source; may extract a shared package later.
