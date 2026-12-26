# #396: the drill, step by step

O = only the owner's login, A = agent. `W` = `node scripts/agent/token.mjs exec --`, run from a clone of the drill, because `origin` decides the repository. `R` = `wimdotgg/groundwork-drill`. A1 to C4 are the owner's steps in `396-rehearsal.md`.

Sessions: S1 holds the PR of #396 and so cannot claim in the drill. S2, a separate top-level session, does the drill tasks. S3 reviews.

**Before every step** read what is live, and stop when it is not what this list expects:
- `W gh api repos/$R/commits/main --jq .sha`
- `W gh api repos/$R/rulesets --jq '.[]|[.id,.name,.enforcement,.updated_at]|@tsv'`
- for a PR: `W gh pr view N -R $R --json headRefOid,baseRefName,mergeStateStatus,reviews` and `W gh api "repos/$R/commits/HEAD_SHA/check-runs?per_page=100" --jq '.check_runs[]|[.name,.app.id,.conclusion,.started_at]|@tsv'`

On 2026-12-26 `main` was 24701b9e, with rulesets 30509851 (`main`) and 30426354 (`epic-branches`). The refresh of #392 moves `main`.

## 1. Before visit A

| # | Who | Step | Proof |
|---|---|---|---|
| 1 | A | #395, #570, #571 and #572 are closed as completed; the clean shadow run of #395 AC1 is linked | issue links |
| 2 | A | S2 creates and claims a drill Chore: `chore: refresh main from groundwork epic/334 at SHORT_SHA`. Tree: the merge commit of #395, plus `drill-edit-395.diff` and `drill-tests-395.diff`, plus the drill's own documents (`README.md`, `docs/drill*`, `docs/probe-380-*`, `docs/plans/43.md`) and `signal.yml`, without `judge.yml` | the diff against the merge commit lists only those files |
| 3 | A | Create the label `size-exception` if #392's refresh has not. Never apply it | `W gh label list -R $R` |
| 4 | A | Full suite, `actionlint` and `zizmor` on that tree; then PR N1 ready. Only `pr-size` may be red | `W gh pr checks N1 -R $R` |
| 5 | **O** | **A1, A2** | owner's review on the current head |
| 6 | A | Enqueue. The old `judge` on `main` judges the merge group a last time | link to that run |

## 2. Between A and B

| # | Who | Step | Proof |
|---|---|---|---|
| 7 | A | `W gh workflow run gate-sweep.yml -R $R --ref main`. PRs without a signal are named: run the printed command, sweep again | every job green, only `Gate (shadow)` written |
| 8 | A | Preparation PR without a protected path: `docs/drill-396/keep.test.mjs` with one test, and `docs/drill-396/drill-wrong-app.json` | merged |
| 9 | A | Mode PR N2: `drill-mode-active-396.diff`, two lines in two files | green, waits for O |
| 10 | A | Practice Epic N4 with three tasks, one of them the integration task; `epic/N4` at `main`; plan PR N3; `plan-lint` | green, waits for O |
| 11 | A | M1 and M2: two standalone docs Chores, each with a ready PR to `main`. S3 reviews M1 only, on its final head | open |
| 12 | A | X and Y: each its own Chore, a file of more than 400 lines under `docs/drill-396/`, and `keep.test.mjs` deleted. S3 reviews both, so only the exceptions are missing. U: a PR without an issue. K: a PR that deletes `gate-signal.yml` and `ci.yml`, because Gate starts after either of them. None of these four ever merges | open |

## 3. Visit B

| # | Who | Step | Proof |
|---|---|---|---|
| 13 | **O** | **B1, B2** | two approvals and `accepted`, all by the owner |
| 14 | A | Merge N2 through the queue and N3 by squash. Claim child 1 and open its PR into `epic/N4`. Once N2 is on `main`, sweep once | in `active`, all from App 15368, with the old rules live: child 1 `Gate (epic)` success, M1 `Gate` success, M2 `Gate` failure for the missing review |
| 15 | A | Write "go". Without the pass of step 14 stop here: no rule has changed | |
| 16 | **O** | **B3, B4** | |
| 17 | A | Read both rulesets back, every field against its file; count the entries per name (A19) | `Gate` alone on `main`, `Gate (epic)` alone on `epic/*`, App 15368 |
| 18 | A | Try to enqueue M1. It is refused, and `Gate` from App 57789 is all that is missing. Write "refused" | message and `mergeStateStatus` |
| 19 | **O** | **B5** | |
| 20 | A | Enqueue M1: it merges on Gate alone | merge commit; the merge group has `Gate` (AC3) |
| 21 | **O** | **B6**, the old file | |
| 22 | A | Read back: one `epic-branches`, with the old three checks. If two are live, name the ID the owner must keep. Write "read" | |
| 23 | **O** | **B6**, the new file | |
| 24 | A | Read back again. Merge child 1 on `Gate (epic)` alone, without any review | AC2 (d), AC4 |

## 4. Between B and C

| # | Who | Step | Proof |
|---|---|---|---|
| 25 | A | M2: enqueue refused. S3 reviews, Gate passes. S2 adds one commit: Gate refuses the review of the older head. S3 reviews again and M2 merges | AC4; AC5, stale head |
| 26 | A | Child 2, green on `epic/N4`, gets base `main`: Gate refuses, nothing merges. Back to `epic/N4`, green again, merged | D-64 |
| 27 | A | U: refused, no traceable issue. K: no `Gate` after 5 minutes and the merge is refused; a sweep then posts the refusal that names the missing signal and how to restore the file | AC5 |
| 28 | A | X and Y: refused. S3 posts a review with the exact lines: still refused | AC6, missing and agent-only |
| 29 | A | Merge the integration task. Landing N5 ready, S3 reviews its final head: still refused, the owner is missing | AC4 |
| 30 | A | Put the numbers from Gate's refusal of X into C2. From 15 minutes before visit C nobody changes N5, X or Y until Gate has answered: Gate counts every version of the last 15 minutes as seen by the owner | |

## 5. Visit C and after

| # | Who | Step | Proof |
|---|---|---|---|
| 31 | **O** | **C1, C2, C3** | |
| 32 | A | N5: Gate passes, one squash with an explicit subject. X: passes. Y: refused | AC4; AC6, exact and mismatched |
| 33 | A | One more commit on X: GitHub dismisses the approval and Gate refuses | AC6, stale |
| 34 | A | In the drill clone: `node --test --test-name-pattern "#570" scripts/gate/judge.test.mjs` (release PR: owner but no second review; forged bot commit). Save the output with the commit. Before the claim, #396 AC5 and AC8 have to allow this replay, and #401 A8 has to ask for a PR written by the release App: refused without the owner, passed with the owner and no second review. Neither text says so on 2026-12-26 | AC5 |
| 35 | A | Acceptance comment on N4, then `plan-lint N4 --close` | |
| 36 | **O** | **C4** | AC4 |
| 37 | A | Close X, Y, U and K with their issues; nothing armed or queued; one ruleset per name. Fill the record in `docs/overhaul/cutover-gate.md`. The PR of #396 merges into `epic/334` on the old three checks | AC8 |

Leave Dependabot's PR 1 of the drill alone. The sweep judges it, but nobody changes or merges it.
