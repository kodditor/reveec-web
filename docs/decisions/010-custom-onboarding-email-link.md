# ADR 010 — Custom `/get-started` onboarding (email link + org)

## Status

Accepted

## Context

Prebuilt `<SignUp />` / `/org` picker did not match the three-field broker onboarding (org name, first/last, email) or the isometric marketing surface. Sign-in must stay passwordless.

## Decision

- Custom flow at **`/get-started`** using `@clerk/react` (+ `/legacy` hooks for `createEmailLinkFlow`).
- Persist pending firm name in `unsafeMetadata.pendingOrgName` through email verification.
- After session activation, idempotently create or activate a Clerk Organization, then enter `/app`.
- Redirect legacy `/sign-up` and `/org` into this flow.
- Mock/auth-bypass keeps the UI clickable without Dashboard secrets.

## Consequences

Owner must enable first/last name, email links, organizations, and redirect URLs (see `docs/onboarding.md`). Shared auth contract in core still describes Organizations; web owns the onboarding UX.
