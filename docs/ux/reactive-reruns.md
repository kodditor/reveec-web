# Reactive re-runs in the UI

Backend stages are pure on hashed inputs. When an input changes, a queue event invalidates from a specific stage forward. The UI must make that visible.

## Presentation pattern

1. SKU verdict badge → **RUNNING** (or keep prior verdict with a “Refreshing…” chip — prefer explicit RUNNING for skeleton).
2. Banner on stage timeline: reason string (e.g. `bom_hs_updated`, `supplier cert verified`).
3. Per stage visual:
   - **Re-run** — pulse/amber while pending; then new `StageResult`
   - **Cached** — prior result remains; subtle “cached” label (future)
   - **Conditional** — may SKIP after upstream result (e.g. RVC skipped if pure shift now passes)
4. On completion, refresh BOM treatment columns, RVC figures, verdict, dossier link/version.

Live transport (SSE via Redis pub/sub or polling) is a core API concern; frontend should subscribe via a thin hook once `reveec-core` exposes it. Until then, mock `isRerunning` / `rerunReason` on `SkuDetail`.

## Trigger scenarios (from architecture)

### BOM HS code edited

- Invalidates from **IntakeNormalizer**
- OCR cached; RuleResolver may stay cached if finished HS unchanged; TariffShift + AST re-run; RVC conditional; dossier regenerates

### Supplier PDF uploaded

- Invalidates from **EvidenceLinker** (after OCR on new PDF)
- Can flip VNM → originating; RVC improves; flags clear; dossier appends cert

### Unit / finished price changed

- Invalidates from **RvcEngine** (Intake may re-validate bounds)
- Tariff shift cached; AST/modifiers/verdict/dossier update

### Process attestation toggled

- Invalidates from **AstEvaluator**
- Can upgrade BROKER VERIFICATION → PASS; dossier records sign-off metadata (when auth exists)

### GN 11 rule version bumped

- Invalidates from **RuleResolver** for affected HS scopes
- May regress previously passing SKUs — surface a regression callout

## Copy guidelines

- Prefer engine `flag.remediation` and `auditNotes` over invented prose.
- Name the human action (“Upload Midwest Harness cert”) not the queue event type alone.
