<!--
  CANONICAL: kodditor/reveec-core (docs/shared/)
  MIRRORED TO: kodditor/reveec-web (docs/shared/)
  Do not edit the web copy as source of truth — change core, then mirror.
-->

# Product — Reveec

## What it is

**Reveec** (name derived from **RVC**, Regional Value Content) is a **USMCA / CUSMA origin-qualification service** for small and mid-size **US customs brokers** and their **importer clients**.

A broker uploads a client's **bill of materials (BOM)** plus supporting **supplier documents (PDFs)**. Reveec:

1. Resolves the **product-specific rule of origin** from **HTSUS General Note 11 (GN 11)**
2. Runs **tariff-shift** and **RVC** tests as separate engines
3. Applies **modifiers** (de minimis 10% per 19 CFR Part 182 Appendix A §11, accumulation, etc.)
4. Produces an **audit-ready qualification dossier**
5. Produces the **9 certification data elements** required by **19 CFR §182.12**
6. Supports **5-year recordkeeping** under **§182.15 / §182.21**

## Positioning guardrail

Reveec does **not** sign Certifications of Origin and does **not** sell legal advice. Every run emits one of three states:

| State                            | Meaning                                                                            |
| -------------------------------- | ---------------------------------------------------------------------------------- |
| **PASS**                         | Deterministic GN 11 satisfaction + valid supplier evidence                         |
| **FAIL**                         | Deterministic failure of shift (beyond de minimis) and RVC thresholds              |
| **BROKER VERIFICATION REQUIRED** | Ambiguity, special regime, missing HS, Criterion D, etc. — licensed broker decides |

The licensed customs broker reviews citations and signs.

## Customers

| Segment       | Role                      | Notes                                            |
| ------------- | ------------------------- | ------------------------------------------------ |
| **Primary**   | Customs broker workspaces | Multi-client BOM workflows, white-label dossiers |
| **Secondary** | Direct importers          | Per-product qualification                        |

## Offer & pricing

| Offer                  | Price                        | Notes                         |
| ---------------------- | ---------------------------- | ----------------------------- |
| Broker workspace       | **$399 / month**             | Primary plan                  |
| Direct importer        | **$499 / product**           | Secondary                     |
| First dossier          | **Free**, **24h turnaround** | Concierge / acquisition wedge |
| Consultant alternative | **$4,500–$8,500 / product**  | Competitive framing           |

Domain guide MVP pricing note also mentions a pilot band around **$299–$399/mo**; product pricing above is the owner’s current offer sheet for Reveec.

## Why now (Dec 2026 trade context)

From the USMCA 80/20 domain guide (verified Dec 2026 context):

1. **July 1, 2026** — US declined a 16-year extension at the Article 34.7 Joint Review → **annual joint reviews through July 1, 2036** (treaty remains in force; origin scrutiny elevated).
2. **July 24, 2026** — Section 122 tariffs expired; USTR imposed new **Section 301** tariffs (**10% or 12.5%**) on many partners alongside Section 232 / 338 pressure.
3. **December 25, 2026** — CBP updated interim USMCA implementing instructions, reinforcing documentary verification on SPI `S` claims.

Qualification became a recurring annual broker workflow, not a one-off spreadsheet chore.

## Hosting (near-term)

Serve under the owner’s **kodditor.co** domain on Cloudflare:

- Recommended: web app at **`reveec.kodditor.co`**, API at **`reveec.kodditor.co/api/*`** (same-origin).
- See [deployment.md](./deployment.md). Do not deploy from this scaffold until explicitly requested.

## Sibling frontend

Frontend lives in **`kodditor/reveec-web`** (Vite + React + TanStack Router): broker workspace, BOM editor, live stage status. API contract: [api.md](./api.md).
