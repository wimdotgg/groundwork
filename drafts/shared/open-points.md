# Small open points

Known gaps that no draft repairs. "Task" is where the point belongs; a point without a task is a candidate for the closing summary of #440, not a reason to widen a running task. Checked against the code at badcc58 by reading only.

| Point | Task |
|---|---|
| `resolve-thread.mjs:71` compares repository names case-sensitively (finding 20 of the stage 3 review, dropped from #480) | #390 |
| `claim` rerun on an existing `issue/N` without a PR does not compare the claim commit's parent with the chosen base. If `epic/E` was deleted in between, the PR opens against `main` with epic commits. The ruleset forbids that deletion. | #413, which edits `claim.mjs` and carries the note |
| `claim` drops the title scope (`feat(docs):` becomes `feat:`); the edit guard's first step does not name the matching template | none |
| `next.mjs:52` has no guard for a `blocked_by` count that is not a number; if GitHub's count lags after a blocker closes, the task stays hidden until it updates (never tested) | none |
| Edit guard: `NotebookEdit` and shell writes are not checked; `GIT_*_PATHSPECS` or `GIT_TRACE` make it warn and pass; a deleted file that is both tracked and ignored passes under the wrong letter case | none, accepted |
| `resolve-thread` trusts the session named in the PR footer; every agent writes under one App identity, so editing the body defeats the check | none, accepted |
| The wrapper reads `origin` of its own checkout (`GITHUB_REPOSITORY` overrides it), so an old worktree runs an old wrapper; a 403 for a rate limit also prints the install advice | none, accepted |
| Settings comparison reads undeclared keys nested in a declared value, or under `conditions`, as a match | none |
| `bootstrap-repo.mjs` counts parentless issues with an empty `Serves` as faulty | repaired in the #421 draft |
| A new public repository has Dependency graph off, so `dependency-review` and `Check` are red until the owner enables it; Look and setup do not say so | #410, #415, #419 |
| `kit-update` does not register the edit guard where a project changed `.claude/settings.json`, and does not carry `docs/plans/README.md` or CODEOWNERS | #424 leaves it out on purpose; stage 6 |
| A project's first update runs its old `kit-update.mjs`; replacement text for `docs/setup.md:225` is in `../issue-424/setup-225.md` | #427 |
| `review-queue` lists only PRs to the default branch, so hand a PR into `epic/E` to a reviewer by number | none, by design |
| A trusted session could detach a child from an unaccepted epic and run it as a standalone task; name it in the landing review | #426 |

Not run live yet: `claim` takeover, `release --decision` and fork PRs with the new footer rule; a declared sync conflict on a GitHub runner; `resolve-thread` on a landing PR; an explicit squash text with auto-merge armed before the approval; release-please on a real landing; an update of a real project; the wrapper's token on a personal account; anything on macOS by hand.

Platform facts to record when a probe shows them: `workflow_run` after a `merge_group` signal; approvals and check runs across a base change; importing a ruleset over an existing name (A19, #396); a required check bound to an App that never posted (#401); the merge queue on a Free organization.

## The practice repository, 2026-12-25

`wimdotgg/groundwork-drill`: `main` is 86e7b1e1. Rulesets `main` (30509851) and `epic-branches` (30426354) are Active and match the committed files; the live `main` rules also want a CodeQL result, so look for it on a landing PR before asking the owner. Open: PR 53 (db0b09b2), 55 (94c00b7f), 57 (b1118293), 58 (f2593b1b, to be closed), Dependabot PR 1; issues 52, 54, 56 (probe tasks), Epics 2 and 35 (left open on purpose). Agents never push to its `main`. Its README and `docs/setup.md` miss some stage 3 lines, and `docs/drill-epic.md` names plan version 3 after #45 and says the landing is ready after reviews; do not use those lines as a guide. The owner deletes it, and `wianvdm/gw-probe-personal`, at the end of the epic.
