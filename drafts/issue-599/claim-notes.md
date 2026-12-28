# Claim notes for #599

**What:** `change.diff`, one file, `scripts/agent/edit-guard.test.mjs`, +22/-13. The guard is unchanged. No protected path. Title: `fix(hooks): make the edit guard tests independent of how busy the computer is`. Size S.

**Base:** `origin/epic/334` at b8f2ead (tree 49ebf47e2002; #404 is in it), then `drafts/order.txt` without the two patches of #404: tree 63cb2b8364e3. **With the diff: 537479936585.** Nothing in the row touches the guard or its tests; the diff also applies on b8f2ead alone. At the claim: `git apply --index change.diff`. It is a tests-only change, so one commit.

## Which tests could fail under load, and why
Two real-time limits were in reach of load: the guard's 10 s for all Git calls of one check, counted from process start, and the tests' own 15 s for the whole process (`spawnSync`/`execFile`).

| Tests | Limit in reach |
|---|---|
| denies tracked edits; branch allowlist; ignored files; external files; new file setup; linked worktree; denies spaces; denies a symlink | Both. Up to three Git calls in sequence per check |
| a slow Git call ... | Both, and nearest: 3 of the 10 s are a sleep. The endless half also compared real time with 15 s |
| fail open warnings; a failed branch call | Only the 15 s: the Git call is fake or ends at once |

The 100 ms timer in "a failed branch call" is safe: both events are in one process and the first needs no timer.

## Repair
- The guard counts its limit on `performance.now()`. The tests start it with `--import data:...`, which makes that clock stand still 120 s before zero. Real guard, real Git, real entry point; real seconds no longer use the limit up.
- "A slow Git call": the 3 s call is judged; a second call runs with the clock at 9,999 of 10,000 ms, is still running at the limit and must give "Git timed out". Then 3,000 < limit < 15,000 is compared as values. The limit is read from the guard's source, because importing the guard runs it on Node 24.0 and 24.1.
- The tests' own limit is 120 s instead of 15 s and now only catches a hang. Reason: the slowest whole test in the issue took 80.0 s for 22 checks, so no single check was near 120 s.

**Given up, say it in the PR:** a guard that wastes 15 to 120 s outside Git no longer fails a test. No real-time limit can tell that from a busy computer, and AC5 asks for exactly that limit to go.

## Evidence
Windows 11, Node 24.22.1, 8 processors shared with other sessions. Logs in `logs/`.

| AC | Proof |
|---|---|
| AC1, AC2 | Read the test; `logs/alone/` |
| AC3 | 20 of 20 green beside a load, 67 to 303 s per run. Runs 1 to 4 were beside the two halves of the full suite, the rest beside 4 busy loops |
| AC4 | Guard broken on purpose, each fails (`logs/break-*.log`): execFile limit removed; limit not shared; limit 2 s; limit 20 s; each call cut at 1.5 s; guard hangs, once for each of the three ways a test starts it (status null at 120 s). `test-integrity` run offline on the diff: pass |
| AC5 | `slow-git.mjs` makes every Git call of the guard 4 s longer. New file: 11 of 11, 240 calls. Old file: 8 of 11 fail, 10 calls cut at the limit. This is also the failing run that a Bug wants |

- Alone: 20 of 20 green, 26 to 185 s per run.
- Slowest whole test in the 40 runs: 116 s for its 22 checks (about 5 s each). The comment in the diff names the 80 s of the issue; the conclusion stands.
- Full suite in two halves, 94 files: 3,395 of 3,395 (1,733 + 1,662), 951 s.
- AC3 names two test groups as the load. Only 4 of the 20 runs had them, the order allowed a short load of 4 processes. If the wording must be met to the letter, repeat 16 runs beside two groups at the claim.
- Not proven here: the symlink test ends early on this computer (EPERM), in every run. CI on Linux runs it. Node 24.0 and 24.1 and other systems were not run.

## Review
Kimi k-pro. Round 1 fail: R1, the import of the guard on Node 24.0/24.1; repaired as above. Round 2 on the final diff: pass, no findings. All runs above are on the final diff.

## For #389
Fits `claim-notes.md` there: small, standalone, no protected path, no owner needed. It is a Bug, so Gate wants the failing run in the evidence: use the AC5 row. It still needs a review by another session on GitHub, and it stays unarmed until visit 2.
