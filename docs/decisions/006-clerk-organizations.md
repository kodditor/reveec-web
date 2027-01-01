# ADR 006 — Clerk Organizations + magic-link

## Status

Accepted

## Context

Broker firm = multi-user workspace. Need auth from day one without inventing a provider. Same-origin API can rely on Clerk session cookies.

## Decision

- Package: **`@clerk/react`** (current official React SDK).
- **Organizations** enabled; broker firm = Clerk Organization; membership required product posture.
- Sign-in: email **magic-link** (configure in Clerk Dashboard; UI uses `<SignIn />` / `<SignUp />`).
- TanStack Router `beforeLoad` guards via router context (`requireSignedIn`, `requireActiveOrg`).
- `<OrganizationSwitcher />` / org create-or-select route at `/org`.
- Workspace routes require an **active org**.
- `VITE_AUTH_BYPASS` or mock-without-key allows local/CI without Dashboard secrets.

## Consequences

Owner must create a Clerk app, enable Organizations, enable email link, and set `VITE_CLERK_PUBLISHABLE_KEY`. Core must accept Clerk session cookies on `/api/*`.
