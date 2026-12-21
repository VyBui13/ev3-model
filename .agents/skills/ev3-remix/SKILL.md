---
name: ev3-remix
description: Suggest or build upgrades, detachable modules, simplifications and redesigned variants of an existing EV3 instruction guide or .io model. Use for intentional design changes. Route faithful conversions, defect repairs and new ideas separately.
---

## Establish the baseline

Use ev3-resume for existing work. Resolve the exact guide, model and revision from context. Read only the relevant pages or assembly tree for ideas. Cite a page and step or a submodel and joint for each proposed attachment. If both sources exist, compare affected areas. Ask which governs only when differences affect the result. Label unknowns. Never reconstruct missing pages from an .io or treat a modification as a correction.

Identify the behavior, silhouette, lesson, interfaces and parts the user wants to keep. Preserve everything outside the requested change. If the goal is open, explore a removable add-on, a mechanism swap and a new use for the same chassis. Omit impractical options.

## Suggest first when asked for ideas

Reply in the user's language. Compare up to three options in a short table. Include benefit, attachment or replacement point, parts impact, difficulty and main risk. Recommend one using the user's priorities, reversibility and kit fit. Include an observable before/after test. For teaching, use ev3-education to suggest one experiment. Label estimates. Stop here for advice. Do not create files or revisions.

## Implement a requested change

1. Use ev3-orchestrator and _bmad/workflows/change.md alongside _bmad/workflows/build.md. A specific requested modification authorizes that scope. Obtain a choice for unselected alternatives or material deviations. Keep spare approval and final selection separate.
2. Record the baseline hash, fixed features, intended differences, rollback and acceptance tests in status.md and spec.md. Use ev3-pm and ev3-architect. For an independent variant use a fresh ID and record the parent ID, path and hash. Preserve the original. For a revision follow tools/versions.md and branch from the selected version. Never edit the source in place.
3. With a guide, use ev3-analyst and the conversion schema to preserve source.csv and map original steps to retained, removed, replaced and inserted steps. With only an .io, inventory the saved hierarchy and step order as the baseline. Resolve unknown element mappings with ev3-research. Cite saved scopes and steps. Keep existing baseline reports intact.
4. Write the complete revised sequence in approved.csv using the same schema after design authorization. Cite original steps and spec.md change IDs. Use ev3-parts for both plans. Run node .agents/skills/ev3-parts/scripts/parts.cjs _bmad-output/<id> approved.csv for revised demand. Show baseline, removed, added, final, kit and shortage by element. Final equals baseline minus removed plus added. Count reused pieces once and check transient demand if the old and new modules must coexist. For simultaneous builds count both. Never transfer spare approvals to a new variant. Resolve unknowns and get explicit model-specific approval for extras before building.
5. Use ev3-mechanics to check mounting holes, insertion order, bracing, swept volume, load, ports and wire clearance. Identify any program changes. Use ev3-builder. Isolate a shared submodel before changing only one instance. Keep paired assemblies complete and mirrored. Follow _bmad/knowledge/large-motor.md for motors and wheels. Default to Studio 95658.dat. Use the custom pair only for an explicit request to rotate or index the round output hub. Use BrickLink 56908c04 (C=86) for wheels.
6. Compare actual.csv against approved.csv. Check unchanged behavior and the new feature, including removal and reset where applicable. Retest parent joins, linked copies and downstream steps. Run ev3-mechanics, ev3-qa and ev3-handoff. Report step mapping, parts delta, rollback and unresolved risks. Preserve saved pages and flag potentially stale steps. Skip page authoring. Follow _bmad/definition-of-done.md for release.
