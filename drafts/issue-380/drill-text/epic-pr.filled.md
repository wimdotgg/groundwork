Never merged; no issue; PR metadata is expected to be red.

## Summary
- Problem: The drill needs a disposable PR to stand in for an Epic landing during the sync probe.
- Change: Add one small documentation fixture.
- Epic plan:

## Evidence
| Criterion | Evidence (test name, command output, run link, screenshot link) |
|---|---|
| None | Documentation-only probe; there is no issue and no acceptance criterion. |

## Executed checks
- [ ] Local branch inspection: one documentation file on `origin/main`.

## Unexecuted checks
- [ ] Full suite and GitHub Actions: not required for local preparation; Actions runs after the PR opens.

## Risk and rollback
- Risk: low
- Rollback: Close the PR and its sync PR after the probe; never merge this landing stand-in.

## Release notes

## State  (checkpoint 1 · 2026-12-25T16:30:00Z · claude-opus-5-6/claude-code · session c762a175-06f5-4ccd-a9a8-34ccd1f24860)
Done: PR #58 is open; the local fixture is complete.
In progress: None; the local fixture is complete.
Next: The owner is sitting.
Proven: The branch adds only `docs/probe-380-epic.md`.
Unproven: Review and check behavior after the sync PR merges into this head.
Rejected: Merging this PR, attaching an issue or treating it as a real Epic landing.
Gotchas: Red PR metadata is intentional; another PR merges into this head during A7.
Open: Controlled sync-stand-in observations.

## Review log
- None.

---
Agent: claude-opus-5-6/claude-code · session c762a175-06f5-4ccd-a9a8-34ccd1f24860
