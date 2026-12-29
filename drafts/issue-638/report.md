> The report is about the patches in commit 01ba68d9 of this branch. The patches here are newer: built and reviewed on 2026-12-29 on `main` 9fde843e with #613, #650 and #599 (`claim-notes.md`, `../trees.md`).

> Report of the draft of #638, 2026-12-29. `logs/` and `work/` exist only in the worktree of `p409-1`. "The second issue" is #639 (D-188, D-190).

# bug184: shipped tests read the project's own files

Outcome: done. Base `e6ae535f932a7a42373e1cac6204312c07bc7f3a`. `tests.diff` (guard, 104 lines) then `change.diff`, both with `git apply --index`. Together 294 changed lines (250 added, 44 removed) in 20 files. Tree of both: `5f2460aa4117422a8eba25859a42a44cb03d6062`.
`change-after-613.diff` is the same change on top of 613t, 613c, 636t, 636c and `tests.diff` (190 changed lines, 19 files). Tree of all: `9cc2db8755361518e8d208460b26164cf413a23c`.
This is the third version, after two review rounds: see section 8.
Placeholder `#NNN` stands in the new test titles.

## 1. The 18 failures, reproduced

Install built offline from the base with the real `buildBootstrapTree` and `planInstall` (script `work/build.mjs`). A baseline of issues 1, 2 and 3 gives exactly the 18 failures of the CI log (`logs/base-drill.txt`, 2561 tests; `kit-update` and `edit-guard` not in this run). Which numbers the real baseline held is inferred: the CI log only proves #3. Without an `adoption.json` 4 of the 18 stay (`logs/base-plain.tap`, 2648 tests, 2644 pass).

| File | Test | Cause |
|---|---|---|
| `gate/judge.test.mjs` | a good PR to main, child of an Epic and merge group pass, with reads only and nothing printed | passes the repository root, so the code reads the `adoption.json` of the project, which lists Epic #3 |
| `gate/judge.test.mjs` | every fact that cannot be read is a refusal | passes the repository root, so the code reads the `adoption.json` of the project, which lists Epic #3 |
| `gate/judge.test.mjs` | #575 AC1, AC2: a child of an Epic with another base gets one command, to epic/E, and passes after it | passes the repository root, so the code reads the `adoption.json` of the project, which lists Epic #3 |
| `gate/judge.test.mjs` | a child without an approval is judged without a search for clean updates | passes the repository root, so the code reads the `adoption.json` of the project, which lists Epic #3 |
| `gate/judge.test.mjs` | #571 AC1: a child is refused when the only open PR of its Epic has another base | passes the repository root, so the code reads the `adoption.json` of the project, which lists Epic #3 |
| `gate/judge.test.mjs` | #571 AC2 to AC4: a landing holds exactly the tasks of the approved plan | passes the repository root, so the code reads the `adoption.json` of the project, which lists Epic #3 |
| `gate/judge.test.mjs` | #571 AC5: every PR of a closed Epic is refused, with the owner step that reopens it | passes the repository root, so the code reads the `adoption.json` of the project, which lists Epic #3 |
| `gate/judge.test.mjs` | #571 AC6: the approved plan, not the accepted label, lifts the size limit of a landing and a sync | passes the repository root, so the code reads the `adoption.json` of the project, which lists Epic #3 |
| `gate/judge.test.mjs` | #419 a PR that changes no file passes only when its tree is that of its merge base, and every other rule stands | passes the repository root, so the code reads the `adoption.json` of the project, which lists Epic #3 |
| `gate/sweep.test.mjs` | a good PR to main and a good child of an Epic pass, in active mode under the name of their base | passes the repository root, so the code reads the `adoption.json` of the project, which lists Epic #3 |
| `gate/sweep.test.mjs` | a whole shadow sweep writes only neutral shadow checks and the one keeper comment | passes the repository root, so the code reads the `adoption.json` of the project, which lists Epic #3 |
| `gate/sweep.test.mjs` | a result under the name of the other mode shows that signal and judge work, so the PR is judged | passes the repository root, so the code reads the `adoption.json` of the project, which lists Epic #3 |
| `gate/sweep.test.mjs` | a waiting check left beside a newer final result is closed once, and an unchanged waiting result is not posted again | passes the repository root, so the code reads the `adoption.json` of the project, which lists Epic #3 |
| `lib/adoption.test.mjs` | #537 AC2: the manifest is a protected path, and CI reads it from the base, never from a PR head | reads `workflows/pr-metadata.yml`, which no project gets |
| `gate/sync-lane.test.mjs` | #590 AC4: Gate itself, without a stub, passes the sync PR that the lane opened for an Epic, and the next run merges it | `checks.required` is absent in a project config, so the lane sees no required check |
| `gate/sync-lane.test.mjs` | #419 a sync PR that changes no file is merged when its tree is that of its merge base, and then the lane is done | `checks.required` is absent in a project config, so the lane sees no required check |
| `gate/metadata.test.mjs` | AC1, AC6: all fixtures and BASES pairs match legacy and every error has a row | `factsFor` of `ci/pr-metadata.test.mjs` passes the repository root, so `collect` reads the `adoption.json` of the project, which lists Epic #3 |
| `look-files.test.mjs` | the kit's own workflows raise no blocker, and its release-please workflow is compatible | reads `workflows/admin-run.yml`, which only groundwork has |

