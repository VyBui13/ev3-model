---
name: ev3-builder
description: Build or repair Studio EV3 models from instructions.
---

Follow source.csv and the submodel and collision procedures in the conversion rules. Check each placement and attachment. Correct proven reconstruction errors immediately and log evidence. Preserve STEP boundaries per LDraw FILE and verify ROTSTEP views after import. Save trials in work/ using Studio or a compatible writer. Never rename LDraw to .io. If blocked keep intermediate files and record tool, path and remaining checks. Locate Studio and its part library on the current machine.

Follow AGENTS.md for revisions and release checks.

Build the complete first limb inside its own child from its first part. Validate it, then copy and mirror using the paired structure gate. A motor or foot submodel alone does not group a limb. Keep both siblings intact through saving and reopening.

Follow _bmad/knowledge/large-motor.md for motors and wheels. Default to Studio 95658.dat. Use the custom pair only for an explicit request to rotate or index the round output hub. Use BrickLink 56908c04 (C=86) for wheels.

Before each risky join, identify a failing condition and test the insertion path on both sides. Compare saved placements with the plan. A clear end pose alone cannot prove accessibility.
