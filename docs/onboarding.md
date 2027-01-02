# Onboarding (email magic-link + organization)

Public entry: **`/get-started`**. Returning users keep **`/sign-in`**. Legacy **`/sign-up`** and **`/org`** redirect into this flow.

## Product flow

1. **Your details** — Organization name; First name | Last name; Email. Zod-validated inline errors.
2. **Verify email** — Clerk email link (`createEmailLinkFlow` / `prepareEmailAddressVerification({ strategy: 'email_link' })`). Check-inbox UI with resend cooldown, change email, and `/get-started/verify` for other-device clicks.
3. **Workspace ready** — After the session is active, create/activate the Clerk Organization from `user.unsafeMetadata.pendingOrgName`, `setActive({ organization })`, clear pending metadata, then call **`GET /api/v1/me`** so core can lazy-provision the Mongo workspace if the Clerk webhook has not landed yet. Navigate to `/app` once `/me` succeeds. Idempotent if the user already has a membership; retry screen if create or `/me` fails.

Mock / auth-bypass: the same UI is clickable without a Clerk key so design can be reviewed (`fetchMe` returns `mockMe`).

## Clerk Dashboard settings (required)

Configure these on the Reveec Clerk application (dev + production instances):

### User profile

1. **User & authentication → Email, phone, username**
   - Enable **Email address** as identifier.
2. **User & authentication → Personal information**
   - Enable **First name** and **Last name**.
   - Mark both **required** at sign-up.
3. **Authentication strategies**
   - Enable **Email verification link** / magic link for **sign-up** and **sign-in**.
   - Prefer link over password for this product (passwords unused).
   - Decide **Require the same device and browser** — the app handles both same-client completion and `/get-started/verify` for other devices.

### Organizations

1. Enable **Organizations**.
2. Allow **users to create organizations** (broker onboarding creates the firm).
3. Keep default roles (`org:admin`, `org:member`) unless you add custom roles later.

### Paths & redirects

| Setting                                | Value                                                                                 |
| -------------------------------------- | ------------------------------------------------------------------------------------- |
| Sign-in URL                            | `https://reveec.kodditor.co/sign-in` (local: `http://localhost:5173/sign-in`)         |
| Sign-up URL                            | `https://reveec.kodditor.co/get-started` (local: `http://localhost:5173/get-started`) |
| Email link redirect / allowed origins  | Include `http://localhost:5173`, `https://reveec.kodditor.co`, and preview hosts      |
| Email link destination used by the app | `{origin}/get-started/verify`                                                         |

Also add those hosts under **Domains** so the session cookie is set on the SPA origin (same-origin with `/api`).

### Keys

- Publishable key → `VITE_CLERK_PUBLISHABLE_KEY`
- Secret key → Worker only (`CLERK_SECRET_KEY`), never the SPA

## Implementation map

| Piece                  | Location                                                         |
| ---------------------- | ---------------------------------------------------------------- |
| Form + steps UI        | `src/components/onboarding/`                                     |
| Isometric art          | `src/components/illustrations/iso/`                              |
| Zod schema             | `src/lib/onboarding/schema.ts`                                   |
| Org completion planner | `src/lib/onboarding/orgCompletion.ts`, `executeOrgCompletion.ts` |
| Post-org session probe | `fetchMe()` → `GET /api/v1/me` (`src/lib/api/client.ts`)         |
| Routes                 | `/get-started`, `/get-started/verify`                            |
| Guards                 | signed-in + no org → `/get-started`; active org → `/app`         |

## Design notes

See root `DESIGN.md` (isometric illustration rules + onboarding microcopy). Voice stays calm: _“We'll send a sign-in link. No passwords to remember.”_
