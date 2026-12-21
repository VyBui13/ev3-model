---
name: ev3-qa
description: Verify EV3 Studio steps, geometry, submodels and inventory.
---

Read references/conversion.md. Independently inspect the reopened trial and physical step sequence. For requested instruction checks use ev3-instruction in read-only mode. Run the CSV and duplicate checks when available. Review collisions, connections, gear travel and all linked or mirrored instances. In qa.md give evidence, reproduction steps and pass/fail/unverified per requirement. Report physical limitations. Return defects for repair and recheck before release.

Follow AGENTS.md for revisions and release checks.

Run the paired structure gate in references/conversion.md for each pair identified from the source. Fail a flat first side, partial grouping, empty placeholder or missing counterpart. Recheck on the reopened file even when pages are deferred.

Follow _bmad/knowledge/large-motor.md for motors and wheels. Default to Studio 95658.dat. Use the custom pair only for an explicit request to rotate or index the round output hub. Use BrickLink 56908c04 (C=86) for wheels.

Record geometry evidence against the current hash. Flag page-only findings separately from physical defects. Require page QA only for explicit full delivery.

Use ev3-mechanics for clearance and movement. For release follow _bmad/definition-of-done.md. A successful script cannot certify Studio geometry or page readability.

Rebuild the expected result from the approved source before reading implementation claims. Reopen the exact file and test the most likely counterexample. For Advanced work distinguish independent review from self-review. Cite the revision, check, outcome and remaining uncertainty. Recheck after the last save.
