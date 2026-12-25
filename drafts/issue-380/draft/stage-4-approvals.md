# Stage 4A approval and import probes

**Status:** Preparation is complete. A7, A9 and A19 results are pending. Every timestamp is UTC. Replace each `{{...}}` cell with observed evidence. Do not turn an expected result into an observed result.

## Entry and preparation

Run only in public organization repository `wimdotgg/groundwork-drill` on its Free plan. `REPO` is that repository, `DRILL` is its local clone, and `ROOT` is the groundwork worktree. Use Node 24 or newer. Prefix every GitHub command and every drill `git commit` or `git merge` with `node scripts/agent/token.mjs exec --`. Never use the owner login. Never write outside the drill.

Read #380 first. A second unrecovered A6 failure stops this probe and Gate implementation. One successful A6 fallback permits A7 and A9, but missing-signal-by-deletion remains with #393.

Fixtures prepared on 2026-12-25:

| Fixture | Identity | Initial head | Purpose |
|---|---|---|---|
| PR #55 | `issue/54` -> `main`; issue #54 | `8735f465` | Approved checked PR with a workflow-comment edit; later the merge-queue probe |
| PR #57 | `probe/380-update` -> `main`; no issue | `4781c34d` | Main update, own-diff edit and retarget without a workflow edit |
| PR #58 | `probe/380-epic` -> `main`; no issue | `ea39a44a` | Approved Epic-landing stand-in for the sync probe |
| Fallback | `issue/56`; issue #56; no PR initially | `c7459fb1` | Open only after the first signal absence is classified |
| Retarget base | `probe/380-base`; no PR | `5b390c08` initially | Unprotected base for both retarget directions |

The fixture branches were merged with drill `main` `86e7b1e1` during preparation on 2026-12-25. Read current heads again before the first observation. PR #57 and PR #58 intentionally have red PR metadata because they have no closing issue. Never merge either one into `main`.

Before the import, old ruleset `30509851` is named `main` and Active. The earlier read showed queue wait 1, strict required checks off, squash merges, stale-approval dismissal on, code-owner review, required `Check`, `PR metadata` and `pr-size` from GitHub Actions, and a CodeQL rule. Confirm this state again before owner step 2 and before the import go-ahead.

The hand-written probe file is named `main`, carries no ruleset id, and changes the disposable rules to queue wait 2, zero required approvals, stale-approval dismissal off, and required `Gate` from the test keeper. It is not an export. A result for this file does not prove update behavior for an exported file containing an id.

## Shared owner sitting

The owner uses the single Gate probes and keeper setup page shared with #380. The full page, stop rules and field values are in `docs/overhaul/probes/stage-4-apps.md`. The #380 session guides the owner. The #381 record uses the same observations and does not hold a second sitting.

| Owner step | Shared action relevant to #381 | Evidence to retain |
|---|---|---|
| 1 | Create and install only `wimdotgg-test-keeper`; report its numeric App ID and Client ID. | App page and wrapped permission read from #380. No private key value. |
| 2 | Create the `main`-only environment and its three named entries only after a fresh **you can add the key now**. | Owner reply block and #380 environment evidence. |
| 3a to 3c | Check PR #53, disable old `main`, and squash-merge the fixture without pausing before the import. | PR #53 URL, old ruleset id and state, merge SHA and UTC time. |
| 3d, A19 | Import the prepared hand-written `probe-main.json` once as Active `main`. Do not rename it unless GitHub refuses the name. Do not import it a second time. | Exact UI result, imported ruleset id, list count, wait, approval count and check identity. |
| 4 | On PRs #55, #57 and #58 choose **Files changed -> Review changes -> Approve -> Submit review**. Do not merge them. | Each review id, `state`, `commit_id`, submission time and PR URL. |
| 5, conditional | Only after no signal is classified, create the narrow `signal-target` policy, disable probe `main`, merge the fallback, and re-enable probe `main` without pausing. | Policy name/events/path, fallback PR and merge URLs, ruleset states and UTC times. |

