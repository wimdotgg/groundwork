# DRAFT runbook: shortened Gate probe sitting

Scope: only public `wimdotgg/groundwork-drill`. `REPO=wimdotgg/groundwork-drill`; `DRILL` is its separate local clone; `ROOT` is the #380 session's own groundwork worktree. Run `node -e` lines in Git Bash. Use a separate top-level session for #380. Never use the owner login or write outside the drill. All GitHub commands and every drill `git commit`/`git merge` use `node scripts/agent/token.mjs exec --`; no `gh api` writes.

## Entry and sitting choice
0. The coordinating session keeps the source worktree until #380 copies it. The #380 session's first step names the source folder and copies it:
   `SOURCE='<worktree>/.artifacts/s4a-prep/'; mkdir -p "$ROOT/.artifacts" && cp -R "$SOURCE/." "$ROOT/.artifacts/s4a-prep/"`
   `<PROBE_MAIN_JSON_PATH>` is the absolute path of the copy under `$ROOT`.
1. #380 and #381 may start before #379 closes; #382 waits for both probes and #379. Change the links:
   `node scripts/agent/token.mjs exec -- gh issue edit 380 --repo wimdotgg/groundwork --remove-blocked-by 379`
   `node scripts/agent/token.mjs exec -- gh issue edit 382 --repo wimdotgg/groundwork --add-blocked-by 379,380`
2. Preferred: approve the Epic #43 landing and run owner steps 1 and 2 during its queue. The #370 session reports `landing merged, rules saved` to the coordinating session, which relays it to #380. The #380 agent writes `close the practice Epic now` in the owner's chat. The owner closes https://github.com/wimdotgg/groundwork-drill/issues/43; #380 reads it closed, then says `you can change the rules now`. #370 leaves the close prompt to #380 and records the close afterwards.
3. Version 1 stop: count 5 minutes from the end of owner step 2; without `you can change the rules now`, split steps 3 and 4. Version 2 stop: no Gate 5 minutes after the first approval means the owner leaves and the agent reports later. Never split owner step 3 between Disabled and Create.
4. Drill `Check` measured 35 to 66 seconds over 12 runs; queue wait is 1 minute. CodeQL duration is not measured. Closing the Epic needs the explicit #380 prompt.
5. Before owner step 2, require an Active old `main` ruleset. While steps 1 and 2 are done and step 3 is not, those old rules guard the branch. Never do step 2 when no `main` ruleset is Active.

## Protect the running #370 drill
### Allowed while it runs
- Create fixture issues and branches; open but never merge or arm FIXTURE, PR_QUEUE, PR_UPDATE and PR_EPIC to `main`; perform all reads.
- Do not touch `.github/workflows/deploy.yml`, `docs/drill-epic.md`, `docs/plans/43.md`, branches `epic/43`, `plan/43`, `sync/43`, `issue/44`, `issue/45`, or issues #43 to #45.
- Owner steps 1 and 2 may run during the landing because they touch no branch or rule.

### Only after part B
- Merge anything into drill `main`; change ruleset `main` or `epic-branches`; arm or queue any PR; create `probe/380-sync`; retarget any PR.

### Tell the #370 session
- Extra fixture issue and PR numbers exist; `next` may list them, so claim #44 and #45 by number.
- Save the final rules read-back before owner step 3 replaces `main`. Report `landing merged, rules saved` to the coordinating session only once #43 is ready for the owner's close (acceptance comment posted, `plan-lint 43 --close` passes) for relay to #380. Leave the close prompt to #380 and record the close afterwards.
- After the fixture merge, drill `main` differs from `epic/334` by fixture files. If #370 needs another old-rules drill, the owner reactivates old `main`.

## Before: prepare and hold #380
1. Earlier preparation observation: only `epic-branches` id 30426354 active, no environments, only Dependabot PR #1 open. Later #370 output is expected drift.
   `node scripts/agent/token.mjs exec -- gh api repos/$REPO/rulesets --jq '.[] | {id,name,enforcement}'`
   `node scripts/agent/token.mjs exec -- gh api repos/$REPO/environments`
   `node scripts/agent/token.mjs exec -- gh pr list --repo $REPO --state open --json number,title,headRefName,baseRefName,isDraft`
