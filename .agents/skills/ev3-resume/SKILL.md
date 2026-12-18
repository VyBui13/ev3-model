---
name: ev3-resume
description: Resume EV3 work or recheck changes using verified local evidence and compact status notes.
---

Read _bmad-output/<id>/status.md first. For ongoing work keep a short current snapshot there: goal and exclusions, selected revision, completed checks and evidence paths, approval references, open issues, next action. Keep detailed history in the reports. Record the output of node tools/context.cjs <id> [vN] for the exact checked model. Omit vN for canonical. Never replace old fingerprints until affected checks run.

On resume compare fresh fingerprints and current user instructions. Load only cited evidence for the task. Missing, incomplete or conflicting evidence means recheck the relevant scope. A match permits reuse of documented results only. Never reuse an unverified claim as a pass.

- Source change → recheck affected steps, counts, approvals and downstream work.
- Model change → establish the changed scope before reusing evidence. Check linked copies, parent joins, downstream steps, adjacent views and pagination. If scope is unclear recheck the whole model.
- Rule or decision change → recheck affected requirements. Verify cited approvals against the actual decision and model.
- Reports are not fingerprinted. Check their revision, scope and validity directly. External inputs require separate verification.

Continue the requested task only. Do not repeat completed work, create a revision for a status query, or skip required release checks.
