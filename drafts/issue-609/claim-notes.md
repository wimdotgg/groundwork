# Notes for the claim of #609 (part A) and of its second half (part B)

## Changed on 2026-12-28 by the merged #604: do this at the claim
Tried on `epic/334` 3ea34f34 with the drafts of #605, #425, #409 and #620. With the points below, `drill-merges`, `drill`, `live-rules`, `on` and `gw` pass after #615: 48 of 48. No point adds a line, no full suite ran, and nobody has reviewed them.
- **#609, one conflict:** `2-609-change.diff` conflicts with #604 in `scripts/gw.mjs` (`git apply --index -3`). Take the side of the patch in both blocks, but write `args[0]` where the first block says `command`: `runForTarget` of #604 has no such variable.
- **#609: add `current_user_can_bypass: 'never'` to the constant `TAGS`** in `scripts/groundwork/drill-merges.test.mjs`. #604 refuses a tag ruleset without that field, so the drill stops before its first write. `1-609-tests.diff` creates the constant and #615 uses it.
- **The rules of `main` in the test data** need `strict_required_status_checks_policy` and `allowed_merge_methods`. `RULES` has both already. The rule that `withChecks` in the same file adds lacks the first: add `strict_required_status_checks_policy: true`. That helper comes with the tests of #615.
- **#615:** after the change of `TAGS` its `3-new-tests.diff` applies only with `git apply --index -3`, without a conflict; `4-new-change.diff` conflicts with #409 in `docs/adopt.md`, in the line under "On (not available yet)". Neither side is true after #615: #409 says that the drill is not built, the patch says that #416 and #604 "will build". Write what is built by then, in one line.
- **#409 and #620** do not touch `scripts/gw.mjs`. #609 and #615 need not wait for #408 (D-174) and were not tried after it.