2. FIXTURE and PR_QUEUE each get their own standalone drill issue and `issue/N` branch from current `origin/main`, with valid metadata, because they merge into `main`. FIXTURE adds only `signal.yml` and `judge.yml`; PR_QUEUE changes one comment in `failure-alert.yml`.
   `node scripts/agent/token.mjs exec -- gh issue create --repo $REPO --title TITLE --body-file BODY`
   `git -C "$DRILL" switch -c issue/N origin/main`
   `node scripts/agent/token.mjs exec -- git -C "$DRILL" push -u origin issue/N`
   `node scripts/agent/token.mjs exec -- gh pr create --repo $REPO --base main --head issue/N --title TITLE --body-file BODY`
3. PR_UPDATE uses `probe/380-update` from current `origin/main`, one docs fixture, base `main`, no issue, never merged. PR_EPIC uses `probe/380-epic` from current `origin/main`, one docs fixture, base `main`, no issue, never merged. It stands in for an Epic landing: another PR will merge into its head.
   `git -C "$DRILL" switch -c probe/380-update origin/main`
   `git -C "$DRILL" switch -c probe/380-epic origin/main`
   `node scripts/agent/token.mjs exec -- gh pr create --repo $REPO --base main --head BRANCH --title TITLE --body-file BODY`
4. Create `probe/380-base` as a plain branch at `origin/main` before the fixture merge. Use it for A9 retargets; no ruleset covers it. PRs without issues show red PR metadata, which the probe does not require; close them, never merge them.
5. Prepare the fallback on its own standalone drill issue's `issue/N` from current `origin/main`, replacing `signal.yml` with `signal-target-fallback.yml`; do not open its PR during the running drill. Write its PR title and body file during preparation so they are ready while the owner waits.
6. Keep one owner-page opening and fill every placeholder except the conditional fallback URL. `<PROBE_MAIN_JSON_PATH>` is the absolute copy path. Never merge FIXTURE before the environment exists: a missing environment would be created unprotected.
7. Write `stage-4-apps.md` preparation, post the checklist, and hold only #380:
   `node scripts/agent/token.mjs exec -- gh issue comment 380 --repo wimdotgg/groundwork --body-file HOLD_BODY`
   `node scripts/agent/token.mjs exec -- gh issue edit 380 --repo wimdotgg/groundwork --add-label needs-decision`
   `node scripts/agent/token.mjs exec -- node scripts/agent/release.mjs 380 --decision --session SESSION_ID`

## Start the sitting when the owner says ready
The owner's ready message answers the hold. In Version 1, do this before part B starts.
1. `node scripts/agent/token.mjs exec -- gh issue edit 380 --repo wimdotgg/groundwork --remove-label needs-decision`
2. `node scripts/agent/token.mjs exec -- node scripts/agent/claim.mjs 380 --session SESSION_ID --agent MODEL/HARNESS`
3. `node scripts/agent/token.mjs exec -- node scripts/agent/resume.mjs 380 --session SESSION_ID`

## Final preflight after part B
In Version 1, perform During steps 1 and 2 when `App created` appears, while the landing finishes. Require the relay before the close prompt; finish this preflight before saying `you can change the rules now`.
1. Require the coordinator's `landing merged, rules saved` relay. After the owner closes the Epic on #380's prompt, read:
   `node scripts/agent/token.mjs exec -- gh issue view 43 --repo $REPO --json state,stateReason`
2. Repeat ruleset and PR reads. If old `main` is unexpectedly absent, tell the owner to continue step 3b and record A19 as not answered here; its first answer moves to #396's import in S3.
3. Confirm fixture heads, URLs, no accidental fixture merge and no armed PR. Take environment names and restriction from the owner's reply block, not an API claim; the later judge run proves access. An `environments` read returned an empty list on 2026-12-25, and names need grants the agent lacks.