Checked by variation: the 14 `adoption.json` rows pass without that file; the two `sync-lane` rows pass with a `checks.required` in the config; the last two fail in every install.

## 2. Further failures, one class of values at a time

Base install plus one class. All classes together: `logs/v-foreignB.txt` (109 failures, no baseline) and `logs/v-adoption.txt` (49). The classes `account` to `releases` ran the 13 files that failed in those two runs, except `issue-format` and `gate/metadata`, which only the baseline breaks.
Classes: adoption (baseline of issues 1 to 1000), legacyEpics, checks, issueTypeLabels, account (another personal owner and agent, kit CODEOWNERS unchanged), owneronly (owner and CODEOWNERS changed), names (org, control repo, Apps), limits (also `staleHours`, `failureAttempts`), trust (`trustedAuthors`, `labelActors`), misc (`dependency`, `protected`, `deploy`), globs (size, generated, test integrity), codeowners (`* @acme/everyone`), prtemplate, releases (a `v*` tag, so no release files).

111 further tests fail (tests with the same title in one file count once).

| File | Test | Fails with |
|---|---|---|
| `agent/checkpoint.test.mjs` | AC2: placeholders and over-limit text are refused before any write | limits |
| `agent/release.test.mjs` | release workflow and settings keep child merges inert and permissions narrow | releases |
| `agent/token.test.mjs` | CODEOWNERS protects the token wrapper | codeowners |
| `ci/failure-alert.test.mjs` | release-please.yml mutation rejected: an if under a top-level key after jobs cannot stand in for the last job | releases |
| `ci/failure-alert.test.mjs` | release-please.yml mutation rejected: block scalar on the line after on: | releases |
| `ci/failure-alert.test.mjs` | release-please.yml mutation rejected: lone CR line break in on: | releases |
| `ci/failure-alert.test.mjs` | release-please.yml mutation rejected: on: in flow form | releases |
| `ci/failure-alert.test.mjs` | release-please.yml mutation rejected: on: in scalar form | releases |
| `ci/failure-alert.test.mjs` | release-please.yml mutation rejected: pull_request commented out in on: | releases |
| `ci/failure-alert.test.mjs` | release-please.yml mutation rejected: pull_request if inside a quoted anchor name in dispatch-on-main | releases |
| `ci/failure-alert.test.mjs` | release-please.yml mutation rejected: pull_request if inside an open quoted value after the dispatch-on-main if | releases |
| `ci/failure-alert.test.mjs` | release-please.yml mutation rejected: pull_request key behind a no-break space before # in on: | releases |
| `ci/failure-alert.test.mjs` | release-please.yml mutation rejected: pull_request key inside a flow sequence left open by a comment in on: | releases |
| `ci/failure-alert.test.mjs` | release-please.yml mutation rejected: pull_request key inside a quote that a same-line flow closes over in on: | releases |
| `ci/failure-alert.test.mjs` | release-please.yml mutation rejected: pull_request key inside a quoted anchor name in on: | releases |
| `ci/failure-alert.test.mjs` | release-please.yml mutation rejected: pull_request key inside an open quoted value in on: | releases |
| `ci/failure-alert.test.mjs` | release-please.yml mutation rejected: pull_request removed from on: | releases |
| `ci/failure-alert.test.mjs` | release-please.yml mutation rejected: pull_request renamed to pull_request_target in on: | releases |
| `ci/failure-alert.test.mjs` | release-please.yml mutation rejected: pull_request term removed from the dispatch-on-main if | releases |
| `ci/failure-alert.test.mjs` | release-please.yml mutation rejected: pull_request term replaced by push in the dispatch-on-main if | releases |
| `ci/failure-alert.test.mjs` | release-please.yml mutation rejected: quoted top-level key | releases |
| `ci/failure-alert.test.mjs` | release-please.yml mutation rejected: top-level value left open | releases |
| `ci/failure-alert.test.mjs` | release-please.yml: dispatch-on-main runs only on pull_request and the workflow triggers on pull_request | releases |
| `ci/failure-alert.test.mjs` | release-please.yml: the release job runs only on workflow_dispatch and only the notifier can run on pull_request | releases |
| `ci/issue-format.test.mjs` | #413 AC5: issue-format actions for a ambiguous type | adoption |
| `ci/issue-format.test.mjs` | #413 AC5: issue-format actions for a label-mapped type | adoption |
| `ci/issue-format.test.mjs` | #413 AC5: issue-format actions for a native type | adoption |
| `ci/issue-format.test.mjs` | #413 AC5: issue-format actions for a typeless type | adoption |
| `ci/issue-format.test.mjs` | #413 AC5: issue-format actions for a unknown mapped type | adoption |
| `ci/issue-format.test.mjs` | #413 AC5: issue-format actions for a unknown unmapped type | adoption |
| `ci/issue-format.test.mjs` | #504 AC2: issue-format checks a conflict solved by removing one label | adoption |
| `ci/issue-format.test.mjs` | #504 AC2: issue-format checks a type label added | adoption |
| `ci/issue-format.test.mjs` | #504 AC2: issue-format checks a type label removed | adoption |
| `ci/issue-format.test.mjs` | #504 AC2: issue-format checks size:S added to a typeless issue | adoption |
| `ci/issue-format.test.mjs` | #504 AC2: issue-format checks size:S removed without a mapping | adoption |
| `ci/issue-format.test.mjs` | #504 AC4: a native type makes the same call on opened as before | adoption |
| `ci/issue-format.test.mjs` | end-to-end: invalid body, comments over two pages without a marker -> add label and upsert | adoption |
| `ci/issue-format.test.mjs` | end-to-end: issue without a type -> add label and upsert | adoption |
| `ci/issue-format.test.mjs` | end-to-end: marker text in a human comment does not count | adoption |
| `ci/issue-format.test.mjs` | end-to-end: null body -> invalid, no throw | adoption |
| `ci/issue-format.test.mjs` | end-to-end: payload label Needs-Format and valid body -> clear | adoption |
| `ci/issue-format.test.mjs` | end-to-end: valid body, marker comment on page two -> remove label and upsert No format errors. | adoption |
| `gate/judge.test.mjs` | #405 AC2, AC3: every class needs a review of this head and green checks, and a major one the owner too while the setting is on | adoption, account, owneronly, names, trust, codeowners |
| `gate/judge.test.mjs` | #570 AC1 to AC3: a commit not proven to be Dependabot's makes its PR an ordinary one | adoption, account, names, trust, misc, codeowners |
| `gate/judge.test.mjs` | #570 AC2, AC5: a minor Dependabot PR passes with a review and no footer, also under a clean base update | account, names, trust, codeowners |
| `gate/judge.test.mjs` | #570 AC4: a PR of the release App counts only as a release PR into main | names, trust, codeowners |
| `gate/judge.test.mjs` | #571 AC7: the approval of the owner does not let a task PR change a plan file on main | adoption, account, owneronly, names, trust |
| `gate/judge.test.mjs` | #572 AC5: an edited or unread review keeps its approval, and its exception line does not count | adoption, account, owneronly, names, trust |
| `gate/judge.test.mjs` | #575 AC1: a landing whose owner exceptions nobody could weigh asks for a new run, not for the exceptions again | account, owneronly |
| `gate/judge.test.mjs` | #575 AC1: what a re-run would repeat has a repair, and the repair ends the refusal | adoption, account, names, trust, codeowners |
| `gate/judge.test.mjs` | #588 AC6: a refusal that rests on an exception nobody could weigh asks for a new run, not for the exception again | adoption, account, owneronly, names, trust, codeowners |
| `gate/judge.test.mjs` | #588 AC6: unread branch activity refuses only a PR that needs an approval or exception of the owner | adoption, account, owneronly, names, trust, codeowners |
| `gate/judge.test.mjs` | a PR edited between two reads, a moved queue base and a hidden change of a guarded file are refused | adoption, account, names, trust, codeowners |
| `gate/judge.test.mjs` | a landing that keeps our comment above Release notes passes in a project with its own PR template | legacyEpics, account, owneronly, names, trust |
| `gate/judge.test.mjs` | an added file whose patch GitHub leaves out is judged on its content, and refused when that cannot be read | adoption, account, names, trust, globs, codeowners |
| `gate/judge.test.mjs` | an approval that GitHub moved counts, with its exception line, only over clean updates, also on a child | account, owneronly |
| `gate/judge.test.mjs` | an evaluator that throws is a refusal | adoption, account, names, trust, codeowners |
| `gate/judge.test.mjs` | an unread blob ID is a warning, and the file still counts as changed | adoption, account, names, trust, codeowners |
| `gate/judge.test.mjs` | in a project with its own PR template the body that claim writes passes, as a draft and filled in | account, names, trust, codeowners |
| `gate/judge.test.mjs` | waiting project checks give pending only when nothing else is refused | adoption, account, names, trust, codeowners |
| `gate/judge.test.mjs` | without our PR template an ordinary PR passes, and a landing with Release notes is refused with the step | legacyEpics, account, owneronly, names, trust, codeowners |
| `gate/lanes.test.mjs` | AC1, AC5: a write that is refused, lost or read back wrong ends red with one comment, and the next run writes nothing | trust |
| `gate/lanes.test.mjs` | AC1, AC7: the oldest current PR is merged, then the oldest one behind, here one that changes a workflow, is updated, and every PR gets a line | trust |
| `gate/lanes.test.mjs` | AC1: the oldest current PR, here an armed one that changes a workflow, is merged with its title and an empty message, also beside a red check that does not decide, and co-author lines may follow or not | trust |
| `gate/lanes.test.mjs` | AC2, AC5: a keeper update that is stopped at its head holds back no other update, and an unread comment holds back all | trust |
| `gate/lanes.test.mjs` | AC2: a PR that was just updated holds the lane, also for a choice made before, while the list shows its old head and its Gate has no result | trust |
| `gate/lanes.test.mjs` | AC2: one PR at a time: a keeper update that is still open holds back every other update | trust |
| `gate/lanes.test.mjs` | AC2: two updates are open only when a person takes the first out and back, and then no third one follows | trust |
| `gate/lanes.test.mjs` | AC5: a conflict gives one comment that is edited in place for a new head, and no update | trust |
| `gate/lanes.test.mjs` | AC5: a stopped PR is left alone at its head, and judged and merged as usual once a person pushes a new one | trust |
| `gate/lanes.test.mjs` | AC5: beside a merge state of `unstable` a red, missing or unfinished project check of `checks.required` still refuses the merge | trust |
| `gate/lanes.test.mjs` | AC8: act writes nothing once the mode, the lane or the rules do not fit any more | trust |
| `gate/lanes.test.mjs` | AC8: with one lane named the other writes nothing | trust |
| `gate/lanes.test.mjs` | #405 AC1: the issue is a valid standalone Chore, names PR, class and path, and holds no text of the PR | misc |
| `gate/lanes.test.mjs` | #405 AC7: only `dependency` acts on an update, and it takes no other PR | trust |
| `gate/lanes.test.mjs` | #590 AC7: the lane merges a landing with exactly its release notes, and a merge that says anything else ends red | trust |
| `gate/lanes.test.mjs` | a PR that GitHub merged into another base is named with both bases, and nothing else is written | trust |
| `gate/lanes.test.mjs` | a PR that a lane may not take is never chosen and gets its reason | trust |
| `gate/lanes.test.mjs` | a PR that changed after it was judged gets no write, and neither does the update behind a merge | trust |
| `gate/lanes.test.mjs` | a lane that is not named, an unset mode and rules that do not fit choose no PR | trust |
| `gate/lanes.test.mjs` | a merge state that GitHub has not worked out yet is read once more | trust |
| `gate/lanes.test.mjs` | a read of act before a merge that fails, is missing or says nothing ends without a write | trust |
| `gate/lanes.test.mjs` | a read of act before an update that fails, is missing or says nothing ends without a write | trust |
| `gate/lanes.test.mjs` | a read that fails, is missing or says nothing never ends in a choice | trust |
| `gate/lanes.test.mjs` | a refused write is a skip when its PR has moved on, and a stop when it has not or cannot be read | trust |
| `gate/lanes.test.mjs` | an update that shows late is waited for, but not longer than twelve looks | trust |
| `gate/lanes.test.mjs` | malformed steps and a missing keeper token end act before any request | trust |
| `gate/lanes.test.mjs` | the oldest PR that could be merged is chosen, armed or not, every other one gets its reason, and only the mode `active` hands it over | trust |
| `gate/lanes.test.mjs` | two PRs of the same second go by number, and one whose creation time cannot be read is skipped | trust |
| `gate/requirements.test.mjs` | #601 AC8: only the keeper App itself, from sync/N of this repository into epic/N, gets the rules of a sync PR | names |
| `gate/requirements.test.mjs` | a CODEOWNERS line without owners still protects, and an unsupported form protects every file | misc |
| `gate/requirements.test.mjs` | a landing already needs the owner, so unread commit authors do not make its list unread | misc, codeowners |
| `gate/requirements.test.mjs` | a landing, a release, outside commits, a major update and a plan PR need the owner | account, owneronly, names, trust, misc, codeowners |
| `gate/requirements.test.mjs` | the author, head, head repository and base tell the kind of a PR | names |
| `gate/requirements.test.mjs` | the fixed paths, every CODEOWNERS pattern of this repository and configured paths need the owner | account, names, trust, misc, codeowners |
| `gate/requirements.test.mjs` | the line a size or integrity refusal prints is read and lifts that refusal | account, owneronly, globs |
| `gate/sweep.test.mjs` | every sweep judges again and writes only a verdict that differs from the posted one | adoption, account, names, trust, codeowners |
| `gate/sync-lane.test.mjs` | #590 AC1, AC2: each step is carried out from the head of epic/N, and a PR of another repository gets no write | trust |
| `gate/sync-lane.test.mjs` | #590 AC3: a conflict or a refused sync gives one comment on the landing, and the second run writes nothing | trust |
| `gate/sync-lane.test.mjs` | #590 AC5: no value of the switch but `sync`, and no mode but active, gives a sync write | trust |
| `gate/sync-lane.test.mjs` | #590 AC6: a merge of the same run moves main, so the sync is skipped and the next run plans it afresh | trust |
| `gate/sync-lane.test.mjs` | #590 AC6: a stop, or a merge that did not happen, holds the sync back, and an update that was only skipped does not | trust |
| `gate/sync-lane.test.mjs` | #590 AC6: a write that did something else than was asked for is named, and nothing but the comment follows | trust |
| `gate/sync-lane.test.mjs` | #601 AC1, AC2, AC5: each state of sync/N names its one step in both modes, for an Epic and a stage landing | trust |
| `gate/sync-lane.test.mjs` | #601 AC1: the oldest landing that passes takes the lane, and one that is unapproved, red, pending or a draft never does | trust |
| `gate/sync-lane.test.mjs` | #601 AC2, AC3, AC7: a sync that is not ready or is not the keeper's is named without a step | trust |
| `gate/sync-lane.test.mjs` | #601 AC2, AC4: a conflict and a refused sync are named with their cause, and not as a step | trust |
| `gate/sync-lane.test.mjs` | #601 AC3: a PR from sync/N of another repository is nobody's sync/N: it changes no step and holds no lane back | trust |
| `gate/sync-lane.test.mjs` | #601 AC6: no value of the switch but one that lists `sync` names a step | trust |
| `human/inbox.test.mjs` | lists ready pull requests on protected paths and skips drafts, unprotected PRs and the release PR | codeowners |
| `look-lists.test.mjs` | AC1: PR rows say who needs outsider handling; one finding names each group | trust |

