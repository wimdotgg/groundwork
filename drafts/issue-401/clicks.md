# #401: every click, sorted

Kinds: **O** only the owner's login, **A** moved to the agent or a workflow, **N** not needed as a click. Paper for the coordinating session; not part of the PR.
A click is a press on a button, menu entry, link inside a page, list entry or field. Opening a link of the owner's page, typing, copy and paste are not counted, as before. A double click in the file window is one (the old page counted file and **Open** as two). Nobody has clicked through these pages for this count.

## Result

| | Before | After |
|---|---|---|
| Visit 1 (old steps 1, 2, 3, 4, 6) | 46 | 66, or 69 when repositories are picked one by one: A 9 or 12, B 29, C 19, D 9. New against the old page: 15 for the environment `release`, 15 for `main` in `groundwork` (ADR-118), 3 to open the environments again in C |
| Visit 2 (old steps 5, 8, 9) | 54, counted with the refused names that the old page left out | 43: 4 for two new names, 18 for four imports, 15 for five approvals, 6 for two deletions |
| Visit 3 (old part D) | 4 | 6, 3 of them `GROUNDWORK_READY`, also new |
| Old part C, a visit of its own | 4 | 0: its approval is in visit 2 |
| **Together** | **108, four visits** | **115, or 118 when repositories are picked, three visits**; without the 36 new clicks 79 or 82 |
| Taking everything back | about 33, without the approval | 46, with the approval and the new things: undo of 3.1 2, approval 3, two new names 4, two imports 10, two deletions 6, tag rules 6, C 2, B 6, A 7 |

What stays is 9 approvals (27 clicks), 4 imports (18, plus 10 to rename and delete the two old rulesets), the App with its key in `main` (24 to 27), the release setup for this task and #408 (18), the place in `groundwork` for #426 (15), and 3 for the split.

## Click by click

| Old step | Clicks | Kind | Now | Clicks |
|---|---|---|---|---|
| 1 Actions read, Checks write, save | 6 | O: only an owner or manager of the App changes it | A1 | 6 |
| 2 Configure, review, accept | 4 | O: the account that installed the App has to accept | A2 | 3: **Configure**, **Review request**, **Accept**. The App's row in the list is no click; the old page counted it |
| 2 add the drill, save | 4 | O when needed. Spec 2.1 and `docs/setup.md` say the App is installed on **All repositories**; then there is nothing to add | A2 | 0 or 3 |
| 3 environment, one branch rule | 7 | O: Administration write | B1 | 7 |
| 4 make the key | 1 | O | C1 | 1 |
| 4 store the key as a secret | 4 | O: AC6 and `AGENTS.md`, secret values are owner-only | C2 | 4 |
| 4 open the file, delete it for good | 2 | O | C1, C3 | 3: opening it was not counted before |
| 4 variable `KEEPER_APP_CLIENT_ID` | 3 | **A**: a line in three Gate files and three probe files of S | runbook, setup change S | 0 |
| 4 variable `GATE_MODE` | 3 | **A**: the mode stays in the drill's copy, as #396 left it | runbook, setup change S | 0 |
| new: environment `release` with one branch rule | | O: Administration write | B2 | 7 |
| new: the same key as `RELEASE_APP_KEY` | | O: secret value | C2 | 4 |
| new: variable `RELEASE_APP_CLIENT_ID` | | O: Environments write. Not a line in the file: it has to outlast the next refresh of the drill | B2 | 4 |
| new: environment `main` in `groundwork`, its key and variable (ADR-118) | | O: Administration and Environments write, secret value | B3, C2 | 15 |
| new: open each environment from the list in C, so that C stands alone | | O; falls away for whoever goes straight on with the pages still open | C2 | 3 |
| new: `GROUNDWORK_READY` | | O: Variables write | 3.1 | 3 |
| 5 two tag rules | 14 | O: Administration write | 2.1 | 8 |
| 6 three approvals | 12 | O; **N**: "Files changed", the link opens it | D | 9 |
| 8 two rules | 24 | O; **N**: the folder is opened once for all four files, not four times | 2.1, 2.3 | 20: rename 4, import 10, delete 6 |
| 9 four approvals | 16 | O; **N** as in 6 | 2.2 | 12 |
| C approval of the first release | 4 | O; **N** as in 6. The visit is gone | 2.2 | 3 |
| D approval of the second release | 4 | O; **N** as in 6 | 3 | 3 |

No click, but work of the owner that the agent now does: comparing permissions, environment, branch rule and rulesets after the fact. The owner still reads the bypass lists, on the import page.

## Moved to the agent, and by which permission

