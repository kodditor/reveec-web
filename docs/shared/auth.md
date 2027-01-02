<!--
  CANONICAL: kodditor/reveec-core (docs/shared/)
  MIRRORED TO: kodditor/reveec-web (docs/shared/)
  Do not edit the web copy as source of truth — change core, then mirror.
-->

# Auth model — Clerk Organizations

Broker firm = **Clerk Organization**. Members and roles come from Clerk. All workspace API data is scoped by `orgId` / `brokerOrgId`.

## Onboarding flow (web → core)

1. User signs up with **email magic link** (Clerk).
2. Web creates a Clerk **Organization** client-side and calls `setActive({ organization })`.
3. Web calls `GET /api/v1/me` (cookie session). Core:
   - verifies Clerk session + requires active `orgId`
   - **lazy-provisions** a Mongo `workspaces` row from the Clerk Backend API if the webhook has not landed yet
   - returns user + org + workspace summary

## Runtime (core)

- `@hono/clerk-auth` `clerkMiddleware` verifies the session (cookie **or** Bearer).
- `requireOrg()` rejects requests without `userId` or without active `orgId` (`401` / `403`).
- `ensureWorkspace()` lazy-provisions Mongo workspace when missing / soft-deleted.
- SSE (`EventSource`) cannot set headers → rely on **same-origin Clerk session cookie**.
- Webhook: `POST /api/v1/webhooks/clerk` verified with **Svix** (`CLERK_WEBHOOK_SECRET`).

## Webhook sync (Mongo)

Svix-verified events upsert projections keyed by Clerk ids (idempotent). Soft-delete sets `deletedAt`. Svix message id is stored in `webhook_events` to dedupe retries.

| Event                                           | Mongo effect                                                     |
| ----------------------------------------------- | ---------------------------------------------------------------- |
| `user.created` / `user.updated`                 | Upsert `users`                                                   |
| `user.deleted`                                  | Soft-delete `users`                                              |
| `organization.created` / `organization.updated` | Upsert `workspaces` (broker firm, `planTier: pilot` placeholder) |
| `organization.deleted`                          | Soft-delete `workspaces`                                         |
| `organizationMembership.created` / `updated`    | Upsert `org_memberships`                                         |
| `organizationMembership.deleted`                | Soft-delete `org_memberships`                                    |

## Secrets / env

| Var                     | Purpose                                      |
| ----------------------- | -------------------------------------------- |
| `CLERK_PUBLISHABLE_KEY` | Frontend + middleware                        |
| `CLERK_SECRET_KEY`      | Backend verification + Clerk Backend API     |
| `CLERK_WEBHOOK_SECRET`  | Svix signing secret (`whsec_…`) for webhooks |

## Clerk Dashboard settings the owner must enable

Configure these in the **Clerk Dashboard** for the Reveec application (dev + prod instances as needed):

1. **Email magic link (passwordless)**
   - **User & Authentication → Email, Phone, Username**
   - Enable **Email address** as identifier.
   - **Authentication strategies:** enable **Email verification link** / **Email magic link** (passwordless).
   - Disable password sign-in for now (or leave unused) so magic link is the primary path.
2. **Organizations**
   - **Organizations** → enable **Organizations**.
   - Allow users to **create organizations** (broker onboarding).
   - Enable **Memberships**; keep default roles (`org:admin`, `org:member`) unless custom roles are defined later.
   - Frontend should call `setActive({ organization })` after sign-in / org create.
3. **Sessions / cookies (same-origin)**
   - Application **Domains**: add `reveec.kodditor.co` (and `localhost` / preview hosts for web).
4. **Paths / component**
   - Sign-in / sign-up URLs pointing at the web app routes as implemented in `reveec-web`.
5. **Webhooks (required for sync)**
   - **Webhooks → Add endpoint:** `https://reveec.kodditor.co/api/v1/webhooks/clerk`
   - Subscribe to:
     - `user.created`, `user.updated`, `user.deleted`
     - `organization.created`, `organization.updated`, `organization.deleted`
     - `organizationMembership.created`, `organizationMembership.updated`, `organizationMembership.deleted`
   - Copy the **Signing Secret** into Worker secret / `.dev.vars` as `CLERK_WEBHOOK_SECRET`.
6. **Keys**
   - Publishable Key → web `VITE_CLERK_PUBLISHABLE_KEY` and Worker `CLERK_PUBLISHABLE_KEY`.
   - Secret Key → Worker `CLERK_SECRET_KEY` only (never to the SPA).

## Frontend notes

- After magic-link sign-in + org create, activate the org then call `GET /api/v1/me`.
- Do not send custom auth headers for SSE; cookie is enough on `reveec.kodditor.co`.