The 18 of section 1 under the same classes (`prtemplate` breaks nothing of its own):

| File | Test | Fails with |
|---|---|---|
| `gate/judge.test.mjs` | a good PR to main, child of an Epic and merge group pass, with reads only and nothing prin | adoption, legacyEpics, account, owneronly, names, trust, codeowners |
| `gate/judge.test.mjs` | every fact that cannot be read is a refusal | adoption, legacyEpics, account, names |
| `gate/judge.test.mjs` | #575 AC1, AC2: a child of an Epic with another base gets one command, to epic/E, and passe | adoption, legacyEpics, account, owneronly, names, trust |
| `gate/judge.test.mjs` | a child without an approval is judged without a search for clean updates | adoption, legacyEpics, account, owneronly, names, trust |
| `gate/judge.test.mjs` | #571 AC1: a child is refused when the only open PR of its Epic has another base | adoption, legacyEpics, account, owneronly, names, trust |
| `gate/judge.test.mjs` | #571 AC2 to AC4: a landing holds exactly the tasks of the approved plan | adoption, legacyEpics, account, owneronly, names, trust |
| `gate/judge.test.mjs` | #571 AC5: every PR of a closed Epic is refused, with the owner step that reopens it | adoption |
| `gate/judge.test.mjs` | #571 AC6: the approved plan, not the accepted label, lifts the size limit of a landing and | adoption, legacyEpics, account, owneronly, names, trust |
| `gate/judge.test.mjs` | #419 a PR that changes no file passes only when its tree is that of its merge base, and ev | adoption, legacyEpics, account, owneronly, names, trust |
| `gate/sweep.test.mjs` | a good PR to main and a good child of an Epic pass, in active mode under the name of their | adoption, legacyEpics, account, owneronly, names, trust, codeowners |
| `gate/sweep.test.mjs` | a whole shadow sweep writes only neutral shadow checks and the one keeper comment | adoption, legacyEpics, account, owneronly, names, trust, codeowners |
| `gate/sweep.test.mjs` | a result under the name of the other mode shows that signal and judge work, so the PR is j | adoption, legacyEpics, account, owneronly, names, trust, codeowners |
| `gate/sweep.test.mjs` | a waiting check left beside a newer final result is closed once, and an unchanged waiting  | adoption, legacyEpics, account, owneronly, names, trust, codeowners |
| `lib/adoption.test.mjs` | #537 AC2: the manifest is a protected path, and CI reads it from the base, never from a PR | all 14 |
| `gate/sync-lane.test.mjs` | #590 AC4: Gate itself, without a stub, passes the sync PR that the lane opened for an Epic | adoption, legacyEpics, issueTypeLabels, account, owneronly, names, limits, trust, misc, globs, codeowners, prtemplate, releases |
| `gate/sync-lane.test.mjs` | #419 a sync PR that changes no file is merged when its tree is that of its merge base, and | adoption, legacyEpics, issueTypeLabels, account, owneronly, names, limits, trust, misc, globs, codeowners, prtemplate, releases |
| `gate/metadata.test.mjs` | AC1, AC6: all fixtures and BASES pairs match legacy and every error has a row | adoption |
| `look-files.test.mjs` | the kit's own workflows raise no blocker, and its release-please workflow is compatible | all 14 |

