# Decisions for the shortened sitting

## 1. Drop the live A17 probe
**Recommendation: yes.** GitHub explicitly gives every user with write access read access to repository secrets. Treat them as visible to branch workflows and move On secrets to `main`-only environments. No live marker is needed.

Task: [#380](https://github.com/wimdotgg/groundwork/issues/380), AC5.
Old text, verbatim:
> - [ ] AC5 A17 records only whether a harmless repository-level secret is visible to a branch workflow, never its value; if visible, the affected On work is marked blocked until the owner moves repository secrets to `main`-only environments.
New text:
> - [ ] AC5 GitHub's documented statement that repository Actions secrets are readable by every user with write access answers A17: repository secrets count as visible to every branch workflow. On therefore requires moving them to `main`-only environments; no live secret or repository-secret probe is used.

Task: [#380](https://github.com/wimdotgg/groundwork/issues/380), AC3.
Old text, verbatim:
> - [ ] AC3 A6 records keeper-authored `Gate` results for PRs to both `main` and `epic/*` and for a `merge_group` SHA, a `main` judge minting the keeper credential, no secret in the PR copy, and detectable missing-signal behavior; one narrow `pull_request_target` policy retry is allowed, and a second failure parks every dependent stage named in Context part 07.
New text:
> - [ ] AC3 A6 records keeper-authored `Gate` results for PRs to both `main` and `epic/*` and for a `merge_group` SHA, a `main` judge minting the keeper credential, no secret in the PR copy, and detectable missing-signal behavior; one narrow `pull_request_target` policy retry is allowed, and a second failure parks every dependent stage named in Context part 07; with the fallback signal in use, missing-signal behavior is recorded as unproven and handed to #393.

## 2. Drop the test agent App
**Recommendation: yes.** The real agent App already performs that role in the drill. Create only the test keeper, from the prefilled link; no manifest server or second key.

Task: [#380](https://github.com/wimdotgg/groundwork/issues/380), AC4.
Old text, verbatim:
> - [ ] AC4 A12 records test agent and keeper manifest installation, read-back permissions, and failed non-`main` access to a `main`-only environment on both organization and personal public repositories. While the organization-owned test App is still private, it records whether its public page offers Install to the personal account and the exact Advanced-page action that makes it public; any unsupported account kind is explicitly left unadopted.
New text:
> - [ ] AC4 The organization-owned test keeper is created from the prefilled link and installed only on `wimdotgg/groundwork-drill`; read-back shows Contents, Issues, Pull requests and Checks read/write, Actions and Metadata read, and nothing else. An off-`main` workflow is refused by the `main`-only environment. GitHub documentation records private-App installation and visibility behavior; personal-account installation is proven in #419.

Same task, replace Scope, Owner and Carried-over wording. Old text, verbatim:
> In:
> - Run the Stage 4A entry gate and write its dated log entry.
> - Prepare one owner sitting for A6 signal/judge, A12 App/environment, and A17 repository-secret exposure in the existing disposable repositories and test Apps.
> - Record exact evidence, fallbacks, cleanup state, and every open accepted Epic that needs `legacyEpics`.
>
> Out:
> - Approval durability and ruleset-import probes belong to #381.
> - Building Gate or changing live `groundwork` rules, Apps, and secrets belongs to later tasks; probes never use the real repository or PR `#333`.
>
> Owner: use only the existing disposable resources. For A6, open the disposable repository's **Settings -> Rules -> Rulesets**, import the probe `main` ruleset with merge-queue wait `1` minute, then open **Settings -> Environments**, create/select `main`, restrict deployment to `main`, and add variable `KEEPER_APP_CLIENT_ID` and secret `KEEPER_APP_KEY`. **You see:** the variable name and secret name, never the secret value, on the `main` environment. After the first run, require the test keeper's `Gate` on `main` and `epic/*` in the ruleset page. **You see:** `Gate` beside the test keeper App in each required-check list. If the expected runs do not appear, stop rather than approving a substitute.
> For A12, open each test App's **Install App** page, install it on only the disposable repository, then open its permission page and compare every value. **You see:** the installation and exact permissions on both account kinds. For A17, open **Settings -> Secrets and variables -> Actions -> New repository secret**, enter the harmless marker, run the prepared branch workflow, and inspect only whether it was set. **You see:** a boolean observation with no value. If any identity, permission, or secret result differs, record it and keep the dependent lock.
>
> - No test App exists yet: #360 left the first creations to this task with the owner's approval. Reuse the public fixtures `wimdotgg/groundwork-drill` and `wianvdm/gw-probe-personal`; do not assume the two Apps already exist during re-check.
New text, one line per section:
> In: prepare and record drill-only signal/judge, test-keeper, environment and off-main probes; keep #381's approval/import probes separate. Out: personal setup (#419), real keeper setup (#426), Gate implementation and live groundwork changes.
> Owner: create and install only the test keeper, configure the drill environment and rulesets, merge the fixture, approve three PRs, and perform one conditional policy retry; agents perform all updates, retargets, refreshes and dispatches.
> Carried over: use only public `wimdotgg/groundwork-drill`; create only `wimdotgg-test-keeper`; no test agent App or personal fixture belongs to this task.

## 3. Move the personal-account half and public-App step to S5
**Recommendation: yes.** A personal-account failure appears later, but the existing separate-personal-Apps fallback changes no Gate code. S5 grows about 2 minutes.

Task: [#419](https://github.com/wimdotgg/groundwork/issues/419), AC4.
Old text, verbatim:
> - [ ] AC4 The same fresh proof shows the agent App installation resolved through `OWNER/REPO`, no organization-only endpoint or owner login, the keeper key confined to a `main`-restricted environment, and no external deploy triggered. Existing `winzelle-projects` issues, labels, rulesets, workflows, PRs, and deploys remain unchanged.
New text:
> - [ ] AC4 At the start of S5 the owner makes the real agent and keeper Apps public; the fresh proof then shows installation resolved through `OWNER/REPO`, no organization-only endpoint or owner login, a `main`-restricted keeper environment, and failed off-`main` access. If the public organization Apps cannot install on the personal account, use the recorded separate-personal-Apps fallback. No external deploy is triggered, and existing `winzelle-projects` issues, labels, rulesets, workflows, PRs, and deploys remain unchanged.

## 4. Move real keeper setup to the start of S6, before #426 approval
**Recommendation: yes.** This keeps live merge authority out of groundwork until needed and exposes wrong assumptions before the landing. S6 grows about 6 minutes. Add no criterion to #389.

Task: [#391](https://github.com/wimdotgg/groundwork/issues/391), AC3.
Old text, verbatim:
> - [ ] AC3 The widened keeper App retains Contents, Issues, and Pull requests read/write plus Metadata read, gains Checks read/write and Actions read, and has no Administration, Secrets, Variables, or Environments grant; installation read-back names the same permissions.
New text:
> - [ ] AC3 The test keeper App has Contents, Issues, Pull requests and Checks read/write, Actions and Metadata read, and no Administration, Secrets, Variables, or Environments grant; drill installation read-back names the same permissions. Real keeper widening belongs to #426 immediately before landing approval.

Task: [#391](https://github.com/wimdotgg/groundwork/issues/391), AC4.
Old text, verbatim:
> - [ ] AC4 `KEEPER_APP_CLIENT_ID` and `KEEPER_APP_KEY` exist only in an environment restricted to `main`, with names but no secret value recorded; an off-`main` test cannot access them.
New text:
> - [ ] AC4 In the drill, `KEEPER_APP_CLIENT_ID`, `KEEPER_APP_KEY` and `GATE_MODE=shadow` exist only in the environment restricted to `main`, with names but no secret value recorded; an off-`main` test cannot access them. Groundwork's own environment belongs to #426.

Task: [#426](https://github.com/wimdotgg/groundwork/issues/426), new AC8. Old text: no equivalent criterion.
New text:
> - [ ] AC8 Before the owner approves this landing, the owner widens the real keeper to Contents, Issues, Pull requests and Checks read/write plus Actions and Metadata read, accepts the installation permission update, and creates groundwork's `main`-only environment with `KEEPER_APP_CLIENT_ID` and `KEEPER_APP_KEY`; read-back matches every grant, name and branch restriction without exposing the key. `GATE_MODE` and `GATE_SWEEP_LANES` remain absent as AC7 requires.

## 5. Answer A19 with one same-name import
**Recommendation: yes.** Disable old `main`, merge the fixture, import the hand-written wait-2 JSON once over the old name. The file carries no ruleset id, so an update keyed on an exported file stays unproven. One or two entries are both recorded; duplicates get the manual/drift fallback. If no old `main` exists, record A19 as unanswered here; #396's import in S3 supplies the first answer.

Task: [#381](https://github.com/wimdotgg/groundwork/issues/381), AC3.
Old text, verbatim:
> - [ ] AC3 A19 exports the disposable `main` ruleset, changes only merge-queue wait from `1` to `2` minutes, imports twice, and shows one original-name ruleset with wait `2`; any duplicate or failed update gets the recorded UI/manual fallback and a drift warning.
New text:
> - [ ] AC3 A19 imports one hand-written, same-named probe file with merge-queue wait `2` over the existing disposable `main` ruleset. The file carries no ruleset id, so an update keyed on an exported file stays unproven. Read-back shows either one updated ruleset or two entries; a duplicate or failed update gets the recorded UI/manual fallback and a drift warning. If no old `main` exists, A19 is not answered here and moves to #396's import in S3.

## 6. Use three owner approvals; agents do every control
**Recommendation: yes.** Record actual approval behavior instead of assuming own-diff dismissal. Gate must require fresh review whenever the own diff changed.

Task: [#381](https://github.com/wimdotgg/groundwork/issues/381), AC1.
Old text, verbatim:
> - [ ] AC1 A7 records an approved PR through clean `main` and `sync/E` updates and through an own-diff edit with automatic stale-approval dismissal off; clean updates either preserve approval or use the recorded re-approval fallback, while an own-diff edit always requires fresh review.
New text:
> - [ ] AC1 A7 records an approved PR through a clean `main` update and a stand-in sync branch updated by a merged PR, then through a push of an own-diff edit with automatic stale-approval dismissal off. Record each review's state and `commit_id` and whether GitHub keeps or voids each approval; clean base updates use the observed result or recorded re-approval fallback. If GitHub keeps the approval after an own-diff edit, AC4 writes into the affected Gate tasks that Gate itself requires a fresh review when the own diff changed.

## 7. Do not write an owner setup script
**Recommendation: yes.** It could replace only about 5 minutes of environment/rules clicks. App creation, installation and the A19 import remain browser work. Up to 200 lines cost about 8 minutes of reading, owner `gh` sign-in/out about 2 minutes, and an owner login would remain on the agent machine during execution. Clicking wins.

## 8. Hold the 13 minutes directly after part B
**Recommendation: yes, selected by the coordinating session.** Prepare fixtures first. Approve the #43 landing, do owner steps 1 and 2 during its queue, then #380 writes `close the practice Epic now`; the owner closes #43 and #380 reads it closed before steps 3 and 4. If preparation is late, use a separate sitting. Doing only steps 1 and 2 early is not recommended because it saves no total time.

## 9. Keep the stub judge only until the #396 reseed
**Recommendation: yes.** It passes everything so agents can refresh the drill by PR. The #396 reseed PR deletes ONLY `judge.yml` and keeps a workflow named `signal`; main's judge still judges that PR's own queue run. After the reseed merges, nothing can merge until the owner imports the real rulesets as that sitting's first step. The stub signal goes later with ordinary work.

Task: [#392](https://github.com/wimdotgg/groundwork/issues/392), AC5.
Old text, verbatim:
> - [ ] AC5 After this PR merges, the drill repository is reseeded from `epic/334`; the owner sets and reads back `GATE_MODE=shadow` there, runs the sweep once, and posts the run URL plus observed clean result on this issue. #395 must copy that evidence into `docs/overhaul/log.md` before any ruleset edit. This repository's shadow run belongs to #389.
New text:
> - [ ] AC5 After this PR merges, agents refresh the drill from `epic/334` by PR, keeping `judge.yml` and a workflow named `signal` that runs on pull_request and merge_group; comparison with the selected commit excludes those two files. Agents use the existing test keeper, `main` environment and `GATE_MODE=shadow`, dispatch the sweep themselves with Actions write, and post the run URL plus observed clean result on this issue. Distinguish the real shadow sweep's Gate from the stub judge's same-App, same-name Gate by check-run output; the stub has none. #395 must copy that evidence into `docs/overhaul/log.md` before any ruleset edit. This repository's shadow run belongs to #389.

Same task, Owner wording. Old text, verbatim:
> Owner: after merge, refresh the drill repository's `main` from `epic/334` without forcing. If the push is refused because drills moved its `main`, create a new drill repository instead of forcing. In the drill repository, install the test keeper App from #380 and add `KEEPER_APP_CLIENT_ID` as a variable and `KEEPER_APP_KEY` as a secret in its `main`-only environment. In the drill repository open **Settings -> Environments -> main -> Add variable**, enter name `GATE_MODE` and value `shadow`, and save. **You see:** `GATE_MODE` with value `shadow`; if it is absent or different, do not run the sweep. Then open **Actions -> gate-sweep -> Run workflow**, leave branch `main`, and run it. **You see:** a completed clean shadow run and observations only. On failure or an unexpected write, disable the drill workflow and keep #395 blocked. Do not change this repository's variables or rules.
New text:
> Owner: none here; the test keeper, drill `main` environment and `GATE_MODE=shadow` already exist. Agents refresh by PR without forcing and dispatch the sweep themselves; on failure or an unexpected write, keep #395 blocked and ask the owner only for a named recovery action.

Task: [#396](https://github.com/wimdotgg/groundwork/issues/396), AC1.
Old text, verbatim:
> - [ ] AC1 The record contains exports of the drill repository's `main` and `epic/*` rulesets and identifies the exact #395 commit from which its `main` was filled; legacy jobs remain present.
New text:
> - [ ] AC1 An agent PR reseeds the drill at the exact #395 commit, deletes ONLY the always-passing `judge.yml`, and keeps a workflow named `signal`; main's judge still judges that reseed PR's own queue run. The record contains exports of the drill `main` and `epic/*` rulesets, identifies that commit and refresh PR, and confirms legacy jobs remain present. After this PR merges, nothing merges until the owner imports the real rulesets as the sitting's first step; the stub signal is removed later with ordinary work.

## 10. Workload federation
**Recommendation: no change.** Federation can avoid a stored private key only for a private organization-owned App, and a policy prevents making it public. The real keeper must be public for personal-account installation, so the design does not fit.

## 11. Let both probe tasks start before #379 closes
**Recommendation: yes, decided by the coordinating session.** #380 and #381 use no Stage 3 result. #382 waits for both probes and #379. Move the predecessor-close entry gate from #380 to #382.

Task: [#380](https://github.com/wimdotgg/groundwork/issues/380), AC1.
Old text, verbatim:
> - [ ] AC1 The log confirms #379 and #339 closed as completed with seven invariant answers, every Stage 4A task and bridge was re-checked against `main`, `plan-lint` passes, upcoming owner steps are named, and one dated Epic decision line is posted after merge (B21).
New text:
> - [ ] AC1 The log confirms every Stage 4A task and bridge was re-checked against `main`, `plan-lint` passes, upcoming owner steps are named, and one dated Epic decision line is posted after merge (B21). The #379/#339 predecessor-close gate moves to #382 so these probes can start early.

Task: [#382](https://github.com/wimdotgg/groundwork/issues/382), new AC6. Old text: no equivalent criterion.
New text:
> - [ ] AC6 Before Gate implementation, the entry log confirms #379 and #339 closed as completed with seven invariant answers, and #380 and #381 are closed with every probe outcome and fallback recorded. #382 therefore waits for both probe tasks and #379 even though those probes may start early.

## 12. Set the probe's required approval count to zero

**Recommendation: yes.** Count 0 lets agents refresh the drill by PR without the owner. Cost: until #396 an agent could change a workflow on drill `main` and reach the test keeper key. That key works only on the drill, where the agent App can already write; the planned route with drill `main` rules switched off after S2 had the same exposure. Alternative: count 1, costing one owner phone approval for the #392 refresh and one for the #396 reseed.
A7/A9 record each review's `state` and `commit_id`, not `reviewDecision` as a required-approval verdict. The stand-in retarget base has no ruleset confound; require the conservative fallback unless approval survives both ways. `epic-branches` has automatic dismissal on, so on a real `epic/*` base a voided approval is expected anyway and fresh review stays the rule there.

## What is no longer proven

| Dropped or replaced part | No longer proven live | Documentation sentence and URL | If it is wrong | Where it shows first | Before #426? |
|---|---|---|---|---|---|
| A17 live secret probe | Whether a harmless repository secret is actually visible in this branch run. | **Explicit:** any user with write access can read all repository secrets: https://docs.github.com/en/actions/reference/security/secure-use | I am only stricter than needed if branches cannot read them. | Look lists repository secrets in #416 and S5. | Yes |
| Private-App install and Make public observation | The personal account's private-App Install behavior and exact Advanced action. | **Explicit:** private Apps install only on the owner account: https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/making-a-github-app-public-or-private and visibility is under Advanced: https://docs.github.com/en/apps/maintaining-github-apps/modifying-a-github-app-registration | Use separate personal Apps or follow the observed visibility control. | Start of S5. | Yes |
| Personal-account A12 half | App install, `main`-only environment and off-main refusal on a personal repository. | **Not replaced by documentation; moved to S5 live.** Environment rule reference: https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments | Use the separate-Apps fallback or repair the environment before proceeding. | S5 fresh proof. | Yes |
| Test agent App and manifest | A new agent App can be created from a manifest. | **Not replaced by documentation.** The real agent App already works in the drill; later tasks use it. | If a separate personal App is needed, #419 creates it by hand in S5. | S5 fallback, if triggered. | Yes |
| Keeper manifest flow | The manifest page/code/conversion exchange. | **Explicit replacement:** URL parameters prefill registration: https://docs.github.com/en/apps/sharing-github-apps/registering-a-github-app-using-url-parameters | The owner uses the manual App form and records the wrong field. | Owner step 1 itself. | Yes |
| Gate required on `epic/*` | Gate as a required check on `epic/*`, rather than only a result there. | **Not replaced by documentation; deferred to the later import.** | Repair the imported Epic ruleset before active drills. | #396 import in S3. | Yes |
| Real Epic landing across sync | Approval of a real `epic/E` landing across a real `sync/E`. | **Not proven here:** a stand-in branch updated by a merged PR uses the same GitHub mechanism; #370's `sync/43` proves the sync PR itself. | A landing needs one more approval. | #396's drills in S3. | Yes |
| Required-approval durability | Whether an old approval still satisfies a REQUIRED approval after an update or base change. | **Not proven here.** The Gate design judges each recorded approval's state and `commit_id`, not `reviewDecision`. | A landing asks for a new approval. | #396's drills in S3. | Yes |
| A19 export and second import | Export through the page and a second import over an existing name. | **Explicit only for import/create, not export or same-name behavior:** https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/managing-rulesets-for-a-repository | Record duplicate/update behavior and use the manual fallback. | #396 import in S3. | Yes |
| Real keeper widening and groundwork environment | Real installation grants and groundwork's protected credential setup. | **Not replaced by documentation; moved to the start of S6.** | Stop before the landing approval and correct grants or environment fields. | Start of S6, before #426 approval. | Yes, before approval |

## Other lines to change

### #380: Other lines to change
- Outcome: `Stage 4A starts with a verified predecessor` -> `Stage 4A probes may start before #379; #382 owns the predecessor-close gate`.
- Verification AC1: `inspect the linked prior-stage close and log entry` -> `record the remaining freshness checks and defer the #379/#339 close gate to #382`.
- Verification AC3: `Follow the verbatim signal and trusted-judge fixtures in Context part 07` -> `use the drill issue/N signal and judge fixtures, classify signal/judge/Gate failures, and record fallback deletion behavior`. If the fallback signal is in use, record missing-signal-by-deletion as unproven and name #393 as the task that must prove it.
- Verification AC4: `On each disposable account, compare the installed App permission pages with the manifest` -> `in the organization drill only, compare the test keeper with the six named grants and use the owner's step 1a record if the API read fails`.
- Verification AC5: `Use a secret whose value is only a harmless probe marker` -> `cite GitHub's repository-secret statement and create no probe secret`.
- Re-check: `confirm the disposable organization and personal repositories and two test Apps still exist` -> `confirm only the drill and test keeper; personal installation remains in #419`.
- Depends: `depends on #379; unlocks #381` -> `has no #379 dependency; remove blocked-by #379 and unlock #381`.
- Background: `A12 the intended account kinds, and A17 the secret boundary` -> `A12 the organization drill, documented private-App facts, personal proof in #419, and A17 by documentation`.

### #381: Other lines to change
- Verification AC1: `Run the A7 procedure from Context part 07 twice` -> `run main update, own-diff push, then both retargets; record review state and commit_id plus timeline events`.
- Verification AC3: `export/import the named JSON twice` -> `import the hand-written file without a ruleset id once over an existing name; otherwise record A19 unanswered until #396`.
- Owner: `then use the PR's base/update controls prepared by the session` -> `only approve the three PRs; agents perform every update and retarget`.
- Re-check: `confirm the disposable main ruleset has a one-minute queue and approval settings match A7` -> `confirm the hand-written probe has wait 2, dismissal off and approval count 0`.
- Carried over: `use the Apps it creates. Reuse wimdotgg/groundwork-drill and wianvdm/gw-probe-personal` -> `use only the test keeper and wimdotgg/groundwork-drill`.

### #382: Other lines to change
- Depends and blocked-by: `depends on #381; unlocks #383 and #384` -> `depends on #379, #380 and #381; add blocked-by #379 and #380; unlocks #383 and #384`.
- Verification AC6 (new): read #379, #339, #380 and #381 states and require the predecessor-close and probe-outcome log entry before Gate implementation.

### #391: Other lines to change
- Scope: `Guide and record the owner's release-App permission widening and main-only keeper credential setup` -> `record the existing drill test-keeper grants and environment; real keeper setup moves to #426`.
- Verification AC3: `Ask the owner for the App permission read-back` -> `use the test-keeper API permission check, with the owner's step 1a check as fallback`.
- Verification AC4: `Record the environment's main deployment rule and failed off-main access from the disposable/probe evidence` -> `use the owner's reply block, a working judge and the drill off-main refusal; never print the key`.
- Re-check: `confirm the actual release App slug and current permissions` -> `confirm the test keeper slug and drill evidence; do not inspect or widen the real keeper here`.
- Owner: `open the existing release App's Settings -> Developer settings -> GitHub Apps -> Edit -> Permissions and events` -> `no new live App action; reuse the shortened sitting's test-keeper evidence and leave real widening to #426`.
- Background: `The keeper is the existing release App, not a third identity` -> `the drill uses the test keeper; the real keeper remains the existing release App and is widened in #426`.

### #392: Other lines to change
- Outcome: "the owner reseeds the drill repository from `epic/334`, enables and reads back shadow mode there" -> "agents refresh the drill repository from `epic/334` by PR and dispatch the shadow sweep there".
- Verification AC5: `confirm the drill main matches the selected epic/334 commit, read the owner-supplied drill variable/run evidence through wrapped read-only commands` -> `compare excluding judge.yml and signal, use the owner's reply for names, dispatch as agent, and distinguish real/stub Gate by output`.
- Unlocks: `unlocks #393 after merge and the owner shadow step` -> `unlocks #393 after merge and the agent-dispatched clean shadow run`.

### #419: Other lines to change
- Owner step 2: `Make the agent and keeper Apps public and install only them on this repository, using the recorded A12 route` -> `at the start of S5 make the real Apps public, install them, and use separate personal Apps if installation fails`.
- Route wording: `recorded A12 route` -> `GitHub's documented visibility/install route plus the live S5 result`.

### #426: Other lines to change
- AC7: `live rulesets and repository settings are unchanged` -> `live rulesets stay unchanged; the pre-approval main keeper environment is the sole repository-settings exception, with GATE_MODE and GATE_SWEEP_LANES absent`.
- Owner: `approve the current head only after reading the full owner view and dry-run outputs` -> `first widen and accept the real keeper, create/read back groundwork's main environment, then read the owner view and approve; leave both Gate controls absent`.
- Verification AC8 (new): the owner reads the App permission page, installation page and environment page aloud by name; compare every name and grant. Make no off-main run in groundwork.

### Outside the eight
- #395 AC1: `owner shadow read-back` -> `agent-recorded clean shadow run, owner reply-block environment evidence, and working judge evidence`.
- #401 Re-check and Carried over: `Confirm disposable repositories, test Apps, and keeper credentials still exist` and `reuse the Apps it creates and the fixtures wimdotgg/groundwork-drill and wianvdm/gw-probe-personal` -> `confirm the drill, real agent App and one test keeper; use no second test App or personal fixture`.
- #396 Verification AC1: `Link the owner exports and the #395 commit; compare the drill main with that commit before importing anything` -> `link the agent reseed PR and exports; prove it deletes only judge.yml, keeps signal, and blocks later merges until the owner's first-step import`.
