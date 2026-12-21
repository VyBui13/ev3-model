# EV3 Model Workshop

**LEGO Education EV3 45544** · **BrickLink Studio 2.0** · **20 AI skills**

Open this repository in Codex and describe what you need in your language. The examples below are chat prompts. Replace the example model name with your own.

[Setup](#setup) · [Choose a task](#choose-a-task) · [Joint replacements](#joint-replacements) · [Files](#files) · [Verification](#verification)

## Setup

1. Clone the repository and open its root, including the hidden `.agents` folder. For another assistant, start with [AGENTS.md](AGENTS.md).
2. Use Windows, PowerShell, Node.js 20+ and tar.exe. No npm install is needed. Use Studio 2.0 for visual checks. Instruction edits stay inside the .io. Export only on explicit request.
3. For an existing model, start with its ID or file path. For a new guide, run `node tools/init.cjs crane` in the terminal. Put the PDF or ordered images in `instruction-input/crane/` and fill in `brief.md`.

## Execution modes

The agent combines BMAD with selected [Superpowers](https://github.com/obra/superpowers) practices through the [local workflow](_bmad/workflows/execution.md). No plugin installation or special prompt is required.

| Mode | Example chat request | What to expect |
|---|---|---|
| Quick | `parts frog-bot` | Scoped inventory and exceptions |
| Standard | `build crane` | Short plan and verification against the guide |
| Advanced | `Diagnose why the motor braces still block assembly` | Reproduction, insertion checks and a fresh review |

Prefix a request with a mode to ask for more depth. Risk can raise the mode. For example, `Advanced review scorpion` remains read-only. Independent agents are optional. A single agent reports self-review when working alone. All modes retain approval, versioning, budget and no-export rules.

To check classification in the terminal, run `node tools/mode.cjs edit recurring`. The helper expects a task label and optional risk signals.

## Choose a task

| I want to... | Send this in chat | Result |
|---|---|---|
| Find a better connector | `substitute frog-bot front legs` | Joint diagnosis and kit alternatives |
| Check the whole model for unsuitable parts | `substitute scorpion` | Grouped findings and stock limits |
| Count parts from a guide | `parts crane` | Demand, shortages and unknowns |
| Find missing instruction cues | `audit instruction hand-competition-bot` | Read-only checklist and suggested fixes |
| Check instruction pages | `review crane p10-14` | Read-only findings |
| Add a new feature | `remix scorpion detachable sensor` | Upgrade ideas |
| Design from a lesson | `design a gate for beginners to learn about sensors` | Concept and student activity |
| Build from instructions | `build crane` | Trial based on the guide |
| Edit a specific version | `fix crane v2 arrow p12` | New working copy |
| Check or continue work | `status crane` or `resume crane` | Progress or next task |

For a new idea, ask for a questionnaire or use the optional [design brief](_bmad/templates/design-brief.md). Run `node tools/init.cjs drawbridge --design` to create it without replacing an existing brief. Ask for an **.io build** when you want a working file.

## Joint replacements

> The two front legs on frog-bot feel stiff. Check whether the pins are suitable. Keep the same motion and use only one 45544 kit. Show alternatives before editing.

```mermaid
flowchart TD
    A[Locate the joint and its copies] --> B{Placement error?}
    B -->|Yes| C[Explain how to restore the original fit]
    B -->|No| D[Compare connector profiles and movement]
    B -->|Unknown| E[Identify the missing evidence]
    D --> F[Check combined demand across the whole model]
    F --> G[Report viable options or the limiting constraint]
    G --> H{Specific change authorized?}
    H -->|Yes| I[Create a separate trial and retest]
    H -->|No| J[Stop after advice]
```

The [substitution skill](.agents/skills/ev3-substitute/SKILL.md) reports the problem location, part IDs, quantities removed and added, remaining stock, fit uncertainty and a test. A guide page or close-up helps locate a joint. Confirming remaining stock requires the complete model inventory.

**Example stock check** using illustrative quantities for one connector type

| Option | Currently used | Added | Kit total | Result |
|---|---:|---:|---:|---|
| One joint | 5 | 1 | 6 | Fits inventory |
| Both mirrored joints | 5 | 2 | 6 | Short by 1 |

A stock match still needs a mechanical check. If you choose a proposal, say **"Apply option A to both legs in a new trial. Keep the original."** Use [remix](.agents/skills/ev3-remix/SKILL.md) when you want a different mechanism or function.

## Files

| Path | Purpose |
|---|---|
| `instruction-input/<id>/` | Brief, guide and images |
| `_bmad-output/<id>/` | Status, inventory, QA and builder review |
| `_bmad-output/<id>/work/` | New model trials |
| `models/<id>/revisions/` | Working copies of an existing model |
| `models/<id>/<id>.io` | Selected final model |

## Verification

- Review the parts table. `acp` approves only the current unambiguous spare list for this model. Approve design changes separately.
- Inspect the trial and `builder-review.md`. BMAD delivers the model by default and preserves existing pages. Missing Instruction Maker pages do not block model release. Physical assembly order and clearance still matter.
- Request an instruction audit to check 1:1 guides above 7L, views, Flip, joining arrows and step access. The agent reports gaps without editing. Request page creation or edits separately if needed.
- **Final selection removes tracked drafts after verification.** Keep an independent archive if needed. Use `final crane v3` only after choosing that revision. See [versions](tools/versions.md) and [release checks](_bmad/definition-of-done.md).

### Local checks

Run from the project root in PowerShell.

```powershell
node --test tests/workflow.test.cjs
node tools/demo.cjs
node tools/geometry.cjs models/scorpion/scorpion.io
```

The demo checks four steps and the arc ratio of a temporary five-part arm. The read-only geometry scan checks references, transforms, duplicate poses and a specific 6587/32271 fit. Verify remaining collisions and motion in Studio. Check saved pages for requested audits or full delivery. Physical load and friction need hands-on tests.

### Team and maintenance

Use one working copy per contributor and one editor per model. Follow [team practice](_bmad/project-context.md), [build workflow](_bmad/workflows/build.md), [change control](_bmad/workflows/change.md) and [quality gates](_bmad/quality-gates.md).

## Motors and wheels

Use the standard EV3 Large Motor (95658) by default. Ask for an independently rotatable round hub to use the two-part motor. Use [56908c04 in Light Bluish Gray](https://www.bricklink.com/v2/catalog/catalogitem.page?P=56908c04&C=86) for wheels. See [Studio mapping and inventory](_bmad/knowledge/large-motor.md).

Run tests after changes. The optional starter package excludes models, source documents, approvals, working reports and revision history. Review shared files and distribution permissions for the [45544 inventory](.agents/skills/ev3-qa/references/45544.pdf) and third-party assets before sharing.

### Revision cleanup

Ask ?Clean up the revisions for hand-competition-bot and keep the current model.? The agent checks the file hashes and removes tracked drafts for that model. This is permanent. The current .io and history.json stay in place. Use `node tools/revisions.cjs audit hand-competition-bot` to inspect the pending list.