`kit-update.test.mjs` passes with all classes at once on the base (`logs/v-foreignB-kit.txt`, 87 of 87).

## 3. Repair

- `scripts/lib/fixtures/checkout.mjs` (new): `fixtureCheckout()` makes a temporary checkout from `config-root`, the shipped templates and groundwork's Gate settings. `importFrom()` imports a command from a copy of `scripts/` in it. `lanes.mjs` and `main.mjs` find their root by their own place, so without a production change this is the only way to give them another one.
- `isKitFile(path)` in the same file says whether the file at a path is the kit's. In groundwork it always is. In a project it is not when `.github/groundwork/kept-files.json` lists the path, where the install puts every kept and every left-out path, and never for `admin-run.yml`. A project made from the kit has no such list and kept nothing.
- `config-root` gets a `CODEOWNERS`.
- Tests of groundwork's own files: the `CODEOWNERS` and `pr-metadata.yml` part of #537 AC2 moved to `scripts/groundwork/own-files.test.mjs`, with a new test that the real `CODEOWNERS` covers the paths `requirements.test.mjs` now checks against the fixture.

| File | + | - | Why |
|---|---|---|---|
| `scripts/groundwork/foreign-project.test.mjs` | 104 | 0 | guard (`tests.diff`) |
| `scripts/groundwork/own-files.test.mjs` | 23 | 0 | groundwork's own CODEOWNERS and `pr-metadata.yml` |
| `scripts/lib/fixtures/checkout.mjs` | 40 | 0 | fixture checkout, and `isKitFile` |
| `scripts/lib/fixtures/config-root/.github/CODEOWNERS` | 10 | 0 | fixture code owners |
| `scripts/gate/judge.test.mjs` | 2 | 2 | fixture checkout as root |
| `scripts/gate/lanes.test.mjs` | 4 | 3 | config and command from the fixture checkout |
| `scripts/gate/sync-lane.test.mjs` | 4 | 3 | same |
| `scripts/gate/sweep.test.mjs` | 11 | 5 | config and command from the fixture checkout; three workflow tests return early where one of the three workflows is not the kit's |
| `scripts/gate/requirements.test.mjs` | 3 | 3 | config and CODEOWNERS from `config-root` |
| `scripts/ci/pr-metadata.test.mjs` | 3 | 2 | fixture checkout; also repairs `gate/metadata.test.mjs` |
| `scripts/ci/pr-size.test.mjs` | 3 | 2 | same root, read `adoption.json` before |
| `scripts/ci/issue-format.test.mjs` | 5 | 4 | root is `config-root`; the workflow test returns early where `issue-format.yml` is not the kit's |
| `scripts/human/inbox.test.mjs` | 3 | 4 | root is `config-root` |
| `scripts/look-lists.test.mjs` | 3 | 2 | config from `config-root` |
| `scripts/agent/checkpoint.test.mjs` | 3 | 1 | limits from the fixture |
| `scripts/agent/token.test.mjs` | 3 | 1 | fixture config; the CODEOWNERS test returns early where `kit-version.txt` exists, so in a project |
| `scripts/lib/adoption.test.mjs` | 4 | 7 | keeps the part about shipped workflows, for those that are the kit's |
| `scripts/look-files.test.mjs` | 9 | 4 | expects only the workflows that are the kit's |
| `scripts/agent/release.test.mjs` | 6 | 1 | split in two; the workflow half returns early where `release-please.yml` is not the kit's |
| `scripts/ci/failure-alert.test.mjs` | 7 | 0 | returns early where `release-please.yml` is not the kit's |

