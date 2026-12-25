# Stage 4A app probes

**Status:** preparation draft; no probe has run. All UTC times, SHAs and run URLs are pending. `REPO` is the public organization drill on Free, `DRILL` its local clone. The agent keeps #380 claimed and checkpoints after each probe; no decision label or release is used.
Preparation evidence pending: freshness review, plan lint, open accepted Epics for `legacyEpics`, fixture heads, old Active `main` rules, and no armed or merged fixture. Run:
```sh
node scripts/agent/token.mjs exec -- node scripts/agent/plan-lint.mjs 334 --json
node scripts/agent/token.mjs exec -- node scripts/agent/next.mjs --json
node scripts/agent/token.mjs exec -- gh issue list --state open --label accepted
node scripts/agent/token.mjs exec -- gh api repos/$REPO/rulesets --jq '.[] | {id,name,enforcement}'
node scripts/agent/token.mjs exec -- gh api repos/$REPO/environments
node scripts/agent/token.mjs exec -- gh pr list --repo $REPO --state open --json number,title,headRefName,baseRefName,isDraft
```
Fixtures: issue 52 with PR 53 adds only signal and judge; issue 54 with PR 55 changes one comment; UPDATE and EPIC have no issue and stay unmerged. Fallback issue 56 has its branch, title and body ready, but no open PR. `probe/380-base` is unprotected. Prepare with:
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
Zizmor still reports `dangerous-triggers` for `workflow_run` on purpose, so `security / zizmor` and `Check` stay red on PR #53.
`Check` stays red on later drill PRs until the #396 reseed; this is no defect.
PR heads and check results are recorded after the review.

## Owner page, fields and values
| Step | Page | Field and value |
|---|---|---|
| 1 | Prefilled organization **New GitHub App**, then App page, **Key pairs**, **Install App** | Name `wimdotgg-test-keeper`; private; webhook off; Contents, Issues, Pull requests, Checks write; Actions, Metadata read; nothing else. Install only on the drill. Send numeric App ID and Client ID, never the key. |
| 2 | **Settings -> Environments** | New `main`; selected Branch `main`; no reviewers. Secret `KEEPER_APP_KEY`; variables `KEEPER_APP_CLIENT_ID` and `GATE_MODE=shadow`. Delete the downloaded key and clear clipboard history. |
| 3 | **Settings -> Rules -> Rulesets**, FIXTURE_PR | Disable old `main`; squash-merge FIXTURE; import `<prepared rules file>` as Active `main`, wait 2, approval count 0, Gate from the keeper. Never pause between **Disabled** and **Create**. |
| 4 | QUEUE_PR, UPDATE_PR, EPIC_PR | **Files changed -> Review changes -> Approve** on each; do not merge. |
| 5, conditional | **Settings -> Actions -> Policies**, fallback link from the agent | Active `signal-target`; only `.github/workflows/signal.yml`; events `pull_request_target`, `pull_request_review`, `merge_group`; no actors. Merge the fallback once. |

## Verbatim workflows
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

## Agent commands in sitting order
After the owner's `App created`, during steps 1 and 2 where possible, then after steps 3 and 4:
```sh
node scripts/agent/token.mjs exec -- gh issue view 43 --repo $REPO --json state,stateReason
node scripts/agent/token.mjs exec -- gh api repos/$REPO/rulesets --jq '.[] | {id,name,enforcement}'
node scripts/agent/token.mjs exec -- gh pr list --repo $REPO --state open --json number,title,headRefName,baseRefName,isDraft
node scripts/agent/token.mjs exec -- gh api apps/wimdotgg-test-keeper --jq '{permissions}'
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
git -C "$DRILL" switch -c probe/380-env-access && mkdir -p "$DRILL/.github/workflows" && cp "<prepared env-access workflow>" "$DRILL/.github/workflows/env-access.yml"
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
Stop on unexpected owner identity, any secret in a log, a write outside the drill, or a merge breaking traceability, checks or non-agent exceptions. Stop on App permission drift or absent old Active `main` before owner step 2. The owner revokes an exposed key before any retry.
No signal: request owner step 5 once. Judge token failure: the owner replaces the key and repeats step 2b to d; this is not the policy retry. Wrong Gate App or no Gate after green judge: read `integration_id` first. Open the fallback PR only for the first case. A second failure parks S4A, S4B, S5 and S6A through S6D except S6D-F. Never try a third signal run. Record exact environment-refusal text and any import refusal; if the check source is refused, import a replacement without `integration_id` and leave.