After a break, repeat the relevant fresh go-ahead. Never stop between the key download and deletion, or between **Disabled** and **Create**. If GitHub refuses the required-check source, import the prepared variant without `integration_id` once, report it, and leave. If no old Active `main` exists, do not claim A19 from this sitting.

## Evidence capture

Set `PR_UPDATE=57`, `PR_QUEUE=55`, `PR_EPIC=58`, and `REPO=wimdotgg/groundwork-drill`. Choose an evidence directory outside the tracked diff. Save every command response as raw JSON. Add an index entry with `observed_at` in UTC, command, response file, PR or run URL, head/base/workflow SHAs, run ids and check-run ids as applicable. Use `date -u +%Y-%m-%dT%H:%M:%SZ` for the observation time.

Read every review's `state` and `commit_id`. Never use `reviewDecision` as a required-approval verdict. Keep bulky JSON out of the tracked record. Put the raw A7, A9 and A19 evidence in one #380 PR comment and link that comment from the result tables.

For each PR observation, save these reads, substituting the PR number and observed head:

```sh
node scripts/agent/token.mjs exec -- gh pr view PR --repo $REPO --json headRefOid,baseRefName,mergeStateStatus,statusCheckRollup,url > RESPONSE.json
node scripts/agent/token.mjs exec -- gh api repos/$REPO/pulls/PR/reviews > REVIEWS.json
node scripts/agent/token.mjs exec -- gh api repos/$REPO/commits/HEAD_SHA/check-runs > CHECK_RUNS.json
```

Record all review ids, states and `commit_id` values from `REVIEWS.json`, all check-run ids and heads from `CHECK_RUNS.json`, and the displayed `mergeStateStatus`. Record no approval as kept or voided from the merge state alone.

## A19 during owner step 3

Before the import, save the ruleset list and old ruleset:

```sh
node scripts/agent/token.mjs exec -- gh api repos/$REPO/rulesets > a19-rulesets-before.json
node scripts/agent/token.mjs exec -- gh api repos/$REPO/rulesets/30509851 > a19-main-before.json
```

The owner then performs the single hand-written, same-name import in step 3d. Afterwards, save the list and each ruleset named `main` or `main-probe`:

```sh
node scripts/agent/token.mjs exec -- gh api repos/$REPO/rulesets --jq '.[] | {id,name,enforcement}' > a19-rulesets-after.json
node scripts/agent/token.mjs exec -- gh api repos/$REPO/rulesets/RULESET_ID --jq '{id,name,enforcement,wait:([.rules[]|select(.type=="merge_queue")|.parameters.min_entries_to_merge_wait_minutes]|first),approvals:([.rules[]|select(.type=="pull_request")|.parameters.required_approving_review_count]|first),dismissStale:([.rules[]|select(.type=="pull_request")|.parameters.dismiss_stale_reviews_on_push]|first),checks:[.rules[]|select(.type=="required_status_checks")|.parameters.required_status_checks[]|{context,integration_id}]}' > a19-ruleset-after.json
```

Expected: either one updated Active `main`, or one Disabled old `main` plus one Active imported `main`, with wait 2, approvals 0, dismissal off and `Gate` from the keeper. A duplicate or `main-probe` is a valid observed outcome with a fallback, not a silent pass. Without old `main`, mark A19 unanswered here and assign its first answer to #396's S3 import.

## A7 main update, then own diff

Record PR #57 before the update. Then update only from `main`:

```sh
git -C "$DRILL" fetch origin && git -C "$DRILL" switch probe/380-update
node scripts/agent/token.mjs exec -- git -C "$DRILL" merge origin/main
node scripts/agent/token.mjs exec -- git -C "$DRILL" push origin probe/380-update
node scripts/agent/token.mjs exec -- gh pr view $PR_UPDATE --repo $REPO --json headRefOid,mergeStateStatus > a7-main-update-pr.json
node scripts/agent/token.mjs exec -- gh api repos/$REPO/pulls/$PR_UPDATE/reviews --jq '.[]|{id,state,commit_id,submitted_at}' > a7-main-update-reviews.json
```

Compare the new head with the approval `commit_id`, and record whether the review remains `APPROVED`, becomes `DISMISSED`, or otherwise stops counting. Then make one own-diff documentation edit on the same branch:

