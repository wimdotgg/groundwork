> 2026-12-27: the patches in this branch are newer than this text: rebuilt on the repaired Gate of #396 (D-151). Trees, sizes and test counts below are the older ones; the new ones are in `trees.md`. An armed PR no longer waits (`row-differences.md`).

Closes #409

## Summary
- Problem: the spec, `docs/adopt.md` and `docs/setup.md` know only the old in-place conversion, which replaces rulesets and labels. Look, the additive install, the baseline and the pick-up are merged and undocumented there; On has no contract.
- Change: spec 14.5 is the contract of Look, install, baseline, pick-up and On. `docs/adopt.md` starts with the additive way, with a decision table and examples; the old text stays unchanged at the end. `docs/setup.md` gets the owner steps for an existing repository. On is marked as not available yet, because its drill is missing (#605, #609, #615).
- Change: a PR that GitHub created no later than `adoptedAt` keeps its branch name when its author is trusted; every other rule holds, and Gate's check for issues with sub-issues now covers it too.
- Change: Look no longer calls Gate's own workflow a deploy; it asks the owner to check `scripts/gate/` once. Its advice on rulesets, labels, files and Dependabot PRs says what the tools really do. `AGENTS.md`: Install is available, On is not.
- Epic plan:

## Evidence
| Criterion | Evidence (test name, command output, run link, screenshot link) |
|---|---|
| AC1 | "Log entry" below |
| AC2 | FILL AT CLAIM from a fresh re-read; the notes of 2026-12-26 show no changed fact and two byte-identical runs of Look |
| AC3 | Spec 14.5 "Look": pagination, whole lists, `unreadable`, not public, names of secrets only, same bytes twice |
| AC4 | Spec 14.5 "On": rules, both account kinds, no queue, key in the environment `main`, the drill cases, open PRs after the drill |
| AC5 | Spec 14.5 "Baseline" and "Pick-up"; `docs/adopt.md` "Existing issues" with a before and after |
| AC6 | Decision tables in spec 14.5 and `docs/adopt.md` "Install"; open PR table under "On" |
| AC8 (old AC3 of #416) | `pr-metadata.test.mjs` "#409: a trusted PR from before the adoption keeps its branch name, and every other rule stays": reopened, retargeted, new commits, outsider, unknown bot, fork, no or broken manifest, unreadable time, no read of the PR's own copy; `adoption.test.mjs` "#409"; six mutations of the rule are all caught |
| Look and Gate | `look-files.test.mjs` "#409": the four workflows of the kit, 22 rows for `gate.yml`, 9 for `gate-sweep.yml` and 6 for `release-sweep.yml` that stay a deploy, and a real deploy beside each sweep |
| AC7 | Base of this PR: `epic/334`; `git ls-remote --heads origin epic/343 sync/343`: no output |

## Log entry

#409 (S6A-1), PR #<PR>, squash `<SHA>`. Spec 14.5 is the contract of Look, install, baseline, pick-up and On; `docs/adopt.md` is its guide, with the older conversion unchanged at the end until Stage 6D. A trusted author's PR that GitHub created no later than `adoptedAt` keeps its branch name; every other rule holds. Look knows the jobs of Gate's own workflows, the lanes of `gate-sweep.yml` included, by their lines and not by the file name, and asks the owner to check `scripts/gate/` once. It knows `release-sweep.yml` only as an exact copy of the kit's file. A real deploy is still a blocker, also inside a changed copy of our files. `gw on` is built, its drill is not: #605, #609, #615.
- Entry check: Stage 6A re-read against `epic/334` <SHA>; `plan-lint 334` exit <code>, <n> tasks, <n> failures; bridge B21: worktree on `epic/334`, no stage branch.
- Owner steps: none here; #408 has the next sitting.
- Dated line for `## Decisions` after the merge: "<date>: The contract of Look, install, baseline, pick-up and On stands in spec 14.5; the old conversion stays documented until Stage 6D (#409)."

## Executed checks
FILL AT CLAIM. Port on tree f1f95392, one sentence of `docs/adopt.md` before the final 7003b9c3: suite 3,363 of 3,363 (1,374 and 1,978 side by side, `edit-guard.test.mjs` 11 alone); `git diff --check` clean.

## Unexecuted checks
- [ ] Drill and On on a real repository: not built, #605, #609, #615 and #419

## Risk and rollback
- Risk: medium. The documents, Look and the branch rule in `PR metadata` and Gate steer live repositories.
- Rollback: revert this PR on `epic/334`.
