# Execution modes

Apply selected [Superpowers](https://github.com/obra/superpowers) practices within the existing BMAD phases. No installation required. The agent classifies the actual request in the user's language. Reuse the mode on resume unless the task or risk changes. A mode controls effort only. It never expands scope, authorizes edits or extras, selects a final, permits export or waives QA.

| Mode | Default tasks | Work |
|---|---|---|
| Quick | status, parts, prompt, advice, minor-edit | Use the relevant specialist, run scoped checks and stop. No extra planning document. |
| Standard | convert, build, review, edit, instruction, release, tooling | State the acceptance check, plan dependencies briefly, implement in small steps and verify the saved result. |
| Advanced | design, remix, mechanism, recurring-defect | Compare feasible options when choices remain, test the highest-risk interface first and request an independent review when available. |

Classify ideas-only remix and design questions as advice. A minor edit is one isolated change without shared geometry or downstream effects. Raise shared edits to at least Standard. Raise motion, coupled changes and recurring failures to Advanced. For multiple tasks take the highest applicable level. A user mode prefix sets a minimum. Keep a Quick response short even if deeper checks are required. Use tools/mode.cjs with a normalized task followed by optional signals (shared, motion, coupled, recurring) or a mode when uncertain. Do not pass raw prompts to the shell.

## Plan and execute

- For open designs compare at most three options using the same kit, effort and feasibility constraints. Recommend one. Respect delegated choices and ask only about material unresolved decisions. Preserve supplied geometry in conversions.
- For multi-stage work record mode, baseline, acceptance tests and next action in the existing status.md. Keep small plans in spec.md. Each step names the changed scope and a check that can fail. Stop at the requested deliverable.
- For tool or skill changes capture a failing case first, implement the smallest correction, then rerun targeted and full tests. For physical models use reproducible before/after checks on the same joint or insertion path. Record unknowns when reproduction is unavailable.

## Parallel work and review

Use one writer per model. Parallelize only independent work when supported and useful, for example inventory reconciliation and mechanical analysis on the same frozen input. Give each reviewer the ID, hash, scope, criteria and output limit. Keep their work read-only. Never share a live Studio session between workers or delegate approvals. The lead reconciles disagreements against evidence and records the outcome.

For Advanced work request a fresh reviewer if available and permitted. Check requirements first, then implementation and regressions. Return only findings with part, step, severity, evidence and a retest. Without a separate reviewer, perform a fresh self-review from the saved artifact and identify it accurately. Recheck changed dependencies before delivery.

## Completion

Run the relevant check again on the exact deliverable. Report what passed, what failed and what remains unverified. A passing script covers only its documented checks. Follow definition-of-done.md for releases. Keep pages inside the .io unless explicitly asked to export. Budget deferral never grants approval.

## Maintaining skills

Before editing a skill, record one triggering prompt, one nearby request that should take a different route and one failure scenario. Test the expected behavior on fixtures when possible. Verify routes, links, package coverage and regression tests. Distinguish rule tests from observed agent behavior. Keep reusable lessons anonymous.
