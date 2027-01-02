# Screens

Routes live under `src/routes/`. Marketing is public; workspace is Clerk-guarded under `/app`.

## Landing — `/` (public)

**Purpose:** Product marketing. Styled with `DESIGN.md`. Copy stays in the content module.

**Source:** `src/content/landing.ts` (runtime) ↔ `docs/marketing/landing-copy.md` (editable mirror).

**Shows:** Hero, problem, how it works, dossier contents, brokers, pricing, free-dossier offer, FAQ, footer.

**CTAs:** Get a free dossier → `/free-dossier`; Sign in → `/sign-in`.

## Free dossier request — `/free-dossier` (public)

**Purpose:** Lead capture for the first free dossier.

**Shows:** Name, work email, brokerage, short product/BOM note. Submit is a TODO → future `POST /api/v1/leads`.

## Workspace home — `/app`

**Purpose:** List client SKUs and qualification status for the broker firm.

**Shows:**

- Firm / workspace name
- Table: SKU code, description, client, finished HS, verdict badge, flag count, updated time
- Nav to Upload

**Empty / error:** Empty-state copy when no SKUs; error banner if API fails.

**Mock:** `mockWorkspace` in `src/lib/mock/data.ts`.

## SKU detail — `/app/skus/$skuId`

**Purpose:** Single qualification case file.

**Shows:**

- Client, SKU, description, finished HS, rule id
- Verdict badge; TV / NC; actual vs potential RVC when present
- Link to dossier
- **BOM table:** line, part, HS, origin claim, cert present, originating treatment, unit cost, notes
- **Documents:** BOM/certs with filename, kind, status, sha256, uploaded time
- **Pipeline stage timeline:** ordered `StageResult`s with status, flags, expandable audit notes, duration; re-run banner when `isRerunning`

## Upload — `/app/upload`

**Purpose:** Start a new qualification job.

**Shows:**

- Client name, SKU code
- BOM file input; multi PDF input
- Submit → mock/live job acceptance message + link into sample/real SKU

## Dossier — `/app/skus/$skuId/dossier`

**Purpose:** View/download audit pack and § 182.12 elements.

**Shows:**

- Verdict, version, generated time
- Download PDF / Excel actions
- Ordered list of 9 certification data elements (label + value)

## Auth / onboarding screens

- `/get-started` — custom onboarding: organization name, first/last name, email → email magic-link → workspace setup
- `/get-started/verify` — Clerk email-link handler (other device/tab)
- `/sign-in` — returning users (Clerk magic-link); links to `/get-started`
- `/sign-up`, `/org` — redirect to `/get-started`

Details: [`docs/onboarding.md`](../onboarding.md).