## During the sitting
1. Take the numeric App ID and Client ID from the owner's `App created` message; both are non-secret. Set `APP_ID` from that message. The App read checks permissions only:
   `node scripts/agent/token.mjs exec -- gh api apps/wimdotgg-test-keeper --jq '{permissions}'`
   If it fails, the owner's step 1a permission check is the record. Compare Contents, Issues, Pull requests and Checks write, Actions and Metadata read, nothing else; stop on drift.
2. Fill `$PROBE=$ROOT/.artifacts/s4a-prep/rulesets/probe-main.json` with a numeric ID and validate it:
   `node -e 'const fs=require("fs"),p=process.argv[1],id=process.argv[2]; if(!/^\d+$/.test(id)) throw Error("numeric App ID required"); const j=JSON.parse(fs.readFileSync(p)); j.rules.find(r=>r.type==="required_status_checks").parameters.required_status_checks[0].integration_id=Number(id); fs.writeFileSync(p,JSON.stringify(j,null,2)+"\n")' "$PROBE" "$APP_ID"`
   `node -e 'const j=JSON.parse(require("fs").readFileSync(process.argv[1])); const id=j.rules.find(r=>r.type==="required_status_checks").parameters.required_status_checks[0].integration_id; if(!Number.isInteger(id)) throw Error("unfilled App ID")' "$PROBE"`
   Send `rules file ready`. If GitHub rejects the check source, send a replacement without `integration_id`; the owner imports it and leaves.
3. After owner step 3, read every ruleset's wait and required-check identity. The agent, not the owner, reads wait 2:
   `node scripts/agent/token.mjs exec -- gh api repos/$REPO/rulesets --jq '.[] | {id,name,enforcement}'`
   `node scripts/agent/token.mjs exec -- gh api repos/$REPO/rulesets/RULESET_ID --jq '{id,name,enforcement,wait:([.rules[]|select(.type=="merge_queue")|.parameters.min_entries_to_merge_wait_minutes]|first),approvals:([.rules[]|select(.type=="pull_request")|.parameters.required_approving_review_count]|first),checks:[.rules[]|select(.type=="required_status_checks")|.parameters.required_status_checks[]|{context,integration_id}]}'`
   Expected: Active probe wait 2, approval count 0, context `Gate`, numeric `integration_id` equal to `$APP_ID`; one updated or two entries. A duplicate or `main-probe` is recorded. Without old `main`, A19 is unanswered here.
4. After all three approvals, watch at most 5 minutes:
   `node scripts/agent/token.mjs exec -- gh run list --repo $REPO --workflow signal.yml --limit 5 --json databaseId,event,headSha,status,conclusion,url`
   `node scripts/agent/token.mjs exec -- gh run list --repo $REPO --workflow judge.yml --limit 5 --json databaseId,event,headSha,status,conclusion,url`
   `node scripts/agent/token.mjs exec -- gh api repos/$REPO/commits/HEAD_SHA/check-runs --jq '.check_runs[]|select(.name=="Gate")|{id,head_sha,app:.app.slug,status,conclusion,output}'`
5. Classify before any retry. No signal run: request owner step 5. Signal ran but judge failed at token creation: wrong key or Client ID; owner makes a new key, deletes the old one under Key pairs, then repeats step 2b to d, not counted as the retry. Gate from another App, or no Gate after a green judge: read ruleset `integration_id` first. Open the fallback PR only for the first case:
   `node scripts/agent/token.mjs exec -- gh pr create --repo $REPO --base main --head issue/N --title TITLE --body-file BODY`
   A second signal failure applies D380; never try a third time. Once the first result is classified, tell the owner they can leave.

## After: agent-only probes, in this order
Read every review's `state` and `commit_id`; never treat `reviewDecision` as a required-approval verdict. Save raw A7/A9/A19 output for the #380 PR comment.
1. **A7 main update:** record PR_UPDATE head, each review state/commit_id and merge state; merge `origin/main` into `probe/380-update`, push, and read again.
   `git -C "$DRILL" fetch origin && git -C "$DRILL" switch probe/380-update`
   `node scripts/agent/token.mjs exec -- git -C "$DRILL" merge origin/main`
   `node scripts/agent/token.mjs exec -- git -C "$DRILL" push origin probe/380-update`
   `node scripts/agent/token.mjs exec -- gh pr view $PR_UPDATE --repo $REPO --json headRefOid,mergeStateStatus`
   `node scripts/agent/token.mjs exec -- gh api repos/$REPO/pulls/PR/reviews --jq '.[]|{id,state,commit_id,submitted_at}'`
