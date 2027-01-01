# Product

## One-liner

**Reveec** (from **RVC** — Regional Value Content) is a USMCA / CUSMA origin-qualification service for small and mid-size US customs brokers and their importer clients.

## Problem

Claiming preferential duty under USMCA (`SPI S` / `S+` on CBP Form 7501) is a self-certified legal assertion. Brokers must collect BOMs and supplier certificates, apply HTSUS General Note 11 product-specific rules (tariff shift + RVC), and retain an audit-ready dossier for five years. Spreadsheets do not scale when supplier certs expire, HS codes change, or CBP issues Form 28 requests.

## Solution

A broker uploads a client's bill of materials (BOM) plus supplier documents (PDFs). The backend (`reveec-core`) resolves the rule of origin from HTSUS General Note 11, runs tariff-shift and RVC tests through a staged pipeline, and produces:

1. An **audit-ready qualification dossier** (PDF/Excel with stage audit notes and citations).
2. The **9 certification data elements** of **19 CFR § 182.12**.

Stages re-run **reactively** when the broker edits inputs (HS correction, new supplier PDF, price edit, attestation, GN 11 rule bump).

## Pipeline (backend; UI must surface results)

```
IntakeNormalizer
  → RuleResolver
  → EvidenceLinker
  → TariffShiftEngine
  → RvcEngine
  → AstEvaluator
  → ModifierEngine
  → VerdictSynthesizer
  → DossierAssembler
```

Each stage returns a `StageResult` with `status` (`PASS` | `FLAGGED` | `BLOCKED` | `SKIPPED`), `flags`, and `auditNotes`. See [ux/stage-states.md](./ux/stage-states.md) and [api-contract.md](./api-contract.md).

## Customers & pricing

| Segment         | Offer              | Price                                               |
| --------------- | ------------------ | --------------------------------------------------- |
| **Primary**     | Broker workspaces  | **$399 / mo**                                       |
| **Secondary**   | Direct importers   | **$499 / product**                                  |
| **Acquisition** | First dossier free | **24h turnaround** (owner hand-delivery in phase 1) |

## Positioning guardrails

- Deterministic legal math lives in the backend; the UI never invents citations or RVC numbers.
- Verdict model for brokers: **PASS** / **FAIL** / **BROKER VERIFICATION REQUIRED** (plus transient **RUNNING** / **NOT_STARTED** in the UI).
- Soft-flag philosophy: missing supplier certs should not hard-block the whole pipeline; components are conservatively treated as non-originating (VNM) so the broker sees current RVC **and** potential uplift.
- Licensed broker remains responsible for review and certification; Reveec is a qualification engine + dossier assistant, not a substitute for the broker's professional judgment.

## Hosting

- Web app: `https://reveec.kodditor.co` (this repo, Cloudflare).
- API: same origin `https://reveec.kodditor.co/api/*` (`reveec-core`).

## Out of scope for early product

- Full automotive LVC / steel-aluminum regimes and textile yarn-forward rules (flag for broker verification).
- Auth, billing, and multi-tenant polish (documented seams; built after paying pilot).
- Automated CBP filing.
