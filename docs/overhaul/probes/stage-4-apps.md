# Stage 4A app probes

**Status:** Preparation is complete. A6 and A12 await the owner sitting; A17 is answered by documentation. Times are UTC.

## Stage 4A gate entry, 2026-12-25

Every Stage 4A task, acceptance criterion and bridge was re-read at current `epic/334`. #386 is closed as not planned; #380 to #385, #387 and #388 are open. This is the probe-gate entry, not the predecessor-close gate.

**Bases:** `origin/epic/334` `f0bdd61dd3d71895586f33faba710f4a3002c3ab`; `origin/main` `ea4553817f56eee70614b9ffd25901169e0cba28`, unchanged.

**Open predecessor work:** #370, #379 and #339 are open. #370 is covered by #379's stage 2 conditions; #382 AC6 checks #379/#339 and both probe outcomes before Gate implementation. The coordinating session decided on 2026-12-25 to let #380 and #381 start early.

**Method:** a Node script checked every Touches path with `existsSync` and all 33 cited path/line references against `git show ea45538` and current files; `rg` resolved moved declarations. Touches below are present/new counts.

| Task | Touches | Estimate | Open blockers after decided edits | Note |
|---|---|---:|---|---|
| #380 | 0 present, 1 new | 300 lines, 1 file | none | Part 1 gate; documented A17, one test keeper, org drill only |
| #381 | probe file new | 250 lines, 1 file | #380 | Three approvals; one same-name import; agents operate controls |
| #382 | 8 present | about 395 lines, 8 files; log <=15 lines | #379, #380, #381 | AC6 owns predecessor-close and probe-outcome gate; adds the log link |
| #383 | 4 new | 400 lines, 4 files | #382 | Pure guidance/trace evaluator |
| #384 | 4 present, 2 new | 400 lines, 6 files | #382 | AC8/AC9 postdate estimate; split fixtures first |
| #385 | 2 present, 5 new | 400 lines, 7 files | #383, #384 | Reuses unchanged pure size/integrity evaluators |
| #386 | 1 present, 5 new | 220 lines, 6 files | #385 | Closed not planned; no stage-pair implementation |
| #387 | 2 new | 180 lines, 2 files | #385 | B13/B14 review evidence |
| #388 | 2 present, 4 new | 400 lines, 6 files | #387 | #386 is satisfied as not planned; dated zizmor note added; workflows remain inert |