```sh
printf '\nOwn-diff probe edit.\n' >> "$DRILL/docs/probe-380-update.md"
git -C "$DRILL" add docs/probe-380-update.md
node scripts/agent/token.mjs exec -- git -C "$DRILL" commit -m "chore(probes): edit approved update fixture"
node scripts/agent/token.mjs exec -- git -C "$DRILL" push origin probe/380-update
```

Repeat the PR, reviews and check-runs reads. Automatic stale-approval dismissal is off in the probe ruleset. Record the actual state and `commit_id`; do not infer the outcome from that setting.

## A9 retargets

Run both directions for PR #57, which has no workflow edit. Save the common PR/review/check reads before each retarget and after each retarget. Also save the timeline after the pair:

```sh
node scripts/agent/token.mjs exec -- gh pr edit $PR_UPDATE --repo $REPO --base probe/380-base
node scripts/agent/token.mjs exec -- gh pr edit $PR_UPDATE --repo $REPO --base main
node scripts/agent/token.mjs exec -- gh api repos/$REPO/issues/$PR_UPDATE/timeline --paginate > a9-update-timeline.json
```

Always repeat the pair for PR #55, whose diff edits a workflow comment:

```sh
node scripts/agent/token.mjs exec -- gh pr edit $PR_QUEUE --repo $REPO --base probe/380-base
node scripts/agent/token.mjs exec -- gh pr edit $PR_QUEUE --repo $REPO --base main
node scripts/agent/token.mjs exec -- gh api repos/$REPO/issues/$PR_QUEUE/timeline --paginate > a9-queue-timeline.json
```

For each direction record base SHA, head SHA, every check-run id, review state and `commit_id`, and merge verdict. Compare check-run identity and head, not just check names. Approval count 0 means a lost approval does not itself block PR #55's queue. Unless approval and evidence reuse are unambiguous, use fresh checks and fresh review after every base change. On a real `epic/*` base, automatic dismissal already requires fresh review.

If the earlier own-diff push voided PR #57's approval, record that limitation. PR #55 remains the approved control. Treat missing approved evidence on PR #57 as ambiguous and select the fresh-evidence fallback rather than rerunning the owner sitting.

## A7 sync stand-in after the A9 and merge-group steps

Record PR #58's head, reviews and checks. Create the unprotected sync stand-in from its head, merge `main`, and merge the sync PR into the stand-in head:

```sh
node scripts/agent/token.mjs exec -- gh pr view $PR_EPIC --repo $REPO --json headRefOid,statusCheckRollup > a7-sync-before-pr.json
node scripts/agent/token.mjs exec -- gh api repos/$REPO/pulls/$PR_EPIC/reviews --jq '.[]|{id,state,commit_id,submitted_at}' > a7-sync-before-reviews.json
git -C "$DRILL" switch -c probe/380-sync probe/380-epic
node scripts/agent/token.mjs exec -- git -C "$DRILL" merge origin/main
node scripts/agent/token.mjs exec -- git -C "$DRILL" push -u origin probe/380-sync
node scripts/agent/token.mjs exec -- gh pr create --repo $REPO --base probe/380-epic --head probe/380-sync --title TITLE --body-file BODY
node scripts/agent/token.mjs exec -- gh pr merge SYNC_PR --repo $REPO --merge
node scripts/agent/token.mjs exec -- gh pr view $PR_EPIC --repo $REPO --json headRefOid,statusCheckRollup > a7-sync-after-pr.json
node scripts/agent/token.mjs exec -- gh api repos/$REPO/pulls/$PR_EPIC/reviews --jq '.[]|{id,state,commit_id,submitted_at}' > a7-sync-after-reviews.json
```

Save the sync PR URL, merge SHA and PR #58 check-runs read. Never merge PR #58 into `main`.

## Decision table for AC4

Apply the observed rows before #382 is claimed. Keep the existing conservative rules where no observation answers a case.

