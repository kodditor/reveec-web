<!--
  CANONICAL: kodditor/reveec-core (docs/shared/)
  MIRRORED TO: kodditor/reveec-web (docs/shared/)
  Do not edit the web copy as source of truth — change core, then mirror.
-->

# Auth model — Clerk Organizations

Broker firm = **Clerk Organization**. Members and roles come from Clerk. All workspace API data is scoped by `orgId` / `brokerOrgId`.

## Runtime (core)

- `@hono/clerk-auth` `clerkMiddleware` verifies the session (cookie **or** Bearer).
- `requireOrg()` rejects requests without `userId` or without active `orgId` (`401` / `403`).
- SSE (`EventSource`) cannot set headers → rely on **same-origin Clerk session cookie**.
- Webhook: `POST /api/v1/webhooks/clerk` verified with **Svix** (`CLERK_WEBHOOK_SECRET`).

## Secrets / env

| Var                     | Purpose                          |
| ----------------------- | -------------------------------- |
| `CLERK_PUBLISHABLE_KEY` | Frontend + middleware            |
| `CLERK_SECRET_KEY`      | Backend verification             |
| `CLERK_WEBHOOK_SECRET`  | Svix signing secret for webhooks |

## Clerk Dashboard settings the owner must enable

Configure these in the **Clerk Dashboard** for the Reveec application (dev + prod instances as needed):

1. **Email magic link (passwordless)**
   - **User & Authentication → Email, Phone, Username**
   - Enable **Email address** as identifier.
   - **Authentication strategies:** enable **Email verification link** / **Email magic link** (passwordless).
   - Disable password sign-in for now (or leave unused) so magic link is the primary path.
2. **Organizations**
   - **Organizations** → enable **Organizations**.
   - Allow users to **create organizations** (broker onboarding) or restrict creation to admins if you will provision firms manually.
   - Enable **Memberships**; keep default roles (`org:admin`, `org:member`) unless custom roles are defined later.
   - **Organization settings:** require an active organization in the session for the app (frontend should call `setActive({ organization })` after sign-in / org create).
3. **Sessions / cookies (same-origin)**
   - Application **Domains**: add `reveec.kodditor.co` (and `localhost` / preview hosts for web).
   - Ensure the Frontend API / satellite config allows the SPA origin so the session cookie is set on the Reveec host (same-origin with `/api`).
4. **Paths / component**
   - Sign-in / sign-up URLs pointing at the web app routes (e.g. `/sign-in`, `/sign-up`) as implemented in `reveec-web`.
5. **Webhooks** (optional but recommended)
   - **Webhooks → Add endpoint:** `https://reveec.kodditor.co/api/v1/webhooks/clerk`
   - Subscribe at least: `organization.created`, `organization.updated`, `organizationMembership.created`, `organizationMembership.deleted`, `user.updated`
   - Copy the **Signing Secret** into `CLERK_WEBHOOK_SECRET`.
6. **Keys**
   - Copy Publishable Key → web `VITE_CLERK_PUBLISHABLE_KEY` and Worker `CLERK_PUBLISHABLE_KEY`.
   - Copy Secret Key → Worker secret `CLERK_SECRET_KEY` only (never to the SPA).

## Frontend notes

- After magic-link sign-in, ensure an organization is active before calling workspace APIs.
- Do not send custom auth headers for SSE; cookie is enough on `reveec.kodditor.co`.
