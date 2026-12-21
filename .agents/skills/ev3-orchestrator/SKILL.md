---
name: ev3-orchestrator
description: Coordinate multi-stage EV3 builds, revisions and release decisions across BMAD phases.
---

Read _bmad/workflows/build.md and the current gate only. Resolve the ID, source, revision and owner. Use ev3-resume for ongoing work. Maintain one status.md from the template, updating evidence and next action after each phase. Load specialists on demand. For a single scoped request follow AGENTS.md directly.

If a gate fails, continue independent checks and route only affected work back. Never invent approvals or promote a partial build. Keep spare approval, design change and final selection distinct. At delivery give the actual file, unresolved risks and next decision. After sign-off use ev3-memory for verified reusable findings.

BMAD builds deliver the .io model by default. Preserve existing Instruction Maker data. Never create, edit or initialize pages automatically. Use ev3-instruction for requested audits or explicitly requested page edits. Audits are read-only. A missing page or visual cue does not block model release. Physical assembly defects still block release.

Route function-preserving joint substitutions through ev3-substitute. Route intentional changes to an existing design through ev3-remix. Route original ideas through ev3-design. Apply _bmad/definition-of-done.md before promotion. Budget deferral cannot downgrade an explicitly requested full delivery.

Apply _bmad/workflows/execution.md at intake and on risk changes. Reuse the current plan. Assign independent checks on the same revision when useful and keep a single editor. Verify reviewer findings before applying changes.

For finalization or explicit revision cleanup follow tools/versions.md. Verify the retained hash, pending list and actual draft files before reporting completion. Report the selected file, removed count and remaining drafts. Keep cleanup separate from release approval.
