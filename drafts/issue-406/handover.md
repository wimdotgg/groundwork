> 2026-12-27: the patches in this branch are newer than this text: rebuilt on the repaired Gate of #396 (D-151). Trees, sizes and test counts below are the older ones; the new ones are in `trees.md`. An armed PR no longer waits (`row-differences.md`).

> Saved 2026-12-26T23:48Z from the worktree of the thread. On this branch the files of `rebuilt2/out/` lie here in `issue-406/` itself, without `since-review.diff`. Every other path exists only in that worktree.

# Handover p406-1 (issue #406): rebuilt draft, waits for its claim

State 2026-12-27, 01:30 SAST. No claim, no write to GitHub or the drill. #406 waits for #405, its lane also for A10 of #401.
FINAL accepted by the overseer, all three decisions too. If A10 fails, the issue becomes a Bug (claim-notes.md). Next: wait for CLAIM 406, after #405 has merged; keep this worktree.

- Result: `.artifacts/rebuilt2/out/`. Start with `claim-notes.md` (states, trees, commands, what to read again). `log-entry.md` is for the PR body, `SHA256SUMS` covers all but `since-review.diff`.
- Patches: `a1-tests`, `a2-change` (first push), `b1-tests`, `b2-change` (release lane, needs A10), or after `a2` the `fallback-if-a10-fails`.
- Trees on base cf69077d: part A 4a610df6, A and B 5e24a412, A and fallback 9a4f7e18.
- Size: A and B 399 lines in 6 files, fallback 96 in 3.
- Checkout: `.artifacts/rebuilt2/w`, tags base406, a1-tests, a2-change, b1-tests, b2-change, fb, oldA, oldB.

## Evidence
- Suite, A and B: 3,321 of 3,321 (`suite1.log` 1,101, `suite2.log` 2,209, `suite3.log` 11, the last one `edit-guard` alone).
- Suite, A and fallback: 3,288 of 3,288 (`fb1.log` to `fb3.log`).
- On top of p405-1's rebuilt #405 (01:16 SAST): applies clean, tree 5893f233. Tests of the touched and shared files there: 217 of 217 (`on405a.log`, `on405b.log`); no full suite on that tree.
- Red first: `red-a.log` 1 of 4, `red-b.log` 34 of 38.
- actionlint 1.7.12 without shellcheck, shellcheck on each run block alone (SC2154 left out, variables from env), zizmor 1.31.1 offline: no finding. actionlint with `-shellcheck` hangs on this machine; use `rebuilt2/sc.mjs`.
- Kimi (k-pro) round 1: pass, no findings, on the difference to the draft it passed on 2026-12-26 and on the fallback. Two rounds left.

## Decisions taken here
- An armed release PR is merged when `CLEAN` and updated when `BEHIND`, like any other (corrected under D-151; before, it waited when `CLEAN`).
- Voice for red runs only; a run that waits prints one line, like the skips of `lanes.mjs`.
- AC8 is in part B, because the listed file exists only there.
