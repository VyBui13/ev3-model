---
name: ev3-parts
description: Scan EV3 instructions before building, report the bill of materials against one 45544 kit and track user-approved spare parts per model.
---

# Before building

For original designs use the authored source.csv from ev3-design and its spec.md references instead of a PDF scan or printed BOM. Label quantities as planned until verified against the saved model. Apply the same kit and approval checks.

Read .agents/skills/ev3-qa/references/conversion.md. Work in _bmad-output/<id>/. Scan all supplied pages, parts trays, callouts, repeat labels and end inventory. Record missing pages. Use ev3-analyst to populate source.csv. Count one row per physical part, expanding nested and mirrored copies once. Exclude rotations, previous views and reattachment of existing parts. Reconcile against the printed BOM and flag discrepancies. Never infer a missing PDF from an existing model. Label any requested .io-only estimate separately.

Create stock.json as an array, one entry per required element and color. Verify kit quantities from .agents/skills/ev3-qa/references/45544.pdf. Use kit 0 only for confirmed absence. Use null for unknowns and unique temporary IDs for unidentified pieces. Example format

    [{"element":"6009430","name":"Large motor","color":"EV3","kit":2,"evidence":"45544 motor list"}]

Run node .agents/skills/ev3-parts/scripts/parts.cjs _bmad-output/<id> from the project root. Read parts.md and show the table in chat in the user's language. For long lists show all exceptions first and link the full table. Explain where extras first matter. Include the part ID, description, color, need, kit, extra, approved, remaining, unused kit quantity for listed types and page/step references. Report unknowns separately. Do not mark incomplete sources ready.

For an inventory-only request stop after reporting. Otherwise proceed if covered and verified. If short, ask the user to confirm the listed spare quantities or specify a subset. Treat "acp" as acceptance only of the current unambiguous table. Never assume spare availability. Record the response, model, quantities and source revision in spares.md. Add approved (integer) and approval (reference to that decision) only to authorized stock rows and rerun. Keep pending quantities visible. Revalidate when sources change. Approval covers only the listed extras for this model, never substitutions, other models or final sign-off.

Use generated inventory.csv for QA only when the report is ready. It contains kit plus approved extras. For an approved design change rerun with approved.csv as the optional last argument and preserve the original comparison. After building compare actual.csv with approved demand and limits. Reopen shortages if quantities change.

Follow _bmad/knowledge/large-motor.md for motors and wheels. Default to Studio 95658.dat. Use the custom pair only for an explicit request to rotate or index the round output hub. Use BrickLink 56908c04 (C=86) for wheels.
