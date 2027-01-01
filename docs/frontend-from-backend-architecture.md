# Backend architecture → frontend implications

Summarized from the “USMCA Qualification Engine: System Architecture” source. Full legal/engine detail lives in `reveec-core`; this captures what the **UI must show**.

## What the UI is responsible for

| Backend concept         | Frontend surface                                                 |
| ----------------------- | ---------------------------------------------------------------- |
| 8–9 stage pipeline      | Ordered stage timeline on SKU detail                             |
| `StageResult`           | Status badge, flags list, expandable audit notes, duration       |
| Soft-flag VNM downgrade | BOM “treated as” column + missing-cert flags + potential RVC     |
| Reactive invalidation   | RUNNING state, re-run banner, eventual refresh of stages/dossier |
| DossierAssembler output | Dossier page: PDF/Excel download + 9 § 182.12 elements           |
| 3-state verdict         | PASS / FAIL / BROKER_VERIFICATION_REQUIRED (+ RUNNING)           |
| Async queue accept      | Upload returns `jobId`; progress via future SSE                  |

## Stages to render (labels)

1. IntakeNormalizer
2. RuleResolver
3. EvidenceLinker
4. TariffShiftEngine
5. RvcEngine (may SKIP if pure shift passed)
6. AstEvaluator
7. ModifierEngine (may SKIP if AST already passed)
8. VerdictSynthesizer
9. DossierAssembler

## Hard vs soft failures

- **Hard block:** invalid finished HS, malformed BOM, non-positive prices → `BLOCKED`; stop trustworthy verdict.
- **Soft flag:** missing/expired supplier cert → continue; treat line as VNM; show uplift.

## Data the detail page needs

From architecture Mongo sketches: SKU identity, finished HS, valuation TV/NC, BOM lines (HS, origin claim, costs, supplier, cert hash), per-stage cached results, supplier cert metadata, attestations, verdict fields including potential RVC.
