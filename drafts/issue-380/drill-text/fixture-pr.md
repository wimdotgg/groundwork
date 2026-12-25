Closes #{{N}}

The owner merges this PR in the sitting, after the protected environment exists. Do not merge before the agent asks.

## Summary
- Problem: The Gate drill needs a signal workflow and a judge that writes the Gate check.
- Change: Add only the two prepared workflow fixtures.
- Epic plan:

## Evidence
| Criterion | Evidence (test name, command output, run link, screenshot link) |
|---|---|
| AC1 | The branch diff adds only `signal.yml` and `judge.yml`; both match the prepared fixtures byte-for-byte with LF endings. |

## Executed checks
- [x] `node --test "scripts/**/*.test.mjs"` with Git `/usr/bin` on PATH: 2030 passed, 0 failed on `origin/main` and this branch; no new failures.

## Unexecuted checks
- [ ] `security / zizmor` reports `dangerous-triggers` for `workflow_run` on purpose, so `Check` is red. No ignore comment is added because suppressions require the owner's `integrity-exception` label.

## Risk and rollback
- Risk: medium
- Rollback: Close the unmerged PR. After an approved fixture merge, revert only these two workflows.

## Release notes

## State  (checkpoint 1 · 2026-12-25T16:30:00Z · claude-opus-5-6/claude-code · session c762a175-06f5-4ccd-a9a8-34ccd1f24860)
Done: PR #53 is open; local preparation and validation are complete.
In progress: None; local preparation and validation are complete.
Next: The owner is sitting.
Proven: AC1 by local diff and byte comparison.
Unproven: GitHub signal, judge and Gate behavior until the controlled drill.
Rejected: Merging or arming this PR before the agent asks.
Gotchas: The fixture must not merge before the protected environment exists.
Open: Owner approval and the runbook's merge timing.

## Review log
- None.

---
Agent: claude-opus-5-6/claude-code · session c762a175-06f5-4ccd-a9a8-34ccd1f24860
