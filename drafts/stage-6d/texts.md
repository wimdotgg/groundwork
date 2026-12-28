> Since 2026-12-28 #437 is not planned: it moved into #436 with all its criteria (D-163). Where a file here says #437, read "the commits of #436 after the first".

# Texts that become wrong, by task

Found with `node tools/texts.mjs CHECKOUT 260` on `epic/334` db512a5 with the drafts, #408 included. It is a keyword search: read each line before you change it. The column of #440 takes every use of the word "accepted", so a few lines there mean something else. A line stands under the first task that makes it wrong. "History" (spec 19 to 21, `docs/runs/`) stays as it is.

| File | #397 | #434 | #436 | #437 | #440 |
|---|---|---|---|---|---|
| `docs/setup.md` | 10 | 13 | 17 | 12 | 0 |
| `docs/adopt.md` | 0 | 2 | 17 | 0 | 3 |
| `docs/spec.md` | 55 | 80 | 77 | 11 | 29 |
| `README.md` | 0 | 2 | 2 | 0 | 0 |
| `AGENTS.md` | 9 | 3 | 0 | 0 | 3 |
| `docs/workflow.md` | 3 | 1 | 0 | 2 | 0 |
| `docs/plans/README.md` | 1 | 0 | 0 | 0 | 1 |
| skills | 3 | 0 | 0 | 0 | 4 |

Who corrects what:

- **#397 itself: its column.** `AGENTS.md` is not in its Touches today, but nine lines there tell every session to wait for `Check` and `PR metadata`, and #438 comes four tasks later.
- **#438: the columns of #434, #436 and #437.** Between #434 and #438 the guides name commands that are gone. That is only on `epic/334`, and nobody may run an admin apply after the gate of #397, so it does no harm.
- **#440 itself: its column.** #438 AC5 keeps those lines on purpose.

Whole parts for #438, better written new than line by line:

| Part | Lines now | What replaces it |
|---|---|---|
| `setup.md` Part 1 (`org-create` to `release-merge`) | 222 | Two Apps, the keeper environment, issue types and settings by hand, the import of the rulesets |
| `setup.md` Part 2 and "Gate in a project" | 28 | Look, install, On |
| `adopt.md` from "The older way" | 127 | nothing |
| Spec 12 | 74 | A few lines: settings by PR, the drift report, the owner by hand |
| Spec 14.1 to 14.4 | 115 | A pointer to `setup.md`; 14.5 stays |
| Spec 13 and 13.1, rows of the admin modules | about 50 | nothing |

Sentences no guide has yet, and that #438 has to add:

1. The owner sets the variables `GROUNDWORK_READY` (and `DEPLOY_ENABLED` for a project that deploys) after On. Without the first, no release PR ever opens.
2. The owner adds the issue types Epic, Chore and Spike to an organization; Look names the page.
3. Repository, security and Actions settings, and the environments `release` and `production`, are set by hand; the drift report names each difference and its page.

# The lines

