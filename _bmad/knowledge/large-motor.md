# EV3 motors and wheels

## Selection

- For new placements use the standard Studio EV3 Large Motor 95658.dat. Count one LEGO 6009430 per motor in either representation. Leave existing placements and Medium Motors unchanged unless requested.
- Only use the custom pair when the model description explicitly requires independent rotation or angular positioning of the round output hub relative to its case. Apply this per motor. Driving wheels, turning a linkage, mirroring a drive or finding an overlap alone does not qualify. Flag unresolved conflicts instead of silently switching motors.
- Use [BrickLink 56908c04, C=86](https://www.bricklink.com/v2/catalog/catalogitem.page?P=56908c04&C=86) for each road wheel, including driven and free wheels. Preserve ball casters, tracks and unrelated pulleys.

## Wheel mapping and checks

StudioPartDefinition2.txt maps BrickLink 56908c04 to LDraw 56908c03.dat. Place one assembly in Light Bluish Gray (LDraw 71). The shortcut contains rim 56908 and black tire 41897 (56 x 28 mm). Verify both children if the library differs. Avoid duplicate tires or separate rim placements. For physical inventory count one rim and one tire per assembly, without another assembly row. Verify axle engagement, retention, full wheel travel and ground clearance on both sides after reopening.

## Explicit rotating hub only

Use the supplied [two-part template](../../assets/ev3/EV3%20Motor%20-%20Rotor%20Test.ldr).

- Assign a separate, independently editable submodel per motor. Its only children are the white case 99550c01.dat (15) and red hub 99617c01.dat (4) together in one step. Keep pins, axles and attached parts outside. No nested preview wrapper.
- In Studio import the template and group the pair. For LDraw use tools/motor.cjs with a unique instance ID. Insert its reference at the parent mounting pose and its definition once in the MPD. Never place a second fixed motor. Unlink copies before individual changes.
- Preserve the common local origin and case pose. The template starts at +45 degrees about local X. Use the source angle when known. Rotate only the hub relative to the case to match axle indexing. Recheck coupled parts, insertion path and full intended travel. Never change a constrained source pose just to clear an overlap. Record the angle and evidence or flag unresolved interference.
- Count each paired instance as one physical large motor (LEGO 6009430) in source.csv, actual.csv, inventory and handoff. Preserve the original mounting step. Do not instruct users to disassemble the motor. Check the saved Studio parts tray for separate digital halves.
- Reopen the saved .io and verify the two child IDs, aligned centers, independent hub rotation, connection clearance and no unintended extra steps. Report unverified checks.

Preview from the project root with node tools/motor.cjs left left.mpd 45. The preview is an import aid.
