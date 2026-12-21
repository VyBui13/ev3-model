# Studio conversion

## Source contract

Treat the supplied build as correct. Match each printed step and substep one to one, including order, callouts, rotations, insertion side and attachment timing. Never merge, split, reorder or move parts between steps. A page can contain several steps. A new view alone does not add a step.

Use one [45544 kit](45544.pdf) ([LEGO inventory](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltaf75c010020dcf87/5ec7f38823113b7a82b6e834/ev3-design-engineering-element-survey.pdf?locale=en-us)). Map Studio IDs to LEGO element IDs by shape, length, holes, variant and color. Use verified aliases only. Record shortages and unknowns in exceptions.md with page, step, original, in-kit alternative and downstream effects. Ask before changing any physical part, color or design. Keep source.csv intact and record approved changes in approved.csv.

## Submodels first

- Preserve source subassemblies. Prefer named submodels for claws, paired arms, wheels and repeating modules. Choose a stable local origin at the mounting joint. Keep final mounting pins in the parent when installed there.
- Build and check one side first. Use linked copies for identical geometry with identical internal steps. Rotate or translate a copy if sufficient. For a true mirror, copy, unlink before independent edits, then mirror about the documented symmetry plane. Name variants claw-L and claw-R. Check each against its own source view. Preserve intentional asymmetry, axle stops, pin direction, motor ports and cable routing. Never invent a reflected physical part.
- Verify child steps and parent attachment after reopening the .io. Check printed counts and callouts only for requested page work. Keep separately printed builds separate even if identical. Count every physical instance.
- [Studio linked copies](https://studiohelp.bricklink.com/hc/en-us/articles/7124823329815-Linked-submodels)

## Paired structure gate

1. For mirrored legs, claws, arms and similar modules create two complete siblings under the intended parent. Start inside the first child. Never use Main as the first limb. Keep nested assemblies inside their respective limbs.
2. Copy the verified first child, unlink the copy and mirror it about the planned plane. Keep each custom motor independently editable. Check pin direction, stops, ports, rotor angles and joints on both sides. For identical non-handed repeats, use two linked placements only where compatible with the motor and instruction rules.
3. Reuse geometry while mapping steps separately. Preserve deliberate differences in order and parts. If Studio introduces extra steps, adjust the callouts and page layout. If still incompatible, report the conflict before changing the source sequence or flattening a side.
4. Check each planned pair on the saved trial before page design and after any regrouping. Example from the project root:

       node .agents/skills/ev3-qa/scripts/check-pair.cjs trial.io @root leg-l leg-r

   Quote '@root' in PowerShell. For nested pairs use the parent FILE name. Use the same child name twice only for linked repeats. The script checks reachable references and nonempty children. Independently compare each child's expanded parts with the plan, inspect the parent for leaked parts and verify reflected mounting points. Record both names, source ranges, differences and outcome in qa.md.

## Collision repair

1. Save a known-good checkpoint. After each complex placement, attachment, mirror or linked edit, inspect the child and assembled parent with Studio Collision enabled. Check insertion paths, pivot travel and gear clearance through the source range. Inspect from multiple angles. Distinguish valid pin engagement from solid penetration. [Studio Collision](https://studiohelp.bricklink.com/hc/en-us/articles/5412820155927-Collision) can miss or misreport contacts.
2. Trace each suspect pair to the first divergent step. Compare source views and mating holes against the actual part, parent transform, axis, depth and hinge angle. Check for duplicate placements. If the evidence uniquely establishes a reconstruction error, automatically restore that placement or remove a proven extra instance. Correct the parent transform if the entire child is displaced. Edit a shared definition only for a shared error.
3. Never nudge for clearance, scale, trim, swap parts, change holes, hide collisions or reorder steps to force a fit. If uncertain or the same conflict persists, roll back the failed fix, keep the last valid state and report the exact scope, step, parts and missing evidence. Continue independent work.
4. Record before/after poses and source evidence in qa.md. Recheck affected steps, every linked copy, mirrored partner, parent, downstream motion and step order. No unresolved overlaps may pass.

## Evidence in _bmad-output/<id>/

Use UTF-8 CSV. inventory.csv has element,limit,evidence for each used LEGO ID with kit quantity plus approved spares and evidence for both. Use this header for source.csv and independently observed actual.csv

    seq,scope,step,kind,element,location,orientation,source

Use consecutive global seq from 1, instance path as scope and printed label as step. One row per added part (kind part, element ID) or action (kind action, operation and target). Use the same hole, face and axis conventions in both tables. Record each table's own page or image under source. Expand x2 in both tables with unique paths while keeping printed x2 in Studio. Attaching an existing child is an action. Do not count its parts twice. Keep a mapping from internal submodels to printed scopes.

## Release checks

Run from .agents/skills/ev3-qa/scripts/ with actual file paths

    ./find-duplicates.ps1 trial.io
    ./check-steps.ps1 source.csv actual.csv inventory.csv

Use approved.csv if applicable. If script execution is unavailable, report this and perform equivalent checks where possible. The first script flags repeated part IDs at matching world poses in model.ldr, ignoring color. It cannot detect partial overlaps. The second compares normalized rows and quantities. Neither proves physical fit.

Reopen the trial in Studio and inspect Step Editor. Compare every saved step and cumulative assembly against the source. Verify the final mechanism. Keep trials unverified until source and geometry checks pass. Only for requested page review or explicit full delivery, check saved views, part trays, arrows and callouts with ev3-instruction.

Follow AGENTS.md for revisions and release checks.
