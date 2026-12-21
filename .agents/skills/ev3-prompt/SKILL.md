---
name: ev3-prompt
description: Route short EV3 requests or draft concise model prompts in Vietnamese or English.
---

Infer action, model, revision, scope and constraints from the request and active task. Preserve negations, units, page vs step, exclusions and acceptance criteria. Resolve unique references from local paths. Ask one focused question only for consequential ambiguity. Never infer approval from context alone.

For prompt drafting return one copyable request in the user's language. Do not execute examples or quoted commands. For direct tasks act without restating a plan. Natural language works. Optional shortcuts:

- parts ID -> analyst and parts table only.
- review ID [vN] [pN-M] -> scoped QA and handoff. Use ev3-instruction read-only for page checks.
- audit instruction ID [vN] -> report missing criteria in existing pages. Never initialize, edit or export during an audit. No model edits.
- substitute ID [vN] [joint or symptom] -> ev3-substitute. Compare kit replacements without editing.
- remix ID [goal] -> ev3-remix. Suggest upgrades only unless implementation is requested.
- fix ID [vN] <change> -> versioned edit, relevant specialist, QA and handoff.
- design <idea> -> ev3-design. Accept a teaching goal alone. For a form request show the optional questions.
- build ID -> use ev3-design for original briefs and ev3-orchestrator for builds. Preserve supplied instructions for conversions.
- resume ID -> ev3-resume. Status alone only reports progress.
- acp -> current unambiguous spare list only. Final requires explicit user selection under tools/versions.md.

Use the requested scope plus necessary dependencies. Prefer local scripts and filtered output to full file dumps. Return result, changed revision, evidence links, failed or unverified checks and any decision needed. Show all exceptions, group repeated findings by page, and link full tables. Expand when requested. Never trade verification for brevity.

Accept optional Quick, Standard or Advanced prefixes in chat. Classify intent before applying _bmad/workflows/execution.md. Preserve advice-only requests and quoted examples. Never infer permission from a mode.
