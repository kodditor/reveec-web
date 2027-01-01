# Landing page copy

**Editable source of truth for humans.** Runtime render uses `src/content/landing.ts`.

Keep this file and `src/content/landing.ts` **identical in wording**. When you change copy, update both (or regenerate one from the other). The page is unstyled semantic HTML on purpose — design system comes later.

Route: public `/` (no auth). Primary CTA → `/free-dossier`. Secondary CTA → `/sign-in`.

---

## Header

- Brand: Reveec
- Nav: How it works · Pricing · FAQ · Sign in · Get a free dossier

## Hero

**Headline:** Audit-ready USMCA dossiers from a BOM and supplier documents

**Subhead:** Reveec (from RVC — Regional Value Content) produces origin-qualification dossiers for small and mid-size US customs brokers and their importer clients. Resolve the HTSUS General Note 11 rule, run tariff-shift and RVC tests as separate traceable stages, and leave with the nine certification data elements under 19 CFR §182.12.

**CTAs:** Get a free dossier · Sign in

## The problem

Qualifying a product under USMCA / CUSMA means resolving the product-specific rule in HTSUS General Note 11, running the tariff-shift test and/or the Regional Value Content test (transaction value or net cost), applying de minimis (10%), and keeping records for five years under 19 CFR §182.15 / §182.21.

Today that work lives in spreadsheets, endless supplier chasing, or a trade consultant at roughly $4,500 to $8,500 per product. Getting it wrong means paying duty that should not have been paid — or a preference claim that fails a CBP verification.

## How it works

1. **Upload the BOM and supplier documents** — Send the client’s bill of materials and supporting supplier PDFs for the finished good you need to qualify.
2. **Resolve the GN 11 rule** — Reveec identifies the product-specific rule of origin from HTSUS General Note 11 for the finished classification.
3. **Run each test as a separate stage** — Tariff-shift and RVC run as separate, traceable stages. You see live progress per stage — not a black box.
4. **Flag gaps early, in plain English** — Missing HS codes, unsupported supplier claims, and missing attestations surface with notes you can act on.
5. **Fix what changed; re-run only what must** — When you correct an input, Reveec re-runs the affected stages instead of starting from scratch every time.
6. **Assemble the dossier** — The pack includes the rule citation, calculations, evidence links, and the nine certification data elements from 19 CFR §182.12.

## What’s in the dossier

- The governing HTSUS General Note 11 rule citation for the finished good
- Tariff-shift and RVC calculations, shown as separate stage results
- Links to the supplier and BOM evidence used in the determination
- Plain-English flags for gaps (HS, supplier claims, attestations)
- The nine certification data elements required by 19 CFR §182.12
- A trail that supports five-year recordkeeping under §182.15 / §182.21

## For customs brokers

Offer white-glove origin work to your importer clients without hiring a full-time trade-compliance specialist. Reveec turns BOM and supplier document intake into a billable service you can stand behind.

You keep the client relationship. You review the dossier and sign off. Reveec supports the licensed broker’s judgment — it does not replace the broker, and it does not give legal advice.

## Pricing

Broker workspace pricing for customs firms and the importer clients they serve. Usage allowances apply.

- **Broker workspace — $399 / month** — For customs brokerage firms. Qualify client products in one workspace; importers benefit through their broker. Usage allowances apply.

<!-- Hidden for now — keep for a later direct-importer offer:
- **Direct importer — $499 / product** — For importers qualifying a specific product without a broker workspace subscription. Usage allowances apply.
-->

## First dossier free

Send one BOM. No migration project. No contract to start.

We deliver the first dossier within 24 hours so you can judge the work on a real product — not a demo spreadsheet.

**CTA:** Get a free dossier

## FAQ

**Who signs the certification?**  
The licensed customs broker (or other authorized party under 19 CFR §182.12) reviews and signs. Reveec assembles the dossier and the nine data elements; it does not sign Certifications of Origin and does not give legal advice.

**What if a product doesn’t qualify?**  
You still get a traceable dossier: which stages passed or failed, what evidence was missing, and what would need to change. A clear fail is better than an unverifiable claim.

**What documents do I need?**  
A bill of materials for the finished good and supporting supplier documents (typically PDFs). Missing pieces are flagged early so you know what to collect next.

**How is data stored, and for how long?**  
Qualification records are kept to support the five-year recordkeeping expectations under 19 CFR §182.15 / §182.21. Operational storage details are documented with the product as they are finalized; contact us if you need a written retention summary for a client.

**Does this replace my broker or consultant?**  
No. Reveec is built for brokers first: it supports your judgment with stage-level math, citations, and evidence links. It does not replace a licensed broker or sell legal advice. Consultants remain an option for complex advisory work; Reveec targets the repeatable qualification dossier itself.

## Footer

Reveec · A kodditor.co product · Contact: contact@kodditor.co (placeholder) · Sign in · Get a free dossier · Broker workspace

## Free-dossier form (`/free-dossier`)

- Title: Request a free dossier
- Fields: Name, Work email, Brokerage, Short note about the product or BOM
- Submit → TODO `POST /api/v1/leads` (documented; not wired yet)
