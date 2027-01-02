<!--
  CANONICAL: kodditor/reveec-core (docs/shared/)
  MIRRORED TO: kodditor/reveec-web (docs/shared/)
  Do not edit the web copy as source of truth — change core, then mirror.
-->

# API contract (shared)

Base path: **`/api`** on `https://reveec.kodditor.co` (same origin as the SPA). JSON unless noted.

Core’s contract wins on conflicts with any older `reveec-web` draft. Sensible web draft ideas adopted: workspace/SKU shapes, `VerdictState` including `RUNNING` / `NOT_STARTED`, BOM `treatedAs`, dossier payload sketch.

## Auth

Clerk session (cookie on same origin; `Authorization: Bearer` also accepted). Workspace routes require an **active organization**. See [auth.md](./auth.md).

## Error shape

```ts
{ error: { code: string; message: string; details?: unknown } }
```

## Types

### StageName

`IntakeNormalizer` | `RuleResolver` | `EvidenceLinker` | `TariffShiftEngine` | `RvcEngine` | `AstEvaluator` | `ModifierEngine` | `VerdictSynthesizer` | `DossierAssembler`

### StageStatus (per StageResult)

`PASS` | `FLAGGED` | `BLOCKED` | `SKIPPED`

### VerdictState (SKU / run)

`PASS` | `FAIL` | `BROKER_VERIFICATION_REQUIRED` | `RUNNING` | `NOT_STARTED`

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
  computedAt: string; // ISO-8601
}
```

## Endpoints

| Method | Path                                    | Auth       | Status  | Notes                                      |
| ------ | --------------------------------------- | ---------- | ------- | ------------------------------------------ |
| GET    | `/api/health`                           | no         | live    | Liveness                                   |
| GET    | `/api/v1`                               | no         | live    | Catalog                                    |
| GET    | `/api/v1/health`                        | no         | live    |                                            |
| GET    | `/api/v1/me`                            | org        | live    | User + active org + workspace (onboarding) |
| GET    | `/api/v1/pipeline/stages`               | no         | live    |                                            |
| GET    | `/api/v1/pipeline/invalidation`         | no         | live    |                                            |
| GET    | `/api/v1/workspace`                     | org        | stub    | Broker home + SKU list                     |
| GET    | `/api/v1/skus/:skuId`                   | org        | stub    | Detail + stages                            |
| POST   | `/api/v1/skus/:skuId/revalidate`        | org        | stub    | `202` + `{ runId }`                        |
| GET    | `/api/v1/runs/:runId/events`            | org cookie | live    | SSE — see [sse.md](./sse.md)               |
| POST   | `/api/v1/webhooks/clerk`                | Svix       | live    | User/org/membership → Mongo                |
| GET    | `/api/v1/skus/:skuId/dossier`           | org        | planned |                                            |
| POST   | `/api/v1/uploads`                       | org        | planned | multipart BOM + PDFs                       |
| PATCH  | `/api/v1/skus/:skuId/bom/lines/:lineId` | org        | planned |                                            |

### `GET /api/v1/me`

Requires signed-in user + active Clerk organization. Lazy-provisions workspace/user if webhooks are delayed.

```ts
{
  user: {
    id: string;
    email: string | null;
    firstName: string | null;
    lastName: string | null;
    imageUrl: string | null;
  }
  organization: {
    id: string;
    name: string;
    role: string | null;
  }
  workspace: {
    id: string;
    clerkOrgId: string;
    firmName: string;
    planTier: string;
    createdAt: string;
    updatedAt: string;
  }
}
```

### `POST /api/v1/skus/:skuId/revalidate`

```json
{ "reason": "bom_hs_updated", "fromStage": "IntakeNormalizer" }
```

Response `202`: `{ "accepted": true, "runId": "...", "job": { ... } }`  
Client should open SSE on `/api/v1/runs/:runId/events`.

### Workspace / SKU shapes (target)

Align with web expectations:

- `GET /api/v1/workspace` → `{ workspaceId, firmName, skus: [...] }`
- `GET /api/v1/skus/:skuId` → valuation, verdict, bomLines (`treatedAs`), documents, `stages: StageResult[]`, `isRerunning`
