---
name: ev3-mechanics
description: Assess EV3 mechanical feasibility before building and verify joints, travel, support and insertion access before presentation.
---

Follow _bmad/knowledge/large-motor.md for motors and wheels. Default to Studio 95658.dat. Use the custom pair only for an explicit request to rotate or index the round output hub. Use BrickLink 56908c04 (C=86) for wheels.

Before assembly trace input to output. For each moving joint list axis, stops, intended travel and load. Check center spacing, shaft depth, keyed orientation, bush retention, gear mesh and direction. Consider support under load, pinch points, tipping, hand access, cable slack and ports. Mark irrelevant checks N/A with a reason. Prefer simple supported structures and accessible fasteners.

Use local part definitions and relevant _bmad/knowledge entries. Route uncertain dimensions to ev3-research. For ordinary external gear pairs, ideal output speed equals input speed times driver teeth divided by driven teeth. Do not claim measured torque or motor capacity from that ratio.

After assembly run node tools/geometry.cjs <trial.io> for baseline structure and axle-seat screening. Check each remaining mating interface in Studio. Trace the motion through both extremes and intermediate closest approaches including mirrored copies. Record units, poses, method, observed clearance and limits in qa.md. Discrete sampling alone cannot guarantee continuous clearance. Test resets and assembly access. For powered or loaded mechanisms identify physical checks still needed.

Unverified required clearance, invalid placements or unknown collisions block pages and release. Route defects to ev3-debug. Recheck the exact saved build after edits.