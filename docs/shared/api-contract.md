# API contract (DRAFT — provisional in reveec-web)

> **Mirrored folder.** Canonical home will be `kodditor/reveec-core/docs/shared`.  
> This copy is provisional and will be overwritten by `pnpm docs:sync`.  
> Reconcile with core’s `docs/api.md` / shared contract as routes land. SPA defaults to mocks (`VITE_USE_MOCK`).

Base path: **`/api/v1`** (same origin). JSON unless noted. Auth: Clerk session cookie (same-origin).

## Types (also in `reveec-web` `src/lib/api/schemas.ts`)

### StageName

`IntakeNormalizer` | `RuleResolver` | `EvidenceLinker` | `TariffShiftEngine` | `RvcEngine` | `AstEvaluator` | `ModifierEngine` | `VerdictSynthesizer` | `DossierAssembler`

### StageStatus

`PASS` | `FLAGGED` | `BLOCKED` | `SKIPPED`

### StageResult

```ts
{
  skuId: string;
  stage: StageName;
  inputHash: string;
  status: StageStatus;
  data?: unknown;
  flags: Flag[];
  auditNotes: AuditNote[];
  durationMs: number;
  computedAt: string;
}
```

### VerdictState

`PASS` | `FAIL` | `BROKER_VERIFICATION_REQUIRED` | `RUNNING` | `NOT_STARTED`

## Endpoints (web expectations)

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/v1/workspace` | Broker workspace home + SKU list |
| `GET` | `/api/v1/skus/:skuId` | SKU detail (BOM, docs, stages, `activeRunId`) |
| `GET` | `/api/v1/skus/:skuId/dossier` | Dossier + § 182.12 elements |
| `POST` | `/api/v1/uploads` | Multipart BOM + PDFs → `{ jobId, runId }` (202) |
| `GET` | `/api/v1/runs/:runId/events` | **SSE** stage progress |

### SSE: `GET /api/v1/runs/:runId/events`

`EventSource` with credentials. Supports `Last-Event-ID` reconnect (and optional `lastEventId` query).

| Event | Data |
| --- | --- |
| `stage` | `{ runId, skuId, stageResult: StageResult }` |
| `run` | `{ runId, skuId, status: QUEUED\|RUNNING\|COMPLETED\|FAILED, verdict?, reason? }` |
| `heartbeat` | `{ ts: string }` |

No polling.

## Error shape (proposed)

```ts
{ error: { code: string; message: string; details?: unknown } }
```
