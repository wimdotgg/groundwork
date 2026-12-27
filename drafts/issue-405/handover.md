> 2026-12-27: the patches in this branch are newer than this text: rebuilt on the repaired Gate of #396 (D-151). Trees, sizes and test counts below are the older ones; the new ones are in `trees.md`. An armed PR no longer waits (`row-differences.md`).

> Saved 2026-12-26T23:48Z from the worktree of the thread. On this branch the files of `rebuilt/` lie here in `issue-405/` itself. The Chore of `7-issue.md` is #613. Every other path (`work5`, `logs/`, `review/`) exists only in that worktree.

# Handover p405-1: #405, the lane `dependency` (2026-12-27, 01:26 SAST). Rebuilt draft, waits for its claim.

FINAL taken in. `CLAIM 405` comes after #400 and #590 have merged; keep this worktree. Nothing written to GitHub or the drill repository. No Dependabot PR touched (D-98). The owner lifted the pause on 2026-12-26 at 21:58 SAST.

## State
- Everything for the claim is in `issue-405/rebuilt/`: `claim-notes.md` (start here), `405-tests.diff`, `405-change.diff`, `SHA256SUMS`, `log-entry.md`, `pr-lines.md`, `changes-for-613.md`.
- `issue-405/drafts/` is the older version on the older base. Only `7-issue.md`, `7a` and `7b` (#613) still count. `5c` is inside the rebuilt #590.
- Base: epic db512a5 + `399-rebuilt.diff` + #594, #404, #598, #601, #590 as rebuilt by s5-3 = tree cf69077d74eb5c1165ec93e5f0ddefaffeab73c6.
- After the tests: dba0b3fb02795d229ba8ca29c3baac4fdab60eb1. Final: cdb18f159992e7fe17d402c066f3230b0c83ffb7.
- 399 lines (340 + 59), 15 files, exactly the Touches of the issue. 1 line is free: a review finding at the claim needs a trim elsewhere.
- Clone `issue-405/work5`, tags base405, p405-4-tests (6a only), p405-4 (final).

## Evidence
- Full suite on the final tree: 3295 of 3295, 89 files (633 + 2651 + 11, `edit-guard` alone). Logs `issue-405/logs/suite-p405-4-{1,2,3}.log`.
- Kimi k-pro, round 1: PASS, no findings. Two rounds are left. Brief `issue-405/review/brief4.md`.
- Failing run of the new conflict text: `logs/p1-red.log`. Static Gate import breaks AC8 of #399, this version does not: `logs/p1-ac8.log`.

## Changed against the draft Kimi passed before
- `cleanUpdates, withoutUpdates` load behind `requireGateFolder()` in `review-queue.mjs`. `inbox.mjs` needs no new Gate import.
- Accepted and recorded by the overseer: a conflict on a Dependabot PR has its own WHY and NEXT: wait for Dependabot, or ask the owner to comment `@dependabot recreate`. The text of #404 would have sent a session to repair the branch, against spec 10.2.
- `gate-sweep.yml`: one line, `permission-issues: write`. The header comment of `lanes.mjs` stays as #590 has it.

## Open
- Unproven until #401: writes on PRs with workflow files. Unproven live: an issue type on a repository without types, and whether Dependabot obeys the mention in the keeper's comment (#408).
- #613: see `changes-for-613.md`. Decided by the overseer (2026-12-27): the `assertVoice` helper checks only comments with the marker `gate-lanes`; the text of 7b stays.
- #408: `groundwork-reviewer/SKILL.md` still says a Dependabot PR has no linked issue.
