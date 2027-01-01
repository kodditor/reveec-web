# ADR 008 — Stage progress via SSE (`/api/v1/runs/:runId/events`)

## Status

Accepted

## Context

Reactive pipeline needs live stage updates. Polling was previously listed as an option.

## Decision

- Transport: **SSE** `EventSource` on `GET /api/v1/runs/:runId/events` with credentials.
- Event names: `stage` (StageResult payload), `run` (run status), `heartbeat`.
- Reconnect with **Last-Event-ID** (header + `lastEventId` query fallback).
- Hook: `useRunEvents` updates TanStack Query cache for `["sku", skuId]`.
- Mock: `MockRunEventSource` replays stages so the timeline animates in mock mode.
- **No polling** plan.

## Consequences

Reconcile with `reveec-core` when its `docs/shared` lands (core’s earlier draft mentioned `/skus/:id/events`; this ADR and web contract prefer **runs**-scoped events per product decision).
