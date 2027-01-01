# ADR 008 — Stage progress via SSE (`/api/v1/runs/:runId/events`)

## Status

Accepted

## Context

Reactive pipeline needs live stage updates. Polling was previously listed as an option.

## Decision

- Transport: **SSE** `EventSource` on `GET /api/v1/runs/:runId/events` with credentials.
- Event names / payloads follow **`docs/shared/sse.md`** (canonical in core):
  - `stage` → `data` is a full `StageResult`
  - `run` / `heartbeat` → envelopes with `data` object
- Reconnect with **Last-Event-ID** (header + `lastEventId` query fallback).
- Hook: `useRunEvents` updates TanStack Query cache for `["sku", skuId]`.
- Mock: `MockRunEventSource` replays stages so the timeline animates in mock mode.
- **No polling** plan.

## Consequences

Client code must stay aligned with `docs/shared/sse.md`. Drift is caught by the shared-docs CI check once core publishes that folder on `main`.
