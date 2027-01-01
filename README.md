# reveec-web

Frontend for **Reveec** — USMCA / CUSMA origin qualification for small and mid-size US customs brokers.

Production target: [`https://reveec.kodditor.co`](https://reveec.kodditor.co) with API same-origin at `/api/*` (`kodditor/reveec-core`).

## Docs (source of truth)

Start at **[`docs/README.md`](./docs/README.md)**. Cursor agents: see [`AGENTS.md`](./AGENTS.md).

## Stack

React · Vite · TypeScript · TanStack Router · TanStack Query · Zod · Tailwind · Vitest · pnpm  
Deploy target: Cloudflare Workers static assets (not deployed from this scaffold).

## Develop

```bash
pnpm install
pnpm dev
```

Mock data is on by default. To hit a local `reveec-core` (`wrangler dev` on port 8787):

```bash
cp .env.example .env
# set VITE_USE_MOCK=false
pnpm dev
```

## Verify

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```
