Closes #552

## Summary
- Problem: the owner cannot see what an install would do before something is written.
- Change: `gw install OWNER/REPO --clone DIR --issue N` writes the decision file on its first run and prints the preview on a later one: every file with its decision, what is added, left out and newly ignored, workflows that start after the merge, blockers, the baseline, and the exact text of the PR. It stops when a merged CODEOWNERS gives a protected path away, when the labels do not fit the project, and when the setup issue is closed or has sub-issues. It reads only.
- Epic plan:

## Evidence
Tests start with "#552" and the criterion: `scripts/groundwork/install-preview.test.mjs`, and `scripts/gw.test.mjs` for the command.

| Criterion | Evidence (test name, command output, run link, screenshot link) |
|---|---|
| AC1 | "#552 AC6: install refuses in a project, checks its options, and runs itself through the wrapper with an absolute clone path" runs the command twice; "#552 AC1 the installer comes from the checkout that holds gw.mjs, never from the clone". |
| AC2 | "#552 AC2, AC4 the preview shows every part, keeps target text inert and closes only the setup issue": the printed text holds the returned body. |
| AC3 | "#552 AC3 a rerun counts the issues opened since, from the second of the baseline on, and refuses an issue that does not fit". |
| AC4 | The same test as AC2, with every section of the text and with names of the project that hold mentions, closing words and table signs. |
| AC5 | Both "#552 AC5" tests: `* @other` and a rule without owners after a merge, the warning after `keep`, missing and unfit labels, a closed setup issue and one with sub-issues. |
| AC6 | The test of the command, "#563 AC4", and the older tests of `start`, `check-issue` and `status`. |

## Executed checks
- [x] `node --test scripts/groundwork/install-preview.test.mjs scripts/gw.test.mjs` on the tests commit alone: the #552 tests fail
- [x] Full suite (`node --test`, all @@FILES@@ test files in two groups) on @@SHA@@: @@PASS@@ pass, 0 fail

## Unexecuted checks
- [ ] A real project: #428 rehearses it on a copy.

## Risk and rollback
- Risk: medium. It only reads, but the owner decides by what it shows.
- Known limits: issues opened between the baseline and the merge follow the ordinary rules; a rerun counts them. A text over 65,536 characters refuses.
- Rollback: revert this commit on `epic/334`; `start` and `status` do not change.

<!-- Only plan/E and epic/E PRs use this section; other PRs leave it empty. An empty section keeps the squash body empty. -->
## Release notes

## State  (checkpoint 0 · 2026-12-26 09:00 · claude-opus-5-6/claude-code · session {{SESSION_ID}})
Done:        none
In progress: claimed, nothing built yet
Next:        start the first acceptance criterion
Proven:      none
Unproven:    all
Rejected:    none
Gotchas:     none
Open:        none

## Review log
Reviewer: Kimi (k3.1-pro); writer: Claude. All rounds ran on the draft before the claim, together with #563; the code here is the reviewed code.
- Round 1, a project could put its own code where the installer is loaded from. answered: it is loaded from the checkout that holds `gw.mjs`, never from the clone; a test with traps in the clone holds it
- Round 1, `keep` on CODEOWNERS should stop when others own our protected paths. answered: the owner chose `keep`; the warning with its line stands in the text of the PR, and a test holds it (accepted by the coordinating session, D-95)
- Round 1, an issue opened in the second of the baseline was refused, not counted: fixed in @@SHA@@
- Round 2, pass, no findings

🤖 Generated with [Claude Code](https://claude.com/claude-code)

---
Agent: claude-opus-5-6/claude-code · session {{SESSION_ID}}
