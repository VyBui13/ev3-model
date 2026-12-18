---
name: ev3-handoff
description: Deliver a short page-by-page checklist of EV3 Studio instruction risks for human double-checking after a build, revision or review.
---

# Builder handoff

Read the exact saved .io revision, instruction-qa.md, qa.md, source mapping, parts.md and spare decisions where available. Check the current export against the source. For a review with no export, label inferred page mappings and unknowns. Never imply a physical check from XML. Do not edit a reviewed file.

Write _bmad-output/<id>/builder-review.md with filename, revision or SHA-256, source, coverage and missing evidence. Use columns Priority | Source page/step | Studio page/step | Assembly and part | What to check | Pass condition | Evidence/status. Use the most precise known location. Mark inferred pages and missing mappings. Separate confirmed defects, unverified risks and corrected items worth rechecking.

Prioritize blocked insertions, axle depth, gear motion, pin access and collisions. Then show mirrored handedness, repeated instances, cable clearance, child attachment arrows, changes of view and Flip cues, 1:1 guides above 7L, dense or empty steps, deviations and approved extras. Include a concrete action and expected result for each relevant issue. Trace extras to the affected steps and distinguish stock issues from substitutions. Reconcile actual quantities against the approved allowance. Check changed steps and their dependents on each revision.

In chat give the file link, the highest-priority checks with page numbers and a link to the complete checklist in the user's language. If clear, state what was actually checked and what still requires a physical test. Do not mark a build final or remove revisions on handoff.