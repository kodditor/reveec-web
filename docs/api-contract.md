# API contract (DRAFT)

> **Status: draft.** This is what `reveec-web` expects from `kodditor/reveec-core`.  
> Reconcile with `reveec-core`’s `docs/api.md` as soon as that file exists. Until then, the SPA runs on mocks (`VITE_USE_MOCK`).

Base path: `/api` (same origin). JSON unless noted. Auth headers TBD (see [open-questions.md](./open-questions.md)).

## Types (canonical in `src/lib/api/schemas.ts`)

### StageName

`IntakeNormalizer` | `RuleResolver` | `EvidenceLinker` | `TariffShiftEngine` | `RvcEngine` | `AstEvaluator` | `ModifierEngine` | `VerdictSynthesizer` | `DossierAssembler`

### StageStatus

`PASS` | `FLAGGED` | `BLOCKED` | `SKIPPED`

### Flag

```ts
{
  code: string;
  severity: "BLOCKER" | "WARNING" | "INFO";
  stage: StageName;
  skuLineId?: string;
  message: string;
  citation?: string;
  remediation?: string;
}
```

### AuditNote

```ts
{
  stage: StageName;
  heading: string;
  citation: string;
  formula?: string;
  body: string;
  createdAt: string; // ISO-8601
}
```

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

## Endpoints

### `GET /api/workspace`

Returns broker workspace home.

```ts
{
  workspaceId: string;
  firmName: string;
  skus: Array<{
    id: string;
    clientId: string;
    clientName: string;
    skuCode: string;
    description: string;
    finishedHs: string;
    verdict: VerdictState;
    updatedAt: string;
    flagCount: number;
  }>;
}
```

### `GET /api/skus/:skuId`

Full SKU detail including BOM, documents, and ordered stage results.

```ts
{
  id: string;
  clientId: string;
  clientName: string;
  skuCode: string;
  description: string;
  finishedHs: string;
  ruleId: string | null;
  valuation: { tv: number; nc: number | null; currency: "USD" };
  verdict: VerdictState;
  passingBranchId: string | null;
  rvcTvActual: number | null;
  rvcTvPotential: number | null;
  updatedAt: string;
  bomLines: BomLine[];
  documents: DocumentSummary[];
  stages: StageResult[]; // preferably pipeline order
  isRerunning: boolean;
  rerunReason?: string | null;
}
```

`BomLine.treatedAs`: `ORIGINATING` | `NON_ORIGINATING` | `PENDING`

### `GET /api/skus/:skuId/dossier`

```ts
{
  skuId: string;
  version: string;
  generatedAt: string;
  verdict: VerdictState;
  certificationElements: Array<{ element: 1|2|…|9; label: string; value: string }>;
  downloadUrl: string;       // signed URL or same-origin path
  excelDownloadUrl?: string;
}
```

### `POST /api/uploads` (multipart)

Fields (draft): `clientName`, `skuCode`, `bom` (file), `documents` (PDF files).

Response: `{ jobId: string }` with HTTP `202` preferred.

### Future (document, do not block UI skeleton)

| Method  | Path                                 | Purpose                    |
| ------- | ------------------------------------ | -------------------------- |
| `PATCH` | `/api/skus/:skuId/bom/lines/:lineId` | Edit HS / price / qty      |
| `POST`  | `/api/skus/:skuId/documents`         | Attach supplier PDF        |
| `POST`  | `/api/skus/:skuId/attestations`      | Toggle process attestation |
| `GET`   | `/api/jobs/:jobId/events`            | SSE stage progress         |
| `GET`   | `/api/skus/:skuId/stages`            | Optional stages-only poll  |

## Error shape (proposed)

```ts
{ error: { code: string; message: string; details?: unknown } }
```

## Reconciliation checklist

- [ ] Confirm resource names (`workspace` vs `orgs` vs `brokers`)
- [ ] Confirm verdict enum naming vs backend `PASS|FAIL|BROKER_VERIFICATION_REQUIRED`
- [ ] Confirm whether stages are embedded in SKU GET or separate
- [ ] Confirm file upload & signed download strategy (R2)
- [ ] Confirm SSE vs WebSocket vs poll for reactive runs
- [ ] Align Zod schemas; consider sharing a package later
