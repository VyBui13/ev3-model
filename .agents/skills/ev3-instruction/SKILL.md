---
name: ev3-instruction
description: Audit saved BrickLink Studio instructions for missing cues, step order, 1:1 guides, Flip and submodel joins. Edit pages only on an explicit request outside the default BMAD build.
---

# Instruction Maker

## Audit by default

Run on request. Routine BMAD builds skip page authoring. Inspect the selected revision read-only. Do not open an editing session that initializes missing pages, save, export or create a revision for an audit. Use scripts/inspect-pages.ps1 <file.io> to check native page data. Counts alone cannot prove readability or correctness.

If pages are absent, report that once. Inspect available assembly steps for likely access problems and list required guides and joins by step. Mark page-specific checks unverified. Never invent page numbers or generate missing pages. For saved pages inspect the requested range plus adjacent transitions. Compare each side of a pair separately, including nested assemblies.

Report gaps first in the user's language. Use one row per finding.

| Page or step | Assembly | Criterion | Expected | Observed | Status | Suggested fix |
|---|---|---|---|---|---|---|

Use pass, missing, incorrect, unverified or N/A with a reason. Distinguish physical defects from visual omissions. Route physical blockers to ev3-debug. Page-only findings do not block model release. Record evidence for the exact revision in instruction-qa.md for a requested audit or full delivery. Stop after reporting unless edits were explicitly requested.

The following rules are audit criteria. Apply the editing actions only in the separate explicit edit mode.

## Walk the build

Replay each step from the previous physical state, including nested assemblies. Check hand access, support, axle entry and exit, pin insertion depth, cable routing and clearance before closing frames. Example: a crossbeam must not block the only path for a later axle. Check intermediate motions even if the finished parts fit.

Fix reconstruction mistakes against the source first. Within a step show the accessible insertion sequence with numbered visual cues. For original designs without a source, put prerequisites first. If the source itself appears blocked, recheck the view, step and joint. Never silently reorder a supplied build. Record the exact conflict and propose the smallest change for approval if unresolved.

## Page criteria

- **1:1 size guide**. For each newly used part longer than 7 LEGO units (L), insert a native 1:1 size guide on that step. Use verified nominal length, not projected screen size or the number of visible holes. Exactly 7L is exempt. Cover each distinct qualifying shape and length, with quantity for identical copies. Repeat when used in a later step. Never shrink a guide to fit. Reflow the page. If a part cannot be represented at actual size, flag it for review.
- **View and Flip**. Keep a stable view until a joint, entry side or insertion path would be hidden. Choose the smallest useful turn before the affected action. Keep a recognizable landmark visible. Insert a Flip indicator for every orientation change of the active assembly, including turns back and turns inside submodels. Match the axis and direction. Do not add Flip for zoom, pan or simply switching to a new assembly. Show moving hinges separately from whole-model rotation.
- **Attachment arrows**. At every completed child-to-parent attachment, including nested and mirrored instances, show the incoming child offset along the true insertion path in the illustration only. Point an arrow from its connector to the exact receiving pin, hole or axle. Use separate arrows for distinct interfaces where needed. Keep tips visible and avoid crossings. Verify both sides independently. Never move saved geometry to stage an illustration.

## Explicit edit mode only

Apply ev3-budget and require a geometry pass for this revision. Follow tools/versions.md. Edit a working copy inside Studio. Preserve model geometry, counts, step boundaries and both paired submodels. Never flatten either side or merge separate sequences into one x2 callout. Only initialize missing pages if creation was requested.

Save the trial .io, close and reopen it. Replay every saved page in Studio Instruction Maker. Do not export PDF, PNG or other files for delivery, previews or QA unless the user explicitly requests an export. Check readable part trays, unclipped guides, visible targets and matching Flip directions. Verify native 1:1 guides against part IDs and page boundaries. Do not claim physical print accuracy from a screen check.

Record page, scope, step, access result, required and shown guide IDs, view change and Flip, child and arrow destination, evidence and exceptions in instruction-qa.md. Use N/A only when no cue is required. Recheck neighboring pages after edits. Fail missing or misplaced cues. If Studio cannot be controlled or inspected, keep status unverified and identify pending edits.


[Studio Instruction Maker](https://studiohelp.bricklink.com/hc/en-us/categories/360002182253)

Follow AGENTS.md for revisions and release checks.

Follow _bmad/knowledge/large-motor.md for motors and wheels. Default to Studio 95658.dat. Use the custom pair only for an explicit request to rotate or index the round output hub. Use BrickLink 56908c04 (C=86) for wheels.

Defer requested edits below 40% remaining context or with unresolved clearance. An audit never authorizes fixes.
