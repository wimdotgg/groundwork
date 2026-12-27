> 2026-12-27: the patches in this branch are newer than this text: rebuilt on the repaired Gate of #396 (D-151). Trees, sizes and test counts below are the older ones; the new ones are in `trees.md`. An armed PR no longer waits (`row-differences.md`).

> Saved 2026-12-26T23:48Z from the worktree of the thread. On this branch the files of `issue-425/rebuilt/` lie here in `issue-425/` itself. `drafts/`, `rebuild/`, `logs/` and `suite3.sh` exist only in that worktree.

# Handover p425-1: #425, settings drift report (2026-12-27). Rebuilt draft, waits for its claim.

No claim, no GitHub write, `apply-settings` never run. Paths under `.artifacts/`.

## State
- **Start with `issue-425/rebuilt/claim-notes.md`.** The folder holds the patches, the A18 switch, the PR texts and the log entry. `drafts/8a`, `drafts/8b` and the `pr-notes.md` beside this file are the older draft.
- Base: `rebuild/src`, tag `base-425`, tree cdb18f15 as ordered. Draft: tag `rebuilt-425`, tree b819c1f0, 400 lines in 9 files, nothing free. A18 state without Actions read: tag `rebuilt-425-a18`, tree a3b496dd.
- Against the reviewed draft (p425-2) one line of code changed: the comment above `act`, which said that only that job has the key.
- No new refusal or stop comment; `assertVoice` runs on the WHAT, WHY and NEXT of the report.

## Evidence
- Suite on b819c1f0: 3,304 of 3,304 in 90 files, 0 failed, 0 skipped (634 + 2,659, and `edit-guard.test.mjs` alone: 11 of 11). Logs `logs/rebuilt-suite-{1,2,guard}.log`, run with `sh suite3.sh 1`, `2`, `guard`.
- Red run: `logs/rebuilt-red.log`, 4 of 71 fail. Both A18 states: 54 of 54 in the touched Gate tests, actionlint and zizmor without a finding.
- Live reading from before, agent App, read only: `logs/live-groundwork.md`.

## Texts for others
In `issue-425/rebuilt/pr-notes.md`: the spec text and two additions for #408, three additions to the owner's page of #389. Without them the import steps of the issue and visit 3.1 compete.

## Unproven
- Reading with the keeper itself and its three read permissions (A18). What GitHub does on importing an existing name (A19). The issue written by `github-actions[bot]` in a real run.

## Review
Kimi k-pro (k3.1-pro), round 1 on tree b819c1f0: PASS, no findings. The A18 switch was read, not applied by the reviewer. Not checked: live GitHub, App grants, a real import.
