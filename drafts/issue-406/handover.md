# Handover p406-1 (issue #406): the lane starts from an event

> 2026-12-28, later: p405-1 put the patches on the rebuilt row; the trees below are those of the old one, the new ones are in `claim-notes.md`.

State 2026-12-28, 11:45 SAST. No claim, no write to GitHub. #406 waits for #405. A10 of #401 has passed: the lane ships. Overseer: {{SESSION_ID}}.

- **Result:** `.artifacts/c28/out/` in the worktree `overseer-epic-334-p406--37865733c2ac5209`. Start with `issue-406/claim-notes.md`.
- **For drafts/334:** the whole folder `out/issue-406/` in the place of `drafts/issue-406/`. New: `issue-text.md`. Changed: `b1-tests.diff`, `b2-change.diff`, `claim-notes.md`, `README.md`, `log-entry.md`, `handover.md`, `SHA256SUMS`. Unchanged: `a1-tests.diff`, `a2-change.diff`, `fallback-if-a10-fails.diff`, `contract.md`. `out/trees-rows.md` has the new rows for `trees.md`; the top `SHA256SUMS` has to be made again.
- **For rec-1:** `issue-text.md`: AC7, AC10 and a note in #406, the drill sentence in #408, four places in `lane-drills.md`.
- **Change:** `workflow_run` on `gate` and `release-please`. 400 lines in 6 files, none free.

## Evidence (base bb712135 and the row as in trees.md of 2026-12-27)
- Full suite on f156d046f7e6: 3,341 of 3,341 (1,104, 2,226, and `edit-guard` alone 11).
- End of the row, 826ac458d1ac: 1013 of 1013 (Look, Gate, kit, bootstrap tree). Fallback, d2f608e77710: 132 of 132 (touched files).
- Red first, b1: 38 of 42. actionlint, shellcheck, zizmor 1.31.1: no finding.
- Kimi k-pro, round 1: pass, no findings. Brief: `.artifacts/c28/review-R1.md`.

## Left
- s5-3 rebuilds #404, #598, #601, #590: at the claim apply again on its row and compare the diff.
- Unproven until #408: the live start by `gate`, and an update and merge through it.
- `C:/c` holds a stray clone of this session. The removal was refused; the owner may delete it.
- The tests' clones `.artifacts/c28/t-*` and `w` can go after the merge. `.artifacts/patches` is old and carries a private address: never use it.
