# Shared docs (mirrored from reveec-core)

**Canonical source:** `kodditor/reveec-core` → `docs/shared/`.

## Rules

- **Do not edit files in this folder in `reveec-web`.** Change them in `reveec-core`, then run `pnpm docs:sync`.
- Until core publishes `docs/shared/`, this tree is a **provisional copy** seeded from the web scaffold and **will be overwritten** by the sync.
- Web-only docs stay outside this folder (`docs/ux/`, `docs/architecture.md`, `docs/decisions/`, etc.).

## Sync

```bash
pnpm docs:sync          # pull canonical → docs/shared
pnpm docs:sync:check    # CI drift check (fails when remote exists and differs)
```

Sources tried in order: sibling `../reveec-core/docs/shared`, then GitHub API with `REVEEC_DOCS_TOKEN` / `GITHUB_TOKEN`.
