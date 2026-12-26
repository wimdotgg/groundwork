# Trial landing, 2026-12-26 about 21:15Z

`epic/334` at db512a5 as one squash on `main` at ea455381, in a scratch clone. The PR into groundwork was simulated; nothing was written to GitHub. Raw output: `evidence/`. Tools, all read-only: `tools/trial-checks.mjs` (checks), `tools/settings-compare.mjs` (settings), `tools/forms.js` (issue forms, runs with Bun), `tools/format.mjs` (#613).

## Result

No conflict. The squash tree is the tree of `epic/334` (d8d63a6b), 197 files (113 new, 84 changed, none deleted), +29,595 -1,021. `main` has not moved since the epic was cut, so the merge base is `main` itself. `main` equals v0.11.1: nothing else is waiting for a release, and no release PR is open today.

The final tree will hold stage 5, 6A, #399 and #425 as well. Every number here is measured again at the claim.

## What the checks of `main` say

The scripts ran from `main` against the complete local diff; the issue facts of #426 were read live.

| Check | Result today | What makes it green |
|---|---|---|
| `pr-size` | Red: 30,616 lines (limit 400), 197 files (limit 20) | The label `size-exception` |
| `test-integrity`, complete patches | Green, 0 problems, with the script of `main` and with the new one | |
| `test-integrity`, patch of `docs/spec.md` left out | Red: "patch omitted by GitHub, cannot verify" | The label `integrity-exception`, then a rerun of the job |
| `PR metadata` | Red only because #419 and #425 are open. With all blockers closed, and a trial body: green | Close the blockers |
| Settings loader of `main` on the new files | Reads them without an error | |
| `settings-plan` | Green. In the fields the agent App can read, the live rulesets differ from the files in one place each: the required checks of `main` and `epic-branches`. Bypass lists, variables, secrets of environments, Actions and security settings are hidden from the App. The script of `main` calls secret scanning and push protection `missing`; that is its old error (#422), the new script says `unreadable`: `evidence/settings-compare-new-scripts.txt` | |
| Secret scan (gitleaks 8.30.1) | No finding in `ea455381..db512a5` (111 commits), none in the squash: `evidence/gitleaks.txt` | |
| Full test suite, actionlint, zizmor, osv | Not run here. PR #614 has exactly this tree (d8d63a6b) and all its checks passed | |
| Extra approval for unattributed commits (live on `main`) | GitHub names the agent App as author of all 111 commits and reports each as verified; the list is not kept here | |
| CodeQL | **Not proven**, see finding 1 | |

## What starts at the merge

| What | From when | Effect with `GATE_MODE` unset |
|---|---|---|
| `ci` for the push to `main` | at once | Ordinary run, now with the new scripts |
| `release-please` | at once: the close of the PR dispatches it | Opens a release PR. Expected 0.12.0 (0.11.1 plus `feat`); its only entry is the landing title |
| `gate-signal` | every PR event, review and merge group | Prints one line |
| `gate` | after every `gate-signal` and `ci` run | Job `mode` prints "Gate is off."; `judge` and `post` are skipped, so environment `main` is not used |
| `gate-sweep` | hourly, minute 17 | Its first job is skipped |
| `issue-format` | also when a label is set or removed | A label event on an issue with a type is skipped |
| `plan-lint` | as before | Also reads the type from labels when an issue has none |
| `PR metadata`, `pr-size`, `test-integrity`, `settings-plan` | next PR event of each PR to `main` | The new versions judge |
| Edit guard and `AGENTS.md` | every checkout that takes the new `main` | Claude Code refuses edits of tracked files outside `issue/N`, `epic/N`, `plan/N` and `sync/N` |

Unchanged: `ci.yml`, `pr-metadata.yml`, `protected-labels.yml`, `release-please.yml`, `failure-alert.yml`, `deploy.yml`, `admin-run.yml`, so the three old checks keep their definitions. The merge changes no live ruleset or setting. Three scripts named by workflows do not exist on `main` yet (`scripts/gate/main.mjs`, `post.mjs`, `sweep.mjs`); only the new Gate workflows call them, and those check out the default branch, where the landing puts them.

#406 adds `release-sweep.yml`, and #404 to #425 change `gate-sweep.yml`. Read this table again on the final tree.

## Findings

| # | Finding | Repaired by |
|---|---|---|
| 1 | **CodeQL has never seen the whole difference.** A PR shows only alerts in its own diff. The practice repository started from f0bdd61, which already differed from groundwork's `main` by 6,113 added lines in 53 files under `scripts/`. PRs 76 and 84 checked what came after that, up to 4c963b5. The agent App may not read the alert list (HTTP 403). So the first complete look is the landing PR itself | **New.** #426: the practice PR of D-121, and then CodeQL read on the landing PR before the owner is asked. The owner can also open the practice repository's alert list |
| 2 | **Above 20,000 changed lines GitHub's file list is untested.** At 18,836 lines (PR 76) every patch was there. The landing has 30,616. The compare API, which is another endpoint, already gives 0 added and 0 deleted lines for most files; if the PR list did the same, `test-integrity` would pass those files unread and `pr-size` would count too little | **New.** #426: the reviewer runs the check on complete patches (D-114). `tools/trial-checks.mjs` does that. Also compare the file list with `git diff --numstat` |
| 3 | `test-integrity` runs in `ci.yml`, which starts neither on a label nor on a change of base. `Check` stays red after the owner's label until an agent reruns the failed jobs. The old owner page said "all checks green" | Corrected in `shared/owner-steps/426-landing.md` and the runbook |
| 4 | After the retarget, only `gh pr ready` or a push starts `ci` with the scripts of `main`. A result from before the retarget was judged by the scripts of `epic/334`, and it sits on the same commit | Runbook: retarget first, ready second |
| 5 | AC7 asks the owner to read two variables again after the merge. The log of `gate` ("Gate is off.") proves `GATE_MODE` only; it says nothing about `GATE_SWEEP_LANES` | **New.** Decided: AC7 is amended, `426/issue-text.md` |
| 6 | The release says only what the landing title says: `main` has a queue, so the squash body is dropped. #427 wants three instructions in the release notes, and nothing carries them there | **New.** Decided, see `order.md` |
| 7 | #613 has `needs-format` today: the script of `main` refuses an empty `## Serves`, the new one accepts it. After the landing any edit of #613 starts the new check, which removes the label | #613, first step of its claim |
| 8 | #613 changes `scripts/gate/`, which the landing puts under the owner's approval. So there is one owner visit between #426 and #389 that no page named | `shared/owner-steps/389-switch-on.md`, visit 1 |
| 9 | #613 moves `main` after the sync of #426. Without a second sync, `epic/334` lacks it | `order.md` |
| 10 | #427 names `docs/setup.md:225` for the update text. At db512a5 that text stands at line 265, and line 225 is about `release-dispatch` | #427, claim notes |
| 11 | `plan-lint 334` was green (144 tasks) but took about 9 minutes | Runbook: start it early, in the background |
| 12 | All six files under `ISSUE_TEMPLATE` and all workflows parse with a real YAML parser: `evidence/yaml.txt`. The forms on GitHub itself can be tried only after the landing | #426, half of its note of 2026-12-25 is done |
| 13 | `scripts/gate/` is already in the kit list, since #403, while #399 is open. So that line does not prove #399. Its marks are the Gate workflows in `KIT_PATHS` and the option `--allow-deletions`; both are missing today | **New.** Proof in the runbook, step 3 |

The order "no release with #395 but without #399" holds through the links: #426 waits for #425, that for #404, that for #399.

## The way back, proven in the clone

- `git revert` of the squash gives exactly the old tree of `main` (fd16577c).
- The revert PR is judged by the new scripts. It is red on `pr-size` and has 78 problems in `test-integrity` (deleted tests), so it needs both owner labels and an approval.
- **Never sync the revert into `epic/334`:** in the clone that removed the product, all 197 files.
- Landing again: merging `epic/334` into the reverted `main` changes 0 files. A revert of the revert gives the landing tree back exactly (d8d63a6b).
- The first sync after a normal landing leaves no difference.
