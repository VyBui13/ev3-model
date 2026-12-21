# Quality gates

Record pass, fail, blocked or unverified with evidence in status.md. Use N/A only with a scope reason.

| Gate | Required evidence | Return failures to |
|---|---|---|
| Intake | Ready checklist, source.csv and parts.md for conversions and original builds | Analyst or parts |
| Paired structure | Two complete sibling instances per planned pair, saved-file check and per-side source mapping, including model-only builds | Architect or builder |
| Geometry | Correct pose, insertion path, clearance, mirrored and linked copies, motion | Builder or debug |
| Steps | Ordered scope and per-step contents, actual.csv vs approved demand | Analyst or builder |
| Pages (explicit full only) | Saved pages in the reopened .io, guides above 7L, turns, Flip, joins and arrows | Instruction |
| Delivery | Scope checks from definition-of-done.md, QA evidence, builder checklist and matching revision hash | QA |
| Promotion | Explicit selection and verified final hash | Orchestrator |

A script pass alone cannot demonstrate fit or page readability. Keep unresolved mandatory checks visible.

Apply ev3-budget before explicitly requested page edits. Defer edits below 40% remaining or while any part has unresolved interference, invalid alignment or unverified clearance. Record geometry evidence against the current file hash in qa.md.
