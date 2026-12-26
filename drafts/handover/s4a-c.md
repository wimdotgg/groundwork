# Handover s4a-c: #570, #571, #575, then #390

Paused by the owner on 2026-12-26. Start nothing before the pause is lifted, and claim only when the coordinating session (overseer) says so. Read this file, then the issue, then the folders named here. Rules: `../shared/how-to-work.md`.
No claim is held.

## Done
The review of stage 4A as one piece, at `a133103`. Reports, limits and evidence: `../issue-390`. It led to #570, #571, #572 (built by order s4a-5) and #575, and to D-97, D-98 and D-99.

## Order
1. **#570** (`../issue-570`): reviewed, pass. After #388: put it on the live epic, full suite, claim, PR, merge.
2. **#571** (`../issue-571`): written, not reviewed. Outside review first, then on top of the merged #570, full suite, claim, PR, merge.
3. #572 follows in order s4a-5.
4. **#390** (`../issue-390`): waits for #388, #570, #571. Closing PR, log entry, evidence.
5. **#575** (`../issue-575`): no code. After #572 and #393 (order s4b-6), before #389. #404 and #405 come after it.

## Good to know
- Check an issue text with `gw.mjs check-issue --issue N`, and links with `plan-lint`.
- A shell call that mixes long text with a GitHub API command is refused; write long text to a file with the editor tool.
- Nobody touches a Dependabot PR before #426 has landed (D-98).

Only on the first computer: worktree `overseer-epic-334-s4a-c-…`, folders `.artifacts/issue-390`, `issue-570`, `issue-571`.