2. **A7 own diff:** push a content edit to PR_UPDATE and read the same fields. Record whether GitHub keeps or voids the approval and compare approval `commit_id` with the new head.
3. **A9 PR_UPDATE:** retarget to `probe/380-base`, read head/check-run IDs/review states and commit_ids/merge state, then retarget to `main` and read again.
   `node scripts/agent/token.mjs exec -- gh pr edit $PR_UPDATE --repo $REPO --base probe/380-base`
   `node scripts/agent/token.mjs exec -- gh pr edit $PR_UPDATE --repo $REPO --base main`
   `node scripts/agent/token.mjs exec -- gh api repos/$REPO/issues/$PR_UPDATE/timeline --paginate`
4. **A9 PR_QUEUE:** always retarget to `probe/380-base` and back with the same reads and timeline. Approval count 0 means a lost approval does not block its queue. Use the conservative fresh-review fallback unless approval survives both ways. `epic-branches` has automatic dismissal on, so on a real `epic/*` base a voided approval is expected anyway and fresh review stays the rule there.
5. **A6 merge_group:** queue PR_QUEUE with `node scripts/agent/token.mjs exec -- gh pr merge $PR_QUEUE --repo $REPO --auto --squash`; read merge_group signal, judge and Gate on the group SHA, then the merge.
6. **A7 sync stand-in:** read PR_EPIC head/reviews/checks, create `probe/380-sync` from `probe/380-epic`, merge `origin/main`, open a PR into `probe/380-epic`, merge it, then read PR_EPIC again. No ruleset covers these branches.
   `node scripts/agent/token.mjs exec -- gh pr view $PR_EPIC --repo $REPO --json headRefOid,statusCheckRollup`
   `node scripts/agent/token.mjs exec -- gh api repos/$REPO/pulls/PR/reviews --jq '.[]|{id,state,commit_id,submitted_at}'`
   `git -C "$DRILL" switch -c probe/380-sync probe/380-epic`
   `node scripts/agent/token.mjs exec -- git -C "$DRILL" merge origin/main`
   `node scripts/agent/token.mjs exec -- git -C "$DRILL" push -u origin probe/380-sync`
   `node scripts/agent/token.mjs exec -- gh pr create --repo $REPO --base probe/380-epic --head probe/380-sync --title TITLE --body-file BODY`
   `node scripts/agent/token.mjs exec -- gh pr merge SYNC_PR --repo $REPO --merge`
   `node scripts/agent/token.mjs exec -- gh pr view $PR_EPIC --repo $REPO --json headRefOid,statusCheckRollup`
   `node scripts/agent/token.mjs exec -- gh api repos/$REPO/pulls/PR/reviews --jq '.[]|{id,state,commit_id,submitted_at}'`
