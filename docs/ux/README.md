# UX documentation

Frontend experience for Reveec broker workspaces.

| Doc                                        | Contents                                              |
| ------------------------------------------ | ----------------------------------------------------- |
| [users.md](./users.md)                     | Personas and jobs-to-be-done                          |
| [flows.md](./flows.md)                     | Key end-to-end flows                                  |
| [screens.md](./screens.md)                 | Screens and what each shows                           |
| [stage-states.md](./stage-states.md)       | PASS / FLAGGED / BLOCKED / SKIPPED (+ verdict states) |
| [reactive-reruns.md](./reactive-reruns.md) | How reactive re-runs appear in the UI                 |

## Design principles (product-facing)

1. **Audit defensibility over cleverness** — surface citations, formulas, and remediation text from the engine.
2. **Conservative transparency** — missing certs soft-flag; show current and potential RVC.
3. **One job per screen** — list → detail → upload → dossier; avoid dashboard clutter.
4. **Broker is the decision-maker** — engine proposes; broker reviews/signs later (auth & e-sign later).
5. **Reactive honesty** — when inputs change, show which stages are re-running vs cached.