Protected paths touched: `/scripts/lib/`, `/scripts/gate/`, `/scripts/ci/`, `/scripts/agent/token*`, `/scripts/groundwork/`. The repository's own `.github/CODEOWNERS` is not touched.

Early returns, for the reviewer to judge: the token CODEOWNERS test (every project), 21 `failure-alert` tests, one `release`, one `issue-format` and three `sweep` tests, and parts of `adoption` and of two `look-files` tests (only where `isKitFile` says no). In groundwork all of them assert: without `release-please.yml` 22 tests fail there (`logs/s1-no-release-workflow.txt`). Moving the token test instead would lower the count of declarations in that file, and `test-integrity` refuses that without the owner's label. On the final diff its `evaluate` gives `pass`, 20 files (`work/integrity.mjs`).

## 4. Guard

`scripts/groundwork/foreign-project.test.mjs` installs the current index and work tree into a temporary project and runs the shipped tests there. That project has another value for every config key, a personal owner account, a baseline of issues 1 to 999, its own CODEOWNERS and PR template, its own `release-please.yml` (decision `keep`, which also keeps our other release files out, so no `v*` tag is needed) and its own `admin-run.yml`.

- Key test: compares our loaded config with the foreign one, nested keys included, and names each key that is missing or equal.
- Selection: every shipped test file, `edit-guard.test.mjs` included. Only `kit-update.test.mjs` is left out, and only when `CI` is unset (110 s alone on this machine). The result line says how many tests ran and names what was left out, or `none`. It is printed before the assertions, so a failing run has it too.
- A runner that does not start, or that runs no test, fails the guard.
- `NODE_TEST_CONTEXT` is removed from the child. No recursion: `scripts/groundwork/` is not installed. The child gets half the processors, because the rest of the suite runs beside it.

