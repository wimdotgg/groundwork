# At `CLAIM 396`

Paths are relative to `.artifacts/p396/`. `W` = `node scripts/agent/token.mjs exec --`.

## 1. Rebuild when #395 has merged (about 15 minutes)
1. `bash r2/build.sh EPIC_SHA` (without a patch, because #395 is in the epic). It stops when an edit no longer applies.
2. `bash r2/suite.sh a` and `bash r2/suite.sh b` side by side, and `bash r2/checks.sh ACTIONLINT ZIZMOR`.
3. `node r2/exceptions.mjs`, `node load.mjs r2/wt-seed`: exact passes, every other case refuses; the files differ from the live rules only in the required checks.
If the merge commit of #395 has tree `b38379c500d0fa4bd3a44cfe2f37f7d6c9888b1d` (`git rev-parse COMMIT^{tree}`), and step 1 prints seed tree `3fd9f73ba50d1be5e1f70fc2093c2b74e3406180`, the suite and checks of 2026-12-26 cover it: only step 1 is needed.

## 2. Edit the issue before the first drill step
| Where | Change | Why |
|---|---|---|
| AC5 | Add: "The release PR is replayed from fixtures with the drill's own copy; a PR written by the release App belongs to #401." | The drill has no release App. Decided: ADR-82, D-107. The record says "replayed" |
| AC8 | Add: "The replay has a commit and an output instead of an issue and a PR." | The same |
| Verification, AC4 | "a drill Epic with one task": the task is its own integration task | `plan-lint` accepts it; one trip less for the owner |
| Context, Owner line | Three visits: reseed; mode, plan and `accepted`; the sitting at the computer | Counted again on 2026-12-26 |
AC14 (one sweep and one event judgement on `main`) is in the issue since 2026-12-26T16:33Z; steps 10 and 11 of `396-agent-steps.md` meet it.
Then run `plan-lint` once.

## 3. The gate record, before the first drill step (AC9 to AC13)
| AC | Command | On 2026-12-26 | Must be |
|---|---|---|---|
| AC9 | `W gh issue view 390` and `340`, `--json state,stateReason,closedAt` | both completed, 14:57:10Z and 14:59:36Z | the same |
| AC9 | `W node reread.mjs 380 381 382 383 384 385 387 480 481 388 390 569 570 571 572 575 588 591 600 484 485 496 > r2/reread-4a.md`, the same for stage 4B, then `node r2/record.mjs` | 22 tasks completed, no open blocker, every path on `epic/334` | the same |
| AC9 | the closing entry of stage 4A in `docs/overhaul/log.md` | seven answers | the same |
| AC9 | `W node scripts/agent/plan-lint.mjs 334 --json` and `next.mjs --json`, in the background, each to its own file | `plan-lint` exit 0, 144 tasks, no failures (16:44Z); `next` exit 0, #396 blocked by #395 alone | exit 0, no failures |
| AC10 | `grep -nE '#396\|#426\|#389\|#397' stage-4b.md` | steps 4 to 7, first live apply is #389 | the same |
| AC11 | spec 2.3 and `probes/stage-4-apps.md`, section A6 | Contents, Issues, Pull requests RW, Metadata R; the stand-in is App 15368 | the same |
| AC12 | `W gh api repos/wimdotgg/groundwork-drill/environments` and the same for `groundwork` | none; `admin` and `release` | no `main` in either |
| AC13 | `git diff --check`; `git show --name-only COMMIT`; `W gh run list --workflow admin-run.yml --limit 3` | newest run is a `check` of 2026-11-22T17:08:11Z | the commit holds `stage-4b.md` alone; no `apply-settings` |
Fill every FILL, commit it alone, then start the drill.

The agent App cannot list repository secrets or variables (HTTP 403). "No key" rests on the missing environment, and the record names environments only.
