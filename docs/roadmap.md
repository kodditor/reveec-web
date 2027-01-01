# Roadmap

## Phase 0 — This repo scaffold (done)

- Vite + React + TanStack Router/Query + Zod + Tailwind + Vitest
- Placeholder screens with typed mock data
- Docs source of truth + Cursor agent rules
- CI for lint / typecheck / test / build
- Cloudflare Workers static assets config (not deployed)

## Phase 1 — Backend-first (owner-led)

Focus is **`reveec-core`**, not UI polish:

- GN 11 rule compiler (Ch. 84/85 first)
- Tariff-shift + RVC engines + stage contracts
- OCR / evidence linking with SHA-256 dedupe
- Dossier assembler (PDF/Excel + § 182.12 elements)
- Owner **hand-delivers first free dossiers** (24h turnaround) while learning edge cases

Frontend work in this phase: reconcile `docs/api-contract.md` with core; optionally point mock→live for internal demos.

## Phase 2 — Paying pilot broker workspace

- Wire live `/api` + job progress (SSE/poll)
- BOM editor + document upload that trigger reactive re-runs
- Flag/remediation UX hardened with real dossiers
- Minimal auth (broker workspace login)
- Deploy `reveec.kodditor.co` with same-origin API routing

## Phase 3 — Billing & multi-tenant polish

- $399/mo broker billing; seat/roles
- Client (importer) limited views
- Direct-importer $499/product path
- Notifications for expiring blanket certs
- Regression alerts on GN 11 bumps

## Phase 4 — Expand coverage

- More HS chapters beyond 84/85
- Better special-regime handling (still broker-gated where needed)
- Importer portal, white-label broker branding
- Deeper Form 28 response packs

## Explicit non-goals (near term)

- Encoding full automotive LVC / textile yarn-forward as auto-PASS
- Replacing the licensed broker’s professional sign-off
- Public unauthenticated dossier generation at scale
