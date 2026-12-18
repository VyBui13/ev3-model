---
name: ev3-instruction
description: Edit and verify BrickLink Studio Instruction Maker pages inside EV3 .io builds, including physical assembly order, 1:1 guides, Flip indicators and submodel attachment arrows.
---

# Instruction Maker

Keep both paired submodels intact. Map each side to its own printed sequence. Show each attachment at its actual step. Never flatten one side or collapse distinct sequences into a single x2 callout.

Apply to every new conversion after assembly and before QA, or to the requested existing model. Work on a versioned trial. Edit the actual Studio project using Step Editor and Page Design. A report or PDF alone is insufficient. Keep source geometry, part counts, submodels and printed step boundaries.

## Walk the build

Replay each step from the previous physical state, including nested assemblies. Check hand access, support, axle entry and exit, pin insertion depth, cable routing and clearance before closing frames. Example: a crossbeam must not block the only path for a later axle. Check intermediate motions even if the finished parts fit.

Fix reconstruction mistakes against the source first. Within a step show the accessible insertion sequence with numbered visual cues. For original designs without a source, put prerequisites first. If the source itself appears blocked, recheck the view, step and joint. Never silently reorder a supplied build. Record the exact conflict and propose the smallest change for approval if unresolved.

## Edit each page

- **1:1 size guide**. For each newly used part longer than 7 LEGO units (L), insert a native 1:1 size guide on that step. Use verified nominal length, not projected screen size or the number of visible holes. Exactly 7L is exempt. Cover each distinct qualifying shape and length, with quantity for identical copies. Repeat when used in a later step. Never shrink a guide to fit. Reflow the page. If a part cannot be represented at actual size, flag it for review.
- **View and Flip**. Keep a stable view until a joint, entry side or insertion path would be hidden. Choose the smallest useful turn before the affected action. Keep a recognizable landmark visible. Insert a Flip indicator for every orientation change of the active assembly, including turns back and turns inside submodels. Match the axis and direction. Do not add Flip for zoom, pan or simply switching to a new assembly. Show moving hinges separately from whole-model rotation.
- **Attachment arrows**. At every completed child-to-parent attachment, including nested and mirrored instances, show the incoming child offset along the true insertion path in the illustration only. Point an arrow from its connector to the exact receiving pin, hole or axle. Use separate arrows for distinct interfaces where needed. Keep tips visible and avoid crossings. Verify both sides independently. Never move saved geometry to stage an illustration.

## Verify

Save the trial .io, close and reopen it. Export the instructions and replay every page in order. Check readable part trays, unclipped guides, visible targets and matching Flip directions. Check guide dimensions at 100% actual-size output with page fitting disabled. Mark a physical print test unverified if unavailable.

Record page, scope, step, access result, required and shown guide IDs, view change and Flip, child and arrow destination, evidence and exceptions in instruction-qa.md. Use N/A only when no cue is required. Recheck neighboring pages after edits. Fail missing or misplaced cues. If Studio cannot be controlled or inspected, keep status unverified and identify pending edits.

Optional read-only inventory: scripts/inspect-pages.ps1 <file.io>. Counts XML objects only. Images may include Flip indicators. Counts cannot confirm visibility, scale, meaning, insertion access or coverage. If page data is absent, initialize Instruction Maker on the trial.

[Studio Instruction Maker](https://studiohelp.bricklink.com/hc/en-us/categories/360002182253)

Follow AGENTS.md for revisions and release checks.

For new EV3 Large Motors follow _bmad/knowledge/large-motor.md. Use one independent case-and-hub submodel per motor and count it once.

Before Instruction Maker apply ev3-budget. Defer pages below 40% remaining or while any part has unresolved interference, invalid alignment or unverified clearance. Record geometry evidence against the current file hash in qa.md.
