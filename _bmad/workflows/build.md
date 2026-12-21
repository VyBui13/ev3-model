# Build workflow

Apply [execution modes](execution.md) within these phases. Use independent read-only checks when useful. Keep one editor and one current status record.

Follow _bmad/knowledge/large-motor.md for motors and wheels. Default to Studio 95658.dat. Use the custom pair only for an explicit request to rotate or index the round output hub. Use BrickLink 56908c04 (C=86) for wheels.

For original designs use ev3-design in place of steps 2 and 3. Apply ev3-education for lessons, ev3-pm for testable requirements, ev3-architect and ev3-mechanics for the mechanism and submodels. Map authored steps to requirements and run ev3-parts. Apply the same readiness check, then continue at step 4. Compare against the design plan and documented revisions.

1. Intake. Capture goal, ID, source and exact scope. Check existing work using ev3-resume. Start from templates/status.md. For an existing .io follow tools/versions.md before editing.
2. Analysis. ev3-analyst maps steps. ev3-research resolves ambiguities. ev3-parts reports demand, kit and extras. Apply definition-of-ready.md.
3. Planning. ev3-pm writes acceptance criteria. ev3-architect maps dependencies and submodels. Combine small edits into spec.md.
4. Assembly. ev3-builder follows the mapped sequence. Run ev3-mechanics on the saved assembly. Apply quality-gates.md. Use ev3-debug on defects.
5. Verify the reopened model with ev3-qa and ev3-handoff. Check step order, insertion access and motion. Preserve existing pages. Skip Instruction Maker authoring. For an explicit instruction audit run ev3-instruction read-only and report gaps separately.
6. Release. Apply definition-of-done.md. Only a user-selected final may be promoted. Record the final hash, retrospective and verified lessons.

Paths above refer to _bmad/ unless otherwise specified. For scope changes follow workflows/change.md.