## Changed on 2026-12-28, second repair (D-170): read this first
- **The forged commit of step 4 has `[skip actions]` too, and its Gate is a commit status** from a workflow `on: create`. No check of the project on `push` or `pull_request` and no signal starts beside it. Why, every state of the project's checks and what is open: `refused-merges.md`.
- **"was not set by the expected GitHub App" counts in step 4 only.** The sentence is from GitHub's documentation, not seen live. The sitting of #419 records the real answer word for word.
- **`"Gate" is failing` no longer counts** in either step (finding of Kimi, in `drill.mjs` of #609): it does not say whose Gate is red.
- **Right before each merge attempt** the drill looks for a result of the keeper on that head, and in step 4 also reads the forged pass back. In both steps a result of the keeper means "not proven", whatever GitHub answers.
- **An aborted run:** a test kills the run after each single write, 20 in all, and later runs finish and leave no branch and no open PR of the drill.
- **Moved to stay under 400 lines:** a few lines that #615 rewrote are in their last form in #609 since today. Beside the line above #609 behaves as before.
- Texts for rec-1: `texts/2026-12-28-b.md`, only #615.

## Changed on 2026-12-28 (D-160, D-165)
- **The mark of On is the prefix `groundwork-`.** `gw on` refuses a new ruleset without it. The way back of `gw on` and of the drill names a ruleset only if it has the prefix and is among the names of this run. Therefore `gw drill` takes the same `--name KIT=NAME` as `gw on`. Any other ruleset is named only as one that stays on.
- **"N of N required status checks are expected"** counts when N is the number of different checks (name and App) in the live rules of `main`. `requireOnRules` (#604) gives that number once per run, before the first write; `isForWantOfGate` (in #609) compares; #615 uses it.
- **Moved to stay under 400 lines:** the way back of `gw on` with AC2 is in #416. The later steps, the export list and the last lines of `runDrill` went from #609 to #605. #605 alone still says "not passed" with four steps missing.
- **No room anywhere now:** #416 400, #604 400, #605 399, #609 400, #615 400 of 400.
- **Known limits:** a project's own ruleset with exactly the name `groundwork-<kit>` counts as On's, until `--name` says otherwise; `gw on` prints that hint. Classic branch protection is not in the live rules: with it the numbers differ, and the step stays "not proven". The count is not yet seen against live GitHub with own checks beside Gate: #419 and #428 show it.
- **For #408:** `docs/spec.md` 14.5, "named `groundwork-<name>` unless `--name` says otherwise", lacks that a new name has to begin with `groundwork-`, and that `gw drill` takes the same `--name`.
- Texts for rec-1: `texts/2026-12-28.md`.

## Order
1. #399, #598, #409, #416, #604, #605 and #620 are merged into `epic/334`. Then part A, then part B. #419 and #428 wait for part B: only there can the drill say "passed".
2. Per part: `git apply --index` on the live epic, two commits, tests first; `base.md` has the order and the trees of this draft.
3. Read again what changed since db512a5 (next section), have the difference read by Kimi, full suite.
4. Widen Touches, `plan-lint` once.

## Touches to widen
- Part A: add `scripts/groundwork/drill.test.mjs` (its later steps are stand-ins now).
- Part B (#615, text in `texts/new.md`): `scripts/groundwork/drill-merges.mjs`, `scripts/groundwork/drill-merges.test.mjs`, `docs/adopt.md`. Its first line under "On" names #605 and #609: add #615.
- Texts for GitHub: `texts/609.md`, `new.md`, `431.md`, `corrections.md`. With them no Touches are missing.
- `docs/setup.md` and `docs/spec.md` still say that On is not available yet; after part B that is wrong, so leave a dated note for #408 or #419, with no Touch here.

## Read again after the merges
| Merged | Read | Why |
|---|---|---|
| #399 | `scripts/kit-update.mjs` and the shipped file list | the drill does not ship; `gw.mjs` does, so it may not import a drill file statically |
| #399 | `scripts/gate/sweep.mjs`, `observe.mjs` | the text `WHAT: Commit <sha> has no Gate result` and the 30 minutes, which step 5 reads |
| #409 | spec 14.5, `docs/adopt.md`, `docs/setup.md` | the order of On and the words for the drill; its rebuilt draft in `../issue-409/` has the conflict with #399 in `docs/setup.md` solved |
| #598, #594, #404 | `lanes.mjs`: is it still true that no lane takes a PR before Gate has passed on it? | THE ONE THAT CAN BREAK THE DRILL: a sweep that merges the add PR, or updates its branch, before step 5 is proven takes the proof away. Answered from the drafts in `answer-615.md`; the rule is D-148, below |
| #605 | exports and `readRecord` of `drill.mjs`, `live-rules.mjs` | part A changes both ends |
| any | `readGateResult`, `landingSquashMessage`, `TITLES`, `assertVoice` | used as they are |

**The sentence for AC4 of #615.** In `docs/adopt.md`, at the end of the paragraph that begins "Every run prints which of the six steps are proven". `4-new-change.diff` adds that paragraph, so the sentence costs no line:

> The owner leaves `GATE_SWEEP_LANES` unset until then, because a lane may merge or update the pull requests of the drill before their proof is made. After `passed` they switch the lanes on, one at a time.

It is in `4-new-change.diff` since 2026-12-28, with a test.

## What the live drill has to show (#419, then #428)
1. The REST answer to a refused merge: status, and the words `Required status check "Gate" is expected`. When a project requires a second check, GitHub may answer with a number ("2 of 2 required status checks are expected") and no name. That counts since 2026-12-28 when the number is the number of all required checks.
2. The answer while a `Gate` of another App is green on that commit, alone and beside a missing check of the project. Write it down word for word.
3. A workflow `on: create` starts from the new branch although its commit has `[skip actions]`, may post a commit status with its own token (`statuses: write`) where the default token is read-only, and the agent App may create a branch with a workflow file.
4. No signal starts on the forged PR, so the keeper is silent there until its sweep, 30 minutes later at the earliest. If it answers all the same, step 4 starts over at every run.
5. GitHub works out whether a new PR can be merged only after a moment; a first attempt can fail for that reason alone.
6. A head commit with `[skip actions]` starts no `gate-signal`, also when the PR is marked ready, and the sweep then answers with "has no Gate result".
7. Gate accepts the empty commit after it, and `## Release notes` in an ordinary task PR.
8. The squash text on `main` has no trailers that GitHub adds by itself.
9. `epic/<issue>` can be created under the live Epic rules, and the owner can remove it.

## A merge beside an unfinished check
**Unproven claim (D-156, `../shared/blocked-prs.md`):** "GitHub blocks a PR on an unfinished check of Gate beside a newer pass" rests on one head of the drill of #396 (PR 103, 30575729), and that head was blocked for another reason. It is unproven, not refuted. Source: GitHub, "Troubleshooting required status checks", section "Check runs created with GITHUB_TOKEN stay Expected" (https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks): a check posted with the workflow token hangs in the suite of some workflow run, and stops counting once that workflow has a newer run on the commit, although it reads green.

Decided on 2026-12-27 and built: a pass of the keeper counts, also beside an older unfinished check. It is no failure of Gate. FAILED stays for a merged PR whose newest result is unfinished, refused or missing. That a missing or forged `Gate` is refused is proven in steps 4 and 5 by the merges that the drill tries itself.

## Known limits and decisions
- Room: see the top. A rebuild that needs more has to cut first: in #609 the rows with denied reads of step 6 can move to #615 only if those move something out as well.
- A refused deletion of `plan/N` is no failure: creating the branches is the proof, and the owner gets the branch by name with its rulesets.
- A forged merge whose answer was lost shows as FAILED while its workflow is on `main`. Once somebody has removed the file, the next run starts a new forge and judges the rules again (finding R5 of Kimi, declined).
- A merge of the add PR on a head that the drill tried is FAILED only while Gate has not passed that head; after a pass it can be legitimate, and the step stays "not proven".
- To repeat the drill after a wrong merge, the owner removes the marker line from both drill issues; the next run makes new ones.
- Someone who can edit the comments of the agent App can forge a record. The drill cannot see that.
