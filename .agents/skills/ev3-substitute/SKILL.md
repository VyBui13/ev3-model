---
name: ev3-substitute
description: Diagnose unsuitable, unavailable or scarce parts at existing EV3 joints and propose function-preserving replacements from one LEGO Education 45544 set. Use for a guide, .io or named assembly. Route new functions to ev3-remix and counts alone to ev3-parts.
---

## Inspect without changing the model

Use ev3-resume to identify the selected revision and existing evidence. Accept a joint, symptom, photo, page or whole model. For a broad request scan repeated joints and inventory exceptions, then group identical cases. Ask for one missing view or reference only when it changes the decision.

- For a guide use ev3-analyst. Cite page, step and callout. For an .io inspect the saved hierarchy, instance path and local step. Keep design IDs, element IDs and colors distinct. Route uncertain mappings to ev3-research. Mark missing evidence unknown.
- Reproduce the symptom with ev3-debug. Separate incorrect placement, missing support, wrong connector, friction, blocked travel and stock shortage. A color difference alone does not prove a bad joint. Prefer restoring the documented pose when it solves the problem. Never silently change a faithful conversion.
- With ev3-mechanics identify what must stay fixed and what must move. Record mating holes, pin vs axle profile, spacing, insertion depth, stops, retention, load, required friction, motion range and assembly access. Check the adjacent links, both mirrored sides and every affected shared instance. Distinguish a part that fits from one that transmits the required torque.

## Compare alternatives

1. Prefer a direct replacement preserving both interfaces. Next consider a small connector assembly within the same mounting points. If the anchors, gear ratio or intended behavior must change, explain the trade-off and offer ev3-remix separately. Report no verified option when appropriate.
2. Verify each candidate element, color and kit quantity against [45544 inventory](../ev3-qa/references/45544.pdf). Use ev3-parts for whole-model demand. Count each physical instance once. For each element calculate revised demand = baseline - removed + added. Check the combined proposal across joints so the same spare cannot be promised twice. Include pieces released by disassembly only when available before reuse. Never count approved extras as kit stock.
3. Use the parts script compare function in memory or isolated candidate reports. Preserve source.csv, approved.csv, stock.json and existing approvals. A partial guide or unidentified stock cannot establish availability. Exclude options exceeding one kit from the kit-only recommendation. Explain shortages separately.
4. Reject incompatible interfaces or lost retention. Check clearance through intermediate poses and endpoints, axle alignment, assembly order and downstream access. Flag untested fit, motion or load explicitly. A stock match or geometry script alone cannot verify a joint.

## Report and stop by default

Use the user's language. Recommend the smallest viable change and explain why. Show one row per affected joint and option.

| Joint and evidence | Current part and cause | Remove / add with IDs and quantities | Revised demand / kit / left | Fit and uncertainty | Test |
|---|---|---|---|---|---|

Give a short installation sequence, a before/after movement or retention test and affected instruction steps. Identify what remains unverified. For a review use ev3-qa and ev3-handoff within scope. Do not create a draft for advice.

Only implement a specific authorized substitution. Follow ev3-remix change control, tools/versions.md and the shared build gates. Preserve the original and unrelated steps. Recount actual parts, retest linked and mirrored copies and verify geometry before pages. Spare approval, substitution approval and final selection are separate.
