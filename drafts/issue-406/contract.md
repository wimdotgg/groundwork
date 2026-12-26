> First version, from before the rebuild. Newer and right where they differ: `claim-notes.md` (an armed release PR, WHAT, WHY and NEXT in red runs, the entry in `KIT_PATHS`, #598 for the ruleset).

# Contract #406 (draft, base 854c73a)

Parts are separate commits and patches. Each applies without the later ones.

| Part | Files | Needs | If the probe fails |
|---|---|---|---|
| A: C12, first push | reusable-security.yml, bootstrap-tree.test.mjs, spec | nothing | ships anyway |
| B: release lane | new release-sweep.yml, bootstrap-tree.test.mjs, spec | A10 (#401), the lane name of #404 AC8 | delete the file, its tests and its spec text; add the fallback sentence |

#405 shares only the variable. #415 shares no file with this change (it is stage order).
Version 3 (after advice A1: rebuilt check, ref guard, queue precondition). Version 2: B and C of version 1 are one part in one file. release-please.yml stays byte for byte as it is: failure-alert.test.mjs refuses a further dispatch job, `!cancelled()` and shell in it, on purpose, and "today's release path" is then plainly unchanged with the lane off.

## A (done: 76e3687, a8b7261)
`before` = 40 zeroes: range_args=("${PUSH_AFTER_SHA}"). Everything else in the scan stays.

## B, new file release-sweep.yml
Triggers: `schedule` cron '47 * * * *' (half an hour after gate-sweep) and `workflow_dispatch` (drills). Both environments admit `main` only. Workflow `permissions: {}`.

1. Job `lane`: `if: vars.GROUNDWORK_READY == 'true' && vars.GATE_MODE == 'active' && (github.event_name == 'schedule' || github.ref_name == github.event.repository.default_branch)`, `environment: main`, `permissions: {}`, timeout 5, output `release`. Projects have no `main` environment, and a job naming a missing one creates it unprotected; GATE_MODE is set only after that environment exists. A job `if` is evaluated before the environment, so it sees the repository variable only (the fault found in #388). One step reads `vars.GATE_SWEEP_LANES` through env and writes `release=true|false`: comma-separated, spaces ignored, exact and case-sensitive name; unset, empty, unknown give false.
2. Job `release`: `needs: lane`, `if: needs.lane.outputs.release == 'true'`, `environment: release`, timeout 10. Own concurrency group `release-sweep`, cancel-in-progress false. NOT the group `release-please`: GitHub keeps one pending job per group, so a waiting lane run would cancel a queued release run. Job permissions: `actions: read`, `checks: read`, `contents: read`. App token as in release-please.yml (same pin, client-id, key) with only `permission-contents: write` and `permission-pull-requests: write`.
   One step "Run the release lane". Env: GH_TOKEN = App token, READ_TOKEN = github.token (runs and check runs), GH_REPO, APP_SLUG = steps.app-token.outputs.app-slug, RETRY_SECONDS 5. Every line goes to the log and GITHUB_STEP_SUMMARY.
   - Newest release, when there is one: version, tag, actor (release author), runs with event `release` on the tag. No release: say so.
   - Release PR (rule of #570): open, base `main`, author `app/<APP_SLUG>`, same repository, head starts `release-please--`. None: say so, exit 0. More than one: name them, exit 1.
   - Read mergeStateStatus and headRefOid together, retry UNKNOWN up to 5 times.
     - Before either write, as the last reads, a function `rebuilt`: no release-please.yml run is unfinished, and the newest successful `workflow_dispatch` run of it has headSha equal to the head of `main` (`gh api repos/$GH_REPO/commits/main --jq .sha`). Otherwise print "waits: release-please.yml has not finished for the head of main; if no run is under way, dispatch it", exit 0. So the notes hold every merge, and a merge does not hit release-please while it rewrites the PR (#242: 422 and a stray PR). A PR that is BEHIND after that is one whose notes did not change.
     - BEHIND: PUT pulls/N/update-branch with expected_head_sha = that head. Never merges in the same run.
     - CLEAN: the newest `Gate` check run of that head by this App must be `success`, else print why it waits. Then PUT pulls/N/merge with sha = that head, merge_method squash. No title or body is sent: the repository setting gives "title (#N)" and an empty body.
     - anything else: print that it waits and the state, exit 0. A refused write or a failed read fails the step.
   - After a write: print PR, actor, head and the follow-on runs found (merge: release-please.yml run, event pull_request, of the merged head; update: runs of the new head). None after the retries: print "none yet", not an error.
   The merge closes the PR with an App token, so `dispatch-on-main` in release-please.yml starts the run that makes the tag and the release.
Owner approval: the code-owner rule of `main` (in CLEAN) and Gate. `reviewDecision` is empty on release PR #320 although the owner approved it, so it is not used. No second-agent review is asked.
Precondition for the owner: name `release` in GATE_SWEEP_LANES only after `main` has no merge queue and strict updates are on (#404, #389). With the queue, BEHIND never shows and the merge is refused. Known limits: a run dispatched by hand in the second between the last read and the merge can still leave a stray release PR; failure-alert does not watch this file, so a refused write shows as a red run only. Not watched on purpose for now: an hourly run that only waits would close the alert.

## Spec
- `security` row: done.
- Workflow table: a row for release-sweep.yml. Section 11: the lane, its variable, that the owner's approval stays, no second-agent review, the hold from #426 until #427, no task on epic/334 publishes a release, the precondition and the known limits.
- Only when A10 failed, instead of the lane text: "The owner approves release PRs and publishes releases; the keeper lane was dropped after probe A10 (#401)."
