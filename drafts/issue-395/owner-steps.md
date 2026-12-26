# Owner steps after #395 (order of D-92)

#395 itself needs nothing from the owner. "You see" is what tells you the step worked.

## Live sitting, #389 (after #426 has landed): 10 steps, before 12

| # | Page | Value | You see |
|---|---|---|---|
| 1 | https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release/permissions, then https://github.com/organizations/wimdotgg/settings/installations -> `wimdotgg-release` -> Configure | Repository permissions, Checks: `Read and write`; save; accept the new permission | Checks "Read and write" on the installation page |
| 2 | https://github.com/wimdotgg/groundwork/settings/environments/new | Name `main`; no reviewers; "Selected branches and tags" with one rule, branch `main` | The environment `main` with one branch rule |
| 3 | The page of environment `main` | Secret `KEEPER_APP_KEY`: the whole `.pem` of `wimdotgg-release`. Variable `KEEPER_APP_CLIENT_ID`: its client ID | One secret and one variable with these names. Then delete the file |
| 4 | https://github.com/wimdotgg/groundwork/settings/variables/actions | New repository variable `GATE_MODE` = `shadow` | The variable in the list. The agent then shows you a clean sweep run |
| 5 | The same page | `GATE_MODE` = `active` | The new value. Merges still go by the old three checks |
| 6 | https://github.com/wimdotgg/groundwork/pull/333 | Comment exactly `@dependabot rebase` | Dependabot pushes; a check `Gate` from `wimdotgg-release` appears, refused as long as reviews are missing |
| 7 | The run link the agent gives you | Approve the one `apply-settings` run | A green run. The agent shows both rulesets with Gate alone and merges its PR on it |
| 8 | https://github.com/wimdotgg/groundwork/pull/333 | Review changes -> Approve | `Gate` turns green and the PR merges |
| 9 | https://github.com/wimdotgg/groundwork/settings/rules | Open each ruleset and read the bypass list to the agent | `main`: organization admins, for pull requests only; `epic-branches`: nobody |
| 10 | Environment `main` | `GATE_SWEEP_LANES`: one lane more after each clean run | The lanes in the list; the agent links one clean run per lane |

Gone since the old list: the export of the rulesets (the agent reads and records them) and your own read-back after the apply (the agent shows it).

### Way back, one step each, none needs a result of Gate
- After step 4, 5 or 6: delete `GATE_MODE` on the page of step 4. The rules were never changed.
- After step 7 or later: approve one `apply-settings` run with `{"requiredChecks":"old"}`; the agent sends the link. You see `Check`, `PR metadata` and `pr-size` required again; these jobs never stopped running. Then the agent asks you to empty `GATE_SWEEP_LANES`, if step 10 has begun, and to delete `GATE_MODE`.
- If that run itself fails: on the page of step 9, in both rulesets, set the required checks by hand to those three from GitHub Actions.

## Drill, #396, in `wimdotgg/groundwork-drill` only: the same order

| # | Page | Value | You see |
|---|---|---|---|
| 1 | The refresh PR of the agent | Approve | It merges on the old three checks |
| 2 | The PR that changes only the mode to `active` | Approve | It merges on the old three checks; the agent shows `Gate (epic)` passing and a `Gate` verdict |
| 3 | https://github.com/wimdotgg/groundwork-drill/settings/rules | `main` and `epic-branches`: menu "..." -> Export ruleset | Two files; keep them |
| 4 | The same page | New ruleset -> Import a ruleset: `main.json` and `epic-branches.json` of the drill's own `main`. If a name now stands twice, delete the older one and tell the agent (A19) | `main` requires `Gate`, `epic-branches` requires `Gate (epic)`, both from GitHub Actions |
| 5 | The same page | Way back, once: import the exported `epic-branches`, look, then import the new file again | First the old three checks, then `Gate (epic)` |

The reviews and approvals of the single drills in #396 come on top; its criteria name them.
