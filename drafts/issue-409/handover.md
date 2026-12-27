> 2026-12-27: the patches in this branch are newer than this text: rebuilt on the repaired Gate of #396 (D-151). Trees, sizes and test counts below are the older ones; the new ones are in `trees.md`. An armed PR no longer waits (`row-differences.md`).

> Saved 2026-12-27T00:18Z from the worktree of the thread. On this branch the files of `.artifacts/r4/` lie here in `issue-409/` itself, `review/result.md` as `reviews.md`. The clones and `logs/` exist only in that worktree. Both points about the note on #409 are corrected there; the first is a little wider than it says below: a call or a dispatch by name reaches the file too, and so does a workflow that only a tag starts.

# Handover p409-1 (#409): rebuilt on #405 and #406, ready for #425, waits for the claim

No claim: nothing is written to GitHub. #409 waits for #408. Everything is in `.artifacts/r4/`; `r3/` and the older files are history.

## State, 2026-12-27T00:05Z
- Patches: `409-tests.diff`, `409-change.diff`. Base 5893f233 (epic db512a5, #399, five sweep drafts, #405, #406 with part B). Final tree `61e22e91a698ee6e1a61a900c6a89634bc1c7782`.
- 400 lines, 17 files; none free. `claim-notes.md` names two lines that can be saved.
- Suite: 3,336 of 3,336 (1,374 and 1,951 side by side, `edit-guard.test.mjs` 11 alone). With #425: 3,345 of 3,345.
- Review: Kimi k3.1-pro pass, rounds 3, 4 and 5 (`review/result.md`). A change needs a new review and the overseer's word.

## Start at the claim with
`claim-notes.md`, then `pr-draft.md` with `log-entry.md`. For p416-1: `later-drafts.md` (no conflict, no red test).

## What Look knows now
- `gate-sweep.yml`: `choose`, `act` (with `permission-issues: write` of #405) and `drift` (#425), by exact lines. `plan` and `sweep` stay judged; they block nothing.
- `release-sweep.yml` (#406): only as an exact copy of the kit's file. If A10 fails and the file does not exist, nothing changes.
- Changed copies, and a real deploy beside them, stay blockers.

## Decisions
- An exact copy of `release-sweep.yml` under another name counts as ours (note of Kimi, round 4). A name that says deploy still blocks.
- A project with an older copy gets the blocker when a push reaches it: `kit-update` first.
- `docs/adopt.md` line 74 stays for #615.

## For others
- #399: "Gate in a project" step 4 (`docs/setup.md`) takes any green shadow run as proof of the key.
- #615: its guide has to say that `GATE_SWEEP_LANES` stays unset until the drill says `passed`.
- The note on #409 is wrong in two points: the defect blocks On only where a push starts a workflow with a dispatch that names no file, and #425 has nothing to add to the list.

## Clones in r4
`work` (final), `d1` to `d5` (states), `s2`, `later`, `later3`, `stateA*`, `old-*`, `try`, `step*`. All can go once the patches are saved.