**Touches overlaps:** active overlaps are `docs/spec.md` (#382/#384/#388) and `scripts/ci/fixtures/pr-metadata.json` (#384/#388); each pair is linked directly or transitively. Inactive #386 also overlaps #384 on Gate metadata and #385 on checks/`gate.json`; those links exist. No unlinked overlap was found.

**Line references moved:** #380/#388 `settings.json:50 -> 70`; #380 `settings.json:56 -> 76`. #381/#386 `review-queue.mjs:31 -> 28`; #387 `:16 -> 17`, `:31 -> 28`, `:63 -> 62`. #382 `config.mjs:158 -> 159`, `:203 -> 204`; #382/#384 `issue-model.mjs:230 -> 359`; #383/#384 `issue-model.mjs:98 -> 123`. #383 `markdown.mjs:155 -> 185`, `next.mjs:34 -> 37`. #384 `pr-metadata.mjs:527 -> 868`, `:238 -> 293-294`. #385 `test-integrity.test.mjs:11 -> 13`, `pr-size.mjs:85 -> 139`, `test-integrity.mjs:160 -> 289`.

**Unchanged references:** `docs/spec.md:68`; `main.json:15,16,22,25,30`; `config.json:10,23`; `CODEOWNERS:4`; `check-results.mjs:44`; `pr-metadata.yml:29`.

**Task-text corrections (report only):** #384's “authors but no messages” is stale: current `pr-metadata.mjs:293-294` loads both. #380's `Lands on: main`, all `epic/340`/creator-sync wording in #382 to #388, and #383/#385's old #389 landing references follow the one-branch rule: target `epic/334`, children merge checks-only, and landing review is #426. This task applied the decided edits to #380, #381, #382, #388, #391, #392, #395, #396, #401, #419 and #426 on the same day; the listed corrections were not made.

**Bridges:** B21 #380 AC1 and every gate; B1/B19 #382 AC3/AC4; B1/B7/B18/B27 #384 AC2/AC3/AC4/AC5; B15/B16 #385 AC4/AC5; B13 #381's probe, consumed by #385 AC2 and #387 AC2; B14 #387 AC3. #386's B7/B13/B15/B33/B34 is not planned; B33/B34 were dropped with stage branches on 2026-12-23.

**legacyEpics:** the wrapped open accepted-Epic query on 2026-12-25 returned the complete list: #334 only.

**plan-lint 334:** `plan-lint 334 --post` first exited 1 on 2026-12-25 with two Touches-overlap failures, #370/#380 and #379/#380 on `docs/overhaul/log.md`, because the #379 link had hidden them. After #380 dropped the log and #382 took it, the command exited 0 at 16:51Z.

**Owner steps:** after fixture preparation, one approximately 13-minute drill sitting for #380/#381: create/install only the test keeper, configure the `main`-only environment and rulesets, import the probe ruleset, and approve three PRs. Agents perform updates, retargets, refreshes and dispatches. No test agent App, personal fixture, A17 secret or live groundwork change is used.
Part A of the stage 2 drill imports the `main` ruleset; without it, the sitting ends after step 1.

Read on 2026-12-25 at 18:35Z, after part A: ruleset `30509851` `main` is Active with queue wait 1, stale-approval dismissal on, code-owner review and the required checks `Check`, `PR metadata` and `pr-size` from GitHub Actions, plus a CodeQL rule. The probe file changes wait to 2, dismissal to off and the required check to `Gate`, and has no code-owner or CodeQL rule. Under the old rules #53, #55, #57 and #58 read as blocked; heads and check results equal the table below.

Later sittings follow the edited tasks: #391 reuses drill evidence with no real-App widening; #396 makes the real ruleset import the owner's first post-reseed step and performs the drill cutover; #419 makes the real Apps public at the start of S5 and proves personal installation; #426 widens the real keeper and creates groundwork's `main` environment before landing approval.

## Preparation

`REPO` is the public organization drill on Free, `DRILL` its local clone. The agent keeps #380 claimed and checkpoints after each probe; no decision label or release is used. Run SHAs, non-secret App IDs and run URLs not yet observed remain pending.

On 2026-12-25 at 16:48Z the drill had only ruleset `epic-branches` active; no old Active `main` ruleset existed. Epic #43 was open without a label. Preparation checked freshness, plan lint, open accepted Epics for `legacyEpics`, fixture heads and states, and confirmed no fixture was merged or armed. Refresh with:
```sh
node scripts/agent/token.mjs exec -- node scripts/agent/plan-lint.mjs 334 --json
node scripts/agent/token.mjs exec -- node scripts/agent/next.mjs --json
node scripts/agent/token.mjs exec -- gh issue list --state open --label accepted
node scripts/agent/token.mjs exec -- gh api repos/$REPO/rulesets --jq '.[] | {id,name,enforcement}'
node scripts/agent/token.mjs exec -- gh api repos/$REPO/environments
node scripts/agent/token.mjs exec -- gh pr list --repo $REPO --state open --json number,title,headRefName,baseRefName,isDraft
```
Fixtures are issue #52 (FIXTURE) with PR #53 adding only signal and judge, issue #54 (QUEUE) with PR #55 changing one comment, PR #57 (UPDATE), PR #58 (EPIC), and fallback issue #56 with its branch, title and body ready but no PR. UPDATE and EPIC have no issue. `probe/380-base` is unprotected at `5b390c08`. Prepare with:
```sh
node scripts/agent/token.mjs exec -- gh issue create --repo $REPO --title TITLE --body-file BODY
git -C "$DRILL" switch -c issue/N origin/main
node scripts/agent/token.mjs exec -- git -C "$DRILL" push -u origin issue/N
node scripts/agent/token.mjs exec -- gh pr create --repo $REPO --base main --head issue/N --title TITLE --body-file BODY
git -C "$DRILL" switch -c probe/380-update origin/main
git -C "$DRILL" switch -c probe/380-epic origin/main
node scripts/agent/token.mjs exec -- gh pr create --repo $REPO --base main --head BRANCH --title TITLE --body-file BODY
git -C "$DRILL" switch -c probe/380-base origin/main
```
Never merge FIXTURE before the environment exists. A missing environment would be created unprotected.
Zizmor still reports `dangerous-triggers` for `workflow_run` on purpose and stays unsuppressed, so `security / zizmor` and `Check` are red on PR #53. `Check` stays red on every later drill PR until the #396 reseed deletes `judge.yml`. This is expected, not a defect: probe rules require only Gate, and no planned drill before #396 needs a green Check. It would matter only if the old `main` rules requiring Check were switched on again.
Signal ran on #53 from the PR copy; no judge ran because `judge.yml` is not on drill `main` yet. PR heads and check results are recorded after the review:

State read on 2026-12-25 at 17:06Z; every PR was open, not draft, not armed and without reviews:

| PR | Head -> base | Head SHA | Checks |
|---|---|---|---|
| #53 | `issue/52` -> `main` | `5ba94c0c` | Red only `security / zizmor` (one `dangerous-triggers` finding on `judge.yml:3`) and `Check` |
| #55 | `issue/54` -> `main` | `8735f465` | All green |
| #57 | `probe/380-update` -> `main` | `4781c34d` | Red only PR metadata (no closing issue, planned) |
| #58 | `probe/380-epic` -> `main` | `ea39a44a` | Red only PR metadata (no closing issue, planned) |

Fallback issue #56 has branch `issue/56` at `c7459fb1`, one changed file and no PR. The first fixture version had two template-injection findings; event values now go through `env`.

On 2026-12-25 a first review by another model family failed the owner page on the missing Active `main` check. A second review passed; all findings are fixed except one nit: the #380 title and back-out wording stay, because the decisions did not change them.

## Owner page, fields and values
| Step | Page | Field and value |
|---|---|---|
| 1 | Prefilled organization **New GitHub App**, then App page, **Install App** | Name `wimdotgg-test-keeper`; private; webhook off; Contents, Issues, Pull requests, Checks write; Actions, Metadata read; nothing else. Install only on the drill. With another App name, open it from the organization Apps list and tell the agent. Send numeric App ID and Client ID, never the key. After `App created`, wait for **you can add the key now**; without it, stop after step 1. |
| 2 | **Settings -> Environments**, then App **Key pairs** | Start only after **you can add the key now**. New `main`; selected Branch `main`; no reviewers. At 2b download the key and add secret `KEEPER_APP_KEY`; at 2c delete the download and clear clipboard history; at 2d add variables `KEEPER_APP_CLIENT_ID` and `GATE_MODE=shadow`. Never stop between the 2b download and 2c deletion. |
| 3 | **Settings -> Rules -> Rulesets**, FIXTURE_PR | Start only after **you can change the rules now** and **rules file ready**. At 3a check PR #53 has red only `security / zizmor` and `Check`; any other red means stop before changes. At 3b disable old `main`; at 3c squash-merge FIXTURE; at 3d import `probe-main.json` below as Active `main`, wait 2, approval count 0, Gate from the keeper. After 3b never pause until **Create**. If the merge is refused, skip it and import at once. If the check source is refused, immediately import `the variant without integration_id`, tell the agent and leave. |
| 4 | QUEUE_PR, UPDATE_PR, EPIC_PR | **Files changed -> Review changes -> Approve** on each; do not merge. |
| 5, conditional | **Settings -> Actions -> Policies**, fallback link from the agent | Active `signal-target`; only `.github/workflows/signal.yml`; events `pull_request_target`, `pull_request_review`, `merge_group`; no actors. At 5b disable probe `main`, merge the fallback and re-enable it without pausing; this is the normal path because no signal means no Gate. Confirm probe `main` is Active again. |

## Verbatim files
### signal.yml
```yaml
name: signal
on: [pull_request, pull_request_review, merge_group]
permissions: {}
jobs:
  signal:
    runs-on: ubuntu-latest
    steps:
      - env:
          EVENT_NAME: ${{ github.event_name }}
          EVENT_REF: ${{ github.event.pull_request.number || github.event.merge_group.head_sha }}
        run: echo "$EVENT_NAME $EVENT_REF"
```
### judge.yml
```yaml
name: judge
on:
  workflow_run:
    workflows: [signal]
    types: [completed]
permissions:
  checks: write
jobs:
  judge:
    runs-on: ubuntu-latest
    environment: main
    steps:
      - id: app-token
        uses: actions/create-github-app-token@64ab729a6294000f5aa4a4bc0b73d1f32bc45510 # v3.3.0
        with:
          client-id: ${{ vars.KEEPER_APP_CLIENT_ID }}
          private-key: ${{ secrets.KEEPER_APP_KEY }}
          permission-checks: write
      - env:
          GH_TOKEN: ${{ steps.app-token.outputs.token }}
          HEAD_SHA: ${{ github.event.workflow_run.head_sha }}
        run: >-
          gh api --method POST "repos/$GITHUB_REPOSITORY/check-runs"
          -f name=Gate -f head_sha="$HEAD_SHA"
          -f status=completed -f conclusion=success
```
### signal-target-fallback.yml
```yaml
name: signal
on: [pull_request_target, pull_request_review, merge_group]
permissions: {}
jobs:
  signal:
    runs-on: ubuntu-latest
    steps:
      - env:
          EVENT_NAME: ${{ github.event_name }}
          EVENT_REF: ${{ github.event.pull_request.number || github.event.merge_group.head_sha }}
        run: echo "$EVENT_NAME $EVENT_REF"
```
### env-access.yml
```yaml
name: env-access
on:
  push:
    branches: [probe/380-env-access]
permissions: {}
jobs:
  env-access:
    runs-on: ubuntu-latest
    environment: main
    steps:
      - env:
          HAS_KEY: ${{ secrets.KEEPER_APP_KEY != '' }}
        run: echo "$HAS_KEY"
```
### probe-main.json
```json
{
  "name": "main",
  "target": "branch",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["~DEFAULT_BRANCH"], "exclude": [] } },
  "bypass_actors": [
    { "actor_type": "OrganizationAdmin", "actor_id": 1, "bypass_mode": "pull_request" }
  ],
  "rules": [
    { "type": "deletion" },
    { "type": "non_fast_forward" },
    { "type": "pull_request", "parameters": {
        "required_approving_review_count": 0,
        "require_code_owner_review": false,
        "dismiss_stale_reviews_on_push": false,
        "require_last_push_approval": false,
        "required_review_thread_resolution": false,
        "require_extra_approval_for_unattributed_changes": false,
        "allowed_merge_methods": ["squash"]
    } },
    { "type": "required_status_checks", "parameters": {
        "strict_required_status_checks_policy": false,
        "do_not_enforce_on_create": false,
        "required_status_checks": [
          { "context": "Gate", "integration_id": "FILL_KEEPER_APP_ID" }
        ]
    } },
    { "type": "merge_queue", "parameters": {
        "merge_method": "SQUASH",
        "grouping_strategy": "ALLGREEN",
        "max_entries_to_build": 3,
        "min_entries_to_merge": 1,
        "max_entries_to_merge": 3,
        "min_entries_to_merge_wait_minutes": 2,
        "check_response_timeout_minutes": 30
    } }
  ]
}
```
The second file only omits `integration_id`.

## Agent commands in sitting order
At the start of the sitting or right after `App created`, use the ruleset list command below and read an Active `main` before saying **you can add the key now**; never give that go-ahead without it. Without Active `main`, stop after owner step 1. Read an Active `main` again before saying **you can change the rules now**. Give that go-ahead only when the required landing and final-rules evidence are saved and #43 is closed. After any break, give the appropriate go-ahead afresh; an old one no longer counts. In Version 2, ask the owner to close #43 first if it is still open. After the owner's `App created`, during steps 1 and 2 where possible, then after steps 3 and 4:
```sh
git -C "$DRILL" fetch origin
node scripts/agent/token.mjs exec -- gh issue view 43 --repo $REPO --json state,stateReason
node scripts/agent/token.mjs exec -- gh api repos/$REPO/rulesets --jq '.[] | {id,name,enforcement}'
node scripts/agent/token.mjs exec -- gh pr list --repo $REPO --state open --json number,title,headRefName,baseRefName,isDraft
KEEPER_SLUG='wimdotgg-test-keeper' # or the name the owner reports
node scripts/agent/token.mjs exec -- gh api "apps/$KEEPER_SLUG" --jq '{permissions}'
APP_ID='<numeric App ID>'; PROBE='<prepared rules file>'
node -e 'const fs=require("fs"),p=process.argv[1],id=process.argv[2]; if(!/^\d+$/.test(id)) throw Error("numeric App ID required"); const j=JSON.parse(fs.readFileSync(p)); j.rules.find(r=>r.type==="required_status_checks").parameters.required_status_checks[0].integration_id=Number(id); fs.writeFileSync(p,JSON.stringify(j,null,2)+"\n")' "$PROBE" "$APP_ID"
node -e 'const j=JSON.parse(require("fs").readFileSync(process.argv[1])); const id=j.rules.find(r=>r.type==="required_status_checks").parameters.required_status_checks[0].integration_id; if(!Number.isInteger(id)) throw Error("unfilled App ID")' "$PROBE"
node scripts/agent/token.mjs exec -- gh api repos/$REPO/rulesets --jq '.[] | {id,name,enforcement}'
node scripts/agent/token.mjs exec -- gh api repos/$REPO/rulesets/RULESET_ID --jq '{id,name,enforcement,wait:([.rules[]|select(.type=="merge_queue")|.parameters.min_entries_to_merge_wait_minutes]|first),approvals:([.rules[]|select(.type=="pull_request")|.parameters.required_approving_review_count]|first),checks:[.rules[]|select(.type=="required_status_checks")|.parameters.required_status_checks[]|{context,integration_id}]}'
node scripts/agent/token.mjs exec -- gh run list --repo $REPO --workflow signal.yml --limit 5 --json databaseId,event,headSha,status,conclusion,url
node scripts/agent/token.mjs exec -- gh run list --repo $REPO --workflow judge.yml --limit 5 --json databaseId,event,headSha,status,conclusion,url
node scripts/agent/token.mjs exec -- gh api repos/$REPO/commits/HEAD_SHA/check-runs --jq '.check_runs[]|select(.name=="Gate")|{id,head_sha,app:.app.slug,status,conclusion,output}'
node scripts/agent/token.mjs exec -- gh pr create --repo $REPO --base main --head issue/N --title TITLE --body-file BODY
node scripts/agent/token.mjs exec -- gh pr merge $PR_QUEUE --repo $REPO --auto --squash
git -C "$DRILL" switch -c probe/380-gate-epic origin/main
printf 'probe\n' > "$DRILL/docs/probe-380-gate-epic.md" && git -C "$DRILL" add docs/probe-380-gate-epic.md
node scripts/agent/token.mjs exec -- git -C "$DRILL" commit -m "chore(probes): add Epic Gate fixture"
node scripts/agent/token.mjs exec -- git -C "$DRILL" push -u origin probe/380-gate-epic
node scripts/agent/token.mjs exec -- gh pr create --repo $REPO --base epic/21 --head probe/380-gate-epic --title TITLE --body-file BODY
node scripts/agent/token.mjs exec -- gh api repos/$REPO/commits/HEAD_SHA/check-runs --jq '.check_runs[]|select(.name=="Gate")|{head_sha,app:.app.slug,status,conclusion}'
node scripts/agent/token.mjs exec -- gh pr close GATE_EPIC_PR --repo $REPO
node scripts/agent/token.mjs exec -- gh run view RUN_ID --repo $REPO --log
git -C "$DRILL" switch -c probe/380-env-access origin/main && mkdir -p "$DRILL/.github/workflows" && cp "<prepared env-access workflow>" "$DRILL/.github/workflows/env-access.yml"
git -C "$DRILL" add .github/workflows/env-access.yml
node scripts/agent/token.mjs exec -- git -C "$DRILL" commit -m "chore(probes): check environment refusal"
node scripts/agent/token.mjs exec -- git -C "$DRILL" push -u origin probe/380-env-access
git -C "$DRILL" switch -c probe/380-no-signal origin/main && git -C "$DRILL" rm .github/workflows/signal.yml
node scripts/agent/token.mjs exec -- git -C "$DRILL" commit -m "chore(probes): remove signal"
node scripts/agent/token.mjs exec -- git -C "$DRILL" push -u origin probe/380-no-signal
node scripts/agent/token.mjs exec -- gh pr create --repo $REPO --base main --head probe/380-no-signal --title TITLE --body-file BODY
node scripts/agent/token.mjs exec -- gh pr close PR --repo $REPO
node scripts/agent/token.mjs exec -- gh issue close ISSUE --repo $REPO
```
Read the signal log's event and PR number only. Repeat signal, judge and Gate reads after queuing PR_QUEUE, then read the merge. Expected rules: Active probe wait 2, approvals 0, `Gate`, integration ID equals `APP_ID`. Watch at most 5 minutes. Normally, deleted signal means no signal or Gate and a blocked PR; with fallback, record deletion as unproven for #393. Take environment names and restriction from the owner's reply, not secret or variable API reads. Close every unmerged fixture PR and issue; keep the App, environment and probe ruleset for later tasks.

## Probe records
| Field | Record |
|---|---|
| Probe ID | A6 signal and judge |
| UTC time | pending |
| Actor and session kind | Agent App through `token.mjs exec`; owner browser steps |
| Repository owner, visibility and plan | Organization; public; Free |
| Base and workflow SHAs | pending |
| Non-secret App IDs | Keeper App ID and Client ID pending; agent App already configured |
| Exact action | Owner steps 1 to 5 and commands above: PR, merge_group and epic Gate; signal log; environment isolation; deleted signal |
| Expected result | Keeper Gate on main, merge_group SHA and epic; main judge mints the credential; PR copy gets no secret; missing signal is detectable |
| Observed result | pending |
| Run and PR URLs | pending |
| Fallback | One narrow owner step 5 retry; second failure parks every dependent stage in Context part 07. Fallback signal leaves deletion behavior unproven for #393 |
| Cleanup state | pending; close unmerged fixtures and issues; retain App, environment and ruleset |

| Field | Record |
|---|---|
| Probe ID | A12 keeper App and environment |
| UTC time | pending |
| Actor and session kind | Owner creates/installs; agent reads through `token.mjs exec` |
| Repository owner, visibility and plan | Organization; public; Free |
| Base and workflow SHAs | pending |
| Non-secret App IDs | pending |
| Exact action | Owner steps 1 and 2; permission API read; off-main `env-access` push |
| Expected result | Six named grants only; drill-only install; main-only environment refuses the probe branch before its job starts |
| Observed result | pending |
| Run and PR URLs | pending |
| Fallback | Owner step 1a is the permission record if API read fails; use the manual App form if prefill fails; repair environment and rerun on refusal drift |
| Cleanup state | pending; retain keeper and environment; downloaded key deleted by the owner |

| Field | Record |
|---|---|
| Probe ID | A17 repository-secret boundary |
| UTC time | Documentation answer prepared; no live run |
| Actor and session kind | Agent documentation review; no owner action |
| Repository owner, visibility and plan | Organization; public; Free |
| Base and workflow SHAs | not applicable; no workflow |
| Non-secret App IDs | not applicable |
| Exact action | Read GitHub's repository Actions secret statement; create no repository secret or marker workflow |
| Expected result | Repository secrets count as visible to every branch workflow |
| Observed result | Answered by documentation: every user with write access can read all repository secrets |
| Run and PR URLs | https://docs.github.com/en/actions/reference/security/secure-use |
| Fallback | **On** waits until the owner moves repository Actions secrets to main-only environments |
| Cleanup state | No secret, workflow, branch or fixture created |

## Documentation facts
- URL parameters prefill an editable organization App form: https://docs.github.com/en/apps/sharing-github-apps/registering-a-github-app-using-url-parameters
- **Key pairs -> New key** downloads the private key; GitHub stores only the public portion: https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/managing-private-keys-for-github-apps
- Private organization Apps install only on the owning organization: https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/making-a-github-app-public-or-private
- **Advanced -> Danger zone** holds Make public/Make private: https://docs.github.com/en/apps/maintaining-github-apps/modifying-a-github-app-registration
- Own-App install uses **Install App -> Install -> Only select repositories -> Install**: https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/installing-your-own-github-app
- Environment branch rules match `GITHUB_REF` and public repositories support them: https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments
- Environment controls are **New environment**, **Configure environment**, **Add rule**, **Add secret**, **Add variable**; referencing a missing environment creates it unprotected: https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/managing-environments-for-deployment
- `workflow_run` uses the default-branch workflow and `GITHUB_REF`; nesting is limited to three levels: https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows

Personal-account installation is proven in #419, not in this record.

## Safety stops and failure classification
Stop on unexpected owner identity, any secret in a log, a write outside the drill, or a merge breaking traceability, checks or non-agent exceptions. Stop on App permission drift or absent old Active `main` before owner step 2. The owner revokes an exposed key before any retry. After a break, require a fresh go-ahead. Never stop between the key download in 2b and deletion in 2c, or between **Disabled** and **Create** in step 3.
No signal: request owner step 5 once. Its 5b disable, merge and re-enable sequence is the normal path and has no pause. Judge token failure: the owner deletes the old key, replaces it and repeats step 2b to d; this is not the policy retry. Wrong Gate App or no Gate after green judge: read `integration_id` first. Open the fallback PR only for the first case. A second failure parks S4A, S4B, S5 and S6A through S6D except S6D-F. Never try a third signal run. Record exact environment-refusal text and any import refusal; if the check source is refused, immediately import the prepared second file `probe-main-no-source.json`, which omits only `integration_id`, tell the agent and leave rather than waiting with no rules active.