7. **A6 on epic/*:** create `probe/380-gate-epic` from new `origin/main`, which contains `signal.yml`, add one small file, and open into existing `epic/21`, an ancestor of main. Never merge; read test-keeper Gate on the head, then close.
   `git -C "$DRILL" switch -c probe/380-gate-epic origin/main`
   `printf 'probe\n' > "$DRILL/docs/probe-380-gate-epic.md" && git -C "$DRILL" add docs/probe-380-gate-epic.md`
   `node scripts/agent/token.mjs exec -- git -C "$DRILL" commit -m "chore(probes): add Epic Gate fixture"`
   `node scripts/agent/token.mjs exec -- git -C "$DRILL" push -u origin probe/380-gate-epic`
   `node scripts/agent/token.mjs exec -- gh pr create --repo $REPO --base epic/21 --head probe/380-gate-epic --title TITLE --body-file BODY`
   `node scripts/agent/token.mjs exec -- gh api repos/$REPO/commits/HEAD_SHA/check-runs --jq '.check_runs[]|select(.name=="Gate")|{head_sha,app:.app.slug,status,conclusion}'`
   `node scripts/agent/token.mjs exec -- gh pr close GATE_EPIC_PR --repo $REPO`
8. **A6 isolation and A12:** read the signal log (event and number only) with `node scripts/agent/token.mjs exec -- gh run view RUN_ID --repo $REPO --log`. Create `probe/380-env-access` with shell commands, never a PR:
   `git -C "$DRILL" switch -c probe/380-env-access && mkdir -p "$DRILL/.github/workflows" && cp "$ROOT/.artifacts/s4a-prep/workflows/env-access.yml" "$DRILL/.github/workflows/env-access.yml"`
   `git -C "$DRILL" add .github/workflows/env-access.yml`
   `node scripts/agent/token.mjs exec -- git -C "$DRILL" commit -m "chore(probes): check environment refusal"`
   `node scripts/agent/token.mjs exec -- git -C "$DRILL" push -u origin probe/380-env-access`
   Expected: refusal before the job starts. Environment names come from the owner's reply and the working judge, not secret/variable API reads.
9. **A6 missing signal:** use `probe/380-no-signal`, delete `signal.yml`, and open a PR to `main`. It has no issue and must stay unmerged.
   `git -C "$DRILL" switch -c probe/380-no-signal origin/main && git -C "$DRILL" rm .github/workflows/signal.yml`
   `node scripts/agent/token.mjs exec -- git -C "$DRILL" commit -m "chore(probes): remove signal"`
   `node scripts/agent/token.mjs exec -- git -C "$DRILL" push -u origin probe/380-no-signal`
   `node scripts/agent/token.mjs exec -- gh pr create --repo $REPO --base main --head probe/380-no-signal --title TITLE --body-file BODY`
   Normally expect no signal or Gate within 5 minutes and a blocked PR. With fallback in use, `pull_request_target` uses main's copy, so signal still runs: record missing-signal-by-deletion as unproven and name #393 as the task that must prove it; test a disabled run differently.
10. **Cleanup:** close every unmerged fixture PR and issue with its number:
   `node scripts/agent/token.mjs exec -- gh pr close PR --repo $REPO`
   `node scripts/agent/token.mjs exec -- gh issue close ISSUE --repo $REPO`
   Keep the App, environment and probe ruleset for #392 to #401.

## Later refresh, records and stops
- Approval count 0 deliberately lets agents refresh by PR without the owner. Until #396, an agent could change a drill-main workflow and reach the test keeper key; accepted because that key works only on the drill, where the agent App already writes, and the prior rules-off route had the same exposure.
- #392 refresh: agent PR from `epic/334`; keep `judge.yml` and a workflow named `signal` running on pull_request and merge_group. Compare drill main with the selected commit without those two files.
- #396 reseed: delete ONLY `judge.yml` and keep `signal`; main's judge still judges that PR's queue run. After it merges, nothing can merge until the owner imports real rulesets as that sitting's first step. Remove the stub signal later with ordinary work.
- #392's real shadow sweep and stub judge share Gate name and App. Distinguish them by check-run output: the stub has none; record which produced each result. If a shadow result replaces the stub's success on a refresh PR, re-trigger `signal` with a comment review and enqueue straight after.
- Put raw A7/A9/A19 readings in one #380 PR comment and finish `stage-4-apps.md`; after #380 closes, #381 writes `stage-4-approvals.md`. One session never holds both tasks.
- Stop on unexpected owner identity, any secret in a log, a write outside the drill, or a merge that breaks a rule. Revoke an exposed key through the owner before retrying.

## Not verified
- Import acceptance with the new App as required-check source; same-name update behavior for a hand-written file with no ruleset id.
- `workflow_run` after merge_group; merge queue on a public Free-organisation repository.
- Exact environment-refusal wording; approval survival across base changes; whether an old approval satisfies a required approval after update/base change.
- Exact App-create and review button labels.
