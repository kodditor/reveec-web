# Frontend architecture

## Stack

| Layer           | Choice                               | Notes                                                      |
| --------------- | ------------------------------------ | ---------------------------------------------------------- |
| Language        | TypeScript (strict)                  | Shared Zod schemas at API boundary                         |
| Bundler / dev   | Vite                                 | `/api` proxy to local `reveec-core` (`wrangler dev` :8787) |
| UI              | React 19                             | Function components only                                   |
| Routing         | TanStack Router (file-based)         | `src/routes/*` → `src/routeTree.gen.ts`                    |
| Server state    | TanStack Query                       | Fetch/cache SKU + workspace + dossier                      |
| Validation      | Zod                                  | Parse API JSON; draft contract in `docs/api-contract.md`   |
| Styling         | Tailwind CSS v4                      | `@tailwindcss/vite`; calm broker-tool aesthetic            |
| Tests           | Vitest + Testing Library             | Component + future route tests                             |
| Package manager | pnpm                                 | Lockfile committed                                         |
| Lint / format   | oxlint + Prettier                    | `pnpm lint`, `pnpm format`                                 |
| Deploy target   | Cloudflare **Workers static assets** | SPA `not_found_handling`; not Pages                        |

## Routing map

| Path                   | File                             | Screen         |
| ---------------------- | -------------------------------- | -------------- |
| `/`                    | `routes/index.tsx`               | Workspace home |
| `/upload`              | `routes/upload.tsx`              | Intake upload  |
| `/skus/$skuId`         | `routes/skus.$skuId.tsx`         | SKU detail     |
| `/skus/$skuId/dossier` | `routes/skus.$skuId.dossier.tsx` | Dossier        |

Root layout (`routes/__root.tsx`) wraps `QueryClientProvider` + `AppShell`.

## Data fetching

- All HTTP through `src/lib/api/client.ts`.
- Responses validated with Zod schemas in `src/lib/api/schemas.ts`.
- `VITE_USE_MOCK` (default **true** unless set to `"false"`) serves typed mock data from `src/lib/mock/data.ts`.
- Query keys: `["workspace"]`, `["sku", skuId]`, `["dossier", skuId]`.

## State philosophy

- **Server state** → TanStack Query only.
- **No global client store** yet; add one only for cross-route ephemeral UI if needed.
- **Auth session** → `src/lib/auth/seam.ts` placeholder; future `beforeLoad` guards.

## Folder structure

```
src/
  components/          # Presentational + composite UI
  lib/
    api/               # client + Zod schemas
    auth/              # auth seam (unimplemented)
    mock/              # clearly labeled mock fixtures
  routes/              # TanStack file routes
  test/                # Vitest setup
  styles.css
  main.tsx
  routeTree.gen.ts     # generated — do not hand-edit
docs/                  # source of truth for agents
.cursor/rules/         # Cursor agent rules
.github/workflows/     # CI
```

## Same-origin API

Production browser calls `/api/...` on `reveec.kodditor.co`. Local Vite proxies `/api` → `http://127.0.0.1:8787`. Path routing between this Worker (assets) and `reveec-core` is documented in [deployment.md](./deployment.md).

## Relationship to backend pipeline

The UI does **not** reimplement tariff-shift or RVC math. It renders `StageResult`, flags, audit notes, BOM treatments, and dossier payloads produced by `reveec-core`.
