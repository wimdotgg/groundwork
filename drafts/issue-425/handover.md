> Saved 2026-12-26T20:03Z from the worktree of the thread. The stop on new work it names was lifted on 2026-12-26 at about 19:58Z; the thread still waits for its claim. On this branch the two patches, `contract.md` and `pr-notes.md` are here in `issue-425/`. `work`, `logs/`, `suite.sh` and `lint.sh` exist only in that worktree.
>
> **Changed 2026-12-26T23:09Z:** the five sweep drafts are rebuilt, and 5c is inside `issue-590/590-tests.diff`. The patches here were tested on the older ones (commit e7a51ad of this branch) and wait for the rebuilt #405.

# Handover p425-1: #425, settings drift report (2026-12-26, 20:55 SAST). Finished draft, waits for its claim.

No claim, no GitHub write, `apply-settings` never run. Paths under `.artifacts/`. The user asked for no new work after the running drafts (ADR-110).

## State
- `contract.md` is binding; later changes: at most 200 rows under "Nothing to do" (no 60,000 character cut), a repository field GitHub leaves out is `unreadable`, a server error on an App ID ends the run, import step 1 about `Gate` (#612, #614).
- `pr-notes.md`: Touches, decisions, what A18 and A19 change, text for #408, note for #389, known limits.
- Apply with `git apply --index` (`--3way` for the earlier ones) on the live epic: sweep 1a to 5b, 5c, 6a, 6b, then `8a-425-tests.diff`, `8b-425-change.diff`. SHA256SUMS beside them. #395 is merged as #608; #416 is not needed.
- 398 changed lines (limit 400), 9 files. Two lines are free.
- Tested code: clone `work`, tag p425-2 (36e1a87) on base425b (epic db512a5 plus the drafts above).

## Evidence
- Full suite p425-2: 3,289 of 3,289 in 90 files, logs `logs/suite-p425-2-{1,2}.log`. Run it with `sh suite.sh <tag> 1` and `2`.
- Failing runs before the change: `logs/red.log`; for the fixes of round 1 `logs/red-r1.log`.
- actionlint 1.7.12 and zizmor 1.31.1: no finding (`sh lint.sh <dir>`).
- Live, read only, with the agent App: 27 GETs, `logs/live-groundwork.md`. 27 rows unreadable, 4 drift: environment `main` missing, the `Gate` checks of `main` and `epic-branches`, the merge queue. All four are known.
- Kimi round 1: FAIL, two findings, both fixed. Round 2: PASS.

## At the claim
1. Change Touches as in `pr-notes.md`, then `plan-lint`.
2. Rebuild on the live epic; Kimi reads what changed; full suite in two halves.
3. If A18 (#401) or A19 (#396) is recorded: the places are named in `pr-notes.md`.
4. Post the text for #408 as a dated note.

## Unproven
- Reading with the keeper itself, and that the keeper has Actions, Contents and Issues read (A18).
- Writing the issue as `github-actions[bot]` in a real run, and the import of an existing ruleset name (A19).

## Review
Kimi (k3.1-pro): round 1 FAIL, round 2 PASS without findings, on p425-2. One round is left. The orchestrate session is ended, no lease and no process is left.
