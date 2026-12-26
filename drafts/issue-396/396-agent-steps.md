# #396: the drill, step by step

O = only the owner's login, A = agent. `W` = `node scripts/agent/token.mjs exec --`, run from a clone of the drill, because `origin` decides the repository. `R` = `wimdotgg/groundwork-drill`. 1.1 to 3.7 are the owner's steps in `396-rehearsal.md`.

Sessions: S1 holds the PR of #396, so it cannot claim in the drill. S2, a separate top-level session, does the drill tasks. S3 reviews. All three are running before a visit starts.

**Before every step** read what is live, and stop when it is not what this list expects:
- `W gh api repos/$R/commits/main --jq .sha`
- `W gh api repos/$R/rulesets --jq '.[]|[.id,.name,.enforcement,.updated_at]|@tsv'`
- for a PR: `W gh pr view N -R $R --json headRefOid,baseRefName,mergeStateStatus,reviews` and `W gh api "repos/$R/commits/HEAD_SHA/check-runs?per_page=100" --jq '.check_runs[]|[.name,.app.id,.conclusion,.started_at]|@tsv'`

AC14 is steps 10 and 11: both runs must end before N2 merges, on the reseed commit.

On 2026-12-26 at 16:20Z `main` was 6fb59b8, with rulesets 30509851 (`main`) and 30426354 (`epic-branches`), no environment, and one open PR: Dependabot's #1.

**Times** come from the drill's runs of 2026-12-26: `ci` about 1 minute, one trip through the merge queue about 2, a sweep about 1. The rest is the agent's own work and is an estimate.

## 1. Before visit 1 (no owner, about 30 minutes)

| # | Who | Step | Proof |
|---|---|---|---|
| 1 | A | The gate record `stage-4b.md` is committed on `issue/396`, and every condition of AC9 holds. If one fails, the drill does not start | commit |
| 2 | A | #395 is closed as completed; its clean shadow run is linked | issue link |
| 3 | | Moved to step 13, so that the reseed is exactly the tree that was tested | |
| 4 | A | `build.sh EPIC_SHA` builds the reseed tree: the merge commit of #395, plus `drill-edit-395.diff` and `drill-tests-395.diff`, plus the drill's own documents and `signal.yml`, without `judge.yml`. Full suite and `checks.sh` on that tree | logs; the diff against the merge commit lists only those files |
| 5 | A | S2 claims a drill Chore `chore: refresh main from groundwork epic/334 at SHORT_SHA` and pushes that tree. PR N1 ready. Only `pr-size` may be red. No file's diff is above 40 KB, so `test-integrity` sees every patch and no split like #78 is needed; check this again if the epic moved | `W gh pr checks N1 -R $R` |
| 6 | A | Create the label `dependencies`. Without it Gate judges Dependabot's PR as an ordinary one. Never apply it: it counts only when Dependabot does, so #1 stays an ordinary PR until Dependabot labels it itself | `W gh label list -R $R` |
| 7 | A | Write the issues: practice Epic N4 with **one** task T (it is its own integration task, `plan-lint` accepts that), and a Chore each for the mode PR, M1, M2, X, Y and K. U has no issue on purpose. Prepare all branches locally | issue links |
| 8 | **O** | **Visit 1** (1.1, 1.2) | owner's review on the current head |

## 2. Between visits 1 and 2 (about 15 minutes, step 13 beside 10 to 12)

| # | Who | Step | Minutes | Proof |
|---|---|---|---|---|
| 9 | A | Enqueue N1. The old `judge` on `main` judges the merge group a last time | 3 | link to that run |
| 10 | A | `epic/N4` at the new `main`; plan PR N3 (`- #T` in the plan). This also is the event judgement on `main`: `gate.yml` judges it from `main` | 2 | `Gate (shadow)` from App 15368 on N3; run link |
| 11 | A | One sweep on `main`: `W gh workflow run gate-sweep.yml -R $R --ref main`. For a PR named as missing run the printed command and sweep again | 2 | every job green, only `Gate (shadow)` written: the clean shadow run |
| 12 | A | Only now mode PR N2: `drill-mode-active-396.diff`, two lines in two files | 2 | green, waits for O |
| 13 | A | Preparation PR, no protected path: `docs/drill-396/keep.test.mjs` with one test, and `docs/drill-396/drill-wrong-app.json`; merged on the old checks, about 3 minutes. Then push M1, M2, X, Y, U and K as ready PRs. M1 and M2: standalone docs Chores. X and Y: a new file of more than 400 lines under `docs/drill-396/` and `keep.test.mjs` deleted. U: no issue. K: deletes `gate-signal.yml` and `ci.yml`, because Gate starts after either; read after 5 minutes that it has no result. X, Y, U and K never merge | 8 | open |
| 14 | **O** | **Visit 2** (2.1 to 2.3) | | two approvals and `accepted`, all by the owner |

## 3. Between visits 2 and 3 (about 15 minutes)

Steps 15 and 16 run side by side with 17.