| Observation | Required task text |
|---|---|
| Clean `main` update and merged sync keep approval | #385 AC2: a clean base-only update may retain the recorded owner approval; an own-diff edit invalidates it. #387 AC2: apply the same observed clean-update behavior to second-agent comment review, while own-diff evidence must match the new head. Retain fixtures for both update forms. |
| Either clean base-only update voids approval | #385 AC2: every base update requires fresh owner approval, with guidance naming re-approval. #387 AC2: every base update requires a fresh different-session comment review. #401 and #404 must carry the same fresh-evidence expectation into A8 and unattended updates. |
| Own-diff edit keeps an approval | #385 AC1/AC2 and #387 AC2 must explicitly reject it for Gate and require fresh review whenever the own diff changed. Platform retention is not permission to reuse the evidence. |
| Own-diff edit voids the approval | Record the state transition. #385 and #387 retain current-head evidence requirements; no extra platform fallback is needed. |
| A9 check ids, review evidence and merge verdict survive both bases without ambiguity | Record the exact reused ids and reviewed head. #385 AC3 and #387 AC2 may encode only the observed case. Same-head evidence is not reusable without this proof. |
| Any A9 evidence changes, disappears or is ambiguous | #385 AC3: require fresh configured checks after every base change. #387 AC2: require fresh review after every base change. #382 and #388 must read this fallback before implementation. |
| A19 reads back one updated same-name ruleset | Record pass for this hand-written, id-less file only. Exported-file update behavior remains unproven. No duplicate fallback is selected. |
| A19 creates two entries, renames the import, or fails | #396 and the later S6A-6/S6B-5 import work must use the owner UI/manual correction or named-owner command route, remove only a confirmed disposable duplicate, and make drift checks warn on duplicate names. Record the exact fallback used. |
| No old `main` exists | A19 is unanswered here. #396 owns the first answer during its S3 import. Do not claim update or duplicate behavior. |

Before #382 is claimed, read #382, #385, #387, #388, #396, #401 and #404. Confirm every selected row is explicit in the affected acceptance criteria or context. Use wrapped issue reads and, where a criterion changes, a wrapped `gh issue edit ISSUE --repo wimdotgg/groundwork --body-file BODY`. Link the edited issues and read-back in this record.

## Expected results and fallbacks

- **A7:** Clean base-only updates preserve approval, or select the re-approval fallback. Own-diff edits require fresh Gate review even if GitHub retains approval. Record A7 as failed when a clean base-only update voids approval.
- **A9:** Same-head check and review evidence is reusable only when the recorded ids, states, `commit_id` values and merge verdict prove it. Otherwise require fresh checks and review after every base change.
- **A19:** One hand-written import produces one updated ruleset or two entries. A duplicate, rename or refusal selects the UI/manual fallback and a drift warning. No second import is allowed in this probe.
- **Safety:** Stop on unexpected owner identity, any secret in a log, a write outside the drill, or a merge that breaks traceability, checks or non-agent exceptions. Only the owner revokes an exposed test credential.

## Probe records

### A7 approval durability

| Field | Record |
|---|---|
| Probe ID | A7 |
| UTC time | {{A7_START_TO_END_Z}} |
| Actor and session kind | Owner browser approval; agent App through `token.mjs exec`; session kind {{A7_SESSION_KIND}} |
| Repository owner, visibility and plan | Organization `wimdotgg`; public; Free |
| Base and workflow SHAs | Before/update/own-diff/sync: {{A7_BASE_HEAD_WORKFLOW_SHAS}} |
| Non-secret App IDs | Agent App {{AGENT_APP_ID}}; keeper App {{KEEPER_APP_ID}}; required-check source {{KEEPER_APP_ID}} |
| Exact action | Owner approved #57 and #58; agent merged `main` into #57, pushed an own-diff edit, and merged a sync PR into #58. Evidence: {{A7_COMMAND_AND_UI_LINKS}} |
| Expected result | Clean updates keep approval or select fresh re-approval; own-diff evidence never passes Gate unchanged. |
| Observed result | {{A7_REVIEW_IDS_STATES_COMMIT_IDS_AND_VERDICTS_PENDING}} |
| Run and PR URLs | {{A7_PR_57_PR_58_SYNC_AND_RUN_URLS_PENDING}} |
| Fallback | {{A7_SELECTED_DECISION_TABLE_ROW_PENDING}} |
| Cleanup state | {{A7_SYNC_PR_MERGED_PR_57_AND_58_CLOSED_UNMERGED_PENDING}} |

