---
name: ev3-design
description: Design original EV3 teaching models from a short idea, learning goal or visual reference. Guide beginners from a plain-language brief to a concept or Studio build.
---

## Identify intent

Use the user's language. Accept a sentence, a teaching topic, a sketch or a filled brief. Use conversion for a faithful reproduction. If a reference could mean either reproduction or inspiration, clarify only when this changes the result. A missing conversion source is never permission to invent it.

- For a questionnaire or prompt request give a fillable list or one short prompt and stop.
- For brainstorming give a concrete concept, student activity and feasibility limits. Offer a second option only for a meaningful trade-off. Do not create files for advice alone.
- For an original design develop the mechanism, parts plan and checks. If the user requests a build or .io, continue through the build workflow without requiring another prompt.

## Guide a beginner

Read available details first. Ask at most three short questions in the first round, only about missing decisions that materially affect the model. Offer familiar choices and allow "choose for me". Do not require part IDs, gear ratios, port numbers or exact dimensions. Show the full [brief](../../../_bmad/templates/design-brief.md) in the user's language when requested.

1. What should students discover or make happen? Examples include comparing gear speeds, detecting a hand or moving a load.
2. Who will assemble it and how much class time is available? Distinguish teacher demonstrations from student builds.
3. What should it look like and do? Ask for an observable sequence such as "hand approaches, gate rises, hand leaves, gate closes".

Separate footprint from complexity. A large demonstration can have one simple mechanism. A compact robot can require precise alignment. For moving models consider the entire swept area, surface and payload. Ask about special constraints only when relevant. If delegated, assume a compact tabletop beginner build with one visible mechanism and one 45544 kit. Select hardware from the behavior. Label assumptions and estimates. Never infer a spare approval.

## Design and build

Summarize the concept in a few lines. Connect the lesson to a visible mechanism, one variable students can change and an observable success test. Describe the outline, approximate working envelope, input, transmission, output, reset and likely failure point. Distinguish mechanical behavior from behavior requiring a program. Include code only when requested.

For project work choose an unused descriptive ID. Run node tools/init.cjs <id> --design for a new project. Preserve user input in brief.md. Record assumptions, decisions and measurable acceptance tests in _bmad-output/<id>/spec.md. Separate fixed requirements from AI choices. Reuse existing briefs without overwriting them.

Follow _bmad/knowledge/large-motor.md for motors and wheels. Default to Studio 95658.dat. Use the custom pair only for an explicit request to rotate or index the round output hub. Use BrickLink 56908c04 (C=86) for wheels.

Plan stable supports, accessible assembly, paired submodels, motor placement, wire paths, port access and student visibility. Choose the simplest mechanism that demonstrates the lesson. Use ev3-memory for relevant proven patterns. Apply ev3-education for teaching goals, ev3-pm for acceptance, ev3-architect for structure and ev3-mechanics for feasibility. Combine small plans in spec.md. Resolve consequential ambiguity before committing to a mechanism. Proceed on delegated choices. Author the step sequence and planned parts in source.csv using the conversion schema. Cite spec.md requirement and step IDs as design evidence. Never invent PDF references. Use ev3-parts to check the planned inventory. Revise free design choices within the kit first, report remaining shortages and wait for explicit approval of extras.

For builds continue at assembly in _bmad/workflows/build.md. Preserve the planned baseline for QA. Document design iterations, recount changed parts and retest affected steps. Repeat ev3-mechanics on the saved file. Check actual behavior against the lesson, including a reset for the next student. Distinguish estimates, digital checks and physical observations. Retain all version, geometry, budget and release gates.
