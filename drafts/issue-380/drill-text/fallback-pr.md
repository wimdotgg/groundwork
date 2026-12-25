Closes #{{N}}

Do not merge before the agent asks. Open this PR only when GitHub starts no signal run for the `pull_request` event.

## Summary
- Problem: GitHub can start no signal run for the original `pull_request` event.
- Change: Add the prepared `pull_request_target` signal with empty permissions and no head-code execution.
- Epic plan:

This fallback applies after the fixture merge and must then be updated from `main`. The original branch starts before `main` contains `signal.yml`. To refresh it, the agent checks out the renamed `issue/N` branch, runs `git merge origin/main`, resolves the add/add conflict by replacing `.github/workflows/signal.yml` with the complete prepared `signal-target-fallback.yml` content, stages that file, and commits the merge through the token wrapper. It keeps `judge.yml` from `main` and makes no other edit. Only then does it push and open this PR.

## Evidence
| Criterion | Evidence (test name, command output, run link, screenshot link) |
|---|---|
| AC1 | The initial branch adds only `signal.yml`, byte-identical to the prepared fallback with LF endings; the refreshed branch also carries the fixture merge from `main`. |

## Executed checks
- [x] `node --test "scripts/**/*.test.mjs"` with Git `/usr/bin` on PATH: 2030 passed, 0 failed on `origin/main` and this branch; no new failures.

## Unexecuted checks
- [ ] Post-refresh local suite and GitHub Actions: run after the fixture merge and branch refresh.

## Risk and rollback
- Risk: medium
- Rollback: Close the unmerged PR. If merged during the fallback drill, revert `signal.yml` after the probe.

## Release notes

## State  (checkpoint 1 · 2026-12-25T16:30:00Z · claude-opus-5-6/claude-code · session c762a175-06f5-4ccd-a9a8-34ccd1f24860)
Done: Prepared the fallback issue, PR text and initial branch.
In progress: None; initial-branch preparation and validation are complete.
Next: Hold; after the fixture merge and failure classification, refresh from `main` exactly as described above.
Proven: AC1 for the initial branch by local diff and byte comparison.
Unproven: Refreshed merge result and GitHub fallback behavior.
Rejected: Opening or merging this PR outside the documented fallback case.
Gotchas: The initial commit predates fixture `signal.yml`; refreshing causes an intentional add/add conflict.
Open: Whether the first signal requires this fallback.

## Review log
- None.

---
Agent: claude-opus-5-6/claude-code · session c762a175-06f5-4ccd-a9a8-34ccd1f24860
