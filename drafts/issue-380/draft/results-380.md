# #380 result tables and ready text

These are replacement sections for `docs/overhaul/probes/stage-4-apps.md` and the Stage 4A log. They contain no observed result yet. Replace every `{{...}}` only from saved evidence. All times are UTC. Keep raw JSON outside the tracked diff and link its PR comment or evidence URLs.

For each reading save raw JSON plus an index entry containing `observed_at`, command, response file, repository, base/head/workflow SHAs, run ids, check-run ids and URLs as applicable. Read review `state` and `commit_id`; never use `reviewDecision` as a verdict. Read the signal log's event and PR number only. Never record a secret value.

## A6 signal and judge result table

| Reading | Required evidence cell | Result |
|---|---|---|
| Initial PR #55 signal | UTC time; PR head/base SHAs; workflow SHA; event; PR number; run id, status, conclusion and URL | {{A6_MAIN_SIGNAL_PENDING}} |
| Initial PR #55 judge | UTC time; triggering signal run id/SHA; default-branch judge SHA; `workflow_run` event; environment `main`; run id, status, conclusion and URL | {{A6_MAIN_JUDGE_PENDING}} |
| Initial PR #55 Gate | Check-run id; head SHA; App slug and non-secret App id; status; conclusion; output; URL | {{A6_MAIN_GATE_PENDING}} |
| PR #55 merge-group signal | Group SHA; event `merge_group`; signal workflow SHA; run id, status, conclusion and URL | {{A6_GROUP_SIGNAL_PENDING}} |
| PR #55 merge-group judge | Triggering group signal run id/SHA; default-branch judge SHA; run id, status, conclusion and URL | {{A6_GROUP_JUDGE_PENDING}} |
| PR #55 merge-group Gate | Check-run id; group SHA; keeper App slug/id; status; conclusion; output; URL | {{A6_GROUP_GATE_PENDING}} |
| PR #55 merge | Queue/arm time; merge time; merge SHA; PR URL; final state | {{A6_QUEUE_MERGE_PENDING}} |
| Epic-base PR signal | New PR number/URL; base `epic/21`; head/base SHAs; event; signal run id, status, conclusion and URL | {{A6_EPIC_SIGNAL_PENDING}} |
| Epic-base PR judge | Triggering signal run id/SHA; judge workflow SHA; run id, status, conclusion and URL | {{A6_EPIC_JUDGE_PENDING}} |
| Epic-base PR Gate | Check-run id; exact PR head; keeper App slug/id; status; conclusion; output; URL | {{A6_EPIC_GATE_PENDING}} |
| Signal isolation | Signal log event and PR number only; workflow permissions; absence of environment/key access; evidence URL | {{A6_ISOLATION_PENDING}} |
| Missing signal, normal signal | Deletion PR number/URL and head; five-minute start/end; signal and Gate absence; `mergeStateStatus`; run/check reads | {{A6_MISSING_SIGNAL_PENDING}} |
| Missing signal, fallback in use | Mark deletion behavior unproven; name #393 as the proving task; record the separate disabled-run observation if attempted | {{A6_MISSING_SIGNAL_FALLBACK_PENDING}} |
| Conditional first fallback | No-signal classification; owner policy path/events; fallback PR URL/head/merge SHA; Active ruleset read-back; second signal/judge/Gate ids and URLs | {{A6_FALLBACK_ATTEMPT_PENDING_OR_NOT_USED}} |
| A6 classification | Pass, pass with one fallback, or second failure; exact failed stage and error text without secrets | {{A6_CLASSIFICATION_PENDING}} |

Expected keeper-authored `Gate` success on an ordinary `main` PR head, a merge-group SHA and an `epic/*` PR head. The judge runs from drill `main` in the protected `main` environment. The PR-copy signal has empty permissions and no environment or key access. A missing signal must remain detectable and blocking. Any Gate from another App is a failure until the required-check source is corrected and the probe rerun.

## A12 keeper and environment result table

