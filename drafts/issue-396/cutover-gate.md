# Switching to Gate: runbook and drill record

[#396](https://github.com/wimdotgg/groundwork/issues/396) drilled this in `wimdotgg/groundwork-drill`; [#389](https://github.com/wimdotgg/groundwork/issues/389) runs it here, after the landing [#426](https://github.com/wimdotgg/groundwork/issues/426); [#397](https://github.com/wimdotgg/groundwork/issues/397) deletes the old jobs last. #396 changed no setting of this repository.

`W` stands for `node scripts/agent/token.mjs exec --`. "Old checks" are `Check`, `PR metadata` and `pr-size` from GitHub Actions (App ID 15368). Times are UTC.

## Live runbook

Before step 1, all of this holds:
- #426 is closed, the sync to `epic/334` is merged, and only the PR of #389 is open into `epic/334`: `W gh pr list --base epic/334 --state open`.
- [#564](https://github.com/wimdotgg/groundwork/issues/564) is on `main`; the repairs #570, #571, #572, #575, #588 and #600 landed with #426.
- The keeper App has Checks read and write (#401), and environment `main` allows only branch `main` and holds `KEEPER_APP_KEY` and `KEEPER_APP_CLIENT_ID` (#426). Create that environment before `GATE_MODE`: GitHub creates a missing one without protection as soon as a job names it.
- Every PR that was open when #426 landed got one update from its base: `W gh pr update-branch N`. Before that it starts no signal. For Dependabot's #333 the owner comments `@dependabot rebase` in step 2 instead.

| Step | Who | Do | Go on when | Way back |
|---|---|---|---|---|
| 1. Shadow | Owner | [Repository variables](https://github.com/wimdotgg/groundwork/settings/variables/actions): new `GATE_MODE` = `shadow` | | Delete `GATE_MODE` |
| | Agent | `W gh workflow run gate-sweep.yml --ref main`. For each PR reported as missing, run the command it prints, then sweep again | Every job green, one `Gate (shadow)` per open PR, no merge, label, update or close | |
| 2. Active | Owner | Same page: `GATE_MODE` = `active`. On [#333](https://github.com/wimdotgg/groundwork/pull/333): comment `@dependabot rebase` | | Delete `GATE_MODE`; the old rules were never changed |
| | Agent | `W gh pr checks PR` for the PR of #389 and for #333 | The PR of #389 has a passing `Gate (epic)`, #333 has a posted `Gate`, both from the keeper App. A refusal that only lacks reviews is a verdict | |
| 3. Rules | Agent | Save both live rulesets (`W gh api repos/wimdotgg/groundwork/rulesets/ID`). `W node scripts/admin/request.mjs check --repo groundwork`; it may name only the changes of this switch. Then `W node scripts/admin/request.mjs apply-settings --repo groundwork --ref LANDING_SHA` (the squash commit of #426) | | Below, "After the rules" |
| | Owner | Approve that one run | The run is green | |
| | Agent | Read back: `Gate` alone on `main`, `Gate (epic)` alone on `epic/*`, both from App ID 5796650; the Actions policy for `protected-labels`, merge commits and the queue as in the files; `require_extra_approval_for_unattributed_changes` is `true` on both | Every field matches | |
| | Agent | Merge the PR of #389 into `epic/334` with the chained command in `AGENTS.md` | It merges on `Gate (epic)` alone | |
| 4. `main` | Agent | #333: every commit is Dependabot's and all five updates are minor or patch. Another session posts a comment review | | |
| | Owner | Approve the head of #333 | `Gate` passes on that head | |
| | Agent | `W gh pr merge 333 --auto --squash` | It merges on Gate alone. If any condition fails: record why, then take a small standalone Chore through the same three rows (review, the owner's approval only on protected paths, enqueue) | |
| 5. Bypass | Owner | Read the bypass list of [every ruleset](https://github.com/wimdotgg/groundwork/settings/rules) to the agent | Recorded | |
| 6. Lanes | Owner | [Environment `main`](https://github.com/wimdotgg/groundwork/settings/environments): `GATE_SWEEP_LANES`, one lane more after each clean run | One clean run per lane, or the lane is named as off with the reason | Take the lane out |

**After the rules**, the way back is one approval and needs no result of Gate and no pull request:
1. Agent: `W node scripts/admin/request.mjs apply-settings --repo groundwork --ref LANDING_SHA --args '{"requiredChecks":"old"}'`. Owner: approve the run.
2. Owner: empty `GATE_SWEEP_LANES`, then delete `GATE_MODE`.
3. Agent: read both rulesets back (the old three checks, App ID 15368, every other field as before) and link a run of each old job on an open PR.
4. If that run fails, the owner sets the required checks of `main` and `epic-branches` by hand to `Check`, `PR metadata` and `pr-size`, source GitHub Actions. Never require a name without its App: any workflow could post it. Then step 3.

The old jobs run until #397, so the old rules work again at once. No check enforces the second-agent review then: no session enqueues a PR without one.

## Broken Gate

A broken Gate refuses or stays silent on PRs that follow the rules, and a rerun does not help. If the way back above is enough, take it: no ruleset goes off. Otherwise one PR repairs Gate while the affected ruleset is off (owner's answer Q3 = A).

1. **Stop.** Tell every session not to mark a PR ready or enqueue one, and add that line to `## Decisions` of #334.
2. **Disarm.** `W gh pr list --state open --json number,title,autoMergeRequest`, then `W gh pr merge PR --disable-auto` for each armed PR. Take queued PRs out on the PR page, **Remove from queue**.
3. **Sweep off.** Owner: **Actions -> gate-sweep -> Disable workflow**. Confirm that nothing is armed or queued.
4. **Issue first.** Open a standalone Chore `chore(gate): repair broken Gate` for `main` with `Related: #396`, claim it, open the PR. The record names the issue, the ruleset and the time before anything goes off.
5. **One ruleset off.** After a review by another session and the owner's approval: owner, [Rules](https://github.com/wimdotgg/groundwork/settings/rules), the affected ruleset only (`main` or `epic-branches`), **Enforcement status -> Disabled**, save.
6. **Repair.** Merge that one PR and nothing else.
7. **On again.** Owner: the same page, **Active**. Agent: read the ruleset back and compare every field with its file.
8. **Drill again.** Repeat the drill below that covers the fault, then the owner enables `gate-sweep`.
9. **Record.** The time from step 5 to the end of step 8 counts as **not On**. Put gap, repair PR, read-back and result into the table here, into `docs/overhaul/log.md` and into `## Decisions` of #334.
10. **Go on.** `W node scripts/agent/next.mjs`; resume or claim what it names, or report why nothing is ready.

| Issue | PR | Ruleset | Off at | Active and read back at | Drill repeated | Not On |
|---|---|---|---|---|---|---|
| none so far | | | | | | |

## Drill record

The drill repository has no keeper App. A stand-in posts as GitHub Actions with `GITHUB_TOKEN`, so its rulesets name App ID 15368, and its mode is written in its own workflow files. Not proven there: the keeper key, the hourly start and the `apply-settings` way back. #401 and #389 show the first two, the tests of #564 the third.

| Field | Value |
|---|---|
| Seed | `epic/334` at FILL (the merge of #395); reseed [issue FILL](FILL), [PR FILL](FILL), head FILL, checks FILL, owner approval FILL, merged as FILL |
| Edits of the drill copy | FILL link: mode, stand-in, no schedule, App ID, and the expected values of the tests that compare those files. Nothing else differs, apart from the drill's own documents and `signal.yml` |
| Reseed deletes | `judge.yml` alone; its last run judged the reseed's merge group: FILL |
| Old rulesets, exported by the owner | `main` 30509851, `epic-branches` 30426354, at FILL |
| One event judgement on `main`, in shadow | FILL run, on [PR FILL](FILL) |
| Clean shadow sweep on `main`, after the reseed and before the mode PR | FILL run |
| Label `dependencies` | Created by an agent at FILL; never applied by one. [PR 1](https://github.com/wimdotgg/groundwork-drill/pull/1) of Dependabot is older than the label and has none, so Gate judges it as an ordinary PR: the exemption needs the label, set by Dependabot itself. A new Dependabot PR that shows the exemption: FILL, or none appeared |
| Mode `active` | [issue FILL](FILL), [PR FILL](FILL), head FILL, checks FILL, owner approval FILL, merged on the old checks as FILL |
| Practice Epic | [Epic FILL](FILL) with one task, plan [PR FILL](FILL), head FILL, checks FILL, owner approval FILL, merged as FILL; `accepted` by the owner at FILL; Epic closed by the owner at FILL |

### Order (AC2)

Each PR row gives issue, PR, head, check run with its App, reviews and result.

| Reading | Time | Observed |
|---|---|---|
| `Gate (epic)` passes on [PR FILL](FILL) while the old checks decide | FILL | FILL |
| `Gate` posted on [PR FILL](FILL) to `main` while the old checks decide | FILL | FILL |
| Both rulesets imported and read back, every field compared | FILL | `main`: FILL; `epic-branches`: FILL; bypass lists read by the owner, because the agent cannot: FILL |
| A19, import over an existing name | FILL | FILL: one updated ruleset, two entries, or refused; what was done |
| Drift warning after A19 | FILL | FILL. With two entries of one name, both apply, so the stricter one blocks: read the list after every import and keep one |
| The PR into `epic/*` merges on `Gate (epic)` alone | FILL | FILL |
| Way back: exported `epic-branches` imported | FILL | Old three checks: FILL |
| New `epic-branches` imported again | FILL | FILL |

### Refusals and passes (AC3 to AC6)

| Drill | Issue, PR | Head | Gate check | Reviews | Observed |
|---|---|---|---|---|---|
| Wrong App: `Gate` also required from App ID 57789, which never posts it | FILL | FILL | FILL | FILL | Refused, then merged once that rule was gone: FILL |
| PR to `main` merges on Gate alone | FILL | FILL | FILL | FILL | FILL |
| PR to `main` without a second-agent review | FILL | FILL | FILL | none, then FILL | Refused, then merged: FILL |
| Child merges without owner or second-agent review | FILL | FILL | FILL | none | FILL |
| Green child moved to `main` | FILL | FILL | FILL | none | Refused: FILL |
| Landing without the owner's approval | FILL | FILL | FILL | FILL | Refused, then one squash: FILL |
| No signal: the PR deletes `gate-signal.yml` and `ci.yml` | FILL | FILL | none, then the sweep's refusal | none | Refused: FILL |
| Review of an older head | FILL | FILL | FILL | FILL | Refused: FILL |
| No traceable issue | FILL | FILL | FILL | FILL | Refused: FILL |
| Size and integrity: no exception | FILL | FILL | FILL | FILL | Refused: FILL |
| The same lines in an agent's review | same | same | FILL | FILL | Refused: FILL |
| Owner's lines name other items | FILL | FILL | FILL | FILL | Refused: FILL |
| Owner's lines name the exact items | FILL | FILL | FILL | FILL | Passed: FILL |
| One own commit after that approval | same | FILL | FILL | dismissed | Refused: FILL |
| Release PR, forged bot commit | Replayed with the drill's own copy, see below | FILL | n/a | n/a | FILL |

The release PR is replayed from fixtures (`node --test --test-name-pattern "#570" scripts/gate/judge.test.mjs scripts/ci/pr-size.test.mjs scripts/ci/pr-metadata.test.mjs`): the drill has no release App, and its Actions may not open PRs. The replay stands in for issue, PR, reviews and merge. Not proven here: a PR written by the real release App. [#401](https://github.com/wimdotgg/groundwork/issues/401) takes it over: one PR written by the release App itself, refused without the owner and passed with the owner alone (decided on 2026-12-26 by the coordinating session; FILL: link the criterion). The first live one is [#427](https://github.com/wimdotgg/groundwork/issues/427).

### Owner actions and cleanup

| Action | Time |
|---|---|
| Visit 1. Reseed: label `size-exception`, approval | FILL |
| Visit 2. Mode PR approved; practice Epic's plan approved, `accepted` applied | FILL |
| Visit 3. Two exports; five imports (both new files, `drill-wrong-app`, the old and again the new `epic-branches`); `drill-wrong-app` deleted | FILL |
| Visit 3. Two exception reviews; landing approved; practice Epic closed | FILL |
| Cleanup: unmerged drill PRs closed with their issues, one ruleset per name, no armed or queued PR | FILL |

## Handover to #389

Do the live runbook in its order: #426 has landed, #389 applies, #397 deletes the old jobs. Differences the drill found: FILL, or none.
