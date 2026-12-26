# #391: evidence and the exact read-only commands

Run on 2026-12-26 between 10:57Z and 11:35Z. `W` = `node scripts/agent/token.mjs exec --`, `G` = `-R wimdotgg/groundwork`. "Now" = the state on that day; run each again at the claim and fill `stage-4b.md`.

| AC | Command | Now | Must be |
|---|---|---|---|
| AC1 | `W gh issue view 390 $G --json state,stateReason,closedAt` | OPEN | CLOSED, COMPLETED |
| AC1 | `W gh issue view 340 $G --json state,stateReason,closedAt` | OPEN | CLOSED, COMPLETED |
| AC1 | `W gh api "repos/wimdotgg/groundwork/issues/340/sub_issues?per_page=50" --jq '.[]\|[.number,.state,.state_reason,.closed_at]\|@tsv'` | 9 completed, #386 not planned, #388 and #390 open | all closed; #386 stays not planned |
| AC1 | the same for 341 | #394, #398, #484, #485, #496 completed, 7 open | the open ones fill the task table |
| AC1 | `W node reread.mjs 380 381 ...` (this folder): per task state, open blockers, number of criteria, merged PR, Touches on `epic/334` and on `main` | **pass** for 13 closed tasks: no open blocker, every path on `epic/334`, none landed on `main`; saved in `reread-4a.md`, stage 4B with #389 and #397 in `reread-4b.md` | the same with #388, #390, #570 and #571 closed |
| AC1 | `W gh api repos/wimdotgg/groundwork/issues/391/dependencies/blocked_by --jq '.[]\|[.number,.state]\|@tsv'` | 390 open | 390 closed |
| AC1 | `git show origin/epic/334:docs/overhaul/log.md`, the closing entry of stage 4A | no such entry yet (written by #390) | seven answers, one per invariant |
| AC1 | `W node scripts/agent/plan-lint.mjs 334 --json` | **pass**: `ok: true`, 144 tasks, no failures. It can take over 2 minutes; start it in the background | the same |
| AC1 | `W node scripts/agent/next.mjs --json` | exit 0, nothing ready; #391 blocked by 1 | #391 offered, or this session holds it |
| AC2 | `grep -nE '#396\|#426\|#389\|#397' docs/overhaul/gates/stage-4b.md` | **pass** on the draft: steps 4 to 7, first live apply is #389 | the same |
| AC3 | `git show origin/epic/334:docs/overhaul/probes/stage-4-apps.md`, section A6 | **pass**: the stand-in posted `Gate` on all four events, App ID 15368 | the same |
| AC3 | `git show origin/epic/334:docs/spec.md`, section 2.3 | **pass**: Contents, Pull requests, Issues read and write; Metadata read | the same |
| AC4 | `W gh api repos/wimdotgg/groundwork-drill/environments --jq '[.environments[].name]'` | **pass**: none | none named for the keeper |
| AC4 | `W gh api repos/wimdotgg/groundwork/environments --jq '[.environments[].name]'` | **pass**: `admin`, `release` | no `main` |
| AC5 | `git diff --check origin/epic/334...HEAD` and `git diff --name-only origin/epic/334...HEAD` | not possible yet | clean; `docs/overhaul/gates/stage-4b.md` alone |
| AC5 | `node --test "scripts/**/*.test.mjs"` in two groups | on the claim's commit | all pass |
| AC5 | `W gh run list $G --workflow admin-run.yml --limit 5 --json createdAt,displayTitle,status` | **pass**: newest run is a `check` of 2026-11-22T17:08:11Z | no `apply-settings` since the claim |

The agent App cannot list repository secrets or variables (HTTP 403), so "no key" rests on the missing environment and on no owner step having created one. The record says so by naming the environments only.

