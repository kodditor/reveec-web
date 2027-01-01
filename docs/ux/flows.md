# Key flows

## 1. Workspace scan

1. Broker opens workspace home.
2. Sees client SKUs with verdict, flag count, finished HS, last updated.
3. Filters/search (future); v1 skeleton is a simple table.
4. Clicks a SKU → detail.

## 2. New qualification intake

1. Broker opens **Upload**.
2. Enters client + SKU metadata; attaches BOM (CSV/XLSX) and supplier PDFs.
3. API accepts (`202` + `jobId`); UI shows accepted state.
4. Broker lands on SKU detail; stages populate as pipeline progresses (SSE/poll later).
5. On completion, verdict + dossier become available.

## 3. Remediate a soft-fail

1. Detail view shows `BROKER_VERIFICATION_REQUIRED` or `FAIL` with flags.
2. EvidenceLinker / RvcEngine flags name the missing cert and potential RVC uplift.
3. Broker uploads supplier PDF (or toggles attestation).
4. Reactive re-run from the invalidated stage; timeline shows re-running stages.
5. Verdict upgrades (e.g. FAIL → PASS) and dossier regenerates.

## 4. Correct an input

Examples: edit component HS, edit TV/NC or unit price, sign process attestation.

1. Broker edits field on SKU detail (edit UI mostly future; document the behavior now).
2. Backend emits `SKU_REVALIDATE` from the appropriate stage.
3. UI marks SKU `RUNNING`, highlights dirty stages, then refreshes `StageResult`s.

## 5. Export dossier

1. From SKU detail → **View dossier**.
2. Review 9 certification elements + download PDF/Excel.
3. Broker stores copy per 5-year recordkeeping practice (product may later archive immutably).