| Reading | Required evidence cell | Result |
|---|---|---|
| Keeper permission read | UTC time; wrapped App read URL/command; Contents, Issues, Pull requests and Checks write; Actions and Metadata read; every other grant absent | {{A12_PERMISSIONS_PENDING}} |
| Permission-read fallback | If the API read fails, exact owner step 1a check and reported result | {{A12_PERMISSION_FALLBACK_PENDING_OR_NOT_USED}} |
| Installation scope | Owner App page evidence; private organization App; installed only on `groundwork-drill`; numeric App ID and Client ID | {{A12_INSTALL_SCOPE_PENDING}} |
| Environment configuration | Owner reply block; environment `main`; selected Branch `main`; no reviewers; three names only; no values copied | {{A12_ENVIRONMENT_CONFIG_PENDING}} |
| Off-main refusal | Branch `probe/380-env-access`; push/head/workflow SHAs; run id, event, status, conclusion and URL; exact refusal text; whether refusal preceded job start | {{A12_ENVIRONMENT_REFUSAL_PENDING}} |
| Documentation boundary | Private organization App installation and visibility documentation URLs; personal installation remains #419 | {{A12_DOCUMENTATION_LINKS_PENDING}} |
| A12 classification | Pass, owner-repair rerun, or unsupported behavior left unadopted | {{A12_CLASSIFICATION_PENDING}} |

Expected six named grants only and drill-only installation. Expected environment refusal before the off-main job starts. Take environment names and restrictions from the owner's reply and the working judge, not secret or variable reads. The exact refusal wording is pending.

## A17 documentation result

A17 is answered without a live secret. GitHub's repository Actions secret statement says every user with write access can read repository secrets. Repository secrets therefore count as visible to every branch workflow. **On** waits until repository Actions secrets move to `main`-only environments. Evidence: https://docs.github.com/en/actions/reference/security/secure-use. No secret, marker workflow, branch or fixture was created for A17. Personal installation remains with #419.

## Cleanup table

| Resource | Required final reading | Result |
|---|---|---|
| PR #57 and PR #58 | Closed, unmerged; final base/head; URLs | {{CLEANUP_UPDATE_EPIC_PRS_PENDING}} |
| Epic Gate and no-signal PRs | Closed, unmerged; numbers and URLs | {{CLEANUP_GATE_EPIC_NO_SIGNAL_PRS_PENDING}} |
| Fallback PR #56 | If opened and merged, record merge; otherwise close unmerged; issue #56 final state | {{CLEANUP_FALLBACK_PENDING}} |
| Issue #52 and PR #53 | Fixture merge SHA and final completed state | {{CLEANUP_FIXTURE_PENDING}} |
| Issue #54 and PR #55 | Queue merge SHA and final completed state | {{CLEANUP_QUEUE_PENDING}} |
| Other unmerged fixture issues/PRs | Number-by-number closed state and URLs | {{CLEANUP_OTHER_PENDING}} |
| Keeper, environment, probe ruleset | Retained for #392 through #401; Active probe `main`; old `main` Disabled; no secret read-back | {{CLEANUP_RETAINED_PENDING}} |
| Downloaded key | Owner confirms deletion and clipboard clearing; never inspect or record its value | {{CLEANUP_OWNER_KEY_DISPOSAL_PENDING}} |

## Ready sentences: select one A6 outcome

**If A6 passed without fallback:**

A6 passed at {{A6_PASS_TIME_Z}}. Keeper-authored Gate succeeded on PR #55 head {{MAIN_HEAD_SHA}}, merge-group SHA {{GROUP_SHA}}, and Epic-base PR head {{EPIC_HEAD_SHA}}. Judge runs {{JUDGE_RUN_IDS}} used the default-branch workflow and `main` environment. The PR-copy signal had no secret access. Missing signal remained blocked and detectable at {{MISSING_SIGNAL_PR_URL}}. Evidence: {{A6_EVIDENCE_COMMENT_URL}}.

**If A6 passed with the one fallback:**

