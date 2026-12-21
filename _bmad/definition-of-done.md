# Done

Default to model delivery. Both scopes require verified inventory, paired structure, geometry, motion, assembly order, requirements, Studio reopen and builder review. Model release requires neither model.ins nor instruction-qa.md. A requested audit reports gaps without changing release scope. Use full only when completed instruction pages are explicitly requested as a deliverable. Full additionally requires saved pages and review of every page in the reopened .io. Export only if explicitly requested.

1. Finish the trial and record the actual steps. Run node tools/gate.cjs prepare <id> <file.io> <scope> using model (default) or explicit full. Reuse the printed checklist for the same revision and context.
2. Record the SHA-256 in qa.md and builder-review.md plus instruction-qa.md for full delivery. Mark each JSON check pass only with concrete evidence. For an inapplicable feature give the verified reason. Leave unresolved checks pending. Distinguish digital checks from physical tests.
3. Run node tools/gate.cjs check <id> <file.io> <scope>. Changes to the file, brief, decisions or rules require a fresh review. Scripts check records and limited geometry. Reviewers must verify the evidence.

For release require explicit user selection. Follow tools/versions.md for existing builds. For the first release copy the verified trial to the canonical path exclusively, compare SHA-256 and retain evidence. Never replace an existing file through the first-release path. Record the outcome and any lessons.

After promotion audit tracked drafts and verify the retained hash using tools/versions.md. Report any incomplete cleanup separately.