### A9 base-retarget evidence

| Field | Record |
|---|---|
| Probe ID | A9 |
| UTC time | {{A9_START_TO_END_Z}} |
| Actor and session kind | Agent App through `token.mjs exec`; session kind {{A9_SESSION_KIND}}; prior owner approvals |
| Repository owner, visibility and plan | Organization `wimdotgg`; public; Free |
| Base and workflow SHAs | PR #55 and #57 before/to unprotected base/back: {{A9_BASE_HEAD_WORKFLOW_SHAS}} |
| Non-secret App IDs | Agent App {{AGENT_APP_ID}}; check-run App ids {{A9_CHECK_APP_IDS}} |
| Exact action | Retargeted both PRs to `probe/380-base` and back; saved PR, reviews, check-runs and timeline reads. Evidence: {{A9_COMMAND_LINKS}} |
| Expected result | Reuse is proved by exact ids and review evidence, or fresh checks/review are required after every base change. |
| Observed result | {{A9_CHECK_IDS_REVIEW_STATES_COMMIT_IDS_MERGE_VERDICTS_PENDING}} |
| Run and PR URLs | {{A9_PR_55_PR_57_TIMELINE_AND_RUN_URLS_PENDING}} |
| Fallback | {{A9_SELECTED_DECISION_TABLE_ROW_PENDING}} |
| Cleanup state | {{A9_BASES_RESTORED_AND_LATER_PR_CLOSURE_PENDING}} |

### A19 same-name ruleset import

| Field | Record |
|---|---|
| Probe ID | A19 |
| UTC time | {{A19_START_TO_END_Z}} |
| Actor and session kind | Owner browser import; agent App read-back through `token.mjs exec`; session kind {{A19_SESSION_KIND}} |
| Repository owner, visibility and plan | Organization `wimdotgg`; public; Free |
| Base and workflow SHAs | Drill `main` and fixture merge {{A19_MAIN_AND_FIXTURE_SHAS}}; workflow heads {{A19_WORKFLOW_SHAS}} |
| Non-secret App IDs | Old ruleset `30509851`; imported ruleset {{A19_IMPORTED_ID}}; keeper {{KEEPER_APP_ID}} |
| Exact action | Imported the hand-written same-name file once, without a ruleset id; listed and reopened rulesets. Evidence: {{A19_UI_AND_READ_BACK_LINKS}} |
| Expected result | One updated `main` or two entries; active probe wait 2, approvals 0, dismissal off and keeper `Gate`. |
| Observed result | {{A19_COUNT_NAMES_IDS_WAIT_AND_REFUSAL_PENDING}} |
| Run and PR URLs | {{A19_RULESET_AND_FIXTURE_PR_URLS_PENDING}} |
| Fallback | {{A19_SELECTED_DECISION_TABLE_ROW_OR_UNANSWERED_FOR_396_PENDING}} |
| Cleanup state | {{A19_ACTIVE_AND_DISABLED_RULESETS_RETAINED_FOR_LATER_TASKS_PENDING}} |

## Final verification and branch controls

- AC4 task read-back and edits: {{AFFECTED_TASK_URLS_AND_SELECTED_TEXT_PENDING}}.
- AC5 PR base: run `node scripts/agent/token.mjs exec -- gh pr view PR --json baseRefName` for the `issue/381` PR and require `epic/334`. Result: {{PR_BASE_PENDING}}.
- AC5 refs: run `git ls-remote --heads origin epic/340 sync/340` and require no output. Result: {{REF_RESULT_PENDING}}.
- AC6: run `git diff --check` and `node --test "scripts/**/*.test.mjs"`; open every evidence URL and inspect the record for secret material. Results: {{FINAL_CHECKS_PENDING}}.
- Close every unmerged fixture PR and issue by number through wrapped `gh pr close PR --repo $REPO` and `gh issue close ISSUE --repo $REPO`. Keep the App, environment and probe ruleset for #392 through #401. Final states: {{CLEANUP_PENDING}}.
