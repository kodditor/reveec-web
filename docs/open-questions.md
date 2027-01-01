# Open questions

Track unknowns here; resolve into ADRs or product docs when decided.

## Product / UX

1. Who may **sign** a certification in-product (broker only vs importer), and is e-sign required for v1 pilot?
2. Should FAIL with a clear single remediation display as **FAIL** or **BROKER_VERIFICATION_REQUIRED**? (Mock currently uses the latter for the harness-cert example.)
3. Importer-facing UI in pilot, or broker-only?
4. Retention / download policy for dossiers inside Reveec vs broker’s own DMS?

## Auth & tenancy

5. Auth provider (Clerk, Cloudflare Access, custom JWT, etc.)?
6. Workspace model: one firm → many clients → many SKUs — confirm IDs with core Mongo model (`brokerOrgId`, etc.).
7. Roles: admin vs preparer vs read-only?

## API / realtime

8. SSE vs polling for stage progress?
9. Exact upload endpoint field names and async job resource shape?
10. Shared schema package vs duplicated Zod until stable?

## Platform

11. Production routing pattern for `/api/*` (zone routes vs dispatcher Worker)?
12. R2 vs S3 for PDFs in production (architecture mentions either)?
13. Custom domain / TLS already on `kodditor.co` — who owns DNS cutover?

## Domain / engine (affects UI copy)

14. Which HTSUS release id ships first, and how is rule-bump messaging shown to brokers?
15. Blanket expiry reminders: in-app only, email, both?
