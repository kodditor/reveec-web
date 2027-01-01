<!--
  CANONICAL: kodditor/reveec-core (docs/shared/)
  MIRRORED TO: kodditor/reveec-web (docs/shared/)
  Do not edit the web copy as source of truth — change core, then mirror.
-->

# SSE event contract

## Endpoint

```
GET /api/v1/runs/:runId/events
Accept: text/event-stream
```

- Auth: **Clerk session cookie** (same origin). `Last-Event-ID` supported for replay.
- Backing store: **Durable Object** per `runId` (`QualificationRunDO`).
- Producer: Cloudflare Queue consumer posts after each stage / run status change.

## Event types

Wire format:

```
id: <monotonic string>
event: stage|run|heartbeat
data: <JSON>
```

### `stage`

`data` is a full **StageResult** (see [api.md](./api.md)).

### `run`

```ts
{
  id: string;
  type: "run";
  runId: string;
  at: string;
  data: {
    status: "QUEUED" | "RUNNING" | "COMPLETED" | "FAILED";
    verdict?: VerdictState;
    message?: string;
  };
}
```

### `heartbeat`

```ts
{
  id: string;
  type: "heartbeat";
  runId: string;
  at: string;
  data: {
    ts: string;
  }
}
```

## Client guidance

```ts
const es = new EventSource(`/api/v1/runs/${runId}/events`, { withCredentials: true });
es.addEventListener("stage", (e) => {
  /* JSON.parse(e.data) */
});
es.addEventListener("run", (e) => {
  /* terminal when COMPLETED|FAILED */
});
```

On reconnect, browsers send `Last-Event-ID`; the DO replays subsequent stored events.
