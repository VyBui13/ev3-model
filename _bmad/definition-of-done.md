# Done

Default to full delivery. Use model only when the user explicitly excludes instructions. A budget deferral leaves a trial. Both scopes require verified inventory, paired structure, geometry, motion, assembly order, requirements, Studio reopen and builder review. Full delivery also requires saved instructions and review of every exported page.

1. Finish the trial and record the actual steps. Run node tools/gate.cjs prepare <id> <file.io> <scope> using model or full. Reuse the printed checklist for the same revision and context.
2. Record the SHA-256 in qa.md and builder-review.md plus instruction-qa.md for full delivery. Mark each JSON check pass only with concrete evidence. For an inapplicable feature give the verified reason. Leave unresolved checks pending. Distinguish digital checks from physical tests.
3. Run node tools/gate.cjs check <id> <file.io> <scope>. Changes to the file, brief, decisions or rules require a fresh review. Scripts check records and limited geometry. Reviewers must verify the evidence.

For release require explicit user selection. Follow tools/versions.md for existing builds. For the first release copy the verified trial to the canonical path exclusively, compare SHA-256 and retain evidence. Never replace an existing file through the first-release path. Record the outcome and any lessons.
