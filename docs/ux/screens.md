# Screens

Skeleton routes live under `src/routes/`. Auth is not enforced yet.

## Workspace home — `/`

**Purpose:** List client SKUs and qualification status for the broker firm.

**Shows:**

- Firm / workspace name
- Table: SKU code, description, client, finished HS, verdict badge, flag count, updated time
- Nav to Upload

**Empty / error:** Empty-state copy when no SKUs; error banner if API fails.

**Mock:** `mockWorkspace` in `src/lib/mock/data.ts`.

## SKU detail — `/skus/$skuId`

**Purpose:** Single qualification case file.

**Shows:**

- Client, SKU, description, finished HS, rule id
- Verdict badge; TV / NC; actual vs potential RVC when present
- Link to dossier
- **BOM table:** line, part, HS, origin claim, cert present, originating treatment, unit cost, notes
- **Documents:** BOM/certs with filename, kind, status, sha256, uploaded time
- **Pipeline stage timeline:** ordered `StageResult`s with status, flags (code, severity, message, remediation, citation), expandable audit notes, duration; re-run banner when `isRerunning`

**Future:** Inline HS/price editors, attestation checkboxes, document upload dropzone.

## Upload — `/upload`

**Purpose:** Start a new qualification job.

**Shows:**

- Client name, SKU code
- BOM file input; multi PDF input
- Submit → mock/live job acceptance message + link into sample/real SKU

## Dossier — `/skus/$skuId/dossier`

**Purpose:** View/download audit pack and § 182.12 elements.

**Shows:**

- Verdict, version, generated time
- Download PDF / Excel actions
- Ordered list of 9 certification data elements (label + value)

## Auth screens

**Not built.** Leave seam in `src/lib/auth/seam.ts`. Future: sign-in, invite, workspace switcher.