## README.md, #434: 2 lines
- 21 (Get started): 1. Once per organization: clone this repository (`git clone https://github.com/wimdotgg/groundwork.git`), open Claude Code in the clone and say `set up groundwork`. The `groundwork-setup` skill asks one consent question, then walks you through the org, three G
- 27 (Get started) [also #436]: node scripts/agent/token.mjs exec -- node scripts/admin/request.mjs bootstrap --repo <name> --args '{"description":"..."}'

## README.md, #436: 2 lines
- 22 (Get started): 2. For each project: an agent requests a bootstrap, you approve the run in the browser, then you accept the "Project setup" epic.
- 30 (Get started): Part 2 of `docs/setup.md` has the full per-project path, including pass 2 and updating a project with `node scripts/agent/token.mjs exec -- node scripts/kit-update.mjs <vX.Y.Z>`.

## AGENTS.md, #397: 9 lines
- 17 (Identity and pacing (2.2)): - Edit guard (Claude Code only, #357): `scripts/agent/edit-guard.mjs` refuses `Edit`, `Write` and `MultiEdit` of tracked files and creation of new files that Git does not ignore unless the checkout that holds it is on `issue/N`, `epic/N`, `plan/N` or `sync/N`;
- 41 (Never): | Stack PRs | `.claude/settings.json` denies `gh stack`. `PR metadata` fails a standalone or hotfix PR whose base is not `main` and validates the Epic branch pairs in spec 7.1; other stacking stays text only. |
- 42 (Never): | Delete or skip tests, lower thresholds or add suppressions without `integrity-exception` | `test-integrity` job in `.github/workflows/ci.yml` runs `scripts/ci/test-integrity.mjs`; the required `Check` job needs it. Patterns and globs: `testIntegrity` in `.gi
- 46 (Never): | Apply labels reserved for the owner | `protected-labels` workflow runs `scripts/ci/protected-labels.mjs`, which strips a label applied by anyone but its actor in `labelActors` (`.github/groundwork/config.json`). `validLabels` in `scripts/lib/trust.mjs` makes
- 91 (Issue model (4)): - Definition of Done: every AC mapped to evidence in the PR; `Check` green, tests added, failing test first for bugs; docs updated where behavior changed; no changes outside scope; every review finding fixed or answered; `## State` complete and handover commen
- 105 (Labels (5)) [also #440]: - Owner only: `accepted`, `priority:*`, `size-exception`, `no-issue`, `integrity-exception`. Never apply them; `protected-labels` strips them and the gates ignore them.
- 153 (Context preservation (6.5)): - `## State` fields: Done, In progress, Next, Proven, Unproven, Rejected, Gotchas, Open. Header carries checkpoint number, time, model/harness, session. Exact format in 6.5; no `<...>` placeholders left (`PR metadata` fails on them).
- 207 (Epic branches (7.1)) [also #440]: - Approved plan: the newest merged `plan/E` PR has the owner's approval on its final head, `docs/plans/E.md` on `epic/E` is that version, and no open `plan/E` PR changes more than the order. `accepted` counts for readiness only on an Epic in `legacyEpics` (#33
- 214 (Gate (7.2)): - Being built (#340) and inert unless `GATE_MODE` is `shadow` or `active`; `Check`, `PR metadata` and `pr-size` still decide. Contract: [spec 7.2](docs/spec.md#72-gate).

## AGENTS.md, #434: 3 lines
- 23 (Never) [also #436]: - Change secrets, rulesets, environments or repo settings through the API. Settings as code: PR to `.github/groundwork/`, then `scripts/admin/request.mjs apply-settings` (12). Secret values are owner-only.
- 32 (Never): - Run the owner wizard (`scripts/owner/`) or act under the owner login (spec 14.3).
- 49 (Never): | Run the owner wizard or act under the owner login | `.claude/settings.json` denies `node` runs of `scripts/owner/setup.mjs`, bare `gh`, `gh.exe` and `git push`, and sets `GH_CONFIG_DIR` to `.claude/gh-agent`. `scripts/agent/token.mjs exec` supplies the bot t

## AGENTS.md, #440: 3 lines
- 60 (Roles (6.1)): - Planner: turns a goal into an epic with sub-issues, dependencies and a plan comment; runs `plan-lint`. Creates `epic/E`, the `plan/E` PR and the draft landing PR. Never implements, never applies `accepted`.
- 90 (Issue model (4)): - Definition of Ready (checked before claim): nearest Epic open with an approved plan (7.1), or with a valid `accepted` when it is in `legacyEpics` (#334); hotfix lane, or parentless standalone task; required sections present, `needs-format` absent, parent and
- 138 (Leases and takeover (6.4)): - `next` offers a takeover only while the task passes every status check except `claimed`. Format is not re-checked; size is re-checked only for standalone tasks. A direct `claim N` on a takeover candidate does not re-check it (accepted gap).

## docs/setup.md, #397: 10 lines
- 192 (`apply-settings` · app) [also #436]: This run creates the `protected-labels-events` Actions policy on the control repository; bootstrap or a targeted `apply-settings` creates it on each generated public repository. It is `active`, targets only `.github/workflows/protected-labels.yml`, allows `iss
- 200 (`apply-settings` · app): Both files require Gate alone: `Gate` on `main`, `Gate (epic)` on `epic/*`, from the App with ID 5796650. Nothing can merge under these rules while Gate does not post in `active` mode, the first release PR included. So a run writes them only after Gate has pas
- 205 (`apply-settings` · app) [also #436]: 2. `apply-settings`. Both rulesets keep the old checks, and the output says so. `check` lists `main.secrets.KEEPER_APP_KEY` and `main.variables.KEEPER_APP_CLIENT_ID` as `deferred`: item 4 sets them.
- 212 (`apply-settings` · app) [also #436]: A project keeps the old checks until Gate has passed a PR there, on every route: `bootstrap`, `bootstrap-pass2`, `apply-settings` and `kit-update`.
- 214 (`apply-settings` · app): On `groundwork`, where the old checks are live, the switch has one order:
- 217 (`apply-settings` · app) [also #436]: 2. #426: the files land on `main`. The live rules stay as they are; a run of `apply-settings` or `check` before step 3 keeps the old checks and says so.
- 218 (`apply-settings` · app) [also #436]: 3. #389: the owner does "Gate sweep: owner only" below and one sweep in `shadow` runs clean. Then `GATE_MODE` becomes `active` while the old checks still decide; the PR of #389 gets a passing `Gate (epic)` and a PR to `main` a posted `Gate` verdict. Only then 
- 219 (`apply-settings` · app): 4. #397: the old jobs `Check`, `PR metadata` and `pr-size` are removed.
- 267 (Part 2: each project) [also #434, #436]: 1. Agent runs `node scripts/agent/token.mjs exec -- node scripts/admin/request.mjs bootstrap --repo <name> --args '{"description":"..."}'`. On Windows, run this command in Git Bash. You open the run URL, read the plan, approve. Pass 1 creates the repo, creates
- 288 (Gate in a project): 5. You: set `GATE_MODE` to `active`. The old checks still decide. Wait until the check `Gate` of one PR shows `passed`.

## docs/setup.md, #434: 13 lines
- 5 (Setup): **Start.** Open Claude Code in your clone and say: `set up groundwork`. The `groundwork-setup` skill asks one consent question, (A) every step in the browser or (B) a wizard you run in your own terminal, then walks you through the steps below and resumes where
- 13 (Part 1: once per organization) [also #437]: Each step has an ID and a class. **browser**: you, on a GitHub page; the skill or wizard only opens it. **wizard**: the owner wizard under answer B; under answer A you do it by hand as written. **app**: the agent requests an `admin` run and you approve it in t
- 32 (`org-create` · browser): - Page: https://github.com/account/organizations/new?plan=free (the page the wizard opens; https://github.com/organizations/plan with Free leads there).
- 113 (PowerShell): No `--push` on `gh repo create`: the wizard pushes with its own hook-free Git after checking the push URL, and by hand you run the same four commands. `gh repo set-default` matters because the clone keeps `upstream`: without it `gh` and every agent script reso
- 115 (PowerShell): - Verify: https://github.com/<org>/groundwork shows your commit on `main`, and `main` contains `.github/workflows/admin-run.yml`. Nothing after this works without it.
- 121 (`app-agent` · browser): - Page: https://github.com/organizations/<org>/settings/apps/new (the wizard opens it and lists these values).
- 184 (`issue-types` · app) [also #437]: The agent runs `node scripts/agent/token.mjs exec -- node scripts/admin/request.mjs create-issue-types` and prints the run URL. You open it, read the `plan` job summary (operation, target, args, token permissions) and approve the pending `admin` deployment. Ev
- 265 (Part 2: each project) [also #436, #437]: Pass 1, the probe and pass 2 run through `request.mjs`; every `admin` run waits for your approval in the browser. The path is spec 14.2. For a repository that already has work in it, see "Existing repositories" below; only the older conversion at the end of [a
- 268 (Part 2: each project): 2. Agent runs `node scripts/agent/token.mjs exec -- node scripts/admin/request.mjs probe --repo <name>`. No approval. The push to `main` must be rejected (`"protected": true`, status 409 or 422).
- 270 (Part 2: each project) [also #436]: 4. Agent runs `node scripts/agent/token.mjs exec -- node scripts/admin/request.mjs bootstrap-pass2 --repo <name>`. You approve once. It refuses while `scripts/verify` is still the stub, missing or unreadable. It enables CodeQL default setup, waits for the firs
- 272 (Part 2: each project) [also #436]: Available now for existing repos: `apply-settings --repo <name> [--ref <sha>]` (after a settings PR merges; you also approve the PR as CODEOWNER), `check --repo <name>` (read-only drift check), `script --repo <name> --script <admin-ops file> [--ref <sha>] [--a
- 319 (Security notes) [also #437]: - `admin` needs your approval on every run and always executes `admin-run.yml` from `main`; code under `.github/`, `scripts/groundwork/`, `scripts/lib/`, `scripts/owner/` and `admin-ops/` reaches `main` only with your CODEOWNERS approval.
- 320 (Security notes): - Owner-only tier 3 tasks: creating Apps, billing, org ownership, deletions, key rotation, always in the browser. Secret values too, except that during setup the wizard may enter them under answer B.

## docs/setup.md, #436: 17 lines
- 47 (`org-base-permission` · wizard): - Field: Base permissions. Value: Read. Field: Repository creation, Public and Private. Value: both unchecked (bootstrap creates repositories).
- 64 (`org-actions` · wizard): - Verify: after a reload all three show those values. `apply-settings` also sets them per repository.
- 127 (`app-agent` · browser): Slug recovery: if GitHub gives any App a slug other than the one `repo-copy` wrote (name taken, or slugified differently), correct `apps.*` and `accounts.agent` in `.github/groundwork/config.json`, commit that file by path and push to `main` before `apply-sett
- 188 (`apply-settings` · app): ### `apply-settings` · app
- 190 (`apply-settings` · app): The agent requests `apply-settings --repo groundwork --ref <main sha>`; you approve. The run creates the `release` environment with its key, applies labels and rulesets, sets `GROUNDWORK_READY` and ends with `check`. A failed `check` row fails the run: fix the
- 194 (`apply-settings` · app): Import `.github/groundwork/rulesets/epic-branches.json` yourself or let `apply-settings` create it. On https://github.com/<org>/groundwork/settings/rules, open `epic-branches` and read: required check `Gate (epic)` from `<release-app>`; branches must be up to 
- 196 (`apply-settings` · app): Both shipped ruleset files declare `require_extra_approval_for_unattributed_changes`. An `extra` row ending in that parameter means a project's own or older ruleset file does not declare it. `check`, and the checks ending `apply-settings`, `bootstrap` and `boo
- 198 (`apply-settings` · app): **WARNING:** Until #426 lands, `apply-settings` run from `main` deletes the live `epic-branches` ruleset on `groundwork`, because `main` does not declare it.
- 210 (`apply-settings` · app): 7. `apply-settings` once more, at the new `main` SHA. Both rulesets now require Gate.
- 231 (`release-merge` · browser): - Verify: https://github.com/<org>/groundwork/tags lists `v0.1.0`. Setup and consent end here; bootstrap refuses to run without a release tag. Next: item 4 of the order under `apply-settings`.
- 239 (Gate sweep: owner only): 2. Environment, before step 4. `apply-settings` creates it; if it is missing: https://github.com/<org>/groundwork/settings/environments/new
- 269 (Part 2: each project) [also #440]: 3. You apply the `accepted` label to the "Project setup" epic. Agents then choose the stack, fill `scripts/verify`, add Dependabot ecosystems, define hotspots and write the README. If the project deploys, they move the stubs in `scripts/stubs/deploy/` to `scri
- 285 (Gate in a project): 2. You: approve that PR. After the merge the agent requests `apply-settings --repo <name>`; approve the run. It creates the environment, so do not skip it: GitHub would create it without protection.
- 289 (Gate in a project): 6. Agent: a PR that takes `.github/groundwork/rulesets/main.json` from the control repository and adds `.github/groundwork/gate-cutover.json` with `{ "schemaVersion": 1, "issue": <number of the Chore> }`. You approve it, then `apply-settings --repo <name>` onc
- 292 (Existing repositories): A repository that already has work in it goes through Look, install and On: [adopt.md](adopt.md), contract in spec 14.5. Part 1 comes first. The numbered steps of Part 2 do not apply to it, kit updates do, and `apply-settings` must never run on it: it deletes 
- 314 (Notes): - CODEOWNERS for a cloned owner is unconfirmed. GitHub documents that code owners need write access; an owner listed without it may leave protected paths without a required reviewer. `repo-copy` writes `@<owner>`, bootstrap writes it into each project, and the
- 322 (Security notes) [also #437]: Rotate a key in the App settings: generate a new one, store it where the old one lives, delete the old one. The agent key lives on the agent machine (`agent-key-store`). The admin key is `ADMIN_APP_KEY` in the `admin` environment. The release key is `RELEASE_A

## docs/setup.md, #437: 12 lines
- 9 (Setup): Placeholders: `<org>` your organization, `<owner>` your login (lower-case), `<app>` the agent App slug, `<admin-app>` and `<release-app>` the admin and release App slugs. `repo-copy` writes all of them to `.github/groundwork/config.json`, so pick the App slugs
- 85 (`repo-copy` · wizard) [also #440]: Edit `.github/groundwork/config.json`: `org` `<org>`, `accounts.owner` `<owner>`, `accounts.agent` `<app>[bot]`, `apps.agent` `<app>`, `apps.admin` `<admin-app>`, `apps.release` `<release-app>`. Delete `legacyEpics` and `checks`, groundwork's own settings. In 
- 122 (`app-agent` · browser): - Fields and values common to all three Apps: GitHub App name, the slug you chose (check the slug in the App's URL afterwards); Homepage URL `https://github.com/<org>`; Webhook "Active" unchecked; "Where can this GitHub App be installed?" "Only on this account
- 149 (`app-admin` · browser): - Page: https://github.com/organizations/<org>/settings/apps/new, the common fields of `app-agent`, name `<admin-app>`.
- 152 (`app-admin` · browser): - Verify: the installations page lists `<admin-app>` with "All repositories", and the App page URL ends in `/apps/<admin-app>`, the `apps.admin` value in `config.json`.
- 166 (`admin-environment` · wizard): - Field: Name. Value: `admin`, then "Configure environment".
- 170 (`admin-environment` · wizard): - Verify: https://github.com/<org>/groundwork/settings/environments lists `admin`; its page shows one reviewer, one branch rule and no bypass.
- 174 (`admin-secrets` · wizard): Answer A, on the `admin` environment page (https://github.com/<org>/groundwork/settings/environments, then `admin`):
- 176 (`admin-secrets` · wizard): - Environment secret `ADMIN_APP_KEY`: the full `<admin-app>` `.pem`, BEGIN and END lines included.
- 178 (`admin-secrets` · wizard): - Environment variable `ADMIN_APP_CLIENT_ID`: the `<admin-app>` client ID.
- 180 (`admin-secrets` · wizard): - Verify: the page lists two secrets and two variables with those names. Then delete the `<admin-app>` `.pem` from disk; the `<release-app>` one goes after "Gate sweep: owner only" has stored it too.
- 225 (`release-dispatch` · app): The agent runs `node scripts/agent/token.mjs exec -- gh workflow run release-please.yml --repo <org>/groundwork --ref main` once (any merged PR also triggers it). No `admin` run and no approval: the `release` environment has no reviewer. `<release-app>[bot]` o

## docs/adopt.md, #434: 2 lines
- 103 (1. The opt-in command) [also #436]: - **Agent:** runs `node scripts/agent/token.mjs exec -- node scripts/admin/request.mjs bootstrap --repo <repo> --args '{"description":"...","adopt":true}'`, with `"replaceRulesets":[...]` added once the plan lists repository rulesets (section 5). `adopt` takes
- 157 (5. Rulesets replace branch protection): - **Verify:** the preflight row reads `ok protected main: not set`; when the live rulesets changed after `plan`, apply refuses before its first write, naming the difference (reason and advice first, then `named but absent: ...` and `not named: ...`); a finishe

## docs/adopt.md, #436: 17 lines
- 5 (Adopting an existing repository): **On is not available yet** (#416, #604, #605, #399). Until then the repository stays unadopted: the installed files are there, but no rule enforces them. The older in-place conversion, which replaces rulesets and labels, is described [at the end](#the-older-w
- 90 (The older way: bootstrap with `adopt`): ## The older way: bootstrap with `adopt`
- 92 (The older way: bootstrap with `adopt`): Bootstrap can turn a repository that already holds code and history into a groundwork project in place, instead of creating a new one (owner decision Q4 C in the onboarding epic). It never does so by default: you opt in per run. The contract is spec 14.4; the 
- 100 (1. The opt-in command): - **Owner:** move `<repo>` into `<org>` if it lives elsewhere: https://github.com/<owner>/<repo>/settings, "Transfer ownership". Bootstrap only looks in `<org>`, and a repository outside it fails as `absent or private`, which does not say why.
- 101 (1. The opt-in command): - **Owner:** make `<repo>` public if it is private. Groundwork runs on public repositories only (spec D1: rulesets, environment reviewers, CodeQL and secret scanning are free there), and bootstrap reads the target with tokens that see public data only, so a pr
- 113 (1. The opt-in command): | fresh (`auto_init` only) | resumes bootstrap | refused: `adopt: <org>/<repo> is fresh, nothing to adopt` |
- 114 (1. The opt-in command): | groundwork project | resumes bootstrap | resumes bootstrap; `plan` says `the target is a groundwork project` |
- 139 (4. Kit merge into the existing tree): The kit tree is the one a new project gets (spec 14.2 step 5): the release tag's tree without the control-repo paths, owners and placeholders filled, plus `kit-version.txt`, `version.txt` (`0.0.0`), an empty `CHANGELOG.md`, `.release-please-manifest.json` (`{}
- 146 (4. Kit merge into the existing tree): - **Owner:** rewrite every owner in the project's CODEOWNERS lines to `@<owner>`, or drop those lines. The closing `check` has a `codeowners` row that fails while any line names another owner, a team or an email, and a failed row fails the bootstrap run (spec 
- 148 (4. Kit merge into the existing tree): - **Verify:** `ok collisions: none`. After apply, https://github.com/<org>/<repo>/commits/main shows the bootstrap commit with the preflight head as its parent, and the project's files unchanged.
- 152 (5. Rulesets replace branch protection): Pass 1 applies the kit rulesets (`main`, `issue/*` branches, `v*` tag creation and immutability) last. Anything that already protects `main` would fight them, and removing it is a destructive admin action, so it stays yours. The sync also deletes every reposit
- 164 (6. Label sync deletes the project's labels): - **Owner:** read the export before you approve and keep a copy outside the clone. A label that must survive goes into `.github/groundwork/labels.json` by PR after adoption; `apply-settings` recreates it, and the export says which issues and PRs to label again
- 194 (9. Existing tags and secrets): **Secrets.** Bootstrap holds no Secrets grant, so `plan` neither reads nor moves them. Groundwork keeps secrets in environments restricted to `main` (`release`) or `v*` tags (`production`); repository secrets reach any workflow on any branch. Pass 1 creates `r
- 196 (9. Existing tags and secrets): - **Owner:** in the browser, https://github.com/<org>/<repo>/settings/secrets/actions, note the repository secrets. After pass 2 prints the deploy secret names, enter each in the `production` environment and delete the repository-level copy. Retire or merge th
- 197 (9. Existing tags and secrets): - **Agent:** lists the production secret names in `settings.json` (setup task 04), so pass 2 prints them.
- 198 (9. Existing tags and secrets): - **Verify:** the repository secrets page is empty; `check --repo <repo>` passes after pass 2.
- 214 (10. Apply order and recovery): If `main` moved after step 1, apply refuses with `<org>/<repo> main moved from <old> to <new> after the adopt preflight; no commit was made, rerun bootstrap`, or, when it moves between the commit and the ref update, `<org>/<repo> main moved during the commit; 

## docs/adopt.md, #440: 3 lines
- 179 (8. Existing issues fail `issue-format`): Groundwork issues need the headings of `.github/groundwork/templates/`. `issue-format` runs on issue events (opened, edited, reopened, typed, untyped), so an old issue gets `needs-format` the next time it is touched. Either way `next` never offers it: it has n
- 190 (9. Existing tags and secrets): - **Owner:** with tags, accept the "Project setup" epic (the Chore needs an accepted epic to be ready), then approve a Chore PR that sets `.release-please-manifest.json` to `{".": "X.Y.Z"}` and `version.txt` to `X.Y.Z` (both are code-owner paths). Approve no r
- 191 (9. Existing tags and secrets): - **Agent:** claims that Chore as soon as the epic is accepted.

## docs/workflow.md, #397: 3 lines
- 50 (The worker scripts): `pr-size` treats Epic pair branches differently once `PR metadata` accepts their contract:
- 85 (Your touchpoints) [also #440]: - Approve Epic plans: read the open `plan/E` PR and approve it once it reads right. Its merge authorizes the children; standalone tasks need no plan. Until #389, also apply the `accepted` label to the Epic, because `PR metadata` still asks for it.
- 97 (Your touchpoints): Gate, one check that will replace `Check`, `PR metadata` and `pr-size`, has its code and workflows in the repository and is off by default. It judges only when the repository variable `GATE_MODE` is `shadow` or `active`; in `shadow` it reports and can neither 

## docs/workflow.md, #434: 1 lines
- 111 (Admin tiers) [also #436, #437]: | 2 | One-off ops: `bootstrap`, `bootstrap-pass2`, issue types, `selftest`, `script`, cleanup | Read the run summary, approve the `admin` run. The run name carries op, target and args; `check` runs at the end of each bootstrap |

## docs/workflow.md, #437: 2 lines
- 103 (Your inbox): `node scripts/agent/token.mjs exec -- node scripts/human/inbox.mjs` lists only what waits for you: Epics whose plan needs a step, `needs-decision` issues, PRs on protected paths awaiting your approval, the release PR, pending `production` and `admin` approvals
- 110 (Admin tiers): | 1 | Settings as code (`settings.json`, `labels.json`, `rulesets/*.json`) | Approve the PR, then the `admin` run |

## docs/spec.md, #397 history: 14 lines

## docs/spec.md, #397: 55 lines
- 133 (3. Repository layout): ci.yml                        caller: verify, security, test-integrity, scripts, settings-plan; aggregate `Check`
- 134 (3. Repository layout): pr-metadata.yml               `PR metadata` and `pr-size` (local jobs, not reusable)
- 136 (3. Repository layout): protected-labels.yml
- 156 (3. Repository layout): ci/     pr-metadata.mjs pr-size.mjs issue-format.mjs test-integrity.mjs check-results.mjs
- 157 (3. Repository layout): protected-labels.mjs settings-plan.mjs failure-alert.mjs deploy-record.mjs
- 301 (4.5 Checklists): Standalone tasks still require `size:L` splitting, one issue per PR, second-agent review, and the required `Check`, `PR metadata` and `pr-size` checks.
- 303 (4.5 Checklists): **Definition of Done** (checked by `PR metadata` and the reviewer)
- 305 (4.5 Checklists): - `Check` green; tests added; failing test first for bugs
- 326 (4.6 Hotfix lane) [also #440]: A Bug with `priority:p0` applied by you skips epic acceptance: no parent required, `next` ranks it first, `PR metadata` accepts it without an accepted epic. After merge you merge the release PR for a patch release.
- 339 (5. Labels): | `no-issue` | you only | PR needs no issue; honored only when applied after the head's arrival in the PR (8.3), so re-applied after each push |
- 350 (5. Labels) [also #440]: The required actor per protected label lives in `config.json` `labelActors` (13.1): `accepted`, `priority:*`, `size-exception`, `no-issue`, `integrity-exception` map to you; `dependencies` to `dependabot[bot]`; `automated` to the release App's bot. `protected-
- 352 (5. Labels): That removal is hygiene, not the gate: a removal by `GITHUB_TOKEN` fires no `unlabeled` run (D6). Every consumer of a protected label (`issue-model`, `PR metadata`, `pr-size`, `test-integrity`) therefore treats the label as valid only when the latest `labeled`
- 354 (5. Labels): `no-issue` is honored only by the stateless freshness rule in `PR metadata` (8.3): the label's latest `labeled` event must be later than the head's arrival in this PR (the newest arrival on the PR branch, which must be the head SHA, or a later force push, reop
- 451 (6.7 Trust boundary (D16)) [also #440]: - Outside contributors' PRs cannot satisfy `PR metadata` (no accepted issue) and their workflow runs require your approval.
- 545 (7.1 Epic branches) [also #440]: | `sync/E` to `epic/E` | `PR metadata` recomputes the merge: only `main` changes and conflict resolutions, each listed as `- \`path\`` under `## Conflicts`, capped at 400 lines and 20 files; needs E's own `accepted`; no closing keyword. Known gap: it compares 
- 554 (7.1 Epic branches): 6. **Closing:** `Closes #N` stays in the body because `PR metadata` needs it, but GitHub ignores it off the default branch. Right after the merge, the session runs `release --merged`. It closes the task as completed and posts the handover. No separate `gh issu
- 560 (7.1 Epic branches): 12. **Pair integrity:** `test-integrity` has no Epic pair handling. A sync that carries a test deletion already approved on `main`, or a landing that contains an excepted child, fails it and needs a fresh owner `integrity-exception` on that PR. Applying the la
- 582 (7.2 Gate): Gate is one check that judges a PR against this contract. It is being built beside today's checks (#340). The ruleset files require it alone (#395); the live rulesets still require the three old checks until the owner's apply in #389.
- 584 (7.2 Gate): **Rollout.** Gate is inert unless `GATE_MODE` is `shadow` or `active`, and only a later task sets it. Unset is off. `GATE_MODE` is a repository variable. Any other value fails before a secret is read or a check is posted, and names the allowed values, `shadow`
- 598 (7.2 Gate): **Project checks.** `checks.required` names the project's own check runs, at least one of them its real test command. Each needs a passing ordinary PR run for the current head, and no run is a failure. Of the runs of one workflow the highest `run_number` count
- 614 (7.2 Gate) [also #440]: **Owner approval.** Protected paths (the fixed ones, CODEOWNERS and `protected`), adopted outside code, major dependency updates and each exception need the owner, as do plan approvals (above), landings (7.1) and release PRs (9.4). Size and integrity limits st
- 616 (7.2 Gate): **Bot PRs.** A commit counts as Dependabot's own only when GitHub links its author to `dependabot[bot]`, reports its signature as verified, and the repository activity of the PR branch names `dependabot[bot]` as the actor who pushed it. An e-mail address or a 
- 646 (8. CI): Only `protected-labels` uses `pull_request_target` (it must write labels on fork and Dependabot PRs, whose `pull_request` token is read-only). Every other PR job is read-only and uses `pull_request`.
- 656 (8.1 Required checks): | `Check` | `ci.yml` | full | full (no path filters) |
- 657 (8.1 Required checks): | `PR metadata` | `pr-metadata.yml` | full | pass-through job (already validated on the PR) |
- 658 (8.1 Required checks): | `pr-size` | `pr-metadata.yml` | full | pass-through |
- 677 (8.2 `ci.yml`): | `Check` | `scripts/ci/check-results.mjs` | `needs: [verify, security, test-integrity, scripts, settings-plan]`, `if: always()`. Reads `toJSON(needs)` from `env`. Fails if any needed job has a result other than `success`. Stays in the caller so the required n
- 681 (8.2 `ci.yml`): `test-integrity`, `settings-plan` and `Check` check out their validator scripts, `scripts/lib/` and `.github/groundwork/config.json` from the **base** commit (`github.event.pull_request.base.sha`), like `PR metadata` and `pr-size` (8.3), so a PR cannot change 
- 682 (8.2 `ci.yml`): `PR metadata` reads the voiding events for head arrival (`head_ref_force_pushed`, `reopened`, `base_ref_changed`, `automatic_base_change_succeeded`) from both the timeline and the issue events endpoint, because GitHub documents `base_ref_changed` and `automati
- 686 (8.3 `pr-metadata.yml`): ### 8.3 `pr-metadata.yml`
- 689 (8.3 `pr-metadata.yml`): Both jobs run local steps (no reusable workflow) so the check names are exactly `PR metadata` and `pr-size`. Concurrency per PR number, cancel in progress.
- 692 (8.3 `pr-metadata.yml`): `PR metadata` fails unless:
- 701 (8.3 `pr-metadata.yml`): - Exemptions from all of the above: a valid `dependencies` with author `dependabot[bot]`, only commits that count as its own (7.2, here without clean base updates) and a minor or patch update; a valid `automated` with author `wimdotgg-release[bot]` on a PR fro
- 706 (8.3 `pr-metadata.yml`): `pr-size` fails when changed lines (additions plus deletions) exceed 400 or files exceed 20, excluding lockfiles, snapshot files and the generated-file globs in `config.json`, unless a valid `size-exception` is present. A contract-valid `epic/E` landing passes
- 712 (8.4 Issue and planning workflows): | `issue-format.yml` | `issues`: opened, edited, reopened, typed, untyped, labeled, unlabeled; label events on a native type, and those of `needs-format`, are ignored | Validates headings for the type and unique criterion IDs. Invalid (or no type): adds `needs
- 713 (8.4 Issue and planning workflows): | `protected-labels.yml` | `issues`: labeled; `pull_request_target`: labeled, synchronize, reopened | Removes protected labels applied by anyone but their required actor (section 5; `github.event.sender.login`, V9), and removes `no-issue` on every `synchronize
- 754 (8.7 Control-repo workflows) [also #436]: There is no separate control CI workflow. `groundwork` runs the same `ci.yml` as projects; its `scripts` job also picks up the control-only tests under `scripts/groundwork/` (bootstrap against fixtures, issue and PR parsing fixtures), so they are part of groun
- 762 (9. Rulesets) [also #436]: **Gate only where it works.** The files require Gate. All three runs use one decision (`gate-rules.mjs`): a repository gets that rule only when a live ruleset there already requires Gate from the keeper App, or the keeper has passed one of its 30 most recently
- 896 (10. Repository settings (`settings.json`)): - `actions` → `PUT /actions/permissions` (`enabled: true`, `allowed_actions: all`, `sha_pinning_required: true`); `PUT /actions/permissions/workflow` (`default_workflow_permissions: read`, `can_approve_pull_request_reviews: false`); `PUT /actions/permissions/f
- 1011 (12.1 `admin-run.yml`) [also #436]: | `apply-settings` | `target_repo` | Administration, Environments, Variables, Issues write; Contents, Members, Actions read | Syncs `settings.json`, `labels.json`, environments and rulesets from `ref`, then `check`. Its Actions step creates, updates or leaves 
- 1106 (13. Scripts): - Initial PR body: `claim` fills `.github/pull_request_template.md` with `fillTemplate`: `<issue>` (so `Closes #<issue>` becomes `Closes #N`), the State keys with `checkpoint` 0, `time`, `agent`, `session`, and the fields `done`, `proven`, `rejected`, `gotchas
- 1181 (Admin op modules) [also #434, #436, #437]: - Kit paths copied from the tag's tree, overwriting, except a path on the project's list of kept files: `.github/ISSUE_TEMPLATE/`, `.github/pull_request_template.md`, `.github/groundwork/templates/`, `.github/groundwork/rulesets/epic-branches.json` (held back 
- 1323 (`lib/issue-model.mjs`): | `adoptionStateOf(adoption, issue) → 'baselined'\|'picked-up'\|null` (`lib/adoption.mjs`) | The one rule over `.github/groundwork/adoption.json` (`schemaVersion`, `adoptedAt`, `issues`), which is written once, at the install. A listed issue that GitHub create
- 1357 (`lib/settings.mjs`) [also #436]: | `compareStates(desired, live, { repoKind, config, signals }) → ComparisonRow[]` | `OrganizationAdmin` bypass actors compare by `actor_type` and `bypass_mode`; every other bypass actor by `actor_type`, resolved `actor_id` and `bypass_mode` (9.1). Secrets and 
- 1383 (`scripts/ci/*.mjs` validators): Every validator module exports `name` (the summary title), `collect(ctx) → Promise<Facts>` (all I/O, may throw), `evaluate(facts, config) → ValidatorResult` (pure, never throws for content) and optionally `needsClient` (default `true`; `check-results` exports 
- 1393 (`scripts/ci/*.mjs` validators): *   issue: the single closing reference's issue, else null; files: only for Spike issues, else []; headArrivedAt: the newest arrival on the PR branch (repository activity timestamp; its SHA must be the head), or a later head_ref_force_pushed, reopened, base_re
- 1410 (`scripts/ci/*.mjs` validators): | `pr-metadata` | `pull_request`; `merge_group` → `skip` | `loadIssueFacts` for the closed issue or pair Epic; PR timeline; repository activity for the PR branch (`/activity?ref=refs/heads/<branch>`, paginated) when `no-issue` is present on a same-repository P
- 1411 (`scripts/ci/*.mjs` validators): | `pr-size` | `pull_request`; `merge_group` → `skip` | PR files (paginated) except for a valid sync; labels read live from the issue; `PR metadata` pair facts for `epic/E` and `sync/E`, including the sync's recomputed Git merge | Ordinary PRs: non-excluded add
- 1413 (`scripts/ci/*.mjs` validators): | `check-results` | any | none (`needsClient = false`); `env.NEEDS_JSON` (`toJSON(needs)`) | `needs` empty, or any job result other than `success`. |
- 1416 (`scripts/ci/*.mjs` validators): | `protected-labels` | `issues`: labeled; `pull_request_target`: labeled, synchronize, reopened | payload only | Labeled: acts when `requiredLabelActor` is set and the sender differs: `remove-label` plus `comment` naming the required actor. Synchronize and reo
- 1596 (15. Harness integration): - Edit guard (Claude Code only): `PreToolUse` on `Edit|Write|MultiEdit` runs `scripts/agent/edit-guard.mjs`. It refuses edits of tracked files and creation of new files Git does not ignore unless their checkout is on `issue/N`, `epic/N`, `plan/N` or `sync/N`; 
- 1610 (16. Limits): | Hierarchy depth | 2 (3 via intermediate Feature) | `plan-lint`, `next`, `PR metadata` |
- 1612 (16. Limits): | Issues per PR / PRs per issue | 1 / 1 for tasks; an Epic has a PR per plan version and one landing PR (7.1) | `PR metadata`, claim ref |
- 1613 (16. Limits): | PR size | 400 changed lines, 20 files; a valid `sync/E` counts only its non-`main` delta without a `size-exception` escape, and a valid `epic/E` landing has no cap (7.1) | `pr-size` |
- 1634 (17. Security model): - **Required checks:** `Gate` and `Gate (epic)` are pinned to the keeper App; the agent cannot post fake results (no Checks or Statuses write), and a workflow that fakes the name posts as another App. Until #389 the three old checks are pinned to the GitHub Ac

## docs/spec.md, #434 history: 27 lines

## docs/spec.md, #434: 80 lines
- 3 (groundwork: specification v1) [also #436]: Status: v1 done (Phase 5 ran every section 20 criterion on `gw-acceptance`; `docs/runs/2026-11-22-phase5-acceptance.md`); Phase 0 probes done (section 19); Phase 2 done (`v0.1.0`); agents act as the `wimdotgg-agent` App (`v0.2.0`); Phase 3a done (`v0.3.0`); Ph
- 48 (2.1 Accounts) [also #436]: | `wianvdm` | Your user | Org owner | Your `gh` keyring login and Git Credential Manager login may stay on the machine. GitHub does not keep them from agents, so the client does: with the org's third-party access restriction on and no approved apps, your GitHu
- 93 (2.4 `wimdotgg-admin` App) [also #436]: `admin-run` mints through `scripts/groundwork/app-token.mjs` (RS256 JWT with `node:crypto`, then `POST /app/installations/{id}/access_tokens` with `repositories` and `permissions`), not through `actions/create-github-app-token`: the action has no `permission-*
- 100 (2.5 Org settings (one-time, by you)): - Issue types are not set by hand: `admin-run op=create-issue-types` creates Epic, Feature, Bug, Chore, Spike and deletes the default Task.
- 144 (3. Repository layout): admin-run.yml                 [control]
- 145 (3. Repository layout): admin-ops/                        [control] reviewed one-off admin scripts for the `script` op (12.1); flat, `<name>.mjs` only, no tests here (they live in `scripts/groundwork/`, 13.1)
- 154 (3. Repository layout): owner/  setup.mjs               [control] owner wizard (14.3); the owner runs it under their own login, never an agent
- 155 (3. Repository layout): admin/  request.mjs             dispatches admin-run in groundwork; runs the push probe locally
- 164 (3. Repository layout) [also #436]: groundwork/                     [control] bootstrap.mjs bootstrap-pass2.mjs bootstrap-tree.mjs bootstrap-repo.mjs setup-epic.mjs check.mjs script.mjs selftest.mjs selftest-probes.mjs app-token.mjs apply-settings.mjs create-issue-types.mjs admin-run.mjs gate-ru
- 173 (3. Repository layout): groundwork-setup/             [control] the org-setup skill (14.3); a project never gets it
- 752 (8.7 Control-repo workflows): | `admin-run.yml` | `workflow_dispatch` | Tier 2 operations (section 12). |
- 849 (9.4 CODEOWNERS (protected paths, owner `@wianvdm`)): /scripts/owner/                 @wianvdm
- 850 (9.4 CODEOWNERS (protected paths, owner `@wianvdm`)): /admin-ops/                     @wianvdm
- 864 (9.4 CODEOWNERS (protected paths, owner `@wianvdm`)) [also #436, #437]: `docs/overhaul/` stays outside CODEOWNERS for logs, probes and gate records. Release PRs touch the manifest and `version.txt`, so they need your approval; you merge them anyway (section 11). `scripts/groundwork/` is protected because `admin-run` executes it (b
- 983 (12. Admin elevation) [also #436, #437]: | 1 | Settings as code: `settings.json`, `labels.json`, `rulesets/*.json` | Agent opens a PR; the `settings-plan` job writes a plan to its job summary (desired vs. live where readable, otherwise file diff); after merge the agent runs `scripts/admin/request.mjs
- 984 (12. Admin elevation) [also #436, #437]: | 2 | One-off admin work: bootstrap, new repo, issue types, cleanup | `scripts/admin/request.mjs <op>` dispatches `admin-run` in `groundwork` | Read the run summary, approve the `admin` environment |
- 985 (12. Admin elevation) [also #437]: | 3 | Owner-only: create Apps, billing, org ownership, secret values, agent App key rotation | You, in the browser. During org setup, secret values may instead go through the owner wizard (14.3), which you run in your own terminal; billing, org ownership, dele
- 987 (12.1 `admin-run.yml`): ### 12.1 `admin-run.yml`
- 989 (12.1 `admin-run.yml`) [also #437]: The workflow is always dispatched on `main` of `groundwork` (`request.mjs` sends `ref: main`). The `admin` environment only admits `main`, so a dispatch from any other branch, including one carrying a modified `admin-run.yml`, stops at the environment and neve
- 996 (12.1 `admin-run.yml`): | `target_repo` | repository name without owner, `^[A-Za-z0-9._-]+$`; empty for `create-issue-types` and `selftest`. The owner is always this org. |
- 997 (12.1 `admin-run.yml`) [also #436]: | `ref` | 40-character commit SHA. `apply-settings`: a commit in `target_repo` that is `main` or an ancestor of it; the settings files are read at that commit. `script`: the current `main` head of `groundwork`, so a later fix or deletion of a script never leav
- 998 (12.1 `admin-run.yml`): | `script_path` | `op=script`: required, `^admin-ops/[A-Za-z0-9._-]+\.mjs$` (flat, no traversal), a file in `groundwork` at `ref`. Empty for every other op. |
- 999 (12.1 `admin-run.yml`) [also #436]: | `args` | JSON object, validated per op against a fixed schema; unknown keys fail. `bootstrap`: `{"description": string, "adopt"?: true, "replaceRulesets"?: string[]}`, `description` required, 1 to 350 printable ASCII characters; `adopt` is optional and only 
- 1001 (12.1 `admin-run.yml`): `admin-run.yml` carries `run-name: admin-run ${{ inputs.op }} ${{ inputs.target_repo }} ref=${{ inputs.ref }} script=${{ inputs.script_path }} args=${{ inputs.args }}` (Phase 4 task #143; `script=` added in Phase 4c), so the owner delegation (21) reads op, tar
- 1005 (12.1 `admin-run.yml`) [also #436, #437]: 2. `apply` (environment `admin`, needs `plan`): mints a `wimdotgg-admin` token scoped to the op's repositories and permissions (2.4); for `op=script` re-fetches the blob at `ref`, verifies its SHA-256 equals `env.PLAN_SCRIPT_SHA256` (the `plan` job output): an
- 1013 (12.1 `admin-run.yml`) [also #440]: | `create-issue-types` | none (org) | Issue types write | Creates the five types, renames case variants, deletes only GitHub default types (Task); other types outside the five are left alone and fail the run for the owner to review; idempotent. Permission key 
- 1014 (12.1 `admin-run.yml`): | `script` | none up front (`TOKEN_SCOPE` `deferred`): `[controlRepo]` with `CONTROL_READ_PERMISSIONS` to read the file, then `[target_repo]` | the script's `permissions`, exactly | Runs `admin-ops/<name>.mjs` at `ref` (contract below) |
- 1015 (12.1 `admin-run.yml`) [also #436]: | `selftest` | none up front (`deferred`): the three `bootstrap` grants, the third on `selftest-<run id>` | as `bootstrap` | Bootstraps `selftest-<run id>`, runs `check` and the probes below, archives the repo. Deleting it is tier 3. |
- 1017 (12.1 `admin-run.yml`) [also #436]: Ops available now: `apply-settings`, `check`, `create-issue-types`, `bootstrap`, `bootstrap-pass2`, `script` and `selftest` (the last two ran live, 21 and `docs/runs/2026-11-21-phase4c-admin-runs.md`). Only `bootstrap` refuses `target_repo` equal to the contro
- 1021 (12.1 `admin-run.yml`): - `admin-run` refuses, before minting, any request that is not one of the op's declared grants: (1) `[target_repo]` with a subset of `PERMISSIONS` (same or lower level); (2) `[controlRepo]` with exactly `CONTROL_READ_PERMISSIONS` (`{ contents: 'read' }`), used
- 1022 (12.1 `admin-run.yml`) [also #437]: - `admin-run` signs a fresh JWT per `withToken` call (a JWT lasts minutes, pass 1 plus `check` can outlive one), mints through `mintInstallationToken` (granted scope must equal requested), masks the token, awaits `callback({ client, token })` with a client tha
- 1026 (12.1 `admin-run.yml`) [also #436]: `check` after a `deferred` op: `admin-run` calls `withToken({ repositories: [target_repo], permissions: check.PERMISSIONS })` itself, reads settings from the target's `main` head as the standalone `check` does, and runs `check`. `OP_THEN_CHECK` covers `apply-s
- 1034 (12.1 `admin-run.yml`): `script` op contract (modules `script.mjs`, 13.1):
- 1037 (12.1 `admin-run.yml`): - `admin-ops/*.mjs` scripts are self-contained and export `const permissions = { ... };` and `async function run({ github, org, repo, args, log })`; they never read environment variables. The `permissions` statement is one `export const permissions = {...};` w
- 1039 (12.1 `admin-run.yml`) [also #437]: - `apply`: re-fetches the file at `ref` with the `[controlRepo]` `CONTROL_READ_PERMISSIONS` grant, refuses on a SHA-256 different from `PLAN_SCRIPT_SHA256`, then mints exactly one token `{ repositories: [target_repo], permissions }`; `admin-run` refuses a targ
- 1040 (12.1 `admin-run.yml`) [also #437]: - Tests: `admin-ops/` holds no tests, because the `scripts` job runs `node --test "scripts/**/*.test.mjs"`. Tests for the shipped example live in `scripts/groundwork/script.test.mjs`; each later file adds its own to `scripts/groundwork/admin-ops.test.mjs`. `ad
- 1042 (12.1 `admin-run.yml`): `selftest` op contract (modules `selftest.mjs`, `selftest-probes.mjs`, 13.1):
- 1044 (12.1 `admin-run.yml`): - Inputs: none (`target_repo`, `ref`, `script_path` empty, `args` `{}`). The target is `selftest-<GITHUB_RUN_ID>` (`SELFTEST_REPO_PREFIX` plus the run id, read from `ctx.env`); `ctx.repo` is that name. A rerun of the same run fails because that repository exis
- 1045 (12.1 `admin-run.yml`) [also #436]: - Grants (the shape for both ops): a module of a `deferred` op exports `grants({ env, targetRepo, controlRepo, scriptPermissions }) -> Array<{ repositories: string[], permissions: object, match: 'exact'|'subset' }>`, the list of requests `withToken` may mint. 
- 1046 (12.1 `admin-run.yml`) [also #436]: - Steps: the op first inspects the repository with the control read; a foreign or unreadable one is refused with failed `bootstrap` and `archive` rows and no `PATCH`, so a repository the run did not create is never archived. (1) `bootstrap.run` with `ctx.repo`
- 1047 (12.1 `admin-run.yml`): - Probes (`runProbes({ client, org, repo, log })`, `client` on the `PERMISSIONS` token, calls only under `/repos/{org}/{repo}`; each probe is idempotent against a fresh repository): `V3` `POST /git/refs` for `refs/heads/selftest-v3` returns 201 and a second on
- 1054 (13. Scripts): Node 24+, ESM, no npm dependencies. They call GitHub through `gh api` (agent machine, with the `GH_TOKEN` that `token.mjs exec` sets) or `fetch` with the token from `env` (CI and `admin-run`); `scripts/lib/github.mjs` hides the difference. The one exception is
- 1072 (13. Scripts) [also #436]: | `admin/request.mjs` | `op` (`apply-settings`, `check`, `create-issue-types`, `bootstrap`, `bootstrap-pass2`, `probe`, `script`, `selftest`), `--repo`, `--ref` (`apply-settings`: defaults to the target `main` head; `script`: defaults to the `groundwork` `main
- 1078 (13. Scripts): | `groundwork/selftest.mjs`, `groundwork/selftest-probes.mjs`, `groundwork/script.mjs` | | Admin ops `selftest` and `script` and the selftest probes (12.1, 13.1) |
- 1080 (13. Scripts) [also #436]: | `groundwork/apply-settings.mjs`, `groundwork/create-issue-types.mjs`, `groundwork/admin-run.mjs` | | Admin ops (12.1); `admin-run.mjs` is the dispatcher |
- 1088 (13. Scripts) [also #440]: Push probe (the agent identity is the one the rule must stop, so it runs on the agent machine through `token.mjs exec`, not in `admin-run`): create a dangling empty commit on top of `main` with `POST /git/commits`, then `PATCH /git/refs/heads/main` to it witho
- 1133 (Admin op modules): Each module under `scripts/groundwork` exports `OP`, `PERMISSIONS`, `TOKEN_SCOPE` (`target`, `org` or `deferred`), `validateArgs(args) -> string[]` and `run(ctx) -> { ok, summary }` with `ctx { client, token, org, repo, settingsRoot, config, env, log, recordCa
- 1143 (Admin op modules) [also #437]: - `CONTROL_PATHS: string[]`: exact paths or directory prefixes (ending `/`) removed from projects: `admin-ops/`, `scripts/groundwork/`, `scripts/owner/`, `.claude/skills/groundwork-setup/`, `.github/workflows/reusable-verify.yml`, `.github/workflows/reusable-s
- 1176 (Admin op modules) [also #436]: `script.mjs` exports `OP` (`'script'`), `TOKEN_SCOPE` (`'deferred'`), `PERMISSIONS` (`{}`: the target grant is the file's own), `CONTROL_READ_PERMISSIONS`, `validateArgs`, `grants` (12.1), `parseScript(source) -> { permissions } | { problem }` (pure, static, 1
- 1219 (`lib/github.mjs`: one client over `gh api`, `fetch): | `createClient({ env, token?, onCall? }) → GitHubClient` | `token` given: `fetch` with that token (`admin-run` minted tokens). Else `env.GITHUB_ACTIONS === 'true'`: `fetch` with `env.GITHUB_TOKEN` (empty token throws). Else outside Actions `env.GH_TOKEN` is r
- 1251 (`lib/config.mjs`) [also #436, #440]: | `GROUNDWORK_ONLY_KEYS`, `withoutGroundworkOnlyKeys(config)` | The keys that are groundwork's own (`issueTypeLabels`, `legacyEpics`, `checks`). Bootstrap, adoption and the owner wizard leave them out of another project's `config.json`. |
- 1428 (14.1 Once per organization (you, about an hour; `d) [also #436]: 2. Copy the control repo into the organization by clone and push (`repo-copy`, 14.3). The `wimdotgg` instance instead transferred `wianvdm/groundwork` (now `wimdotgg/groundwork`). The template flag is unused, since `bootstrap` reads the release tree. Its `main
- 1432 (14.1 Once per organization (you, about an hour; `d) [also #436]: 6. Approve `admin-run op=create-issue-types`, then `admin-run op=apply-settings --repo groundwork --ref <main sha>`. The second run creates groundwork's `release` environment with its key, sets `GROUNDWORK_READY`, applies the rulesets and ends with `check`. Fr
- 1437 (14.2 Per project) [also #436]: 1. Agent runs `scripts/admin/request.mjs bootstrap --repo <name> --args '{"description":"..."}'`. You approve.
- 1443 (14.2 Per project) [also #436, #440]: 5. Push one commit `chore: bootstrap from groundwork vX.Y.Z` to `main` whose tree is the release tag's tree with these changes: `[control]` paths removed (`scripts/owner/` and `.claude/skills/groundwork-setup/` among them); every owner on `.github/CODEOWNERS` 
- 1450 (14.2 Per project): 2. Agent runs `request.mjs probe --repo <name>` (section 13, no approval, as the agent App). The push to `main` must be rejected.
- 1454 (14.3 Onboarding: consent, setup state and the owne): ### 14.3 Onboarding: consent, setup state and the owner wizard
- 1456 (14.3 Onboarding: consent, setup state and the owne): The `groundwork-setup` skill is the entry point for 2.5 and 14.1; `docs/setup.md` is the same path for harnesses without skills. The owner's answers in #251 `## Decisions` (2026-11-23) bind this section.
- 1463 (14.3 Onboarding: consent, setup state and the owne): - Scope: answer B lets the owner wizard perform the `wizard` class steps below; under answer A the owner does them in the browser or with the commands `docs/setup.md` gives. `app` and `browser` steps are the same under both answers.
- 1465 (14.3 Onboarding: consent, setup state and the owne): - End: consent ends when setup ends, that is when `release-merge` is `done`. The wizard refuses every step after that; later tier 3 work goes back to the browser.
- 1467 (14.3 Onboarding: consent, setup state and the owne): **`setup-state.json`.** The record of the answer and of progress. On Windows it is `%APPDATA%\groundwork\setup-state.json`, beside the agent key (2.2); elsewhere it is the file named by `GROUNDWORK_SETUP_STATE_FILE`, which also wins on Windows when set. With n
- 1483 (14.3 Onboarding: consent, setup state and the owne): - Resume point: the first step in table order that is neither `done` nor `skipped`. The wizard marks its own steps; a `browser` step turns `done` once the owner confirms its verify check; the skill marks `app` steps after the run or command succeeds. A step tu
- 1484 (14.3 Onboarding: consent, setup state and the owne): - Validation, because an agent can write the file and the wizard reads it under the owner login: the wizard refuses a file that fails this schema (unknown keys, other `schemaVersion`, unknown step IDs or statuses), accepts `org` only as `^[A-Za-z0-9-]+$` witho
- 1486 (14.3 Onboarding: consent, setup state and the owne) [also #437]: **Step IDs.** Every setup step of 2.5, 14.1 and tier 3 has exactly one class: `app` (the agent or admin App, tier 0 or 2), `wizard` (the owner wizard under answer B) or `browser` (the owner on a GitHub page; the wizard and the skill only open it and name field
- 1498 (14.3 Onboarding: consent, setup state and the owne): | `agent-key-store` | 14.1.3 | wizard | Store the agent key and its metadata (2.2): on Windows `%APPDATA%\groundwork\<slug>.pem.dpapi` and `<slug>.json` with `appId`, `slug` and `clientId`; elsewhere a PEM at `GROUNDWORK_AGENT_KEY_FILE` plus `GROUNDWORK_AGENT_
- 1503 (14.3 Onboarding: consent, setup state and the owne): | `issue-types` | 2.5, 14.1.6 | app | `request.mjs create-issue-types` |
- 1504 (14.3 Onboarding: consent, setup state and the owne) [also #436]: | `apply-settings` | 14.1.6 | app | `request.mjs apply-settings --repo groundwork --ref <main sha>`, then `probe` |
- 1508 (14.3 Onboarding: consent, setup state and the owne): App creation uses the manual form (Q5 A): the wizard opens `https://github.com/organizations/<org>/settings/apps/new` and lists the permissions of 2.2 to 2.4. It asks for each App ID and client ID at the step that writes them (`agent-key-store`, `admin-secrets
- 1512 (14.3 Onboarding: consent, setup state and the owne) [also #436, #440]: `repo-copy` first checks the clone and refuses unless the branch is `main`, `git rev-list <baseline>..HEAD` is empty (no local commit the upstream ref lacks; baseline as in "Reviewed code only" below) and whole-tree `git status --porcelain` lists only the cons
- 1514 (14.3 Onboarding: consent, setup state and the owne): **Consent record.** No epic exists during org setup (the "Project setup" epic is per project, 14.2), so the record in the control repo is a run note, `docs/runs/<YYYY-MM-DD>-setup-consent.md`, dated by `consent.answeredAt`. The skill writes it into the clone's
- 1516 (14.3 Onboarding: consent, setup state and the owne): **Owner wizard.** `scripts/owner/setup.mjs`, on a CODEOWNERS path (9.4) and `[control]` (3), run by the owner in their own terminal: `node scripts/owner/setup.mjs [--step <id>]`.
- 1519 (14.3 Onboarding: consent, setup state and the owne): - Refusals, checked before anything else: stdin or stdout is not a TTY; `GH_TOKEN` is set (`token.mjs exec` sets it; the wizard needs the owner's own login); `GH_CONFIG_DIR` ends in `.claude/gh-agent` after separator normalisation; `CLAUDECODE` is set (an agen
- 1520 (14.3 Onboarding: consent, setup state and the owne): - Reviewed code only: the wizard imports only Node built-ins, `scripts/owner/` and `scripts/lib/`, all CODEOWNERS paths; it never imports `scripts/agent/` (unprotected, 9.4), so the DPAPI write is its own. At start, before any other git command, it lists `git 
- 1522 (14.3 Onboarding: consent, setup state and the owne) [also #437]: - Secrets: typed values are read with hidden entry. A PEM key is read from a file path the owner types at the prompt (never from the state file). Either way the value goes to `gh secret set` on stdin and never appears in arguments, logs, a new file, `setup-sta
- 1523 (14.3 Onboarding: consent, setup state and the owne): - `admin:org`: the scope changes are credential state, not writes, and take no y/N. At start the wizard reads `gh auth status` and removes a leftover `admin:org` from an earlier run. It adds the scope with `gh auth refresh -s admin:org` only before `org-base-p
- 1527 (14.4 Adopting an existing repository) [also #436]: Bootstrap adopts a `foreign` repository in place only when the owner opts in: `request.mjs bootstrap --repo <name> --args '{"description":"...","adopt":true}'`. `adopt: true` on `ours` resumes as usual; on `absent` or `fresh` it is refused, since there is noth
- 1600 (15. Harness integration): - Allow rules for `node scripts/agent/*`, `node scripts/human/inbox.mjs` (with or without arguments), `node --test *`. Deny rules for starting the owner wizard (14.3): `Bash(*node*scripts/owner/setup.mjs*)` and the backslash form `Bash(*node*scripts\\owner\\se
- 1632 (17. Security model): - **Owner wizard:** the one use of your login that groundwork ships, during org setup only (14.3). You start it in your own terminal; it refuses without a TTY, with `GH_TOKEN` or `CLAUDECODE` set or with `GH_CONFIG_DIR` ending in `.claude/gh-agent`, asks y/N b
- 1633 (17. Security model) [also #437]: - **Secrets:** values come from you, in the browser or, during org setup, through the owner wizard's hidden prompt or a key file path you type, piped to `gh secret set` on stdin; they never pass through an agent session. They live only in environments restrict
- 1637 (17. Security model): - **Admin runs:** `admin-run.yml` and built-in ops always execute from `main`; the code they run (`.github/`, `scripts/groundwork/`, `scripts/lib/`, `admin-ops/`) reaches `main` only with your CODEOWNERS approval (9.4); `ref` inputs must be reachable from `mai

## docs/spec.md, #436 history: 26 lines

## docs/spec.md, #436: 77 lines
- 9 (groundwork: specification v1): 1. **Template.** New projects are created from its latest release by `bootstrap` and start with every workflow, rule and agent convention in place.
- 11 (groundwork: specification v1): 3. **Control repo.** Every admin operation (bootstrap, settings changes, one-off admin scripts) runs here, behind your approval.
- 38 (1. Decisions record): | D18 | A project may declare `"deploy": "none"` in `config.json` | Not every project ships a deployable; pass 2 then skips `DEPLOY_ENABLED` and deploy secrets. |
- 68 (2.3 `wimdotgg-release` App): Repository permissions: Contents RW, Pull requests RW, Issues RW, Metadata R. It is the only actor allowed to create `v*` tags (ruleset bypass). release-please uses it so that release PRs trigger CI (PRs opened by `GITHUB_TOKEN` do not). The ruleset bypass ent
- 69 (2.3 `wimdotgg-release` App): The `RELEASE_APP_CLIENT_ID` variable may hold either the App ID or the client ID: `actions/create-github-app-token` signs the App JWT with it as issuer, and GitHub accepts both. The live variable holds the App ID (5796650).
- 70 (2.3 `wimdotgg-release` App): `release-please.yml` mints its token with `actions/create-github-app-token` v3.3.0 (commit `64ab729a6294000f5aa4a4bc0b73d1f32bc45510`; `app-id` is deprecated there): inputs `client-id`, `private-key`, `permission-contents: write`, `permission-pull-requests: wr
- 84 (2.4 `wimdotgg-admin` App): | `POST /repos/{o}/{r}/labels` | Issues write (the reference also lists Pull requests; `apply-settings` already syncs labels with Issues alone) | yes | [create a label](https://docs.github.com/en/rest/issues/labels#create-a-label) |
- 91 (2.4 `wimdotgg-admin` App): Every run mints an installation token restricted to the target repository and the permissions that operation needs (table in 12.1). Exceptions, only for `bootstrap`: the control-repo read grant and the create call below. Tokens last at most one hour.
- 92 (2.4 `wimdotgg-admin` App): The create call (the target repo does not exist yet, so the token cannot name it): bootstrap mints, through `ctx.withToken` (12.1), a token restricted to `groundwork` with Administration write. V7 verified that variant, so `createRepo` has no installation-wide
- 98 (2.5 Org settings (one-time, by you)): - Base repository permission: Read. Members cannot create repositories (bootstrap creates them).
- 99 (2.5 Org settings (one-time, by you)): - Team `agents` is empty and holds no repository grant: the agent is an App and needs none. `settings.json` has no `teamAccess`, so `apply-settings` and `check` touch no team. Deleting the team is yours, in the browser.
- 101 (2.5 Org settings (one-time, by you)): - Actions: require actions pinned to a full-length commit SHA (the policy does not cover reusable workflows); "Require approval for all external contributors" for fork PR workflows; "Allow GitHub Actions to create and approve pull requests" off. `apply-setting
- 107 (3. Repository layout): Paths marked `[control]` exist only in `groundwork` and are removed by bootstrap from new projects. Paths marked `[project]` are filled in per project.
- 131 (3. Repository layout): kit-version.txt               [project] groundwork tag this project is on; written by bootstrap and kit-update
- 147 (3. Repository layout): verify                          [project] contract entry point (sh + .cmd shim); groundwork's own is real, bootstrap swaps in the stub
- 148 (3. Repository layout): deploy  smoke  rollback         [project] written by the setup epic (sh + .cmd shim) from `scripts/stubs/deploy/`; absent with `"deploy": "none"` (8.5)
- 149 (3. Repository layout): stubs/deploy/                   [project] the six stub files (`deploy`, `smoke`, `rollback`, each with its `.cmd`) bootstrap copies from `scripts/groundwork/stubs/deploy/`; inert until moved to `scripts/` (8.5)
- 166 (3. Repository layout): stubs/ verify verify.cmd      [control] the project stub bootstrap writes to scripts/verify*; scripts/verify.cmd and the stub's verify.cmd are the same shim and need Git for Windows sh
- 168 (3. Repository layout): stubs/ README.md docs/ setup/ [control] project README and docs stubs, and the Project setup epic templates (13.1 `setup-epic.mjs`)
- 193 (3. Repository layout): GLOSSARY.md                       [project] domain terms; created by the first PR that needs one, never by bootstrap (3)
- 197 (3. Repository layout): In `groundwork`, caller workflows reference reusable workflows locally (`./.github/workflows/reusable-*.yml`); bootstrap rewrites those references for projects (14.2).
- 204 (3. Repository layout) [also #437]: `GLOSSARY.md` sits at the repository root and holds domain terms only: words of the product, not groundwork or tooling terms. The first PR that needs a term creates it; bootstrap ships no stub. `groundwork` itself keeps no `GLOSSARY.md`: its terms are this spe
- 332 (5. Labels): GitHub default labels are deleted. `labels.json` is the source of truth; bootstrap and `apply-settings` sync it.
- 448 (6.7 Trust boundary (D16)): - Trusted authors: `wianvdm`, `wimdotgg-agent[bot]`, `wimdotgg-admin[bot]` (bootstrap opens the "Project setup" epic), `wimdotgg-release[bot]` (release PRs only), `dependabot[bot]` (dependency PRs only). The list lives in `config.json` (`trustedAuthors`, App b
- 663 (8.1 Required checks): Code scanning results are required through the ruleset's `code_scanning` rule (bootstrap pass 2, V10).
- 672 (8.2 `ci.yml`): | `verify` | `reusable-verify.yml@<tag>` | Runs `scripts/verify` (format, lint, typecheck, test, build as the project defines). While `scripts/verify` still contains the stub marker `GROUNDWORK_STUB`, emits a warning and passes; `bootstrap-pass2` refuses to ru
- 675 (8.2 `ci.yml`): | `scripts` | local steps | `node --test "scripts/**/*.test.mjs"` (a bare directory fails on Node 24). Runs the kit's unit tests in every repo; control-only tests live under `scripts/groundwork/` and leave with that directory at bootstrap. |
- 720 (8.5 Release and operations workflows): | `release-please.yml` | `pull_request`: closed, base `main`; `workflow_dispatch`. No `push` (11) | Job `dispatch-on-main`: runs on a merged close from this repository (any head branch), no environment, permissions `actions: write` only; its one step dispatche
- 741 (8.5 Release and operations workflows): - Stubs: `scripts/groundwork/stubs/deploy/` holds `deploy`, `smoke`, `rollback` and the shims ([control], so `bootstrap` drops the directory after reading it). Each stub prints one line `GROUNDWORK_STUB: scripts/<name> is the groundwork stub; replace it in the
- 745 (8.6 Reusable workflows and pinning): Projects call `uses: <org>/groundwork/.github/workflows/reusable-*.yml@<commit SHA> # vX.Y.Z`: the SHA of the release tag's commit, with the tag in a comment. The org's SHA-pinning policy does not cover reusable workflows; zizmor `unpinned-uses` alone rejects 
- 760 (9. Rulesets): Stored as JSON in `.github/groundwork/rulesets/`; applied by bootstrap and `apply-settings`; compared against live by `check`.
- 815 (9.1 `main`): - Projects bootstrapped from releases after `v0.5.0` get the `code_scanning` rule in `rulesets/main.json` from the template; earlier ones add it through setup task 05. Pass 2 puts it into the live ruleset and adds `{ "type": "code_scanning", "parameters": { "c
- 833 (9.2 `release-tag-creation`): `actor_id` is the integer App ID from `GET /apps/{slug}`. The file stores the placeholder `{{app-id:release}}` (syntax in 13.1, `settings.mjs`), where `release` is the key in `config.json` `apps`; `apply-settings` resolves the slug to the number before sending
- 885 (9.6 `epic-branches`): `rulesets/epic-branches.json` now declares it; live apply is #389. Until #426 lands, `apply-settings` run from `main` deletes the live ruleset on `groundwork`, because `main` does not declare it.
- 891 (10. Repository settings (`settings.json`)): `settings.json` has one top-level key per endpoint group; `apply-settings` maps each onto these endpoints (all need repository Administration write unless noted). Body values are stored in the API's own field names so they are sent as written.
- 893 (10. Repository settings (`settings.json`)): - `repository` → `PATCH /repos/{o}/{r}`: visibility public; `has_issues` on; `has_projects`, `has_wiki`, `has_discussions` off; `allow_squash_merge` and `allow_merge_commit` on, `allow_rebase_merge` off; `squash_merge_commit_title: PR_TITLE`, `squash_merge_com
- 895 (10. Repository settings (`settings.json`)): - `security` → `PUT /private-vulnerability-reporting`, `PUT /vulnerability-alerts`, `PUT /automated-security-fixes`; `PATCH /code-scanning/default-setup` with `state: configured` in pass 2 only: `apply-settings` never sends it. Before pass 2 `check` reports a 
- 897 (10. Repository settings (`settings.json`)): - `variables` → repository variables (Variables write). Each carries `assertWhen`, a signal read from the live repo (`settings.readSignals`, 13.1); `apply-settings` and `check` assert the variable only while its signal holds, otherwise `apply-settings` leaves 
- 902 (10. Repository settings (`settings.json`)): `apply-settings` is idempotent, applies rulesets last, and stops at the first failed call with the list of what was and was not applied; re-running is the recovery path.
- 916 (10.1 Environments) [also #437]: - The release App key reaches each project's `release` environment by this route during bootstrap, copied from the `admin` environment.
- 923 (10.2 Dependabot (`dependabot.yml`)): Ecosystems: `github-actions` always; the project's package ecosystems added by the setup epic. Weekly, cooldown 7 days, minor and patch grouped, labels `dependencies`, commit prefix `build`. Majors open as separate PRs that need a Chore issue (8.3).
- 949 (11. Releases and versioning): - `simple` updates `CHANGELOG.md` (created if missing) and `version.txt` (must exist). Bootstrap resets a project to manifest `{}`, `version.txt` `0.0.0` and an empty changelog, so the first release is `0.1.0`.
- 968 (11. Releases and versioning): - Consequences: a merged fork PR runs nothing and waits for the next same-repository merge or a dispatch. The bootstrap commit is a push and starts no run; setup step 7 dispatches the workflow once (14.2). The read-only token for Dependabot is keyed on the act
- 1004 (12.1 `admin-run.yml`): 1. `plan` (no environment, no secrets, `contents: read`): validates inputs; for `op=script` verifies `ref` is the `main` head of `groundwork`, fetches the file at `ref` with the job's `github.token`, prints it, its SHA-256 and its `permissions` to the run summ
- 1009 (12.1 `admin-run.yml`): | `bootstrap` | none up front (`TOKEN_SCOPE` `deferred`); the three grants above | `CONTROL_READ_PERMISSIONS`: Contents read. `CREATE_PERMISSIONS`: Administration write. `PERMISSIONS` after creation: Administration, Contents, Workflows, Environments, Variables
- 1010 (12.1 `admin-run.yml`): | `bootstrap-pass2` | `target_repo` | Administration, Variables write; Contents, Environments, Actions, Issues, Members read | 14.2 step 4, then `check`. May target the control repository (`target_repo` equal to `controlRepo`, any case): it only configures an 
- 1012 (12.1 `admin-run.yml`): | `check` | `target_repo` | Administration write (it reads the same live state `apply-settings` writes; ruleset bypass actors and merge fields are readable only with write, V20), Contents, Environments, Variables, Actions, Issues read, Members read | Compariso
- 1024 (12.1 `admin-run.yml`): - `ctx.writeSettings(files: Record<string, string>) -> Promise<{ settingsRoot: string, config: object }>`: writes the given `.github/groundwork/` files into the run's temp directory (removed after the run) and loads `config` from them. `bootstrap` is the only 
- 1048 (12.1 `admin-run.yml`): - Probes not listed are not run: V1, V12, V20 and V21 are covered by the `check` row, V2, V4 and V17 need pull requests, V10 needs pass 2.
- 1076 (13. Scripts): | `groundwork/bootstrap.mjs` | repo, pass | Section 14 |
- 1077 (13. Scripts): | `groundwork/check.mjs` | repo | Pass/fail table of live vs. expected settings, rulesets, labels, environments (reviewers, `can_admins_bypass`, ref policies, secret and variable names), repository variables, team access, Actions settings. Pass-2 items are `de
- 1079 (13. Scripts): | `groundwork/app-token.mjs` | client ID, key, repositories, permissions | Installation token (2.4) |
- 1135 (Admin op modules): `app-token.mjs` exports:
- 1140 (Admin op modules): `bootstrap.mjs` exports `OP` (`'bootstrap'`), `TOKEN_SCOPE` (`'deferred'`), `PERMISSIONS`, `CREATE_PERMISSIONS` (`{ administration: 'write' }`), `CONTROL_READ_PERMISSIONS` (`{ contents: 'read' }`), `DESCRIPTION_MAX_LENGTH` (350), `validateArgs` and `run`. `boo
- 1142 (Admin op modules): `bootstrap-tree.mjs` (pure, no `client`):
- 1144 (Admin op modules): - `KIT_VERSION_PATH = '.github/groundwork/kit-version.txt'` (`bootstrap-repo.mjs` repeats the literal until the two modules share one).
- 1146 (Admin op modules) [also #437, #440]: - `buildBootstrapTree({ entries, contents, org, controlRepo, repo, description, tag, tagSha }) -> TreeEntry[]`. `entries` is the release tree's blobs `{ path, mode, sha }`; `contents` maps each `contentPaths(entries)` path to its UTF-8 text; `tag` is `vX.Y.Z` 
- 1150 (Admin op modules): `bootstrap-repo.mjs` (every function takes `{ client, org, ... }`, except `createRepo`):
- 1154 (Admin op modules) [also #437, #440]: - `inspectRepo({ client, org, repo, adminBot }) -> Promise<'absent'|'fresh'|'ours'|'foreign'>` (read under the control-repo read grant, the target being public); `adminBot` is `<config.apps.admin>[bot]`. `absent` on 404; `ours` when `KIT_VERSION_PATH` exists o
- 1156 (Admin op modules): - `createRepo({ withToken, org, controlRepo, repo, description, permissions }) -> Promise<void>`: `POST /orgs/{org}/repos` (`{ name, description, private: false, auto_init: true }`) inside `withToken({ repositories: [controlRepo], permissions })` (V7: GitHub a
- 1157 (Admin op modules): - `commitBootstrapTree({ client, org, repo, tag, treeEntries, blobs, sleep }) -> Promise<{ sha: string, created: boolean }>`: `blobs` is the `readBlobContents` map, POSTed to the target with `git/blobs` (`sleep` spaces the calls) because tree entries cannot re
- 1159 (Admin op modules): `apply-settings.mjs` exports `applySections(ctx, groups, dependencies) -> Promise<{ ok, summary }>`, `groups` a subset of `'labels' | 'settings' | 'variables' | 'rulesets'` (`settings` is repository, team access, security, Actions and environments, not variabl
- 1161 (Admin op modules): `setup-epic.mjs`:
- 1162 (Admin op modules): - `SETUP_EPIC_MARKER = '<!-- groundwork:setup-epic -->'`; each task body carries `<!-- groundwork:setup-task NN -->`.
- 1165 (Admin op modules): - `findSetupEpic({ client, org, repo, adminBot }) -> Promise<issue|undefined>` (`setup-epic.mjs`): the issue carrying the setup-epic marker, or `undefined`. `bootstrap` calls it in `readSource` on `ours`, under the control-read grant, so an `ours` rerun refuse
- 1168 (Admin op modules): `bootstrap-pass2.mjs` also exports:
- 1169 (Admin op modules): - `run(ctx, { sleep, timeoutMs, pollMs })` takes its test seams in `dependencies`; `bootstrap.run(ctx, { sleep, settingsDependencies })` does the same.
- 1346 (`lib/settings.mjs`): /** @typedef {{ kitInstalled: boolean, codeScanningConfigured: boolean|null, pass2Ran: boolean|null }} Signals   null when unreadable */
- 1356 (`lib/settings.mjs`): | `readSignals(client, repo, { repoKind }) → Promise<Signals>` | `kitInstalled`: `repoKind` is `control`, or `GET .../contents/.github/groundwork/kit-version.txt` on the default branch succeeds (404 = false). `codeScanningConfigured`: `GET .../code-scanning/de
- 1360 (`lib/settings.mjs`): `check.mjs`, `apply-settings` and `settings-plan` share this module; `check` passes when every row is `match` or `deferred`. `check` adds one `codeowners` row for `.github/CODEOWNERS` on the default branch: `match` when every owner is `@<accounts.owner>` (case
- 1433 (14.1 Once per organization (you, about an hour; `d): 7. The agent dispatches `release-please.yml` once (or any PR merges); you merge the resulting release PR so `v0.1.0` exists. Bootstrap refuses to run without a release tag, because projects pin reusable workflows to one.
- 1438 (14.2 Per project): Bootstrap pass 1, in this order:
- 1441 (14.2 Per project): 3. If `absent`, create the repo with `POST /orgs/{org}/repos` (`name`, `description`, `private: false`, `auto_init: true`) through `createRepo` with a token restricted to `groundwork` (2.4). `bootstrap` refuses a `target_repo` equal to the control repository (
- 1449 (14.2 Per project) [also #440]: Workflows triggered by step 5 before step 8: `ci.yml` passes on the stub, `release-please.yml` starts no run (no `push` trigger, 11). The `auto_init` commit carries no workflows (V13). A rerun on `ours` applies the labels, settings and rulesets of the tag in `
- 1452 (14.2 Per project): 4. Agent requests `bootstrap-pass2` (`target_repo` may be the control repository); you approve once. It fails if `scripts/verify` is still the stub. Then: CodeQL default setup, wait until the first CodeQL run on `main` completes (Actions read), add the `code_s
- 1529 (14.4 Adopting an existing repository): - Preflight in `plan`: the `bootstrap` module's `plan` hook (12.1) inspects the target with the `plan` job's token and prints the report in the run summary, so the owner reads it before approving. Failing rows: a default branch other than `main`; an empty repo
- 1532 (14.4 Adopting an existing repository): - The rulesets sync deletes every repository ruleset the kit does not declare and overwrites one named like a kit ruleset; organization rulesets stay. So `apply` deletes only the rulesets the owner named: `replaceRulesets` in `args` holds the names copied from

## docs/spec.md, #437 history: 4 lines

## docs/spec.md, #437: 11 lines
- 51 (2.1 Accounts): | `wimdotgg-admin` | GitHub App (App ID 5782869, client ID `Iv23lipUuaiDCWGAKcYI`) | Installed on all org repos | None. Key only in the control repo's `admin` environment. |
- 53 (2.1 Accounts): App slugs live only in `.github/groundwork/config.json` (`apps.admin`, `apps.agent`, `apps.release`); scripts and rulesets never hardcode them. Bot logins are `<slug>[bot]`. All three Apps are owned by the organization (created at `https://github.com/organizat
- 910 (10.1 Environments): | `admin` | `groundwork` only | `wianvdm` | false | false | branch `main` | secrets `ADMIN_APP_KEY`, `RELEASE_APP_KEY`; vars `ADMIN_APP_CLIENT_ID`, `RELEASE_APP_CLIENT_ID` |
- 1071 (13. Scripts) [also #440]: | `human/inbox.mjs` | `--json` | Epics whose plan needs a step (for `legacyEpics`: without a valid `accepted`), `needs-decision`, protected-path PRs awaiting you (those without the owner's approval on their head; drafts, release PRs, fork PRs and PRs that do n
- 1431 (14.1 Once per organization (you, about an hour; `d): 5. In `groundwork`, create environment `admin` (reviewer you, deployment branch `main`, selected-branches policy, "Allow administrators to bypass" off) and store both App keys and their App IDs or client IDs there.
- 1439 (14.2 Per project): 1. Inspect the repo (`inspectRepo`, 13.1) with the control-repo read grant (12.1). `foreign` fails the run before any write, unless `args` holds `"adopt": true` and the adopt preflight passes (14.4): an existing repo with no `kit-version.txt` that is not the `
- 1464 (14.3 Onboarding: consent, setup state and the owne): - Always excluded, under either answer: billing, org ownership, deletions, agent App key rotation and `admin` environment approvals. They stay in the browser.
- 1499 (14.3 Onboarding: consent, setup state and the owne): | `app-admin` | 14.1.4 | browser | Create and install the admin App |
- 1501 (14.3 Onboarding: consent, setup state and the owne): | `admin-environment` | 14.1.5 | wizard | Environment `admin`: reviewer the owner, `main` only, administrators cannot bypass |
- 1502 (14.3 Onboarding: consent, setup state and the owne): | `admin-secrets` | 14.1.5, tier 3 | wizard | `ADMIN_APP_KEY`, `RELEASE_APP_KEY` and the two App ID or client ID variables |
- 1584 (14.5 Additive adoption: Look, install, On): - Rules: they are the kit's own `.github/groundwork/rulesets/`; only `main` differs, without a bypass actor and without `code_scanning`. They allow changes to covered branches only through a PR with the keeper's Gate green on an up-to-date branch, only squash 

## docs/spec.md, #440 history: 8 lines

## docs/spec.md, #440: 29 lines
- 25 (1. Decisions record): | D5 | You accept once per epic | The planner posts the epic with its plan and sub-issues first; applying `accepted` then authorizes that decomposition. |
- 216 (4.1 Types and hierarchy): | Epic | none | you, manually | A delegated goal. Carries `accepted` and `priority:*`. |
- 285 (4.4 Derived status): | proposed | epic or child without a valid `accepted`, or a parentless task that fails the standalone rules |
- 287 (4.4 Derived status): | ready | accepted ancestor, hotfix lane or standalone task; not blocked; no `issue/N` ref |
- 289 (4.4 Derived status): An Epic carrying a valid `accepted` is never `proposed`: it is `blocked` or `ready`. `next` excludes Epics from claim candidates. Only ancestors of type Epic supply `accepted`.
- 294 (4.5 Checklists): - Accepted ancestor epic, hotfix lane, or standalone task
- 336 (5. Labels): | `accepted` | you only | Epic authorized; for an `epic/E` landing, you read the merged `docs/plans/E.md` before applying it (7.1) |
- 364 (6.1 Roles): | Planner | Turns a goal into an epic with sub-issues, dependencies and a plan comment; runs `plan-lint`; creates `epic/E`, the `plan/E` PR and the draft landing PR | Starts implementation; applies `accepted` |
- 408 (6.4 Leases and takeover): - `next` offers a takeover only while the task passes every status check except `claimed` (4.4). Format is not re-checked; size is re-checked only for standalone tasks. A direct `claim N` on a takeover candidate does not re-check readiness (accepted gap).
- 457 (6.8 Triage of untrusted reports): - **Linked task:** a Feature, Bug or Chore under an open proposed epic (no `accepted`), existing or new.
- 462 (6.8 Triage of untrusted reports): - On "linked task" it creates the task from the 4.3 template, with parent, type and the line `Reported in #<report>` in `## Context`, so `inbox` sees the link. A new epic is proposed only. The agent applies no owner-only label (5); the task stays out of `next`
- 544 (7.1 Epic branches): | `plan/E` to `epic/E` | Only an added or modified `docs/plans/E.md`; one `Epic: #E` line; valid Epic body; no closing keyword; `accepted` not yet needed | Squash | Green checks; you then read the merged plan and apply `accepted` | Now |
- 546 (7.1 Epic branches): | `epic/E` to `main` | The whole Epic, with `docs/plans/E.md` at the head and one `Epic: #E` line; needs E's own `accepted`; no closing keyword; exempt from the size cap | One squash | Second-agent review of the current head, then your approval | Now |
- 550 (7.1 Epic branches): 2. **Approval:** the branch proves nothing; anyone with write access can create `epic/E`. Only your `accepted` label approves an Epic.
- 551 (7.1 Epic branches): 3. **Availability:** every row is usable. An accepted Epic without `epic/E` keeps working on `main`. Overhaul Epic #334 collects on `epic/334`. It predates plan files: its `accepted` label is its plan approval, it has no `docs/plans/334.md`, and it lands twice
- 552 (7.1 Epic branches): 4. **Order:** the planner session creates `epic/E` at `main`'s head and opens the ready `plan/E` PR; that PR merges; you read the plan and apply `accepted`; the planner session opens the draft landing PR `epic/E` to `main`; children merge; `sync/E` brings `mai
- 558 (7.1 Epic branches): 10. **Updating:** a child merges `origin/epic/E`, its own base; the Epic ruleset refuses a branch that is behind. Never rebase or force-push. Children are judged by the validators at `epic/E`'s head, so a rule changed on `main` reaches them only with the next 
- 569 (You read the merged plan and apply accepted; the p): # You read the merged plan and apply accepted; the planner opens draft PR #55.
- 610 (7.2 Gate): A listed Epic (`legacyEpics`) with a branch `epic/E` needs no open Epic or plan PR for its children, and its `issue/L` may target `main` when L is open, unblocked and its `## Touches` has the line `lands epic/E`; that landing needs the owner's size and integri
- 618 (7.2 Gate): **Second-agent review.** A PR to `main`, Dependabot PRs included, needs a comment review that covers its current head, by a second agent from another session. A review covers the commit it was made on and every later head that is reached from it only by clean 
- 624 (7.2 Gate): | `legacyEpics` | `[]` | Epics approved by label. A listed open Epic keeps valid owner `accepted` ancestry until its final cleanup, and no `plan/E` is invented for it (B1) |
- 694 (8.3 `pr-metadata.yml`): - The issue is valid (`needs-format` absent), authored by a trusted account, under an epic with a valid `accepted`, a hotfix, or a standalone task, with no open blockers. A child names known criteria of its nearest Epic in `Serves`. When an unclosed comment hi
- 704 (8.3 `pr-metadata.yml`): `scripts/gate/metadata.mjs` reuses `evaluateWithPolicy` with the Gate policy. Epics in `legacyEpics` keep valid owner `accepted` ancestry and are exempt from open `epic/E`/`plan/E` checks on PRs into `epic/E`; unlisted Epics require an owner-approved merged pl
- 1029 (12.1 `admin-run.yml`): Access-token request keys are the snake_case names GitHub reports in `X-Accepted-GitHub-Permissions` (repository Variables is `actions_variables`; Issue types is `issue_types`).
- 1242 (`lib/config.mjs`): *   legacyEpics: number[], checks: { required: string[] }, protected: string[], dependency: { majorApproval: 'on'|'off' } }} Config */
- 1304 (`lib/issue-model.mjs`): *   epicPlan?: { epic, approved, openPlanPr, next, reviewStep, sequence },   only when the nearest Epic is neither in `legacyEpics` nor baselined
- 1322 (`lib/issue-model.mjs`): | `isLegacyEpic(epic, config) → boolean`; `epicPlanOf(client, repoRef, epic, { config, plans? }) → Promise<EpicPlan\|null>` | `null` for an Epic in `legacyEpics`; one read per Epic while callers share `plans`. The read is `loadEpicPlan` in `lib/epic-plan.mjs`;
- 1451 (14.2 Per project): 3. You apply `accepted` to "Project setup". Agents choose the stack, fill `scripts/verify`, add ecosystems to Dependabot, define hotspots, and write the README. If the project deploys, they move `scripts/stubs/deploy/` to `scripts/`, replace the bodies and lis
- 1640 (17. Security model): - **Accepted residual risks:** an agent running as your OS user could in principle read browser session data; one App identity means agents are distinguished only by session id; `pull_request` workflow YAML comes from the PR (gated by CODEOWNERS before `main`,

## docs/plans/README.md, #397: 1 lines
- 14 (Epic plans) [also #440]: The owner approves the current head of the `plan/E` PR, then it merges. The children can start when the file on `epic/E` is that approved version. Until #389, `PR metadata` also asks for the owner's `accepted` label on the Epic.

## docs/plans/README.md, #440: 1 lines
- 5 (Epic plans): An Epic outside `legacyEpics` needs the file before its children can start, for their order and for its landing. An `issue/N` PR neither needs nor edits a plan.

## .claude/skills/groundwork-planner/SKILL.md, #397: 2 lines
- 25 (Never) [also #440]: - Apply `accepted`, `priority:*`, `size-exception`, `no-issue` or `integrity-exception`. The owner approves the plan.
- 50 (Loop) [also #440]: - Stop until the owner has approved its current head; any later push needs a new approval. Then merge it with `node scripts/agent/token.mjs exec -- gh pr merge <PR> --squash`. Until #389 the owner also applies `accepted` to the Epic for `PR metadata`.

## .claude/skills/groundwork-planner/SKILL.md, #440: 1 lines
- 60 (Escalation): Raise `needs-decision` on the epic, with the question and options in a comment on the epic, when a rule conflicts with the goal or a plan contradicts a decision record (link the record). A goal that needs a new epic (it falls outside every accepted epic's succ

## .claude/skills/groundwork-triage/SKILL.md, #440: 3 lines
- 24 (Never): - Write any label: no `--label`, `--add-label` or `--remove-label` on any command, no label subcommand. `accepted`, `priority:*`, `size:*` and `needs-format` are never yours, and triage adds no label of its own. A task the planner needs sized gets its `size:*`
- 31 (Never): - Create a task under an epic that is accepted or has an approved plan, a task without a parent, or a task without `Reported in #<report>` in `## Context`.
- 70 (Linked task): 1. Pick the parent: an open Epic that is neither accepted by its label nor has an approved plan (`docs/plans/E.md` on `epic/E`, from a merged `plan/E` PR). Find it with `node scripts/agent/token.mjs exec -- gh issue list --state open --search "type:Epic"`. Che

## .claude/skills/groundwork-worker/SKILL.md, #397: 1 lines
- 38 (Definition of Done): - `Check` green, tests added.
