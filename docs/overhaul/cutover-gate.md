# Switching to Gate: runbook and drill record

[#396](https://github.com/wimdotgg/groundwork/issues/396) drilled this in `wimdotgg/groundwork-drill`; [#389](https://github.com/wimdotgg/groundwork/issues/389) runs it here, after the landing [#426](https://github.com/wimdotgg/groundwork/issues/426); last, [#397](https://github.com/wimdotgg/groundwork/issues/397) deletes the old jobs on `epic/*` and [#440](https://github.com/wimdotgg/groundwork/issues/440) those on `main`. #396 changed no setting of this repository.

`W` stands for `node scripts/agent/token.mjs exec --`. "Old checks" are `Check`, `PR metadata` and `pr-size` from GitHub Actions (App ID 15368). Times are UTC.

## Live runbook

Before step 1, all of this holds:
- #426 is closed and its sync to `epic/334` is merged. Until the PR of #389 has merged, it is the only one open into `epic/334`: `W gh pr list --base epic/334 --state open`.
- [#564](https://github.com/wimdotgg/groundwork/issues/564) is on `main`; the repairs #570, #571, #572, #575, #588 and #600 landed with #426.
- The keeper App has Checks read and write, and environment `main` allows only branch `main` and holds `KEEPER_APP_KEY` and `KEEPER_APP_CLIENT_ID` (#401). It exists before `GATE_MODE`: GitHub creates a missing one without protection as soon as a job names it.
- Every PR that was open when #426 landed got one update from its base: `W gh pr update-branch N`. Before that it starts no signal. That holds for Dependabot's [#333](https://github.com/wimdotgg/groundwork/pull/333) too: Gate recomputes a clean update and leaves its commit out when it asks whose PR it is (#570).
- [#613](https://github.com/wimdotgg/groundwork/issues/613) has an open, ready PR to `main` with a second-agent review. It lacks only the owner's approval, `shadow` judges it first, and it is the first merge to `main` on Gate alone.
- [#599](https://github.com/wimdotgg/groundwork/issues/599), or a small docs Chore in its place, has a ready, reviewed PR to `main` without a protected path. It stays open until step 5.
- One more harmless PR to `main` without a protected path is ready and reviewed: [#651](https://github.com/wimdotgg/groundwork/pull/651) of [#650](https://github.com/wimdotgg/groundwork/issues/650), one test file. It is the one PR that is armed before the rules change (D-151, D-195).

| Step | Who | Do | Go on when | Way back |
|---|---|---|---|---|
| 1. Shadow | Owner | [Repository variables](https://github.com/wimdotgg/groundwork/settings/variables/actions): new `GATE_MODE` = `shadow`, in the visit of the landing, after the merge | | Delete `GATE_MODE` |
| | Agent | `W gh workflow run gate-sweep.yml --ref main`; never wait for the schedule. For each PR reported as missing, run the command it prints, then sweep again | Every job green, `drift` and `post` with the App's key; one `Gate (shadow)` per open PR; no merge, label, update or close. The step environment in the log of `choose` shows `GATE_SWEEP_LANES` empty | |
| | Agent | Read back four verdicts by App ID 5796650 (the title says `passed` or `refused`, the conclusion is always `neutral`): `main` refused, only for the owner's approval: #613; `main` passed: #599; `epic/*` refused, for missing evidence: the draft PR of #389; `epic/*` passed: the same PR when it is complete | All four exist and are right. If a PR for one is missing, make it; without all four no step 2 | |
| 2. Active | Owner | Same page: `GATE_MODE` = `active` | | Delete `GATE_MODE`; the old rules were never changed |
| | Agent | First `W gh run rerun RUN` for the newest `pr-metadata` run of #651 and at once `W gh run cancel RUN`: `PR metadata` and `pr-size` read cancelled, so only old checks block it. Then a sweep by hand (about 2 minutes), and `W gh pr checks PR` for the PRs of #389, #613, #599 and #650 | The PR of #389 has a passing `Gate (epic)`, that of #613 a posted `Gate` that lacks only the owner's approval, all from App ID 5796650. #599 and #650 have a passing `Gate`. The apply itself asks for less: one pass of either check among the 30 newest PRs makes it write both rulesets | |
| 3. Rules | Agent | Nothing is armed or queued: `W gh pr list --state open --json number,title,autoMergeRequest,mergeStateStatus`, then `W gh pr merge N --disable-auto` for each armed PR. Then arm #651 alone: its `Gate` has passed, and only when it reads `BLOCKED`, `W gh pr merge 651 --auto --squash`. Tried on 12-29 17:34: `BLOCKED` after the cancelled rerun, `CLEAN` again after a full one. Save both live rulesets (`W gh api repos/wimdotgg/groundwork/rulesets/ID`). `W node scripts/admin/request.mjs check --repo groundwork` | | Nothing to undo: `check` only reads |
| | Owner | Approve that `check` run. Every `admin-run` runs in the environment `admin` | Its log holds the whole table (group "admin-run summary"); the agent reads it. Red, with only the changes of this switch | Reject the run |
| | Agent | `W node scripts/admin/request.mjs apply-settings --repo groundwork --ref LANDING_SHA` (the squash commit of #426) | | Below, "After the rules" |
| | Owner | Approve that `apply-settings` run | The run is green. It ends with `check`: green means that every row matches, the bypass list of each ruleset included | Before the approval: reject the run |
| | Agent | Read back: `Gate` alone on `main`, `Gate (epic)` alone on `epic/*`, both from App ID 5796650; `main` strict and without a merge queue; `require_extra_approval_for_unattributed_changes` is `true` on both. Read the armed #651 for ten minutes: does GitHub start the merge? Record it and leave it armed. A full sweep; close the issue "Settings drift" when only `unreadable` rows are left, with the link of the green `check` | Every field matches | |
| | Agent | Merge the PR of #389 into `epic/334`: `W gh pr merge PR --squash --match-head-commit SHA`. Without `release`: the task stays open until step 5 is recorded | It merges on `Gate (epic)` alone | |
| 4. `main` | Owner | Approve the head of #613 | `Gate` passes on that head | A wrong verdict on #613 (refused although all is right, or passed before the approval): "After the rules", at once. No exception, no bypass, no disabled ruleset |
| | Agent | `W gh pr merge PR --auto --squash`, then the sync into `epic/334` | It merges on `Gate` alone; the sync merges on `Gate (epic)` | |
| 5. Lanes | Owner | Approve #333, or the PR that replaced it; another session has reviewed it, and no comment of the owner is needed. Then [environment `main`](https://github.com/wimdotgg/groundwork/settings/environments): `GATE_SWEEP_LANES` = `merge`, then one lane more after each clean run: `update`, `sync`, `dependency`. `release` waits for #427 | One clean run per lane, or the lane is named as off with the reason | Take the lane out |
| | Agent | After each change `W gh workflow run gate-sweep.yml --ref main`, unless a finished `gate` has started one. Before `merge` is named: `W gh pr update-branch` for #599. The armed #651, if GitHub has not merged it in step 3, stays behind until `update` is named. An approved PR that is behind is updated and judged again before it merges: 6 min 38 s in the drill. A PR in conflict starts no workflow itself: when no other event brings a sweep, start one | `act` did only what the named lanes allow. With `dependency` on, #333 merges on Gate with both reviews | |

**No merge queue with results of the App.** The file for `main` has no queue (#598), and `apply-settings` writes a ruleset in one request, so Gate becomes required in the same moment in which the queue goes. A queue that waits for the App never exists here.

**What the apply changes.** It sends every declared setting again and writes the rulesets last, `epic-branches` before `main`. Four rows differ from the live state: `required_status_checks` of `epic-branches`, the same of `main` (with strict freshness), the `merge_queue` of `main`, which goes, and the Actions policy `protected-labels-events`, which is new. Any other row in `check`: stop and ask. The agent App cannot read 37 more rows; the admin App reads them in `check`, before the owner approves the apply. The apply writes 27 of these 37 again. It never writes the other ten: the state of CodeQL's default setup, `DEPLOY_ENABLED` (this repository deploys nothing), the names of the secrets and variables in `admin` and `main` (6), and the two rows for undeclared teams and variables. If the run is approved before Gate has passed a PR in `active`, it keeps the old checks and says so; then approve a second one.

**The way back from each step.** It never needs a result of Gate.

| When | What the owner does | Time | Open PRs meanwhile |
|---|---|---|---|
| Before the apply | Delete `GATE_MODE` | 1 minute | Nothing changes: the old checks decided all along |
| The `check` run or the apply run waits | Reject the run | 1 minute | Nothing changes |
| The apply stopped red | Nothing yet. The agent reads both rulesets: on the old checks, repair and send it again; one or both on Gate, take the next row | 5 minutes | The rulesets are the last step, so most faults leave the old checks in force |
| After the apply, Gate answers wrongly | Approve the run of item 1 below, then item 2 | about 5 minutes | A PR whose old checks are green is free again at once, if it is up to date with its base. Armed PRs are disarmed first |
| After the apply, no result of Gate comes | A result is missing for 30 minutes and one sweep by hand brings none: the same run. A broken key of the keeper does not stop it, because it uses the admin App | about 35 minutes | A PR whose head already has a pass can still merge, the armed #651 included; every other one waits |
| GitHub Actions is down, or that run fails | Item 4 below, by hand. While Actions is down no old check runs either: only a PR with green old checks on its head can merge | about 10 minutes | They wait |
| GitHub itself is down | Nothing. Wait, then one sweep by hand | | They wait; nothing is lost |

**An old pass counts until the next judgement** (D-196): about a minute after an event of the PR, until the next full sweep after a change of its issue or Epic. So:
- To stop a PR at once, turn it back to draft: `W gh pr ready PR --undo`. Closing it is not enough: in the drill GitHub refused a merge right after the change to draft, and merged the same PR 13 seconds after it was closed ([drill PR 215](https://github.com/wimdotgg/groundwork-drill/pull/215), 12-29 17:43 to 17:44). Taking back an approval of an exception works only with the next judgement.
- A session merges or arms after "ready" or an edit only when `ci` on the head has completed and `Gate` was judged after that. A pass that is only newer than "ready" is not enough. In steps 2 to 4 this holds for the PRs of #389, #613, #599 and #650, before each is touched.
- After a change of an issue or Epic with a green PR, start a full sweep by hand.

**Never as administrator.** The ruleset `main` lets organization admins merge a PR past the rules, and GitHub offers the owner that on the PR page. Nobody uses it, not for a wrong refusal and not for a hurry: the merge would skip Gate, the old checks and the second review at once. `epic/*` has no such bypass, and the agent App has none on either.

**After the rules**, the way back is one approval and needs no result of Gate and no pull request:
1. Agent: `W node scripts/admin/request.mjs apply-settings --repo groundwork --ref LANDING_SHA --args '{"requiredChecks":"old"}'`. Owner: approve the run.
2. Owner: delete `GATE_SWEEP_LANES`, then `GATE_MODE`.
3. Agent: read both rulesets back (the old three checks, App ID 15368, every other field as in the files: `main` stays strict and gets no merge queue back) and link a run of each old job on an open PR.
4. If that run fails, the owner sets the required checks of `main` and `epic-branches` by hand to `Check`, `PR metadata` and `pr-size`, source GitHub Actions. Never require a name without its App: any workflow could post it. Then step 3.

A ruleset imported by hand never replaces one of the same name: GitHub refuses it ("Name must be unique"). Rename the live one, import, read back, then delete the renamed one; no branch is without rules in between. **Drift warning:** while the renamed one stands, both decide, and `W node scripts/admin/request.mjs check --repo groundwork` lists it as `extra`. The way back never deletes it, a normal `apply-settings` does. Delete it by hand, then run that `check` again (the owner approves the run). An auto-merge armed while a rule blocked it does not start when the rule goes: `gh pr merge PR --disable-auto`, then arm it again. A PR that stays blocked although its newest `Gate` passed: seen in the drill only, and it belongs to the stand-in, see "Blocked after a pass" below. If it happens here, where the keeper App posts, that explanation is wrong: take the way back above.

On `main` the old jobs run until #440, so there the old rules work again at once. No check enforces the second-agent review then: no session enqueues a PR without one.

**`epic/*` after #397, until #440.** `epic/334` has no old jobs any more. Step 1 above still writes the old checks into both rulesets, so every PR into `epic/334` waits for checks that nobody posts. When Gate can be repaired, prefer "Broken Gate" below: `epic/334` just waits. Otherwise bring the jobs back:
1. Agent: `W gh issue reopen 397`, claim it, `W git revert SQUASH_OF_397` on its branch, PR into `epic/334` with the title `revert(ci): bring the old checks back`. The project checks have to be green, and another session reviews it. Its old jobs prove nothing: they take their scripts from the base, where three have no command line any more and pass without judging, and `Check` fails because `check-results.mjs` is gone.
2. Owner: approve that head, then [Rules](https://github.com/wimdotgg/groundwork/settings/rules), `epic-branches`, **Enforcement status -> Disabled**, save.
3. Agent: merge that one PR and nothing else.
4. Owner: the same page, **Active**. That changes no check: the old three stand in it since step 1 above. Agent: read them back on `epic/*`.
5. Agent: `W gh pr update-branch N` for every open PR into `epic/334`, and link one run of each old job that judged.

No exception is needed while the ruleset is off. When Gate still answers, leave the ruleset on and merge the revert under Gate instead, before step 1 of the way back: that needs the owner's size exception and an integrity exception for each file that Gate names: `docs/spec.md`, `scripts/agent/plan-lint.test.mjs` and `scripts/groundwork/repository-files.test.mjs`. Afterwards #397 is done again, with its exceptions.

## Broken Gate

A broken Gate refuses or stays silent on PRs that follow the rules, and a rerun does not help. If the way back above is enough, take it: no ruleset goes off. Otherwise one PR repairs Gate while the affected ruleset is off (owner's answer Q3 = A).

1. **Stop.** Tell every session not to mark a PR ready or enqueue one, and add that line to `## Decisions` of #334.
2. **Disarm.** `W gh pr list --state open --json number,title,autoMergeRequest`, then `W gh pr merge PR --disable-auto` for each armed PR. Take queued PRs out on the PR page, **Remove from queue**.
3. **Sweep off.** Owner: **Actions -> gate-sweep -> Disable workflow**. Confirm that nothing is armed or queued.
4. **Issue first.** Open a standalone Chore `chore(gate): repair broken Gate` for `main` with `Related: #396`, claim it, open the PR. The record names the issue, the ruleset and the time before anything goes off.
5. **One ruleset off.** After a review by another session and the owner's approval: owner, [Rules](https://github.com/wimdotgg/groundwork/settings/rules), the affected ruleset only (`main` or `epic-branches`), **Enforcement status -> Disabled**, save.
6. **Repair.** Merge that one PR and nothing else.
7. **On again.** Owner: the same page, **Active**. Agent: read the ruleset back and compare every field with its file.
8. **Drill again.** Owner: delete `GATE_SWEEP_LANES`, then enable `gate-sweep`. Agent: repeat the drill below that covers the fault, for a fault of the sweep one run of it. It fails: the owner disables the sweep again, and you go back to step 4. It passes: the owner adds the lanes again as in step 5 of the live runbook.
9. **Record.** The time from step 5 to the end of step 8 counts as **not On**. Put gap, repair PR, read-back and result into the table here, into `docs/overhaul/log.md` and into `## Decisions` of #334.
10. **Go on.** `W node scripts/agent/next.mjs`; resume or claim what it names, or report why nothing is ready.

| Issue | PR | Ruleset | Off at | Active and read back at | Drill repeated | Not On |
|---|---|---|---|---|---|---|
| none so far | | | | | | |

## Live record

**Who acted.** An agent carried out the steps of the owner in visit 1 (2026-12-29) in the owner's signed-in browser session, on the owner's explicit order for these steps. The owner confirmed their identity in step 2 themselves.

[#389](https://github.com/wimdotgg/groundwork/issues/389), its PR and this table hold steps 1 to 3. Steps 4 and 5 come after that merge: they stand in comments on #389 and in the entry of stage 6B in the [log](log.md).

| Reading | Time (UTC) | Observed |
|---|---|---|
| Condition of #389: each new result of the App counts | 12-27 | Steps 8.17 and 8.18 of the [stage 5 probes](probes/stage-5.md), every result as planned |
| Shadow, clean sweep after the claim (17:14) | 12-29 17:33 to 17:35 | [Run](https://github.com/wimdotgg/groundwork/actions/runs/52575940673), every job green: #333, #645, #647, #648, #649 and #651 judged, each posted result still right, `GATE_SWEEP_LANES` empty, `act` skipped. The App's key: the [sweep before the claim](https://github.com/wimdotgg/groundwork/actions/runs/52570981936) posted three results with it |
| Four right verdicts in `shadow` | 12-29 17:00 to 17:32 | All from App ID 5796650. `main`: #613 (PR #647) [refused](https://github.com/wimdotgg/groundwork/runs/162666548465), #599 (PR #648) [passed](https://github.com/wimdotgg/groundwork/runs/162658769753). `epic/*`: draft PR #649 [refused](https://github.com/wimdotgg/groundwork/runs/162674072133), only for missing evidence of AC1 to AC8; the same PR, complete, [passed](https://github.com/wimdotgg/groundwork/runs/162679587276) |
| Active, the old checks decide | 12-29 19:02 to 19:04 | [Run](https://github.com/wimdotgg/groundwork/actions/runs/52592056460) of the sweep. `Gate (epic)` on the PR of #389 [passed](https://github.com/wimdotgg/groundwork/runs/162736334554). `Gate` on #613 [refused](https://github.com/wimdotgg/groundwork/runs/162736357659), only for the owner's approval of three files; on #599 [passed](https://github.com/wimdotgg/groundwork/runs/162736425598); on #650 [passed](https://github.com/wimdotgg/groundwork/runs/162736316139), with `PR metadata` and `pr-size` cancelled. All from App ID 5796650 |
| Armed or queued PRs before the switch | 12-29 19:05 | Only #651, armed on purpose at 19:05:02 while it read `BLOCKED`; not in the queue |
| The armed PR after the rules changed | 12-29 19:06 to 19:17 | GitHub did not start it. [#651](https://github.com/wimdotgg/groundwork/pull/651), armed while the old checks blocked it, was free (`UNSTABLE`, `Gate` passed) from the first reading after the apply (19:07) on, and still open and armed after ten minutes. So an auto-merge that is armed while a rule blocks does not start when that rule goes, as D-151 feared: disarm it and arm it again. It stays armed for step 5 |
| Rulesets before | 12-29 17:18 | `main` 27449099: the old three checks (App ID 15368), not strict, a merge queue. `epic-branches` 30325801: the same three checks, strict. Every other field that an agent can read is as in the files, `require_extra_approval_for_unattributed_changes` is `true` on both. Read again right before the apply |
| `check` before | 12-29 19:05 | [Run](https://github.com/wimdotgg/groundwork/actions/runs/52592119955), red as planned: exactly the four rows named under "What the apply changes", 0 unreadable of 104. First proof that the admin App reads PRs and check runs |
| `apply-settings` | 12-29 19:06 | [Run](https://github.com/wimdotgg/groundwork/actions/runs/52592640278) at 9fde843e, green. Its closing check: 103 rows, all match or deferred, 0 unreadable, so the bypass list of every ruleset equals its file. GitHub took the queue out and created the policy |
| Rulesets after | 12-29 19:07 | `epic-branches` changed at 19:06:49, `main` at 19:06:50. `Gate` alone on `main`, strict, no queue; `Gate (epic)` alone on `epic/*`, strict; both from App ID 5796650. Every field of both files is live, `require_extra_approval_for_unattributed_changes` is `true` on both |
| Way back | 12-29 19:09 | Not run live; tests of [#564](https://github.com/wimdotgg/groundwork/issues/564). The three old jobs still run after the switch: [`Check`](https://github.com/wimdotgg/groundwork/actions/runs/52593228301), [`PR metadata` and `pr-size`](https://github.com/wimdotgg/groundwork/actions/runs/52593228273) on the PR of #389 |

## Drill record

The drill repository has no keeper App. A stand-in posts as GitHub Actions with `GITHUB_TOKEN`, so its rulesets name App ID 15368, and its mode is written in its own workflow files. Not proven there: the keeper key, the hourly start and the `apply-settings` way back. #401 and #389 show the first two, the tests of #564 the third.

**Who acted.** Visits 1 and 2 (2026-12-26): the owner. Visit 3 (2026-12-27): an agent carried out the owner's steps in the owner's signed-in browser session, on the owner's explicit one-off order, which they extended to the approval of #106. So visit 3 proves that Gate accepts the owner's account and refuses the agent App's; it does not prove that the owner looked.

| Field | Value |
|---|---|
| Seed | `epic/334` at 4c963b56, the merge of #395; reseed [#83](https://github.com/wimdotgg/groundwork-drill/issues/83), [#84](https://github.com/wimdotgg/groundwork-drill/pull/84), head dbfe42ae, tree 3fd9f73b, green except `pr-size` (label by the owner), approved 2026-12-26T18:56Z, merged as 211390af. 22 files differ from the seed: 11 drill edits, 11 documents and `signal.yml` of the drill |
| Reseed deletes | `judge.yml` alone; it judged the reseed's merge group a last time: [run](https://github.com/wimdotgg/groundwork-drill/actions/runs/51993624590) |
| Old rulesets, exported in visit 3 | `main` 30509851, `epic-branches` 30426354; both equal to live; bypass: organization admin on pull requests, and empty |
| Shadow on `main` at 211390af | One event judgement, on [#87](https://github.com/wimdotgg/groundwork-drill/pull/87): [run](https://github.com/wimdotgg/groundwork-drill/actions/runs/51994256359). One sweep: [run](https://github.com/wimdotgg/groundwork-drill/actions/runs/51994591562), every job green |
| Mode `active` | [#88](https://github.com/wimdotgg/groundwork-drill/issues/88), [#89](https://github.com/wimdotgg/groundwork-drill/pull/89), head 702a0d37, reviewed by another session, approved 2026-12-26T20:07Z, merged on the old checks as 991156d6 |
| Practice Epic | [#85](https://github.com/wimdotgg/groundwork-drill/issues/85) with one task [#86](https://github.com/wimdotgg/groundwork-drill/issues/86); plan [#87](https://github.com/wimdotgg/groundwork-drill/pull/87), head a363f97f, approved 20:08Z, merged as 1bdf1c58; `accepted` by the owner 20:08Z; closed 12-27 14:08Z after the [acceptance comment](https://github.com/wimdotgg/groundwork-drill/issues/85#issuecomment-8122217360) |
| Repair (AC15) | [#105](https://github.com/wimdotgg/groundwork-drill/issues/105), [#106](https://github.com/wimdotgg/groundwork-drill/pull/106), head 3e231303: the `scripts/gate/` files of the repair in this PR, line for line; [review](https://github.com/wimdotgg/groundwork-drill/pull/106#pullrequestreview-6521562013) by another session, approved 13:34Z, merged on `Gate` alone as 4718b2a8 |
| Label `dependencies` | Created by an agent, applied by none. Dependabot's [#1](https://github.com/wimdotgg/groundwork-drill/pull/1) is older than the label and got none in its rebase of 2026-12-26, so Gate judges it as an ordinary PR: the exemption needs the label, set by Dependabot itself |

### Order (AC2)

| Reading | Time (UTC) | Observed |
|---|---|---|
| `active`, the old checks decide | 12-26 20:28 to 20:31 | Sweep [run](https://github.com/wimdotgg/groundwork-drill/actions/runs/52004289484): [#103](https://github.com/wimdotgg/groundwork-drill/pull/103) has `Gate (epic)` success without a review; [#93](https://github.com/wimdotgg/groundwork-drill/pull/93) and [#95](https://github.com/wimdotgg/groundwork-drill/pull/95) have a `Gate` verdict to `main` |
| Import over an existing name (A19) | 12-27 12:21 | Refused, nothing created. Renamed the live rulesets, imported, deleted the renamed ones. Drift until 12:24: old and new rulesets both decided. The drill has no admin App, so no `check` ran; the read-back listed both |
| Both rulesets read back | 12:24 | `main` 30628001: `Gate` alone; `epic-branches` 30628049: `Gate (epic)` alone; App 15368; every field of both files that an agent can read is live. It cannot read the bypass lists; seen on the import form instead: organization admin on pull requests, and empty |
| The PR into `epic/*` merges on `Gate (epic)` alone | 13:50 | [#103](https://github.com/wimdotgg/groundwork-drill/pull/103), head 9df63359, merged as 39d16b43 |
| Way back: the exported `epic-branches` imported | 13:54 to 13:55 | 30631543: the old three checks, all 24 fields that an agent can read as exported, bypass list empty on the form; `main` stayed on `Gate`. 30628049 renamed first, deleted last |
| The new `epic-branches` imported again | 13:56 to 13:57 | 30631692: `Gate (epic)` alone, every field of the file that an agent can read, bypass list empty on the form; 30631543 renamed first, deleted last |

### Refusals and passes (AC3 to AC6, AC15)

| Drill | PR, head | Observed |
|---|---|---|
| `Gate` also asked from App 57789, which never posts it | [#93](https://github.com/wimdotgg/groundwork-drill/pull/93), 95a4b358, issue [#92](https://github.com/wimdotgg/groundwork-drill/issues/92) | Blocked (12:26) although `Gate` of App 15368 had [passed](https://github.com/wimdotgg/groundwork-drill/runs/160796265287) after the [review](https://github.com/wimdotgg/groundwork-drill/pull/93#pullrequestreview-6516954806); free once that rule was gone |
| `main` on Gate alone | [#93](https://github.com/wimdotgg/groundwork-drill/pull/93), 95a4b358, issue [#92](https://github.com/wimdotgg/groundwork-drill/issues/92) | Same [review](https://github.com/wimdotgg/groundwork-drill/pull/93#pullrequestreview-6516954806). Merged 12:37 as 72c8c524; merge group [check](https://github.com/wimdotgg/groundwork-drill/runs/161129117853) |
| `main` without a second-agent review, then with one | [#95](https://github.com/wimdotgg/groundwork-drill/pull/95), 8be0f89e, issue [#94](https://github.com/wimdotgg/groundwork-drill/issues/94) | Blocked, [refused](https://github.com/wimdotgg/groundwork-drill/runs/160792130777); after [review](https://github.com/wimdotgg/groundwork-drill/pull/95#pullrequestreview-6521312321) `Gate` passed: [run](https://github.com/wimdotgg/groundwork-drill/actions/runs/52110040131) |
| Review of an older head | [#95](https://github.com/wimdotgg/groundwork-drill/pull/95), 1c67ffaa, issue [#94](https://github.com/wimdotgg/groundwork-drill/issues/94) | Refused: [run](https://github.com/wimdotgg/groundwork-drill/actions/runs/52110526912). After [review](https://github.com/wimdotgg/groundwork-drill/pull/95#pullrequestreview-6521355509) passed and merged 12:53 as 714ddaf1 |
| Child without any review | [#103](https://github.com/wimdotgg/groundwork-drill/pull/103), 9df63359, issue [#86](https://github.com/wimdotgg/groundwork-drill/issues/86) | Merged on `Gate (epic)` alone: [run](https://github.com/wimdotgg/groundwork-drill/actions/runs/52117739138) |
| Green child moved to `main` | [#103](https://github.com/wimdotgg/groundwork-drill/pull/103), 30575729 | Refused: [check](https://github.com/wimdotgg/groundwork-drill/runs/161125614574). Back on its Epic it needed new project checks: closed and reopened, as NEXT says |
| Waiting for project checks, then passed (AC15) | [#103](https://github.com/wimdotgg/groundwork-drill/pull/103) | Before the repair: [passed](https://github.com/wimdotgg/groundwork-drill/runs/161127612474), merge refused while [an older check](https://github.com/wimdotgg/groundwork-drill/runs/161127219929) stood unfinished. After it, new head 9df63359: judged while `ci` ran, [waiting](https://github.com/wimdotgg/groundwork-drill/runs/161155230010); the next [run](https://github.com/wimdotgg/groundwork-drill/actions/runs/52117739138) closed that check and passed; merged 13:50. On the old head 30575729 the [sweep](https://github.com/wimdotgg/groundwork-drill/actions/runs/52117054452) closed the old check too, yet GitHub still said blocked 2 minutes later, with nothing unfinished left; cause below |
| Landing without the owner's approval, then with it | [#104](https://github.com/wimdotgg/groundwork-drill/pull/104), 39d16b43, issue [#85](https://github.com/wimdotgg/groundwork-drill/issues/85) | Refused for that approval alone, with a [review](https://github.com/wimdotgg/groundwork-drill/pull/104#pullrequestreview-6521697208) present: [check](https://github.com/wimdotgg/groundwork-drill/runs/161161081694). After [review](https://github.com/wimdotgg/groundwork-drill/pull/104#pullrequestreview-6521709154) passed; one squash 6453653c on `Gate` alone, 14:06 |
| No signal: the PR deletes `gate-signal.yml` and `ci.yml` | [#101](https://github.com/wimdotgg/groundwork-drill/pull/101), bbc611ec, issue [#100](https://github.com/wimdotgg/groundwork-drill/issues/100) | No result by itself; the sweep refuses and names the file to restore: [run](https://github.com/wimdotgg/groundwork-drill/actions/runs/52004289484), [check](https://github.com/wimdotgg/groundwork-drill/runs/160791887084). Merge asked on 12-27: armed, never queued, blocked; disarmed |
| No traceable issue | [#102](https://github.com/wimdotgg/groundwork-drill/pull/102), 1fa77c88, no issue on purpose | Refused: [run](https://github.com/wimdotgg/groundwork-drill/actions/runs/52004289484), [check](https://github.com/wimdotgg/groundwork-drill/runs/160791899054). Merge asked on 12-27: armed, never queued, blocked; disarmed |
| Size and integrity: no exception | [#97](https://github.com/wimdotgg/groundwork-drill/pull/97), [#99](https://github.com/wimdotgg/groundwork-drill/pull/99), issues [#96](https://github.com/wimdotgg/groundwork-drill/issues/96), [#98](https://github.com/wimdotgg/groundwork-drill/issues/98) | Both refused: [run](https://github.com/wimdotgg/groundwork-drill/actions/runs/52004289484) |
| The exact lines in an agent's review | [#97](https://github.com/wimdotgg/groundwork-drill/pull/97), [#99](https://github.com/wimdotgg/groundwork-drill/pull/99) | [review](https://github.com/wimdotgg/groundwork-drill/pull/97#pullrequestreview-6516963433), [review](https://github.com/wimdotgg/groundwork-drill/pull/99#pullrequestreview-6516974027); both refused: [run](https://github.com/wimdotgg/groundwork-drill/actions/runs/52005879713), [run](https://github.com/wimdotgg/groundwork-drill/actions/runs/52006140927) |
| Owner's lines name other items | [#99](https://github.com/wimdotgg/groundwork-drill/pull/99), 9aa4d046 | [review](https://github.com/wimdotgg/groundwork-drill/pull/99#pullrequestreview-6521258296); refused: [check](https://github.com/wimdotgg/groundwork-drill/runs/161126579798) |
| Owner's lines name the exact items | [#97](https://github.com/wimdotgg/groundwork-drill/pull/97), 6a03da39 | [review](https://github.com/wimdotgg/groundwork-drill/pull/97#pullrequestreview-6521256293); passed: [check](https://github.com/wimdotgg/groundwork-drill/runs/161126422025) |
| One more commit after that approval | [#97](https://github.com/wimdotgg/groundwork-drill/pull/97), f969887f | GitHub dismissed the owner's review; refused again for size, for the deleted test and for the review of an older head: [check](https://github.com/wimdotgg/groundwork-drill/runs/161165023553); blocked |
| Release PR, forged bot commit | Replayed, no PR | At 4718b2a8, command below: 6 tests, 6 pass. The release PR lacks only the owner's approval, no second-agent review; a commit not proven to be the bot's makes an ordinary PR |

The release PR and the forged bot commit are replayed from fixtures (`node --test --test-name-pattern "#570" scripts/gate/judge.test.mjs scripts/ci/pr-size.test.mjs scripts/ci/pr-metadata.test.mjs`): the drill has no release App. [#401](https://github.com/wimdotgg/groundwork/issues/401) has a PR written by the release App itself.

**Cleanup** (read 12-27 14:16Z): #97, #99, #101 and #102 closed without a merge, #96, #98 and #100 closed as not planned, branches kept. Only Dependabot's #1 is open; nothing is armed, queued or running; one `main` and one `epic-branches`, both on Gate. The import files are removed.

### Blocked after a pass

GitHub kept two heads blocked although Gate had passed on them: 30575729 of [#103](https://github.com/wimdotgg/groundwork-drill/pull/103) and 0b0cd062 of [#116](https://github.com/wimdotgg/groundwork-drill/pull/116) (a plan PR of #401's drill). GitHub documents the cause ([check runs created with `GITHUB_TOKEN` stay "Expected"](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks#check-runs-created-with-github_token-stay-expected)): such a check lands in the suite of any workflow run on that commit, and once that workflow has a newer run there, the check no longer counts. On both heads the workflow that held the check had run again before Gate passed: after a reopen on #103, after a title edit on #116. On none of the heads that merged had it run again for the same event.

A session then forced both outcomes on [#135](https://github.com/wimdotgg/groundwork-drill/pull/135), 2026-12-27 18:54Z to 19:11Z. All six steps went as predicted. Nothing was merged; "free" and "blocked" are what GitHub reported for the PR.

| Step, each followed by a new pass of `Gate (epic)` | GitHub |
|---|---|
| New PR, the check sits in a run of `gate-signal`: [run](https://github.com/wimdotgg/groundwork-drill/actions/runs/52155443725) | Free |
| Comment review, so `gate-signal` runs again for another event: [run](https://github.com/wimdotgg/groundwork-drill/actions/runs/52155792488) | Free |
| Title edit, so `gate-signal` runs again for the same event: [run](https://github.com/wimdotgg/groundwork-drill/actions/runs/52156077457) | Blocked |
| Closed and reopened: [run](https://github.com/wimdotgg/groundwork-drill/actions/runs/52156540793) | Blocked |
| New commit, the check now sits in a run of `protected-labels`: [run](https://github.com/wimdotgg/groundwork-drill/actions/runs/52157132105) | Free |
| The same title edit again: [run](https://github.com/wimdotgg/groundwork-drill/actions/runs/52157542678) | Free |

GitHub's page does not say "for the same event"; that is observed, in the second step and on [#115](https://github.com/wimdotgg/groundwork-drill/pull/115). A new commit freed the PR. No other way out was found: a rerun of Gate, a title edit, closing and reopening, arming and 14 minutes of waiting did not free one.

This corrects two readings above. That an unfinished check of Gate blocks a PR beside a newer pass (AC15) rests on head 30575729 alone, which this cause blocked anyway: it is unproven, not refuted, and the repair stays because it does no harm. The keeper posts with its own App token, which GitHub recommends for this case. That a pass of the keeper still counts after an edit or a reopen is not proven yet: [#401](https://github.com/wimdotgg/groundwork/issues/401), then #389.

## Handover to #389

Do the live runbook in its order: #426 has landed, #389 applies, #397 deletes the old jobs on `epic/*`, #440 those on `main`. The drill found one fault, repaired here (AC15): Gate left its check "waiting for project checks" unfinished beside a pass. Whether that alone blocks a PR is unproven ("Blocked after a pass"). Shadow cannot show it, because it posts every result as completed.
