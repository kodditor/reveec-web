# Domain primer (USMCA / CUSMA)

Short reference for frontend copy and UI states. Not legal advice. Source material: internal USMCA 80/20 guide + architecture canvas; reconcile citations with current HTSUS / 19 CFR when building production text.

## What a preference claim is

A USMCA claim is a **self-certified** assertion at import entry. The broker files **CBP Form 7501** with Special Program Indicator **`S`** (or **`S+`**) on the HTSUS line. Preferential treatment (typically **0%** duty vs MFN, and mitigation of stacked tariffs) requires:

- A valid written **Certification of Origin** in hand at entry (**19 CFR § 182.12**).
- Ability to prove origin math if CBP audits later (**Form 28** / verification under Part 182 Subpart G).

Importers keep records for **5 years** from import (**§ 182.15**); exporters/producers from certification date (**§ 182.21**).

## Origin criteria (Article 4.2 / GN 11(b))

| Criterion | Meaning                                                                            | UI implication                                               |
| --------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| **A**     | Wholly obtained / produced in US/MX/CA                                             | Rare for manufactured BOMs                                   |
| **B**     | Produced with non-originating materials but satisfies product-specific rule (PSRO) | **Core path** (~80%+ of SMB BOMs)                            |
| **C**     | Produced exclusively from originating materials                                    | Pass only if every BOM line has a valid supplier declaration |
| **D**     | Unassembled / same-heading exception                                               | Flag **broker verification** in v1                           |

## Tariff shift

Tests whether **non-originating** materials changed HS classification enough during US/MX/CA production.

- **CC** — change of chapter (2-digit)
- **CTH** — change of heading (4-digit) — common in Ch. 84/85
- **CTSH** — change of subheading (6-digit)
- **Exceptions** (“except from…”) can block simple assembly paths and force an RVC path

**Originating** materials (valid supplier cert) are ignored by the shift test.

## Regional Value Content (RVC)

When the PSRO requires RVC (standalone or fallback):

\[
RVC_{TV} = \frac{TV - VNM}{TV} \times 100
\qquad
RVC_{NC} = \frac{NC - VNM}{NC} \times 100
\]

Thresholds come from the specific GN 11(o) rule (e.g. heading 8537 often **50% TV / 40% NC**)—never hardcode a universal bar in UI copy without the rule id.

**#1 gotcha:** US/MX/CA parts **without** a valid USMCA supplier declaration must be treated as **non-originating** and counted in **VNM**.

## Useful modifiers (MVP awareness)

| Modifier             | UI note                                                                                    |
| -------------------- | ------------------------------------------------------------------------------------------ |
| **De minimis (10%)** | Non-shifting materials ≤10% of TV may be ignored for shift; still can count in VNM for RVC |
| **Roll-up**          | Qualifying intermediate good counts 100% originating downstream                            |
| **Accumulation**     | US+MX+CA treated as one territory                                                          |
| **Fungible goods**   | Inventory method election; record method in dossier                                        |
| **Packaging / sets** | Special cases; sets often → broker verification in v1                                      |

## MVP chapter scope (backend)

Prefer Chapters **84** (machinery) and **85** (electrical). Explicitly **exclude** full automotive and textile regimes from automated certainty—route to broker verification.

## Worked example (UI mock)

Industrial Motor Drive Control Panel, HS **8537.10.91**, rule **GN 11(o)/85.89**:

- Path A (pure CTH) fails because of **8538.90** PCA/moulded exceptions above de minimis.
- Path B needs RVC ≥ 50% TV or 40% NC.
- Missing US supplier cert on a wire harness can push TV RVC from ~55.5% down to ~47% → FAIL, with clear remediation.

The UI should show **current** vs **potential** RVC when soft-flags exist.

## Glossary

| Term                        | Definition                                                         |
| --------------------------- | ------------------------------------------------------------------ |
| **USMCA / CUSMA**           | United States–Mexico–Canada Agreement (Canada: CUSMA)              |
| **RVC**                     | Regional Value Content                                             |
| **TV**                      | Transaction Value method                                           |
| **NC**                      | Net Cost method                                                    |
| **VNM**                     | Value of Non-originating Materials                                 |
| **VOM**                     | Value of Originating Materials                                     |
| **BOM**                     | Bill of materials                                                  |
| **PSRO**                    | Product-Specific Rule of Origin                                    |
| **GN 11**                   | HTSUS General Note 11 (US implementation of USMCA origin rules)    |
| **HTSUS**                   | Harmonized Tariff Schedule of the United States                    |
| **HS / HTS**                | Harmonized System classification codes                             |
| **SPI S / S+**              | Special Program Indicator claiming USMCA preference on Form 7501   |
| **Certification of Origin** | Written cert with 9 data elements under 19 CFR § 182.12            |
| **Form 28**                 | CBP Request for Information / verification trigger                 |
| **Tariff shift**            | Required change in HS classification for non-originating inputs    |
| **De minimis**              | Tolerance (generally 10%) for non-shifting materials               |
| **Blanket period**          | Validity window on a supplier / certification (often ≤ 12 months)  |
| **StageResult**             | Per-pipeline-stage structured outcome (status, flags, audit notes) |
| **Dossier**                 | Audit-ready pack assembling citations, math, and cert elements     |
