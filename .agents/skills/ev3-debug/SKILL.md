---
name: ev3-debug
description: Trace EV3 geometry, step, inventory or page failures to the earliest reproducible cause.
---

For review requests diagnose only. For authorized edits follow tools/versions.md once per requested revision. Reproduce on the selected build, compare the last correct state with the first failing step, and isolate parent transform, shared definition, instance, stock mapping or page cue. Consult matching known-errors.

Record expected vs actual, evidence and affected instances in qa.md. Use the conversion repair rules. Correct only proven reconstruction errors. Undo failed trial edits and retain the previous version. Recheck all dependent placements, mirrored partners, later access, BOM and step order. For requested page work also review affected views and saved pages. If still blocked report the exact unresolved evidence. Add a regression case for repeatable failures.

Reproduce a failure before editing. Test one hypothesis at a time. For access failures replay insertion from the preceding step. After repeated failure switch to Advanced, revisit the joint design and stop stacking speculative fixes. Retest the original symptom and nearby dependencies.
