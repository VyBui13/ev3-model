# EV3 Large Motor

For every new build use the supplied [two-part template](../../assets/ev3/EV3%20Motor%20-%20Rotor%20Test.ldr) instead of the fixed 95658.dat. Leave existing models and medium motors unchanged unless requested.

- Assign a separate, independently editable submodel per motor. Its only children are the white case 99550c01.dat (15) and red hub 99617c01.dat (4) together in one step. Keep pins, axles and attached parts outside. No nested preview wrapper.
- In Studio import the template and group the pair. For LDraw use tools/motor.cjs with a unique instance ID. Insert its reference at the parent mounting pose and its definition once in the MPD. Never place a second fixed motor. Unlink copies before individual changes.
- Preserve the common local origin and case pose. The template starts at +45 degrees about local X. Use the source angle when known. Rotate only the hub relative to the case to match axle indexing. Recheck coupled parts, insertion path and full intended travel. Never change a constrained source pose just to clear an overlap. Record the angle and evidence or flag unresolved interference.
- Count each paired instance as one physical large motor (LEGO 6009430) in source.csv, actual.csv, inventory and handoff. Preserve the original mounting step. Do not instruct users to disassemble the motor. Check the saved Studio parts tray for separate digital halves.
- Reopen the saved .io and verify the two child IDs, aligned centers, independent hub rotation, connection clearance and no unintended extra steps. Report unverified checks.

Preview from the project root with node tools/motor.cjs left left.mpd 45. The preview is an import aid, not a finished Studio file.
