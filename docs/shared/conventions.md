<!--
  CANONICAL: kodditor/reveec-core (docs/shared/)
  MIRRORED TO: kodditor/reveec-web (docs/shared/)
  Do not edit the web copy as source of truth — change core, then mirror.
-->

# Shared conventions

- **docs/shared/** is canonical in core; mirror to web in the same change set.
- Deterministic engines own legal math; the SPA **renders** `StageResult` / verdict — it does not reimplement tariff shift or RVC.
- StageStatus ≠ VerdictState (see [domain-primer.md](./domain-primer.md)).
- Tenant key: Clerk `orgId` = `brokerOrgId`.
- Do not deploy unless explicitly asked.
- Prefer soft-flags for missing supplier certs; hard-block only fatal intake errors.
- Tooling: core uses **oxlint + oxfmt**; web may differ but shared markdown should stay ASCII-safe and link-stable.
- **Dates:** human-readable dates use `D MMM, YYYY` via dayjs (e.g. `1 Feb, 2026`); APIs and storage use ISO 8601. Core helper: `formatDate` / `config.format.date`; the web app should use the same display pattern.
