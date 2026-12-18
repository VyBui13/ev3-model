---
name: ev3-qa
description: Verify EV3 Studio steps, geometry, submodels and inventory.
---

Read references/conversion.md. Independently inspect the reopened trial and exported instructions. Run the CSV and duplicate checks when available. Review collisions, connections, gear travel and all linked or mirrored instances. In qa.md give evidence, reproduction steps and pass/fail/unverified per requirement. Report physical limitations. Return defects for repair and recheck before release.

Follow AGENTS.md for revisions and release checks.

Run the paired structure gate in references/conversion.md for each pair identified from the source. Fail a flat first side, partial grouping, empty placeholder or missing counterpart. Recheck on the reopened file even when pages are deferred.

For new EV3 Large Motors follow _bmad/knowledge/large-motor.md. Use one independent case-and-hub submodel per motor and count it once.

Before Instruction Maker apply ev3-budget. Defer pages below 40% remaining or while any part has unresolved interference, invalid alignment or unverified clearance. Record geometry evidence against the current file hash in qa.md.

Use ev3-mechanics for clearance and movement. For release follow _bmad/definition-of-done.md. A successful script cannot certify Studio geometry or exported pages.