A6 passed with the narrow `pull_request_target` fallback at {{A6_FALLBACK_PASS_TIME_Z}}. Owner policy {{POLICY_EVIDENCE_URL}} admitted only the prepared signal path and events. Fallback PR {{FALLBACK_PR_URL}} merged at {{FALLBACK_MERGE_SHA}}. Keeper Gate then succeeded on main, merge-group and Epic heads {{A6_FALLBACK_GATE_RUN_URLS}}. Missing-signal-by-deletion is unproven and assigned to #393. No third signal attempt occurred. Evidence: {{A6_EVIDENCE_COMMENT_URL}}.

**If A6 failed twice:**

A6 failed at {{FIRST_FAILURE_TIME_Z}} and again at {{SECOND_FAILURE_TIME_Z}} after the single permitted fallback. The exact non-secret failures were {{FIRST_FAILURE}} and {{SECOND_FAILURE}}. Gate implementation remains stopped. S4A, S4B, S5 and S6A through S6D are parked except S6D-F. No third attempt is allowed. With the owner's yes, use the Epic's stop-after-Stage-3 route. Evidence: {{A6_FAILURE_URLS}}.

## Ready sentences: A12 and cleanup

**If A12 passed:**

A12 passed at {{A12_PASS_TIME_Z}}. The private organization keeper has only the six named grants and is installed only on the drill. The `main`-only environment refused off-main run {{ENV_ACCESS_RUN_URL}} before job start with {{EXACT_REFUSAL_TEXT}}. No personal installation is claimed. Evidence: {{A12_EVIDENCE_URLS}}.

**If A12 passed after owner repair and rerun:**

A12 passed after owner repair and rerun at {{A12_RERUN_TIME_Z}}. Initial drift was {{INITIAL_DRIFT}}. The corrected permission/environment evidence is {{CORRECTED_EVIDENCE_URLS}}. Owner repair and rerun changes no task acceptance criterion. The failed reading and corrected reading are both retained.

**If A12 failed twice:**

A12 failed at {{A12_FIRST_FAILURE_TIME_Z}} and {{A12_SECOND_FAILURE_TIME_Z}}. The unsupported or drifting behavior is {{A12_FAILURE_DETAIL}}. The affected account kind or behavior remains unadopted. Keep #380 open with its decision hold until the owner selects repair or a recorded fallback. Do not widen permissions or expose another credential.

**Cleanup sentence:**

Cleanup completed at {{CLEANUP_TIME_Z}}. All unmerged fixture PRs and issues are closed as listed above. PR #53 and queued PR #55 have merge evidence. The keeper, `main` environment and Active probe ruleset remain for #392 through #401. The owner confirmed key-file deletion and clipboard clearing. No secret value entered the record.

## Stage 4A log entry

Add this compact entry to the Stage 4A log after the evidence is complete:

| Field | Entry |
|---|---|
| UTC time | {{LOG_START_TO_END_Z}} |
| Scope | A6 signal/judge/Gate on main, merge_group and Epic base; isolation and missing signal; A12 permissions/environment; documented A17 |
| Repository and actors | Public organization Free drill; owner browser steps; agent App through `token.mjs exec`; session kind {{SESSION_KIND}} |
| SHAs and non-secret ids | {{LOG_MAIN_WORKFLOW_GROUP_HEAD_SHAS_AND_APP_ID}} |
| Outcomes | {{LOG_A6_A12_A17_OUTCOMES_AND_FALLBACKS}} |
| Evidence | {{LOG_RUN_PR_RULESET_AND_RAW_COMMENT_URLS}} |
| Failed-probe outcome | {{LOG_FALLBACK_OR_PARKED_LOCK}} |
| Cleanup | {{LOG_CLEANUP_AND_RETAINED_RESOURCES}} |
| legacyEpics | Complete open accepted-Epic list at final read: {{LEGACY_EPICS_FINAL}} |
| Final checks | `git diff --check` {{DIFF_CHECK}}; full Node suite {{FULL_SUITE}}; evidence URL review {{URL_REVIEW}} |
