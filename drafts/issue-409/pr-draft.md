Closes #409

## Summary
- Problem: the spec, `docs/adopt.md` and `docs/setup.md` know only the old in-place conversion, which replaces rulesets and labels. Look, the additive install, the baseline and the pick-up are merged and undocumented there; On has no contract.
- Change: spec 14.5 is the contract of Look, install, baseline, pick-up and On. `docs/adopt.md` starts with the additive way, with a decision table and examples; the old text stays unchanged at the end. `docs/setup.md` gets the owner steps for an existing repository. On is marked as not built (#416, #399).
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
| Look and Gate | `look-files.test.mjs` "#409": the four workflows of the kit, 22 changed ones that stay a deploy; Look on a whole project: `NOT PROVEN` without a blocker, before `BLOCKED` |
| AC7 | Base of this PR: `epic/334`; `git ls-remote --heads origin epic/343 sync/343`: no output |

## Log entry
FILL AT CLAIM. State on 2026-12-26, 14:22Z:
- #342 is open, because #408 is; this task runs early by the order of 2026-12-25, so there is no closure evidence of Stage 5 to verify yet.
- Stage 6A: #410 to #414 and the parts #489, #491, #493, #494, #495, #537, #550, #551, #552, #558, #563, #566, #573, #576 are closed as completed, #415 merged in PR #589. Open: #416 (checks and rules), #604 (`gw on`), #605 and a second part of the drill, #409, #419.
- Bridge B21: worktree on `epic/334`, no stage branch. Owner steps: none here; #419 has the next sitting.
- `plan-lint 334 --json` on 2026-12-26: exit 0, 143 tasks, no failures. Repeat at the claim.
- Dated line for `## Decisions` after the merge: "2026-..: The contract of Look, install, baseline, pick-up and On stands in spec 14.5; the old conversion stays documented until Stage 6D (#409)."

## Executed checks
FILL AT CLAIM. Draft on 623aad4: suite 3,175 of 3,176, the one failure passed alone; `git diff --check` clean.

## Unexecuted checks
- [ ] Drill and On on a real repository: not built, #416 and #419

## Risk and rollback
- Risk: medium. Documents only, but they steer a live repository.
- Rollback: revert this PR on `epic/334`.