| # | Who | Step | Minutes | Proof |
|---|---|---|---|---|
| 15 | A | N2 through the queue, on the old three checks. Then one sweep: it judges every open PR again, because a shadow result counts as proof that the signal works | 5 | in `active`, all from App 15368, old rules live: M2 `Gate` failure for the missing review; X and Y refused for size and integrity (AC6, missing); U refused for the issue; K refused with the missing signal and how to restore it (AC5) |
| 16 | A | N3 by squash. S2 claims T, opens its PR into `epic/N4`; landing PR N5 as a draft | 5 | T has a passing `Gate (epic)` while the old checks decide |
| 17 | A | S3 reviews M1, X and Y on their final heads, X and Y with the exact exception lines | 4 | M1 `Gate` success; X and Y still refused (AC6, agent-only) |
| 18 | A | Put LINES/FILES from Gate's refusal of X into 3.3. Write `1-main.json`, `2-epic-branches.json` (both from the drill's `main`) and `3-drill-wrong-app.json` into the owner's `Downloads\drill-396`. Without the passes of 16 and 17 stop here: no rule has changed | 1 | hashes equal the files on `main` |
| 19 | A | Nobody pushes to X, Y or N5 from now on without need. An approval covers the head the owner saw. A later push voids it, unless Gate recomputes it as a clean update from the base | | |

## 4. Visit 3

Left column: minutes after the owner writes "imported".

| Min | Who | Step | Proof |
|---|---|---|---|
| before | **O** | **3.1, 3.2** | |
| 0 | **O** | **3.3** | |
| 0 to 1 | A | Read both rulesets back, every field against its file; count the entries per name (A19). The bypass list is the only part the agent cannot read: the owner reads it in 3.2. Compare the two exports with the live rulesets saved before, put them into the folder as `4-old-epic-branches.json` and `5-old-main.json`. If one differs, use the export and name the field | `Gate` alone on `main`, `Gate (epic)` alone on `epic/*`, App 15368 |
| 1 to 2 | A | Try to enqueue M1: refused, and `Gate` from App 57789 is all that is missing. Write **"refused"** with the link of `drill-wrong-app` | message and `mergeStateStatus` (AC5) |
| 2 | **O** | **3.4** | |
| 2 to 4 | A | T, green on `epic/N4`, gets base `main`: Gate refuses, nothing merges. Back to `epic/N4`, green again | D-64 |
| 4 to 5 | A | Merge T on `Gate (epic)` alone, without any review, with the chained command. Write **"merged on Gate"**. M1 enqueued: it merges on Gate alone | AC2 (d), AC4; AC3 |
| 5 | **O** | **3.5**, the old file, "old" | |
| 6 | A | After "old": read back. If two `epic-branches` are live, send the link of the one that requires `Gate (epic)`, chosen by its checks and never by its age. With one left, the old three checks on it, write **"read"** | AC2 (e) |
| 7 | **O** | **3.5**, the new file, "new" | |
| 5 to 9 | A | N5 ready at the head after T; `ci`; S3 reviews that head; Gate refuses: only the owner is missing. Write **"landing"** | AC4 |
| 8 | A | After "new": read back. If two are live, send the link of the one with the old three checks. With one left: every field as at minute 1 | AC2 (e) |
| 10 | **O** | **3.6**, only after the read-back of minute 8 | |
| 11 to 14 | A | Gate passes; one squash with an explicit subject. Acceptance comment on N4 (written before the visit), `plan-lint N4 --close`. Write **"landed"** | AC4 |
| 15 | **O** | **3.7** | AC4 |

If the owner writes "refused name" in 3.5, read the rulesets and send the link of the one live `epic-branches`; after the import, read back as above and count again.

T must have merged before the old `epic-branches` comes back, or it would merge on the old checks. If an agent step is late, the owner's next step waits for its word; no step has a deadline.

## 5. After visit 3 (no owner, about 45 minutes)

| # | Step | Proof |
|---|---|---|
| 20 | X: Gate passed on the owner's exact lines. Y: refused on the wrong ones. One more commit on X: GitHub dismisses the approval and Gate refuses | AC6, exact, mismatched, stale |
| 21 | M2: enqueue refused. S3 reviews, Gate passes. S2 adds a commit: Gate refuses the review of the older head. S3 reviews again and M2 merges | AC4; AC5, stale head |
| 22 | U and K: try to enqueue each on the new rules; both are refused with the results of step 15 | AC5 |
| 23 | In the drill clone: `node --test --test-name-pattern "#570" scripts/gate/judge.test.mjs scripts/ci/pr-size.test.mjs scripts/ci/pr-metadata.test.mjs` (release PR: owner but no second review; forged bot commit). Save the output with the commit | AC5 |
| 24 | Close X, Y and K with their issues, and U, which has none; nothing armed or queued; one ruleset per name; remove `Downloads\drill-396` only after the record holds its files' content. Fill `docs/overhaul/cutover-gate.md`. The PR of #396 merges into `epic/334` on the old three checks | AC8 |

Leave Dependabot's PR 1 of the drill alone. The sweep judges it, but nobody changes or merges it.