Duration here: 63 s plain, 180 s with `CI=1`. Linux is not measured. The whole suite of a project took 20 s in the CI log, so I expect about 30 s there.

Alternatives:
1. Run only the files that read project files, found by a trace of file reads. Finding them soundly needs a run of every file, which is the cost it should save. A stored list goes stale silently.
2. Forbid the reads by a text rule (`repoRoot`, `import.meta`). Command modules find the root themselves, so a rule on test files misses `lanes.mjs`, `main.mjs` and `post.mjs`.

Proof that it fails (`logs/guard-mutations.txt`): a new optional key `mood` in loader and `config.json` is named; a new shipped test that expects our owner in the project config fails; `sweep.test.mjs` from the base fails (first version of the guard, whose comparison and runner are unchanged). With the three test files that took existence as proof of ownership the final guard fails (`logs/s1-guard-old-three.txt`). With the second version of the guard: a plain `readFileSync` of the project's `config.json` in `edit-guard.test.mjs` that expects our owner fails (`logs/fix-mutation-edit-guard.txt`), zero tests fail (`logs/fix-mutation-zero.txt`), and a runner that does not start fails (`logs/fix-mutation-spawn.txt`). All were undone.

## 5. Tests that still read project files

From a trace of the final plain install (`logs/trace-final.json`); all pass in the foreign project.

