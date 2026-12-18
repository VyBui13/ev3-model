# EV3 model workshop

A BMAD-inspired workflow for BrickLink Studio 2.0 and LEGO Education EV3 45544. Includes 18 project skills and local utilities. The workflow guides an AI agent. It does not automate every Studio action.

## Start with an idea

Describe a lesson or action in your language. Example: "Design and build a small EV3 gate that opens when a hand approaches. My students are beginners. Choose the mechanism and deliver an .io."

The agent turns a teaching idea into an observable experiment, checks the mechanism and inventory, then follows the shared build and review rules. Delegate routine choices in one sentence. Spare parts and final selection still need explicit approval.

Ask for a design questionnaire if you need help. The [design brief](_bmad/templates/design-brief.md) is optional. To create it locally run `node tools/init.cjs drawbridge --design`. Existing briefs are preserved.

## Start here

1. Extract the complete folder, including .agents. Open it as the project root in Codex. Read AGENTS.md if using a different assistant.
2. Use Windows with Node.js 20+, PowerShell and tar.exe. Install Studio 2.0 for visual checks and export. No npm packages are needed. Run these commands from the root.

       node --test tests/workflow.test.cjs
       node tools/init.cjs crane

3. Fill instruction-input/crane/brief.md and add ordered source images or PDF. Ask for "parts crane" to inspect demand. Ask for "build crane" to proceed. Approve only the specific extra pieces available.
4. Review _bmad-output/crane/builder-review.md and the trial. Only explicitly select a final revision after inspecting the result.

## Requests

| Request | Result |
|---|---|
| parts crane | Inventory only |
| review crane p10-14 | Read-only review |
| fix crane v2 arrow p12 | Branch from v2 and edit |
| status crane | Progress only |
| resume crane | Continue verified work |
| final crane v3 | Explicit release request, removes tracked drafts after verification |

## Team use

Use a separate extraction per contributor. Assign one editor per model. See [team practice](_bmad/project-context.md), [workflow](_bmad/workflows/build.md), [quality gates](_bmad/quality-gates.md) and [version rules](tools/versions.md). The shared starter excludes model files, source documents, approvals, working reports and revision history. Transfer work in progress separately. Keep an independent archive if recovery after finalization matters.

## Maintenance

Run tests after changing rules or tools. Run node tools/package.cjs to create a new timestamped starter ZIP. Review shared skills, knowledge and templates for private details before distribution. The package includes the [LEGO reference PDF](.agents/skills/ev3-qa/references/45544.pdf). Check distribution permissions before sharing third-party assets. Use [change control](_bmad/workflows/change.md) and [release criteria](_bmad/definition-of-done.md).

For new EV3 Large Motors follow _bmad/knowledge/large-motor.md. Use one independent case-and-hub submodel per motor and count it once.

Geometry QA must pass before Instruction Maker. Below 40% remaining context, focus on the trial model and defer pages. If budget telemetry is unavailable, request model-only mode explicitly.

## Local self-check

Run `node tools/demo.cjs` on Windows with Node.js and tar.exe. It creates a temporary five-part rotating arm fixture, compares four saved steps against the plan and checks the expected arc ratio. Run `node --test tests/workflow.test.cjs` for regression tests.

Use `node tools/geometry.cjs <file.io>` for read-only screening of assembly references, transforms, duplicate poses and a specific 6587/32271 fit. Follow the [release checks](_bmad/definition-of-done.md) for Studio inspection and evidence. The demo cannot establish physical fit or instruction readability.
