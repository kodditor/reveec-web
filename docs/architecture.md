# Frontend architecture

## Stack

| Layer         | Choice                                                     |
| ------------- | ---------------------------------------------------------- |
| UI            | React 19 + Vite                                            |
| Routing       | TanStack Router (file-based) + Clerk `beforeLoad` guards   |
| Server state  | TanStack Query                                             |
| Auth          | `@clerk/react` Organizations + email magic-link            |
| Config        | `src/config.ts` (Zod-validated `import.meta.env`)          |
| Validation    | Zod API schemas                                            |
| Styling       | Tailwind CSS v4 + tokens in `src/styles.css` (`DESIGN.md`) |
| Lint / format | oxlint + oxfmt                                             |
| Progress      | SSE `useRunEvents` (no polling)                            |
| Deploy target | Cloudflare Workers static assets                           |

## Route map

| Path                       | Auth       | Screen                                                  |
| -------------------------- | ---------- | ------------------------------------------------------- |
| `/`                        | Public     | Marketing landing                                       |
| `/design`                  | Public     | Internal design-system gallery (unlinked)               |
| `/free-dossier`            | Public     | Free-dossier request form → future `POST /api/v1/leads` |
| `/get-started`             | Public*    | Custom onboarding (details → email link → org setup)    |
| `/get-started/verify`      | Public     | Clerk email-link verification handler                   |
| `/sign-in`                 | Public     | Returning-user Clerk magic-link                         |
| `/sign-up`, `/org`         | —          | Redirect into `/get-started`                            |
| `/app`                     | Active org | Broker workspace home                                   |
| `/app/upload`              | Active org | BOM + PDF intake                                        |
| `/app/skus/$skuId`         | Active org | SKU detail + stage timeline                             |
| `/app/skus/$skuId/dossier` | Active org | Dossier view                                            |

\*Signed-in users without an org resume org completion on `/get-started`; users with an org redirect to `/app`.

Marketing / onboarding routes (`/`, `/free-dossier`, `/design`, `/get-started`) render **without** `AppShell`. Workspace routes use `AppShell`.

## Landing copy

- Runtime: `src/content/landing.ts`
- Human-editable mirror: `docs/marketing/landing-copy.md`
- Keep wording identical. Style with `DESIGN.md` tokens; do not rewrite copy to fit layout.

## Config

`import config from "@/config"` → `{ app, api, clerk, features, format }`.

- `features.useMock` — typed fixtures + mock SSE
- `features.authBypass` — skip Clerk when key absent in mock / `VITE_AUTH_BYPASS=true`
- `api.basePath` — default `/api/v1`

## Auth & routing

| Path             | Guard                                                            |
| ---------------- | ---------------------------------------------------------------- |
| `/get-started`   | Public; signed-in+org → `/app`; signed-in without org → org step |
| `/sign-in`       | Public; redirect if already authed+org                           |
| `/app`, `/app/*` | Require active org (else `/get-started`)                         |

See [`docs/onboarding.md`](./onboarding.md) for Clerk Dashboard settings.

Router context carries `auth` from `useRouterAuth()`. API calls use `credentials: "include"` for same-origin Clerk cookies.

## SSE stage progress

Canonical contract: [`docs/shared/sse.md`](./shared/sse.md).

`GET {api.basePath}/runs/:runId/events`

| Event       | Payload                                                           |
| ----------- | ----------------------------------------------------------------- |
| `stage`     | Full `StageResult` JSON                                           |
| `run`       | `{ id?, type, runId, at?, data: { status, verdict?, message? } }` |
| `heartbeat` | `{ id?, type, runId?, at?, data: { ts } }`                        |

`useRunEvents` reconnects with Last-Event-ID and patches `["sku", skuId]` query data. Mock mode uses `MockRunEventSource`.

## Folder structure

```
src/
  config.ts
  content/landing.ts
  components/
    LandingPage.tsx
    FreeDossierForm.tsx
  lib/api/ auth/ mock/ sse/
  routes/
    index.tsx            # public /
    free-dossier.tsx
    app/                 # Clerk-guarded workspace
  router.tsx
  main.tsx
docs/
  marketing/landing-copy.md
  shared/          # mirrored from reveec-core — do not edit
  ux/ decisions/   # web-only
scripts/docs-sync.mjs
```
