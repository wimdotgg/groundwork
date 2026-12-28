> **#409 merged as bf2d7821 (PR #631), history.** Do not apply the patches here.

> **2026-12-28, D-174: #409 goes before #408.** The patches here are carried over to the merged #405, #406, #416 and #604: trees, sizes and tests are in `port.md`, which wins over the table and the numbers below.
>
> 2026-12-28: rebuilt on the sweep that starts from an event (D-167). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.
>
> `gate-sweep.yml` and `release-sweep.yml` start after `gate` now. `409-look-files-fix.diff` of s5-3 is folded in: three known lines, one expected list, one comment.

# #409 at the claim

Common steps: `../issue-594/claim-notes-common.md`.

Order: #404, #598, #601, #590, #416, #604, #405 and #406 have merged. After #409: #620, then #408; #609 and #615 after #605 and #620.

## Patches
| Step | Tree |
|---|---|
| Base: `epic/334` 2e2e7e17, #404, #598, #601, #590, #405, #406 with part B | `bfb66baf8f09` |
| `409-tests.diff` | `5797342f321c` |
| `409-change.diff` | `368765840892` |

400 changed lines in 17 files: **no line is free.** If the live rebuild needs one, save it in `scripts/look-files.test.mjs` without losing a row: put "the code of another repository" on the line of "the code of another branch" (286 and 287), then "an action by tag" on the line of "another action" (279 and 280). That frees two. The trees hold only on exactly this base. Compare the diff, not the tree.

**A10 of #401 has passed, so this case is history, with the trees of the old base.** If it had failed, #406 has only part A and `release-sweep.yml` does not exist. The same two patches apply; nothing to change. Base tree `c99fb7efbcdb` (#405, #406 with its fallback), final tree `facec212ea0c`. `look-files.test.mjs` is green there, 19 of 19.

**#425 may merge before or after this task.** Both orders apply cleanly and give the same tree, `058fa137b7de`. Look already knows its job `drift`; #425 has nothing to add to the list.

## Commands
```sh
git log --oneline 2e2e7e17..origin/epic/334 -- <Touches>
git apply --index 409-tests.diff      # on a moved base: git apply --index -3
node --test scripts/look-files.test.mjs scripts/look-lists.test.mjs scripts/look-report.test.mjs scripts/look-tree.test.mjs scripts/lib/adoption.test.mjs scripts/ci/pr-metadata.test.mjs   # red: keep the output
node scripts/agent/token.mjs exec -- git commit -m "test: cover the pre-adoption branch rule and Gate's own workflows in Look"
git apply --index 409-change.diff
git diff --check origin/epic/334 && git diff --cached --shortstat origin/epic/334
node scripts/agent/token.mjs exec -- git commit -m "chore(spec): define Look, On and additive adoption contract"
sh suite.sh <checkout> <label>   # two groups, then edit-guard alone (#599)
```
Never `git am`. Check author and committer of both commits before the push.

## Touches: 14 to add (exact text: `../issue-texts.md`)
In the issue: `docs/adopt.md`, `docs/setup.md`, `docs/spec.md`. Add, then run `plan-lint` once:
`AGENTS.md`, `scripts/ci/pr-metadata.mjs`, `scripts/ci/pr-metadata.test.mjs`, `scripts/gate/metadata.mjs`, `scripts/lib/adoption.mjs`, `scripts/lib/adoption.test.mjs`, `scripts/look-files.mjs`, `scripts/look-files.test.mjs`, `scripts/look-lists.mjs`, `scripts/look-lists.test.mjs`, `scripts/look-report.mjs`, `scripts/look-report.test.mjs`, `scripts/look-tree.mjs`, `scripts/look-tree.test.mjs`.

## Read again
| Merged | What | Why |
|---|---|---|
| any | `gate-sweep.yml`, `gate-sweep-pr.yml`, `gate.yml` | A new line in a job that names an environment makes Look call it a deploy, and since the sweep starts after `gate` that blocks On in every project. The test "#409: Gate's own jobs are no deploy" turns red. Extend `GATE_RUN` or `GATE_LINE` with the exact line, never with a pattern that takes any value of `steps:` or `run:` |
| #399 | `docs/setup.md` "Gate in a project" | Both sections stay, that of #399 first |
| #396, #401 | `rulesets/main.json` | Spec 14.5 says that On has no queue and asks for an up-to-date branch |
| any | `docs/adopt.md`, the line under "On (not available yet)" | It changed with the port, because #416 and #604 have merged. #615 replaces it and conflicts there: `../issue-609/claim-notes.md` |

## Look and the workflows
- `choose` and `act` of `gate-sweep.yml` are now Gate's own. `plan` and `sweep` stay judged: neither names an environment. The line "deployment by workflow gate-sweep.yml" stays under `unreadable`, because `sweep` hands a secret on.
- Since D-167 Look reaches `gate-sweep.yml` and `release-sweep.yml` in every project: a push starts `ci`, `ci` starts `gate`, `gate` starts both. Before, it reached them only through a call or a dispatch.
- The usual report names both under "runs scripts/gate/", because Look reads no scripts. That line blocks nothing.
- `gate-sweep-pr.yml` was known already and did not change.
- `release-sweep.yml` (#406) ships with the kit. Look takes it for ours only when its whole text equals the copy beside `look-files.mjs`; line ends do not count. A change of the file needs no change here. An older or edited copy in a project stays a blocker when a push reaches it: `kit-update` first, then Look again.
- `permission-issues: write` in `act` (#405) and the job `drift` (#425) are known. This corrects the note of 2026-12-26 on #409, which leaves the lines of #425 to #425.
- `issues: write` and the read rights of the keeper key count as Gate's in any job whose other lines are all Gate's.
- `admin-run.yml` behaves the same way and exists only in `groundwork`.

## Refusals
No new refusal. Every refusal that the #409 test in `pr-metadata.test.mjs` gets from Gate goes through `assertVoice`. The findings of Look are report lines of another shape and do not go through it.

## Still to do at the claim
AC1 (the re-read of stage 6A; the check of #342 is AC10 of #419 since D-174) and AC2 (facts of the target) are read again; `log-entry.md` has the blanks. PR text: `pr-draft.md`.

## Proven
- In the new row: the touched tests, 749 of 749; the full suite at the end of the row, in `../trees.md`. Kimi: pass in round 3, no findings; rounds 1 and 2 found gaps in the import steps of #425, repaired; nothing found in #405 and #409. What follows is from before.
- Full suite on `076e6acbdc3e` (a tree from before the merge of #396: the same code without its two documents): 3,344 of 3,344. Before the rebuild, with the same lines of this task: 3,336 of 3,336, with #425 3,345 of 3,345, without `release-sweep.yml` 3,303 of 3,303.
- Red run before the change: `logs/red-look.log` (#405 and #406), `logs/red-drift.log` (#425); green: `logs/green-look.log` and `logs/green-look-stateA.log`.
- Read on 2026-12-26: `plan-lint 334` exit 0, 144 tasks, no failures; #342 and #343 open; no `epic/343` or `sync/343`; the target is public, personal, default branch `main`, last push 2026-12-19, last release v0.4.0.
