<!--
  CANONICAL: kodditor/reveec-core (docs/shared/)
  MIRRORED TO: kodditor/reveec-web (docs/shared/)
  Do not edit the web copy as source of truth — change core, then mirror.
-->

# Domain primer (shared)

USMCA preference is a **self-certified** claim at entry (SPI `S` / `S+` on CBP Form 7501), not a pre-issued government certificate. The importer must hold a Certification of Origin (**19 CFR §182.12**) and keep records for **5 years** (§182.15 / §182.21).

## Criteria A–D (engine focus = B)

| Criterion | Meaning                   | UI/engine note                                  |
| --------- | ------------------------- | ----------------------------------------------- |
| A         | Wholly obtained           | Rare for manufactured BOMs                      |
| **B**     | PSRO via GN 11(o)         | Tariff shift ± RVC ± de minimis — **core path** |
| C         | All materials originating | Needs valid certs on every line                 |
| D         | Same-heading exception    | **BROKER_VERIFICATION_REQUIRED** in MVP         |

## Stage vs verdict (do not conflate)

| Concept          | Values                                                                           | Where                                        |
| ---------------- | -------------------------------------------------------------------------------- | -------------------------------------------- |
| **StageStatus**  | `PASS` \| `FLAGGED` \| `BLOCKED` \| `SKIPPED`                                    | Each engine `StageResult`                    |
| **VerdictState** | `PASS` \| `FAIL` \| `BROKER_VERIFICATION_REQUIRED` \| `RUNNING` \| `NOT_STARTED` | SKU / run final determination (+ UI listing) |

`FAIL` and `BROKER_VERIFICATION_REQUIRED` are **verdict** states from VerdictSynthesizer (or listing placeholders), **not** StageResult statuses.

## Pipeline (order)

IntakeNormalizer → RuleResolver → EvidenceLinker → TariffShiftEngine → RvcEngine → AstEvaluator → ModifierEngine → VerdictSynthesizer → DossierAssembler

Tariff shift and RVC are **separate** engines. Soft-flag missing supplier certs (VNM); hard-block only fatal inputs (e.g. invalid finished HS).

## MVP chapter scope

Build Ch. **84 & 85** first. Flag Automotive / Textile as special regimes / broker verification. Deep legal detail: `docs/domain/` in core (not mirrored).