| File | Reads | Why |
|---|---|---|
| `agent/release`, `agent/resume`, `gate/post`, `human/inbox` | `config.json` | start or run the real command, which loads its own config |
| `agent/token` | `config.json` | the wrapper reads its own checkout; the test needs the same App name for the credential file |
| `gate/main` | `config.json`, `adoption.json`, `CODEOWNERS` | runs the real command in place |
| `gw` | `config.json`, `CODEOWNERS` | same |
| `human/status` | `CODEOWNERS` | not needed; left for the file limit |
| `lib/ci`, `kit-update` | `config.json` | not needed, copied as a sample; left for the file limit |
| `lib/config` | `config.json`, `hotspots.json` | checks that the repository's own files load, which holds in every project |
| `agent/release`, `ci/failure-alert`, `look-files` | `release-please.yml` | check the kit's workflow, only where it is the kit's |
| `look-files`, `gate/sweep`, `ci/issue-format`, `lib/adoption` | other workflows | the same |

## 6. Commands and results

| Run | Result | Log |
|---|---|---|
| base, groundwork, without `edit-guard` | exit 0, 3397 tests, 0 failures, 643 s under load | `logs/base-gw.tap` |
| base, plain install | exit 1, 2648 tests, 4 failures, 437 s | `logs/base-plain.tap` |
| base, install with baseline 1 to 3 | 18 failures | `logs/base-drill.txt` |
| `tests.diff` alone, guard | exit 1, 1 pass, 1 fails, 78 s; the output names `kit-update.test.mjs` as left out | `logs/s1-guard-on-base.txt` |
| both patches with the old `release`, `failure-alert` and `look-files` tests, guard | exit 1, 1 pass, 1 fails, 126 s | `logs/s1-guard-old-three.txt` |
| both patches, guard and `own-files` | exit 0, 4 pass, 67 s; 2573 tests in the project | `logs/s1-guard-plain.txt` |
| both patches, guard and `own-files` with `CI=1`, alone | exit 0, 4 pass, 183 s; 2660 tests in the project | `logs/s1-guard-ci.txt` |
| second version, the same beside a second `CI=1` guard | exit 1: two `edit-guard` tests, "Git timed out while checking the edit" (#599), 445 s | `logs/fix-guard-ci-under-load.txt` |
| `release`, `failure-alert`, `look-files`, `adoption`, `issue-format`, `sweep`, `token`, groundwork and plain install | exit 0 and 0, 260 pass each | `logs/s1-six-gw.txt`, `logs/s1-six-plain.txt` |
| the same without `token`, project without `kept-files.json` | exit 0, 239 pass | `logs/s1-six-bootstrapped.txt` |
| the same without `token`, project with ten workflows of its own under our names | exit 0, 239 pass | `logs/s1-six-own-workflows.txt` |
| groundwork without `release-please.yml`, `release` and `failure-alert` | exit 1, 22 fail, as wanted | `logs/s1-no-release-workflow.txt` |
| combined tree, guard | exit 0, 2 pass, 124 s beside other runs; 2579 tests in the project | `logs/s1-comb-guard-plain.txt` |
| second version, combined tree, guard and `own-files` with `CI=1` | exit 0, 4 pass, 457 s beside another run | `logs/fix-comb-guard-ci.txt` |
| combined tree, lanes, sync-lane, inbox, status, `own-files` | exit 0, 114 pass, 19 s | `logs/s1-comb-tests.txt` |
| both patches, groundwork, `node --test "scripts/**/*.test.mjs"`, `edit-guard` included | exit 0, 3413 tests, 0 failures, 344 s | `logs/s1-gw-one-command.tap` |
| first version, groundwork, `node --test "scripts/**/*.test.mjs"`, `edit-guard` included | exit 0, 3414 tests, 0 failures, 295 s | `logs/final-gw-one-command.tap` |
| first version, groundwork, `scripts/groundwork/` with `CI=1` | 650 tests, 0 failures, 290 s | `logs/final-gw-groundwork.json` |
| first version, groundwork, the rest | 2753 tests, 0 failures, 283 s | `logs/final-gw-shipped.json` |
| first version, plain install | 2649 tests, 0 failures, 198 s | `logs/final-plain.json` |
| first version, foreign install | 2649 tests, 0 failures, 198 s | `logs/final-foreign.json` |
| first version, `edit-guard` alone, plain, foreign, groundwork | 11 tests each, 0 failures, 33, 30 and 29 s | `logs/final-edit-guard.txt` |

Groundwork: 3408 to 3413 tests with `edit-guard` (11). A project: 2648 to 2649 without `edit-guard`, 2660 with it.
The first-version runs are from before the reviews. Since then nine files changed: the guard, `checkout.mjs`, and the `token`, `release`, `failure-alert`, `issue-format`, `sweep`, `adoption` and `look-files` tests. All of them ran again. Except for the one-command run the first-version runs used one `node --test` per file (`work/each.mjs`), four at a time. `logs/final-gw-groundwork.txt` shows 3296 tests, because an old text of the guard was counted; 650 is the right number.

## 7. Open risks and a second issue

- Second issue: five more test files take a file at our path for ours: `agent/plan-lint.test.mjs` (`plan-lint.yml`), `agent/review-queue.test.mjs` (the reviewer skill), `ci/deploy-record.test.mjs` (`deploy.yml`), `gate/workflows.test.mjs` (`ci.yml`, `gate-signal.yml`, `gate.yml`) and `lib/templates.test.mjs` (the issue forms). In a project with its own files there, listed as kept, 22 tests fail, all in these five (`logs/s1-own-files-all.txt`). With those files left out and no `.github/CODEOWNERS`, the same five fail, and `gate/main` 1, `gw` 1 and `human/status` 8, which need a CODEOWNERS (`logs/s1-left-out-all.txt`, 15 failures). Seven slow files were in neither run. `isKitFile` is the repair for them.
- Also for the second issue: `scripts/lib/config.test.mjs:326` and `scripts/lib/settings.test.mjs:25` recognise groundwork by the directory `scripts/groundwork/`. A project may have a directory of that name, and then, by reading, the tests of groundwork's own settings run there and fail. `kit-version.txt` is the right sign. Not changed, because the file limit is reached.
- By reading, not tried: `scripts/look-files.mjs:40` takes the `release-sweep.yml` beside the code for the kit's. In a project that kept its own file there, Look would pass that file as ours.
- Possible product fault, not changed: `scripts/gate/judge.mjs:69` reads only `.github/CODEOWNERS`. A project that keeps `docs/CODEOWNERS` makes Gate stop on ENOENT. It fails closed.
- `scripts/kit-update.mjs:452` tells a project that "the kit's tests and Gate expect" the CODEOWNERS lines. After this change only Gate does.
- Blocked by #599: the guard runs `edit-guard.test.mjs`, whose hook gives up on Git under load. One of two `CI=1` guards side by side failed on that. #599 has to be on `main` first.
- The guard makes the `scripts` job longer. Unmeasured on Linux.
- Without `CI` the guard does not run `kit-update.test.mjs`; its result line says so.
- `importFrom` runs a copy of the command modules, so the test and the command hold two instances of shared modules. No tested path compares classes across them today.

## 8. Changes after the review

- R1: the CODEOWNERS test in `token.test.mjs` recognises a project by `kit-version.txt`, no longer groundwork by `scripts/groundwork/`.
- R2: the exception for `edit-guard.test.mjs` is gone, with the regular expression that should have proved it and did not. The guard runs the file like any other.
- R3: the result line is printed before the assertions and does not throw without output. Zero tests and a runner that does not start fail.
- S1: a `release-please.yml` or `admin-run.yml` of the project's own was taken for ours. `isKitFile` replaces the checks for existence in `release`, `failure-alert` and `look-files`, and the guard's project has both files. The same mistake is repaired in `issue-format`, `adoption`, `sweep` and the Gate part of `look-files`. The guard's project does not hold own files under those names; a separate run did (`logs/s1-six-own-workflows.txt`).
