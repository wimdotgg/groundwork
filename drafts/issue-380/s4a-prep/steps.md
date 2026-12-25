# Shortened second owner sitting

All work is in public `wimdotgg/groundwork-drill`, owned by `wimdotgg` on GitHub Free. The final sitting is 13 minutes, plus a conditional 3-minute retry.

| Step | Verdict | Minutes before | Minutes after | Why | Enforcer |
|---|---|---:|---:|---|---|
| O380-1 test Apps | Shorten | 12 | 4 | One test keeper from a prefilled link, one key, drill-only install. Drop the test agent: the real agent App already works and no later step uses a test agent. No manifest server. | App creation, installation and keys are owner-only (`docs/spec.md:873`). |
| O380-2 environment and rules | Shorten | 12 | 7 | Environment takes 4; rules and fixture take 3. Gate results on `epic/*` are probed without making Gate required there; A1 already proved required checks there. The import carries the App ID, so no return visit. | Environments, Secrets and Variables exceed agent grants (`docs/spec.md:58,820`); rulesets need Administration (`:58,88`); the `.github/` fixture merge is code-owner protected and assigned to the owner. |
| O380-3 private Apps and personal install | Drop | 13 | 0 | Private-App and Advanced-page facts have explicit GitHub documentation. Personal install and environment proof move to S5. Off-main refusal is agent work. | Personal App installation and environment setup remain owner-only in S5. |
| O380-4 live repository secret | Drop | 4 | 0 | GitHub explicitly says repository secrets are readable by users with write access. No harmless live secret is needed. | Repository secret creation is outside agent grants (`docs/spec.md:58,820`). |
| O381-1 approvals | Shorten | 10 | 2 | The owner approves three prepared PRs once. Agents perform updates and retargets with `gh pr edit --base` and Git. | GitHub forbids PR authors approving their own PRs; the agent is the author. |
| O381-2 import | Drop | 7 | 0 | The same-name import in owner step 3 answers A19 and sets queue wait 2. | Ruleset writes need Administration (`docs/spec.md:58,88`). |
| O419-2 make Apps public | Move | 3 | 0 | Only #419, #428 and #430 need public Apps. S5 grows about 2 minutes. | App visibility is owner-only (`docs/spec.md:53,873`). |
| O391-1 widen real keeper | Move | 4 | 0 | Move before #426 landing approval, so wrong assumptions appear before the landing. S6 grows about 3 minutes. | App permission changes are owner-only (`docs/spec.md:873`). |
| O391-2 groundwork environment | Move | 6 | 0 | Create immediately before #426 approval. Keep live merge authority out of groundwork until needed. S6 grows about 3 minutes. | Environment, secret and variable writes exceed agent grants (`docs/spec.md:58,820`). |
| O392-1 shadow mode and disabled rules | Drop | 4 | 0 | `GATE_MODE=shadow` is typed in owner step 2. Approval count 0 and the stub judge let agents refresh the drill by PR and dispatch runs themselves. | The agent has Actions write for dispatch; no owner ruleset disable is needed. |
| **Total** |  | **75** | **13** | About 8 minutes move to S5/S6; about 54 disappear. | |

Final order: keeper creation/install 4; environment 4; old rules off, fixture merge and probe import 3; three approvals 2. Conditional policy retry and fallback merge 3.

## Why there is no owner script

Do not write `owner-setup.mjs`. After the cuts, a script could replace only the environment step and half of the rules step: about 5 minutes of clicks. App creation, App installation and ruleset import stay in the browser; the import itself is the A19 test.
The script would add about 8 minutes of reading for up to 200 lines, about 2 minutes of `gh` sign-in and sign-out as the owner, and an owner login on the agent machine while it runs. Clicking wins.

## Decision 12: zero required approvals in the probe

**Recommendation: yes.** Count 0 lets agents refresh the drill by PR without the owner. Cost: until #396 an agent could change a workflow on drill `main` and reach the test keeper key. That key works only on the drill, where the agent App can already write; the planned route with drill `main` rules switched off after S2 had the same exposure. The alternative, count 1, costs one owner phone approval for the #392 refresh and one for the #396 reseed.

## Early steps and selected schedule

Steps 1 and 2 are safe today: they touch only the drill, depend on no Stage 3 result, and no current drill workflow names environment `main`. Doing only them saves no total time; it splits the sitting into 8 minutes now and 5 later. Not recommended alone.

Selected route: put all 13 minutes directly after part B of the current sitting and remove S2. Part B is the #43 landing approval, queue and owner Epic close. Approve the landing, do steps 1 and 2 during its queue, then #380 writes `close the practice Epic now`; the owner closes #43 and #380 reads it closed before steps 3 and 4. This needs #380 fixtures ready before part B and #380 no longer waiting for #379. The probes use no Stage 3 result, so D-13 applies; #382 still waits for #379 and both probes. If preparation is late, use a separate 13-minute sitting.

Steps 3 and 4 must wait until drill Epic #43 has landed and closed. They replace the rules the drill needs. Before owner step 2, require the old `main` ruleset to be Active. While steps 1 and 2 are done and step 3 is not, those old rules guard the branch; never do step 2 when no `main` ruleset is Active. Between **Disabled** and **Create**, drill `main` has no rules for about a minute; acceptable only because the repository is disposable. Never pause there.
