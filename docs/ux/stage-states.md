# Stage and verdict states

## StageResult.status

Every pipeline stage returns one of:

| Status      | Meaning                                                                                      | UI treatment                                                |
| ----------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| **PASS**    | Stage completed successfully with no blocking issues                                         | Green badge; notes optional                                 |
| **FLAGGED** | Completed with warnings/info that need broker attention                                      | Amber badge; list flags + remediations prominently          |
| **BLOCKED** | Fatal input; downstream stages should not produce a reliable verdict                         | Red badge; hard-stop explanation (e.g. invalid finished HS) |
| **SKIPPED** | Short-circuited or not required (pure shift pass, modifiers unnecessary, cached unused path) | Neutral badge; show skip reason from audit notes            |

### Severity inside flags

| Severity    | Use                                                               |
| ----------- | ----------------------------------------------------------------- |
| **BLOCKER** | Usually accompanies `BLOCKED` stage or forces broker verification |
| **WARNING** | Soft-fail / missing cert / below threshold — still show math      |
| **INFO**    | Informative (e.g. which lines hit an exception)                   |

## Product verdict (SKU-level)

Distinct from per-stage status. Synthesized mainly by `VerdictSynthesizer`:

| Verdict                          | When                                                                                                     |
| -------------------------------- | -------------------------------------------------------------------------------------------------------- |
| **PASS**                         | An AST branch passed; dossier supports preference claim (pending broker sign-off policy)                 |
| **FAIL**                         | Deterministic fail with no open remediation path that the engine treats as reviewable                    |
| **BROKER_VERIFICATION_REQUIRED** | Special regime, unsigned process attestation, ambiguous AST, or clear remediation awaiting broker action |
| **RUNNING**                      | UI-only / job state while stages recompute                                                               |
| **NOT_STARTED**                  | Created SKU with no successful run yet                                                                   |

## Soft-flag UX rule

Only truly fatal inputs **BLOCK**. Missing/expired supplier certs **FLAG** and downgrade components to VNM so the broker sees:

1. Current conservative RVC / verdict
2. Potential uplift once the cert arrives
