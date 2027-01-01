# Open questions

Track unknowns here; resolve into ADRs or product docs when decided.

## Product / UX

1. Who may **sign** a certification in-product (broker only vs importer), and is e-sign required for v1 pilot?
2. Should FAIL with a clear single remediation display as **FAIL** or **BROKER_VERIFICATION_REQUIRED**? (Mock currently uses the latter for the harness-cert example.)
3. Importer-facing UI in pilot, or broker-only?
4. Retention / download policy for dossiers inside Reveec vs broker’s own DMS?

## Auth & tenancy

5. ~~Auth provider~~ → **Clerk Organizations** (ADR 006). Remaining: map Clerk `orgId` ↔ core `brokerOrgId`.
6. Roles: map Clerk org roles to preparer vs read-only?
7. Confirm Clerk **membership required** vs optional once direct-importer SKUs exist.

## API / realtime

8. ~~SSE vs polling~~ → **SSE runs events** (ADR 008). Remaining: confirm core adopts `/api/v1/runs/:runId/events` vs older `/skus/:id/events` draft.
9. Exact upload endpoint field names and async job resource shape?
10. Shared schema package vs duplicated Zod until stable?

## Platform

11. ~~Production `/api` routing~~ → zone routes, more-specific `/api/*` on core (ADR 004). Remaining: who applies DNS/route cutover.
12. R2 vs S3 for PDFs in production?
13. Staging hostname DNS for `staging.reveec.kodditor.co`?

## Domain / engine (affects UI copy)

14. Which HTSUS release id ships first, and how is rule-bump messaging shown to brokers?
15. Blanket expiry reminders: in-app only, email, both?