The agent App has Contents, Pull requests, Issues, Workflows and Actions write, Commit statuses and Metadata read (spec 2.2). It has no Administration, Secrets, Variables or Environments. Documentation: [permissions for GitHub Apps](https://docs.github.com/en/rest/authentication/permissions-required-for-github-apps), copy read 2026-12-26.

| Step | Permission | Limit that stays |
|---|---|---|
| Mode and client ID in the drill's own files | Contents write and Workflows write, through the PR of S | `.github/` is protected: the owner approves S, and sees both lines there |
| The first release PR before visit 2 | Agent: Actions write, `POST .../workflows/ID/dispatches`. The App itself writes the PR: Contents and Pull requests write, granted today | Merging it needs the owner's approval |
| F4, the `fix` behind the first release | Contents and Pull requests write; merge through the queue on Gate | Unprotected docs file, second-agent review |
| Read back the environment and its branch rule | Actions read: `GET .../environments`, `.../deployment-branch-policies` | Names and rules only |
| Read back the rulesets | Metadata read | `bypass_actors` is missing in the answer (spec V20), so the owner reads it |
| Read back the App's permissions | public `GET /apps/wimdotgg-release` | Shows the App, not the acceptance. The first Gate by the App proves that (0.3) |

## Proofs: none dropped

- **A8, A10, AC6:** every step keeps its expectation. Moved: the refused merge of a release PR without approval, from the first release PR to the second (10.7), because the first one now waits before the new rules are live. The refusal by Gate is read on both. F1 is no longer the `fix`; F4 is. F1 keeps its other uses.
- **A15, A18:** unchanged. A18 reads variables only as "unreadable"; that there are none in the drill changes nothing.
- **No longer shown in the drill:** that Gate reads its mode from a repository variable and the client ID from an environment variable. No criterion asks for it. `groundwork` does both for the first time at #426 and #389, whose first step is a run in `shadow`.
- **The 15 minutes** stay for X, Y and the second release PR. The first release PR has one push before its approval.

## Why `GROUNDWORK_READY` comes in visit 3

The plan holds without it: `probe-release.yml` is a workflow of its own, runs from the environment `main` and asks for no variable. S does not change `release-please.yml`. Set earlier, the variable would let every merge update the first release PR, which ends its approval test, and tag on its own. In visit 3 only the second release is left, so its publication also proves the real workflow. From then on every merged PR from this repository into `main` starts it: it opens or updates a release PR and publishes a merged one. `deploy` stays off (`DEPLOY_ENABLED` is not set).

**Open for #408:** the release lane drafted for #406 also reads `GATE_MODE` and `GATE_SWEEP_LANES` as repository variables. This plan sets neither, so #408 needs them from the owner, together about 6 clicks.

## Visit 1 in four parts

Yes, it can be split, with one key. What forces things together is only the key file, so everything that does not need it moved out of its part: the environments, branch rules and variables (B) come before the key exists, the approvals (D) can be done on the phone. After A the App can post checks and nobody asks it to. After B three environments are empty. After C the keys lie where no merged workflow uses them. After D alone the setup PR is approved and waits. The agent merges S only when all four are done. C cannot be cut again: the key would lie on the disk between the halves, or a second key would be needed.

**Wrong repository:** each step names the address; the agent compares both lists before the key is made; the three pages differ in what they show (one secret alone, or with one of two variables); the file is deleted only when all three fit; the owner sends the names. In `groundwork` the page keeps away from `admin` and `release`.

## Looked at and not taken

| Idea | Saves | Why not |
|---|---|---|
| `apply-settings` of the admin runner on the drill: one approval of the owner in place of the imports | about 15, or 21 | It is a sanctioned way (spec 12), but the runner is the code of `main`, which refuses the key `actions.eventPolicies` in the drill's settings after it has already changed other settings. It would also set repository options, team access and labels. #396 says the drill has no admin App; spec 2.1 says all repositories. The agent cannot read which is true |
| A job creates the environment by naming it | 1 | It comes without protection until the owner sets the rule |
| "Protected branches only" in place of the branch rule | 3 | GitHub's page speaks of branch protection rules, and the drill has rulesets. With none, every branch could get the key |
| One tag ruleset in place of two | 4 | The bypass belongs to the whole ruleset: the App could then move and delete release tags, and 10.5 would fail |
| Leave `epic-branches` with GitHub Actions as the source | 4 to 7 | The App posts `Gate (epic)`, so nothing would merge into `epic/*` |
| Change the source on the page in place of an import | some | GitHub's picker asks for `statuses:write`, which the App does not have |
| The old key of `groundwork` | 3 | Taking it back would then stop the releases of `groundwork` |
| F1 without the owner | 3 | It is the only approved PR written by the agent, without a workflow change, that the App updates and merges. If GitHub refuses F5, nothing else shows it |
| One Epic in place of two | 6 | AC2 asks for an armed and an unarmed Epic |

## Not proven

- The click counts and some button names (**Review request**, the place of **...**): read from GitHub's documentation, not clicked.
- Whether the App is installed on all repositories, and whether GitHub takes an import that names an App without `statuses:write` (0.4).
- What GitHub shows on the import form for an App that may always bypass (file 3). The words for `main` were read in the drill on 2026-12-27.
- S on the drill's final `main`. A rehearsal on 991156d passed on 2026-12-27; `claim-401.md` has the results.
- The times in the page are estimates.
