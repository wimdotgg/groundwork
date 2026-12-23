# Context part 06: Stages and changeover
This document defines the 12 approved overhaul stages (`S0` through `S6D`), the 94 tasks, stage locks, transition bridges (`B1` through `B35`), changeover rules, stop/finish procedures, and baseline module disposition agreed on 2026-12-22.

## Approved scope and epic shape

The owner approved the entire overhaul plan (`S0` through `S6D`) on 2026-12-22: **1 Epic, 12 stage issues, and 94 tasks (107 issues total)**. Depth 3 is allowed because the Epic has more than 12 tasks.

**Identifier legend:** `S0`–`S6D` name the 12 stages (and `<stage>-<n>`, `<stage>-G` gate, `<stage>-P` probe, `<stage>-LD` landing, `<stage>-C` closing, `<stage>-F` final task); a stage branch is named `epic/<stage issue number>`, for example `epic/339` for stage 3. `E1`–`E10` are this Epic's success criteria; `B1`–`B35` are rule-transition bridges; `A1`–`A19` are live platform probes (Context part 07); `D1`–`D5` and `Q1`–`Q7` are owner roadmap decisions and design questions (Context parts 01 and 02); `K1`–`K2`, `C1`–`C12`, and `SS-1`–`SS-8` are baseline defects, and `RE1`–`RE12` are baseline review issues (Context part 08); `D7` is the current spec decision requiring PRs to target `main`.

- **Stage issue type:** `Feature` (from `.github/groundwork/templates/feature.md`), never `Epic` (`next` stops walking at nested Epics, and `inbox` would list every stage under epics awaiting acceptance). No `size:*` label goes on a stage issue.
- **Task types:** `Feature`, `Bug`, or `Chore`. No `Spike` is used in this Epic because `release --merged` requires a Spike's direct parent to be an `Epic` until `S2-5` updates that check.
- **Stage order:** `S0 -> S1A -> S1B -> S2 -> S3 -> S4A -> S4B -> S5 -> S6A -> S6B -> S6C -> S6D`.
- **Stage closing:** a branch stage's `-C` follows its `-LD`; the session that merges the closing task runs `node scripts/agent/token.mjs exec -- gh issue close <stage> --reason completed` right after `release.mjs --merged`. The next gate verifies it and closes it if missed. Never close a stage issue early (`next` skips children of closed issues).

### Epic criteria (`E1` to `E10`)

| ID | Outcome | Stages |
|---|---|---|
| `E1` | Every block states what failed, why, and the next step where the agent reads it | `S1A` |
| `E2` | A plain request gets an issue before implementation; a small standalone issue merges without a wrapper epic | `S1B` |
| `E3` | An epic collects its children on `epic/N` and lands on `main` as one squash | `S2` |
| `E4` | The reviewed defects are repaired and PR `#333` has an outcome | `S1B` (`S1B-K2`), `S3` |
| `E5` | One trusted `Gate` check decides merges to `main`, including a second agent's review of the current head; children merge on checks alone | `S4A`, `S4B` |
| `E6` | Approved work finishes without an open session | `S5` |
| `E7` | Any public repository can be checked read-only and adopted additively, with two Apps and visible drift | `S6A`, `S6B` |
| `E8` | `wianvdm/winzelle-projects` runs on groundwork; no existing issue, label, ruleset, or deploy changed without the owner's per-item decision | `S6C` |
| `E9` | The admin runner and the transitional rules of this epic are retired | `S6D` |
| `E10` | Any session on any device can resume from the epic, and the repository works after every stage | All gates, closings, `S0`, `S6D-F` |

### Key order and structure moves

Compared with earlier drafts, the contract places work where dependencies and safety require it:

| Move | Reason |
|---|---|
| Live probes move into the stage they validate (`S2-P`, `S4A-P1`, `S4A-P2`, `S5-P`, `S6B-P`) | Avoids ~21 manual owner steps before the first code relief (`S0-1`, `S0-2`, `S1A-1`); parking a stage parks its probes |
| `A13` (static deny check) placed in `S0-2` | Local workspace check; no owner step required |
| `A16` (identity per session kind) placed in `S2-P` | Shares the disposable test App created for `A2`; does not delay `S1B` |
| `A19` (ruleset import) placed in `S4A-P2` | First needed for the `Gate` rulesets |
| `K2` (`protected-labels` event policy as code) moved from `S3` into `S1B-K2` | Owner selected policy-as-code; must land before the first `S2-C` settings apply so sync does not overwrite manual policy |
| `S1A-3` (`next` skips blocked tasks from list payload) added early | Prevents ~1,000 API calls per `next` run across a 94-task epic |
| Five stage landings and their support tasks added (`S2-8`, `S2-9`, `S4A-6`, five `-LD` tasks) | One owner review per stage from stage 3 where safe; stages 3, 4A, 5, 6A and 6B collect build tasks on `epic/<stage>` and land as one squash |
| `S1B-H` (Claude Code pre-edit hook) approved by owner | Normal task in `S1B`, Claude Code only |
| `S4` split into `S4A` (build `Gate` off by default) and `S4B` (cutover and delete old jobs/labels) | Respects the 12-child parent limit and isolates cutover risk |
| `S6` organized in four stages (`S6A`, `S6B`, `S6C`, `S6D`) | Covers Look/additive install, two-App drift/migrations, `winzelle-projects` conversion, and admin-runner retirement |
| Opening gate absorbed into opening probe/rehearsal for `S2`, `S4A`, `S5`, `S6B`, `S6C` | Removes five pure-ceremony gate issues (`S2-G`, `S4A-G`, `S5-G`, `S6B-G`, `S6C-G`); `S2-P`, `S4A-P1`, `S5-P`, `S6B-P`, and `S6C-1` run the gate re-check first |
| Early Look (`S6A-L`) runs immediately after `S6A-2` | Target repository facts shape `S6A-3` through `S6A-6` |
| Final bridge removal (`S6D-F`) placed inside `S6D` | The epic has 12 stage slots (`S0`..`S6D`); no 13th stage is possible |

## Stage locks

```
main stage:   <prev>-C -> <stage>-G (or opening probe/rehearsal) -> build tasks -> <stage>-C
branch stage: <prev>-C -> main-first tasks -> creator -> first sync -> branch tasks -> <stage>-LD -> main-tail tasks -> <stage>-C
```

- Dependency links sit on tasks only (never on stage issues). Every task holds a direct open blocker in the chain.
- `S0-2` acts as the gate for `S1A`.
- **Landing lock:** `-LD` is blocked by the last branch tasks; `-C` and every later stage task are blocked by `-LD` directly or through the chain. A landing PR passes only when it closes an open, unblocked landing task and every other open task of that stage is blocked by it. The next stage's first task stays blocked by `-C`.
- **Gate duties** (`S1B-1`, `S3-1`, `S4B-G`, `S6A-1`, `S6D-G`, plus the gate check inside `S2-P`, `S4A-P1`, `S5-P`, `S6B-P`, `S6C-1`): append a dated entry to `docs/overhaul/log.md` verifying that (1) the prior stage issue closed `completed` and answered the 7 invariant questions, (2) every task in the entering stage was re-checked against current `main` (Touches, line estimate, acceptance criteria, blockers), (3) every applicable bridge `B1`..`B35` is an acceptance criterion on its carrying task, (4) `plan-lint <epic>` passes, (5) upcoming owner steps and entry conditions are listed, and (6) one dated line is added to the Epic's `## Decisions` after merge.
- **Closed-blocker rule:** closing a blocker (`completed` or `not planned`) unlocks dependent tasks (`issue-model.mjs`), so probe tasks stay open with `needs-decision` until every probe has a result or fallback.

## Transition bridges (`B1` to `B35`)

CI validators run from the PR base commit, so a PR is judged by existing base rules until the new rules merge. These 35 bridges ensure no task of this Epic becomes unclaimable or unmergeable mid-flight:

| ID | Rule changing | Changed by | Risk to open Epic tasks | Bridge | Carried by |
|---|---|---|---|---|---|
| `B1` | `accepted` on ancestor Epic | `S4B-10`, `Gate` | Readiness switches to merged `plan/E` PR; this Epic has none | Config key `legacyEpics: [<epic>]`; open listed Epics still use valid `accepted` label | `S4A-1`, `S4A-3`, `S4B-10`, `S6D-F` |
| `B2` | `accepted` label in `labels.json` | `S4B-11` | `apply-settings` deletes undeclared labels | Keep `accepted` in `labels.json` and `labelActors` until `S6D-F` | `S4B-11`, `S6D-F` |
| `B3` | Label validity | `S4B-11` | None (`validLabels` reads timeline actors) | Keep `validLabels` | `S4B-11` |
| `B4` | `Serves` parent check | `S1B-1`, `S1B-3` | Checking `Serves` against direct parent fails on depth-3 stage `Feature` | Check `Serves` against nearest ancestor of type `Epic` | `S1B-3` |
| `B5` | Standalone tasks in `next` | `S1B-3` | Wider candidate list could offer stage grouping issues | Issues with sub-issues are never offered or claimable | `S1B-3` |
| `B6` | Branch base in `claim` | `S2-2`, `S2-8` | Hardcoding `epic/<parent>` would break this Epic | Use an existing, unlanded `epic/E` for an Epic, or `epic/<stage>` for a grouping Feature's tasks; otherwise `main`. Never create `epic/<this-epic>` | `S2-2`, `S2-8` |
| `B7` | Allowed PR base | `S2-3`, `S2-9`, `S4A-3`, `S4A-6` | Requiring `epic/E` base would reject this Epic's PRs | Branch-exists rule; both `main` and `epic/<stage>` pass for children of a label-accepted Epic; Gate applies this to `legacyEpics` children | `S2-3`, `S2-9`, `S4A-3`, `S4A-6` |
| `B8` | Plan file and landing PR | `S2-1`, `S2-3`, `S2-9` | Could demand `docs/plans/E.md` on non-epic PRs | Epic plan rules apply only to `epic/E`; a grouping Feature's landing needs no plan file because the Epic's `accepted` label, later `legacyEpics`, is its plan approval | `S2-3`, `S2-9` |
| `B9` | Protected `/docs/plans/` | `S2-1` | Putting Epic logs there would require owner review on every gate | Keep overhaul logs and records in `docs/overhaul/` | `S0-1`, `S2-1` |
| `B10` | Required check names | `S4B-8`, `S4B-A`, `S4B-9` | Removing old jobs or requiring `Gate` out of order blocks all PRs | Merge `S4B-8` (rulesets) -> owner apply/read-back + `S4B-A` lands on `Gate` -> `S4B-9` drops old jobs; no stage branch is open from `S4B-8` to `S4B-A` | `S4B-A`, `S4B-G` |
| `B11` | `Gate` fault after cutover | `S4B-A` onward | Broken `Gate` blocks its own repair PR | `Q3 = A`: owner temporarily disables ruleset for one recorded repair PR | `S4B-A` |
| `B12` | Merge queue retirement | `S5-3` | Docs/skills still say "enqueue" | Keep `gh pr merge --auto --squash` (arms auto-merge without queue); update docs in same PR | `S5-3`, `S5-C` |
| `B13` | Up-to-date `main` branches | `S5-3` | Advancing `main` invalidates reviews (`dismiss_stale_reviews_on_push`) | `S4A-Q1` encodes `A7` clean-update behavior and whether a landing approval survives a sync after `S5-C`; if `A7` fails, request approval again | `S4A-Q1`, `S5-3` |
| `B14` | Reviewer line | `S4A-Q1`, `S4B-Q2` | Misread line blocks merge after cutover | Keep exact `Reviewer: <model>/<harness> · session <id>` and current-head rule; drill before apply | `S4A-Q1`, `S4B-A` |
| `B15` | PR size limits (400 lines) | `S2-4`, `S2-9`, `S4A-4`, `S4A-6` | `S0-1`, `S4B-11`, `S6D-1`..`S6D-3` exceed 400 lines; a landing contains the whole stage | `S0-1` uses owner `size-exception` on the pull request. Later oversized tasks use Gate exceptions. A landing is exempt by its valid branch pair, never by label | `S2-9`, `S4A-4`, `S4A-6`, `S4B-A` |
| `B16` | Test/fixture deletions | `S4A-4` | `S4B-11`, `S6D-1`..`S6D-3` delete tests/fixtures | `Gate` recorded integrity exception naming deleted files before owner review; landing integrity is judged from `main` over the whole stage | `S4A-4`, `S4B-A` |
| `B17` | `size:S`, `size:M` | `S5-1` | Renaming strands open tasks | Preserve `size:S` and `size:M` names and semantics | `S5-1` |
| `B18` | Titles and issue headings | `S1B-1`, `S1B-2`, `S2-1`, `S4A-3` | Adding required headings marks open issues `needs-format` | Only relax; `REQUIRED_HEADINGS`, `TITLE_TYPES`, and State fields gain nothing while Epic is open | `S1B-1`, `S4A-3` |
| `B19` | Config keys | `S4A-1`, `S5-1`, `S6B-3`, `S6D-8`, `S6D-F` | Unknown/missing key breaks config loader | `S4A-1` accepts old and new; keys leave config before loader; `accounts.agent` never changes; `S6D-8` removes `apps.admin` and `app:admin` together; `S6D-F` removes `legacyEpics` from config and loader | `S4A-1`, `S6B-3`, `S6D-8`, `S6D-F` |
| `B20` | Settings keys | `S4B-8`, `S6B-1`, `S6B-3` | `settings-plan` reads PR settings with base loader | Land loader support one PR before new key (`S6B-1` before `S6B-3`) | `S6B-1` |
| `B21` | Scripts run from worktree | `S2-2`, `S2-5`, `S4B-10`, `S6D-1` | Stale worktree uses old claim/check scripts | Always `git fetch`, then merge `origin/main`, or `origin/epic/<stage>` when the task's base is a stage branch, before claim/resume/ready | `S0-1`, all gates |
| `B22` | `next` API call load | Epic size (94 tasks) | ~11 calls per task risks API budget without retry | `S1A-3` skips blocked tasks from list payload; until then use `claim N` from the Epic | `S1A-3` |
| `B23` | `release --decision` | `S1A-2` | Never checks/sets `needs-decision` label | Refuse with next step if issue lacks `needs-decision` | `S1A-2` |
| `B24` | Actions policy (`K2`) | `S1B-K2`, `S2-C` | Full settings sync could overwrite manual policy | Policy-as-code lands in `S1B-K2` before first apply in `S2-C`; read back after apply | `S1B-K2`, `S2-C` |
| `B25` | Edit hook (`S1B-H`) | `S1B-H` | Could block workers or probe notes | Allow on `issue/N`, `epic/N`, `plan/N`, `sync/N`, ignored paths, and outside repo; fail open with warning | `S1B-H` |
| `B26` | Deny rules and hooks | `S3-6`, `S3-7` | New deny pattern could match epic commands | Test section 7 `gh` commands against updated rules | `S3-6` |
| `B27` | Dependabot rules | `S3-2`, `S4A-3`, `S5-4` | Affects PR `#333` only | Explicit `#333` recovery path in `S3-C` | `S3-2`, `S3-C` |
| `B28` | Release flow | `S2-7`, `S5-5` | A branch stage must not hold a release before any behaviour reaches `main` | Each closing task carries "release may go". For a main stage hold from its first behaviour PR; for a branch stage hold only from landing until `-C`. Before landing an urgent release needs no revert; afterwards use Epic resume step 14 | Every stage closing task |
| `B29` | `plan-lint` overlap check | `S2-5` | Stricter Touches check (`SS-1`) could flag this Epic | Run updated `plan-lint` on this Epic and adjust Touches in `S2-5` if needed | `S2-5` |
| `B30` | Stale-work rules | `S5-1` | Locked future tasks sit open for weeks | Stale checks apply to claimed drafts and ready PRs only | `S5-1` |
| `B31` | Settings applies | `S6D-1`..`S6D-3` | No later task can run the admin runner | Last admin apply is in `S6D-G` at latest; `S6D-8`/`S6D-F` need no admin apply | `S6D-G` |
| `B32` | `apply-settings` in `6B`/`6C` | `S6B-3` | Migrated keys break runner while projects still use it | Keep `apply-settings` and `check` tests green on migrated files until `S6D-3` | `S6B-3` |
| `B33` | Stage branches | `S2-8`, `S2-9`, `S4A-6`, `S5-3` | An open task loses its valid base, or the sweep updates a landing head directly | Both bases pass for tasks of a label-accepted Epic; any PR to `main` with head `epic/N` gets `sync/N`, never a direct head update; removed by `S6D-10`, then resolver and Gate pair rule by `S6D-F` | `S2-9`, `S4A-6`, `S5-3`, `S6D-10`, `S6D-F` |
| `B34` | Landing lock | `S2-9`, `S4A-6` | A landing closes while sibling work remains open | `-LD` follows the branch tasks; `-C` follows `-LD`; the next stage follows `-C`; a landing closes only an open, unblocked leaf that blocks every other open stage task | Every `-LD`, `S2-9`, `S4A-6` |
| `B35` | Landing PR lifecycle | `S2-8`, `S2-9` | A landing is drafted, leased, or lost after a branch child merges | Landing PR is ready with no lease; `claim` and `release --decision` print the next step without changing it; `resolve-thread` accepts it; branch children close through `release --merged` and are not offered while open | `S2-8` |

## Stage breakdown and 94-task index

Line numbers in `Touches` (`X*` expands to `X.mjs` and `X.test.mjs`) are estimated changed lines; `!` marks PRs exceeding 400 lines that require an exception.

### Stage 0 (`S0`): Prove first (2 tasks)

**Goal:** Commit the overhaul context documents (`S0-1`) and verify the local baseline plus the local `A13` deny probe (`S0-2`). `S0-2` serves as the entry gate for `S1A`.

| ID | Task | Type, size | Lines | Blocked by | Touches | Source | Lands on |
|---|---|---|---|---|---|---|---|
| `S0-1` | Commit the overhaul context documents | Chore M | 1900! | none | `docs/overhaul/README.md`, `01-goal-and-decisions.md`..`09-platform-facts-and-rejected-ideas.md`, `docs/overhaul/log.md` | Epic context | `main` |
| `S0-2` | Local baseline and probe kit (closes `S0`, gate for `S1A`) | Chore M | 250 | `S0-1` | `docs/overhaul/probes/README.md`, `docs/overhaul/probes/local.md`, `docs/overhaul/log.md` | Stage 0 local baseline; `A13` | `main` |

- **Owner steps:** apply `size-exception` on the `S0-1` pull request, not its issue, after the session requests it with one PR comment and accept the Epic. **Back-out:** revert `S0-1`/`S0-2`; repository code is unchanged.

### Stage 1a (`S1A`): See why it stopped (4 tasks)

**Goal:** Print validator reasons in job logs (`E1`), improve agent recovery diagnostics (`SS-5`, `SS-6`), and reduce `next` API calls (`B22`).

| ID | Task | Type, size | Lines | Blocked by | Touches | Source | Lands on |
|---|---|---|---|---|---|---|---|
| `S1A-1` | Print validator reasons in the job log | Bug M | 180 | `S0-2` | `scripts/lib/ci*`, `docs/spec.md` | 1a PR 1; `RE4` | `main` |
| `S1A-2` | Recovery diagnostics; refuse `release --decision` without label | Bug M | 330 | `S0-2` | `scripts/agent/checkpoint*`, `resume*`, `release*`, `resolve-thread*` | 1a PR 2; `SS-5`, `SS-6`, `B23` | `main` |
| `S1A-3` | `next` skips blocked tasks from the list payload | Chore S | 130 | `S0-2` | `scripts/agent/next*` | `B22` | `main` |
| `S1A-C` | Stage 1a evidence (closes `S1A`) | Chore S | 80 | `S1A-1`, `S1A-2`, `S1A-3` | `docs/spec.md`, `docs/workflow.md`, `docs/overhaul/log.md` | 1a PR 3 | `main` |

- **Owner steps:** approve protected `scripts/lib/ci*` in `S1A-1`. No settings apply needed. **Back-out:** revert `S1A-C` and diagnostic PRs; exits and summaries revert cleanly.

### Stage 1b (`S1B`): Chat makes the issue (7 tasks)

**Goal:** Support parentless standalone tasks (`E2`), fix PR-only `needs-decision` (`SS-2`), ship `gw start` (`S1B-4`) and the Claude Code pre-edit hook (`S1B-H`), and codify the `protected-labels` event policy (`S1B-K2`).

| ID | Task | Type, size | Lines | Blocked by | Touches | Source | Lands on |
|---|---|---|---|---|---|---|---|
| `S1B-1` | Entry gate and standalone body syntax | Feature M | 320 | `S1A-C` | `scripts/lib/issue-model*`, `scripts/ci/issue-format*`, `docs/overhaul/log.md` | Gate; 1b PR 1 | `main` |
| `S1B-2` | Explain standalone and child `Serves` in both template sets | Chore M | 160 | `S1B-1` | `.github/groundwork/templates/{feature,bug,chore,spike}.md`, `.github/ISSUE_TEMPLATE/{feature,bug,chore,spike}.yml`, `scripts/lib/templates.test.mjs` | 1b PR 2 | `main` |
| `S1B-3` | Standalone tasks become claimable and mergeable | Feature M | 400 | `S1B-2` | `scripts/agent/next*`, `scripts/ci/pr-metadata*`, `scripts/ci/fixtures/pr-metadata.json`, `scripts/lib/issue-model*`, `docs/spec.md`, `AGENTS.md` | 1b PR 3; `SS-2`, `RE3` | `main` |
| `S1B-4` | `gw start` | Feature M | 310 | `S1B-3` | `scripts/gw*`, `scripts/kit-update*`, `AGENTS.md`, `README.md` | 1b `gw start` PR | `main` |
| `S1B-H` | Claude Code hook: no first edit without an issue | Feature M | 250 | `S1B-4` | `scripts/agent/edit-guard*`, `.claude/settings.json`, `AGENTS.md` | Approved 2026-12-22 | `main` |
| `S1B-K2` | `protected-labels` event policy as code | Bug M | 390 | `S1B-3` | `.github/groundwork/settings.json`, `scripts/lib/settings*`, `scripts/groundwork/apply-settings*`, `scripts/groundwork/check.test.mjs`, `scripts/owner/setup*`, `docs/setup.md`, `docs/spec.md` | `K2` (`D1 = A`); moved from Stage 3 | `main` |
| `S1B-C` | Stage 1b evidence (closes `S1B`) | Chore S | 120 | `S1B-H`, `S1B-K2` | `docs/spec.md`, `docs/workflow.md`, `README.md`, `docs/overhaul/log.md` | 1b PR 4 | `main` |

- **Owner steps:** approve protected paths (`scripts/lib/`, `scripts/ci/`, `.github/`, `.claude/`, `AGENTS.md`, `scripts/groundwork/`, `scripts/owner/`). **Back-out:** revert `S1B-3` and dependents together; existing standalone issues stay open as data while accepted-Epic work continues.

### Stage 2 (`S2`): Whole epics on today's checks (11 tasks)

**Goal:** Add `epic/N`, `plan/N`, `sync/N`, child base selection, explicit child close, aggregate Epic size exemption, and `epic/*` ruleset (`E3`). Absorbs gate check into `S2-P`.

| ID | Task | Type, size | Lines | Blocked by | Touches | Source | Lands on |
|---|---|---|---|---|---|---|---|
| `S2-P` | Stage 2 gate and live probes (one owner sitting) | Chore M | 300 | `S1B-C` | `docs/overhaul/probes/stage-2.md`, `docs/overhaul/log.md` | Gate + `A1` `A2` `A3` `A4` `A5` `A11` `A14` `A16` | `main` |
| `S2-1` | Epic contract and plan file | Chore M | 300 | `S2-P` | `docs/spec.md`, `AGENTS.md`, `.github/pull_request_template.md`, `.github/CODEOWNERS`, `docs/plans/README.md` | 2 PR 1 | `main` |
| `S2-2` | Branch and base selection | Feature M | 380 | `S2-1` | `scripts/agent/claim*`, `scripts/agent/next*`, `scripts/lib/issue-model*` | 2 PR 2 | `main` |
| `S2-3` | Branch pairs and plan content | Feature M | 400 | `S2-2` | `scripts/ci/pr-metadata*`, `scripts/ci/fixtures/pr-metadata.json`, `scripts/lib/issue-model*`, `docs/spec.md` | 2 PR 3 | `main` |
| `S2-4` | Epic and sync size | Feature M | 240 | `S2-3` | `scripts/ci/pr-size*`, `docs/spec.md`, `docs/workflow.md` | 2 PR 4 | `main` |
| `S2-5` | Plan and child lifecycle | Feature M | 400 | `S2-2` | `scripts/agent/plan-lint*`, `release*`, `checkpoint*`, `resume*` | 2 PR 5; `SS-1` | `main` |
| `S2-6` | Epic rules and combined checks | Feature M | 360 | `S2-4` | `.github/groundwork/rulesets/epic-branches.json`, `.github/groundwork/settings.json`, `.github/workflows/ci.yml`, `scripts/kit-update*`, `scripts/lib/settings*`, `docs/setup.md` | 2 PR 6 | `main` |
| `S2-7` | Landing, sync, and release unit | Feature M | 400 | `S2-5`, `S2-6` | `scripts/ci/pr-metadata*`, `scripts/agent/release*`, `.github/workflows/release-please.yml`, `docs/spec.md` | 2 PR 7 | `main` |
| `S2-8` | Collect a grouping issue's tasks on its own branch | Feature M | 380 | `S2-7` | `scripts/lib/issue-model*`, `claim*`, `release*`, `next*`, `review-queue*` | Stage-branch support | `main` |
| `S2-9` | Validate and size a grouping issue's landing | Feature M | 305 | `S2-8` | `scripts/ci/pr-metadata*`, `pr-size*`, `fixtures/pr-metadata.json`, `resolve-thread*`, `docs/spec.md`, `AGENTS.md` | Stage-branch support | `main` |
| `S2-C` | Settings apply, read-back, ordinary and stage-branch drills (closes `S2`) | Chore M | 180 | `S2-9` | `docs/spec.md`, `docs/workflow.md`, `README.md`, `docs/overhaul/log.md` | 2 PR 8 | `main` |

- **Interim trade-off (`D5 = A`, accepted by owner):** Until Stage 4 introduces keeper Gate, `epic/*` workflows run from the epic head and `.github/` changes rely on the owner's landing review.
- **Owner steps:** sitting for `S2-P` (disposable repos + two test Apps, 7 steps); approve protected PRs (`S2-1`..`S2-9`); export rulesets, run `check`, approve settings apply in `S2-C`, read back `allow_merge_commit: true`, squash-only `main`, `epic/*` ruleset, and `K2` policy; accept and close the ordinary two-child drill epic. The second drill uses the label route with one grouping Feature and three tasks: a protected-path child, its landing task, and a later sibling. The child merges without owner review, the landing is refused before the child closes, one squash lands after owner approval, and the later sibling claims onto `main`. `plan-lint` reports `depth` on the drill Epic; this is expected and recorded. The owner adds one `accepted` label, one landing approval, and one close. **Back-out:** stop new Epics and stage branches, finish or close open ones, restore exported rulesets/settings, and revert activation.

### Stage 3 (`S3`): Defect repairs (9 tasks)

**Goal:** Repair all accepted baseline defects (`K1`, `C1`, `C2`, `C5`, `C8`, `SS-3`, `SS-4`, `SS-8`, `RE11`, `RE12`) and recover PR `#333` (`E4`).

| ID | Task | Type, size | Lines | Blocked by | Touches | Source | Lands on |
|---|---|---|---|---|---|---|---|
| `S3-1` | Entry gate and repair contracts; creates `epic/339` before enqueue | Chore S | 160 | `S2-C` | `docs/spec.md`, `docs/overhaul/log.md` | Gate; 3 PR 1 | `main` |
| `S3-2` | Dependabot evidence from commit trailers | Bug M | 280 | `S3-1` | `scripts/ci/pr-metadata*`, `scripts/ci/fixtures/pr-metadata.json`, `scripts/agent/review-queue*` | 3 PR 2; `K1` | `epic/339` |
| `S3-3` | `test-integrity` repairs | Bug M | 280 | `S3-1` | `scripts/ci/test-integrity*`, `scripts/ci/fixtures/test-integrity.json` | 3 PR 3; `C1`, `C8` | `epic/339` |
| `S3-4` | Unclosed comments and invalid hotspots | Bug M | 180 | `S3-1` | `scripts/lib/markdown*`, `scripts/lib/config*` | 3 PR 4; `C2`, `C5` | `epic/339` |
| `S3-5` | Orphan branches behind fork refs | Bug S | 100 | `S3-1` | `scripts/human/inbox*` | 3 PR 5; `SS-3` | `epic/339` |
| `S3-6` | Clustered flags, Git Bash commands, setup wording | Bug S | 120 | `S3-1` | `.claude/settings.json`, `scripts/groundwork/deny-rules.test.mjs`, `README.md`, `docs/setup.md`, `docs/adopt.md`, `docs/spec.md` | 3 PR 6; `SS-4`, `SS-8`, `RE12` | `epic/339` |
| `S3-7` | Fresh-clone hooks skip with a next step | Bug M | 180 | `S3-2`, `S3-3`, `S3-4`, `S3-5`, `S3-6` | `scripts/agent/token*`, `scripts/agent/checkpoint*`, `.claude/settings.json`, `docs/setup.md` | 3 PR 7; `RE11` | `epic/339` |
| `S3-LD` | Land stage 3 on `main` | Chore S | 0 | `S3-7` | none of its own; lands `epic/339` | Stage landing | `main` |
| `S3-C` | Stage 3 evidence and `#333` recovery (closes `S3`) | Chore S | 100 | `S3-LD` | `docs/spec.md`, `docs/adopt.md`, `docs/overhaul/log.md` | 3 PR 8; PR `#333` | `main` |

- **Owner steps:** approve the stage landing once; after the landing, comment `@dependabot rebase` on PR `#333` and approve its 11 workflow files (a separate session reviews and enqueues). **Back-out:** before landing, discard the branch; after landing, revert the one stage squash. PR `#333` recovery is separate.

### Stage 4A (`S4A`): Build Gate beside today's checks (11 tasks)

**Goal:** Build the keeper `Gate` evaluators and trusted `workflow_run` workflows (`E5`), off by default unless `GATE_MODE` is `shadow` or `active`. Includes `S4A-Q1` (second-agent review on `main` PRs including Dependabot PRs, not release PRs). Absorbs gate check into `S4A-P1`.

| ID | Task | Type, size | Lines | Blocked by | Touches | Source | Lands on |
|---|---|---|---|---|---|---|---|
| `S4A-P1` | Stage 4A gate; Judge, Apps, and secrets probes | Chore M | 300 | `S3-C` | `docs/overhaul/probes/stage-4-apps.md`, `docs/overhaul/log.md` | Gate + `A6` `A12` `A17` (lists open Epics for `legacyEpics`) | `main` |
| `S4A-P2` | Approval reuse and ruleset import probes; creates `epic/340` before enqueue | Chore M | 250 | `S4A-P1` | `docs/overhaul/probes/stage-4-approvals.md` | `A7` `A9` `A19` | `main` |
| `S4A-1` | `Gate` contract, compatible config, `legacyEpics` key | Feature M | 380 | `S4A-P2` | `docs/spec.md`, `AGENTS.md`, `docs/workflow.md`, `.github/groundwork/config.json`, `.github/CODEOWNERS`, `scripts/lib/config*` | 4 PR 1; `B1` | `epic/340` |
| `S4A-2` | Guidance and trace evaluator | Feature M | 400 | `S4A-1` | `scripts/gate/guidance*`, `scripts/gate/evaluate*` | 4 PR 2 | `epic/340` |
| `S4A-3` | Metadata migration | Feature M | 400 | `S4A-1` | `scripts/gate/metadata*`, `scripts/ci/pr-metadata*`, `scripts/ci/fixtures/pr-metadata.json`, `docs/spec.md` | 4 PR 3 | `epic/340` |
| `S4A-4` | Checks, approvals, integrity, and size | Feature M | 400 | `S4A-2`, `S4A-3` | `scripts/gate/approvals*`, `scripts/gate/checks*`, `scripts/ci/fixtures/gate.json`, `scripts/ci/pr-size.test.mjs`, `scripts/ci/test-integrity.test.mjs` | 4 PR 4 | `epic/340` |
| `S4A-6` | Judge stage landings for label-accepted epics | Feature S | 220 | `S4A-4` | `scripts/gate/metadata*`, `checks*`, `scripts/ci/fixtures/gate.json`, `docs/spec.md` | Stage landing support | `epic/340` |
| `S4A-Q1` | Second-agent review evidence in `Gate` | Feature M | 180 | `S4A-4` | `scripts/gate/review*` | `Q5 = B` PR a (Dependabot yes, release no; config supports both) | `epic/340` |
| `S4A-5` | Trusted workflows and CLI, off by default | Feature M | 400 | `S4A-Q1`, `S4A-6` | `scripts/gate/main*`, `.github/workflows/gate-signal.yml`, `.github/workflows/gate.yml`, `scripts/ci/fixtures/pr-metadata.json`, `docs/spec.md` | 4 PR 5 | `epic/340` |
| `S4A-LD` | Land stage 4A on `main` | Chore S | 0 | `S4A-5` | none of its own; lands `epic/340` | Stage landing | `main` |
| `S4A-C` | Stage 4A evidence (closes `S4A`) | Chore S | 80 | `S4A-LD` | `docs/workflow.md`, `docs/overhaul/log.md` | Closing | `main` |

- **Owner steps:** probe sittings for `S4A-P1` and `S4A-P2`; approve the stage landing once. Branch children merge on checks alone. Old checks still decide the landing and other `main` PRs. **Back-out:** before landing, discard the branch; after landing, revert the one stage squash.

### Stage 4B (`S4B`): Switch to Gate (10 tasks)

**Goal:** Enable keeper sweep shadow, cut rulesets over to `Gate` (`S4B-8` -> `S4B-A` -> `S4B-9`), switch readiness to approved `plan/E` PRs (`S4B-10`), and delete protected-label automation (`S4B-11`). All tasks target `main` because each cutover step needs live settings and an owner action between PRs; no stage branch is open from `S4B-8` to `S4B-A` (`B10`).

| ID | Task | Type, size | Lines | Blocked by | Touches | Source | Lands on |
|---|---|---|---|---|---|---|---|
| `S4B-G` | Stage 4B gate | Chore S | 40 | `S4A-C` | `docs/overhaul/log.md` | Gate (records widened keeper permissions) | `main` |
| `S4B-6` | Keeper setup and shadow | Feature M | 360 | `S4B-G` | `.github/groundwork/settings.json`, `docs/setup.md`, `scripts/gate/sweep*`, `.github/workflows/gate-sweep.yml`, `scripts/ci/fixtures/gate-sweep.json` | 4 PR 6 | `main` |
| `S4B-7` | Missing-result recovery and status | Feature M | 360 | `S4B-6` | `scripts/human/inbox*`, `scripts/gate/sweep*`, `docs/spec.md` | 4 PR 7 | `main` |
| `S4B-Q2` | Reviewer role and queue under `Gate` | Feature S | 120 | `S4B-7` | `scripts/agent/review-queue*`, `.claude/skills/groundwork-reviewer/SKILL.md`, `AGENTS.md` | `Q5 = B` PR b | `main` |
| `S4B-8` | Shadow record, then rulesets and settings (old jobs still run) | Chore M | 260 | `S4B-Q2` | `docs/overhaul/log.md`, `.github/groundwork/rulesets/main.json`, `epic-branches.json`, `.github/groundwork/settings.json`, `.github/groundwork/config.json`, `docs/setup.md`, `docs/spec.md` | 4 PR 8 | `main` |
| `S4B-A` | Owner apply, read-back, and drill | Chore S | 80 | `S4B-8` | `docs/overhaul/cutover-gate.md` | Cutover step b | `main` |
| `S4B-9` | Remove old validator jobs | Chore M | 240 | `S4B-A` | `.github/workflows/ci.yml`, `.github/workflows/pr-metadata.yml`, `docs/spec.md`, `docs/workflow.md` | 4 PR 9 | `main` |
| `S4B-10` | Plan-based readiness and ranking | Feature M | 320 | `S4B-9` | `scripts/lib/issue-model*`, `scripts/agent/next*`, `scripts/human/inbox*` | 4 PR 10; `B1` | `main` |
| `S4B-11` | Delete label automation and fixture, remove event policy, guard kit deletions | Chore M | 1110! | `S4B-10` | `.github/workflows/protected-labels.yml`, `.github/groundwork/settings.json`, `scripts/ci/protected-labels*`, `scripts/ci/fixtures/protected-labels.json`, `scripts/kit-update*`, `docs/spec.md` | 4 PR 11+12; `C7`, `C10` | `main` |
| `S4B-C` | Stage 4 integration and drill (closes `S4B`) | Chore M | 200 | `S4B-11` | `docs/spec.md`, `docs/setup.md`, `docs/workflow.md`, `docs/overhaul/log.md` | 4 PR 13 | `main` |

- **Cutover sequence:** After `S4B-6` merges, the owner sets `GATE_MODE=shadow` and reads it back. `S4B-8` records the clean shadow run and read-back in `docs/overhaul/log.md` as its first AC; both land in its pull request before any ruleset changes. Then `S4B-8` lands with old jobs still running -> the owner has already widened the release App into keeper in `S4B-G`, exports rulesets, runs `check`, approves settings apply, reads back `main` (`strict: false`, `dismiss_stale: true`, merge queue) and `epic/*` (`strict: true`, no queue), and runs `S4B-A` (its own PR proves `main`; a small drill epic and its landing prove `epic/*`; verifies `Gate` exceptions and way back) -> `S4B-9` removes old jobs. Keep PR `#333` resolved before `S4B-8` if still open. Hold kit updates between `S4B-8` and `S4B-C`.
- **Owner-label transition at Stage 4B:** `accepted` moves to `plan/E` review (kept for `legacyEpics` via `B1`/`B2`); `priority:*` moves to plan ordering and owner hotfix review; `size-exception`, `no-issue`, and `integrity-exception` are replaced by `Gate` current-head owner review and pre-judged dependency/release issues.
- **Back-out:** reverse order: revert `S4B-9` to restore old jobs, verify them, then restore exported rulesets and settings.

### Stage 5 (`S5`): Finish work without a session (8 tasks)

**Goal:** Enable `gw status`, keeper branch updates and unarmed merges, merge-queue retirement on `main`, dependency automation, and keeper releases (`E6`). Absorbs gate check into `S5-P`.

| ID | Task | Type, size | Lines | Blocked by | Touches | Source | Lands on |
|---|---|---|---|---|---|---|---|
| `S5-P` | Stage 5 gate; Sweep and keeper release probes; creates `epic/342` before enqueue | Chore M | 250 | `S4B-C` | `docs/overhaul/probes/stage-5.md`, `docs/overhaul/log.md` | Gate + `A8` `A10` | `main` |
| `S5-1` | Status and stale-work contract | Feature M | 320 | `S5-P` | `docs/spec.md`, `AGENTS.md`, `.github/groundwork/config.json`, `scripts/lib/config*` | 5 PR 1; `RE8` | `epic/342` |
| `S5-2` | `gw status` | Feature M | 380 | `S5-1` | `scripts/gw*`, `scripts/human/inbox*`, `README.md`, `scripts/kit-update*` | 5 PR 2; `RE5` | `epic/342` |
| `S5-3` | Sweep updates, merges, queue retirement; opens `sync/N` for every `epic/N` landing | Feature M | 400 | `S5-1` | `scripts/gate/sweep*`, `scripts/gate/main*`, `.github/workflows/gate-sweep.yml`, `.github/groundwork/rulesets/main.json`, `docs/spec.md` | 5 PR 3; `B33` | `epic/342` |
| `S5-4` | Dependency update automation | Feature M | 330 | `S5-3` | `scripts/gate/main*`, `scripts/agent/review-queue*`, `docs/spec.md` | 5 PR 4 | `epic/342` |
| `S5-5` | Keeper releases, first-push security | Feature M | 360 | `S5-4` | `.github/workflows/release-please.yml`, `.github/workflows/reusable-security.yml`, `scripts/groundwork/bootstrap-tree.test.mjs`, `docs/spec.md` | 5 PR 5; `C12` | `epic/342` |
| `S5-LD` | Land stage 5 on `main` | Chore S | 0 | `S5-2`, `S5-5` | none of its own; lands `epic/342` | Stage landing | `main` |
| `S5-C` | Lane activation, drill, evidence (closes `S5`) | Chore M | 220 | `S5-LD` | `docs/spec.md`, `docs/setup.md`, `docs/workflow.md`, `README.md`, `docs/overhaul/log.md` | 5 PR 6 | `main` |

- **Owner steps:** sitting for `S5-P`; approve the stage landing once; apply rulesets without a merge queue and enable each sweep lane after its live drill in `S5-C`. **Back-out:** before landing, discard the branch; after landing, set the sweep to read-only, restore the `main` queue ruleset, return releases to manual merge, and revert the one stage squash.

### Stage 6A (`S6A`): Look and additive install (11 tasks)

**Goal:** Build read-only `Look`, run Early Look on `wianvdm/winzelle-projects` (`S6A-L`), support personal-account label-mapped issue types through one resolver (`S6A-3`, `S6A-7`), authenticate Apps through repository installation lookup (`S6A-8`), add adoption issue baselines (`S6A-4`), and build additive install and `On` rules (`E7`).

| ID | Task | Type, size | Lines | Blocked by | Touches | Source | Lands on |
|---|---|---|---|---|---|---|---|
| `S6A-1` | Entry gate, target re-read, and Look/On/additive-adoption contract; creates `epic/343` before enqueue | Chore M | 300 | `S5-C` | `docs/adopt.md`, `docs/setup.md`, `docs/spec.md`, `docs/overhaul/log.md` | Gate; 6A | `main` |
| `S6A-2` | Read-only Look | Feature M | 400 | `S6A-1` | `scripts/look*` | 6A; `RE10` | `epic/343` |
| `S6A-L` | Early Look run on `winzelle-projects`; separate-session review of `scripts/look.mjs` first | Chore S | 150 | `S6A-2` | `docs/overhaul/conversion/look.md` | Target pre-check | `epic/343` |
| `S6A-3` | Shared native-type-first issue-type resolver | Feature M | 350 | `S6A-L` | `scripts/lib/issue-model*`, `scripts/agent/next*`, `scripts/lib/config*`, `.github/groundwork/config.json` | Personal-account fallback | `epic/343` |
| `S6A-7` | Move remaining issue-type readers and adoption rules to the resolver | Feature M | 300 | `S6A-3` | `scripts/agent/claim*`, `plan-lint*`, `release*`, `scripts/human/inbox*`, `scripts/ci/issue-format*`, `AGENTS.md` | Found by the final review | `epic/343` |
| `S6A-4` | Existing issues stay out until picked up; no Epic ancestor means standalone | Feature M | 400 | `S6A-7` | `scripts/lib/issue-model*`, `scripts/agent/next*`, `scripts/lib/adoption*`, `scripts/ci/issue-format*`, `scripts/gate/metadata*` | Owner additive constraint | `epic/343` |
| `S6A-5` | Install PR with per-file decisions | Feature M | 400 | `S6A-4` | `scripts/lib/adoption*`, `scripts/gw*`, `scripts/groundwork/bootstrap-tree*` | 6A | `epic/343` |
| `S6A-6` | Additive On rules, open-PR links, drill | Feature M | 380 | `S6A-5` | `.github/groundwork/on/ruleset.json`, `.github/groundwork/settings.json`, `scripts/gw*`, `scripts/lib/adoption*` | 6A; `RE9` | `epic/343` |
| `S6A-LD` | Land stage 6A on `main` | Chore S | 0 | `S6A-6` | none of its own; lands `epic/343` | Stage landing | `main` |
| `S6A-8` | Resolve App installation through the repository | Feature S | 120 | `S6A-LD` | `scripts/agent/token*`, `.github/CODEOWNERS` | Handles credentials; owner approval and second-agent review on `main` | `main` |
| `S6A-C` | Stage 6A evidence and fresh-template Look/On/drill without admin runner (closes `S6A`) | Chore M | 150 | `S6A-8` | `docs/adopt.md`, `docs/setup.md`, `docs/spec.md`, `docs/overhaul/log.md` | 6A closing | `main` |

- **Owner steps:** one landing approval; owner approval and second-agent review of `S6A-8` on `main`; the fresh-template sitting in `S6A-C`. `S6A-L` uses a separate comment review of the exact Look commit and never the owner's login. **Back-out:** before landing, discard the branch; after landing, revert the one stage squash and handle `S6A-8` separately if it landed.

### Stage 6B (`S6B`): Two Apps, drift, and migrations (8 tasks)

**Goal:** Move ruleset exporter into `scripts/lib/settings*`, fix drift comparison defects (`C3`, `C4`, `C6`), migrate `teamAccess` and dead limits, fix `kit-update` exclusions (`SS-7`), and add keeper drift checks (`E7`). Absorbs gate check into `S6B-P`.

| ID | Task | Type, size | Lines | Blocked by | Touches | Source | Lands on |
|---|---|---|---|---|---|---|---|
| `S6B-P` | Stage 6B gate; Keeper reads and pinned action probes | Chore M | 250 | `S6A-C` | `docs/overhaul/probes/stage-6.md`, `docs/overhaul/log.md` | Gate + `A15` `A18` | `main` |
| `S6B-1` | Move ruleset exporter; loader accepts both key sets; creates `epic/344` before enqueue | Chore M | 250 | `S6B-P` | `scripts/lib/settings*`, `scripts/groundwork/bootstrap-repo*` | 6B (`B20`) | `main` |
| `S6B-2` | Truthful drift comparison | Bug M | 300 | `S6B-1` | `scripts/lib/settings*`, `scripts/ci/settings-plan*` | 6B; `C3`, `C4`, `C6` | `epic/344` |
| `S6B-3` | Migrate `teamAccess` and dead limits | Feature M | 250 | `S6B-2` | `scripts/lib/config*`, `.github/groundwork/config.json`, `.github/groundwork/settings.json` | 6B (`B19`, `B32`) | `epic/344` |
| `S6B-4` | Kit exclusions and guarded deletions | Bug M | 250 | `S6B-1` | `scripts/kit-update*` | 6B; `SS-7` | `epic/344` |
| `S6B-5` | Keeper drift report, owner import | Feature M | 380 | `S6B-3` | `scripts/gate/sweep*`, `scripts/ci/settings-plan*`, `scripts/ci/fixtures/settings-plan.json`, `.github/workflows/ci.yml` | 6B | `epic/344` |
| `S6B-LD` | Land stage 6B on `main` | Chore S | 0 | `S6B-4`, `S6B-5` | none of its own; lands `epic/344` | Stage landing | `main` |
| `S6B-C` | Stage 6B evidence (closes `S6B`) | Chore M | 200 | `S6B-LD` | `docs/setup.md`, `docs/adopt.md`, `docs/overhaul/log.md` | 6B closing | `main` |

- **Owner steps:** probe sitting for `S6B-P`; approve `S6B-1` on `main` and the stage landing once. **Back-out:** before landing, discard the branch; after landing, revert the one stage squash while preserving the separately landed loader.

### Stage 6C (`S6C`): Convert `winzelle-projects` (5 tasks)

**Goal:** Rehearse and execute the additive conversion of `wianvdm/winzelle-projects` on its personal account (`E8`). Absorbs gate check into `S6C-1`.

**Hard entry condition (checked first in `S6C-1`):** `wianvdm/winzelle-projects#129` must be closed before conversion starts. If it is open, `S6C` waits. `wianvdm/winzelle-projects#90` stays untouched; `S6C-1` asks the owner if `wianvdm/winzelle-projects#90` is still open.

**Additive constraints:** existing open issues stay untouched until picked up (only then wrapped in required headings while keeping every line of original text); never run `apply-settings`, legacy adopt sync, or unreviewed `kit-update`; export rulesets, labels, settings, and issues first; confirm zero push-triggered external hosting deploys in the hosting dashboard (`S6C-2`, `S6C-3` AC); per-item owner decisions for colliding names (`main` ruleset -> add `groundwork-main`, `release-tag-*`, `pr-metadata`/`failure-alert`/`release-please` -> `gate-*` or skip, templates, `AGENTS.md`/`CLAUDE.md`, `CODEOWNERS`, `release.mode: existing-pr`, additive-only labels keeping `priority:*` separate, Dependabot `wianvdm/winzelle-projects#154`/`wianvdm/winzelle-projects#155` linked when owner wants them).

| ID | Task | Type, size | Lines | Blocked by | Touches | Source | Lands on |
|---|---|---|---|---|---|---|---|
| `S6C-1` | Stage 6C gate, `wianvdm/winzelle-projects#129` check, fresh Look, rehearsal on disposable copy | Chore M | 250 | `S6B-C` | `docs/overhaul/conversion/rehearsal.md`, `docs/overhaul/log.md` | Gate + `S6A-L` diff + rehearsal | `main` |
| `S6C-2` | Per-item decisions, exports, deploy check, tested way back | Chore M | 300 | `S6C-1` | `docs/overhaul/conversion/decisions.md` | Owner per-item table | `main` |
| `S6C-3` | Install PR in `winzelle-projects` | Chore S | 150 | `S6C-2` | `docs/overhaul/conversion/install.md` | Target install PR | `main` |
| `S6C-4` | Rules on, drill, first picked-up issue | Chore M | 200 | `S6C-3` | `docs/overhaul/conversion/on.md` | Target On + drill | `main` |
| `S6C-C` | Stage 6C evidence (closes `S6C`) | Chore S | 120 | `S6C-4` | `docs/adopt.md`, `docs/overhaul/log.md` | 6C closing | `main` |

- **Owner steps:** create/clean disposable copy for `S6C-1`, confirm `wianvdm/winzelle-projects#129`/`wianvdm/winzelle-projects#90`, decide every row in `S6C-2`, confirm hosting dashboard deploy trigger, install Apps on personal account, merge install PR, import rulesets, approve drill and first picked-up issue.

### Stage 6D (`S6D`): Retire the admin runner and finish (8 tasks)

**Goal:** Remove ~11,000 lines of legacy admin, wizard, selftest, and bootstrap runner code (`S6D-1`..`S6D-8`), update docs (`S6D-9`), remove the stage branch bridge (`S6D-10`), and remove this Epic's remaining transition bridges (`S6D-F`, `E9`). All tasks target `main`: the large deletions need owner exceptions and the last two tasks remove the bridge itself.

**Hard entry condition (checked in `S6D-G`):** A fresh public repository made from the template passes `Look`, `On`, and the drill without the admin runner, and `winzelle-projects` has completed **one release, one epic, and one dependency update** cleanly without it (planner threshold, not an owner answer).

| ID | Task | Type, size | Lines | Blocked by | Touches | Source | Lands on |
|---|---|---|---|---|---|---|---|
| `S6D-G` | Stage 6D gate (verifies `winzelle-projects` run without admin runner) | Chore S | 40 | `S6C-C` | `docs/overhaul/log.md` | Gate (`B31`) | `main` |
| `S6D-1` | Remove request CLI, setup skill, and owner wizard | Chore M | 2735! | `S6D-G` | `scripts/admin/request*`, `.claude/skills/groundwork-setup/SKILL.md`, `scripts/owner/setup*`, `scripts/owner/steps*` | 6C | `main` |
| `S6D-2` | Remove admin-run, selftest, script, repo-info, and issue-type runners | Chore M | 3661! | `S6D-1` | `.github/workflows/admin-run.yml`, `scripts/groundwork/admin-run*`, `selftest*`, `selftest-probes*`, `script*`, `admin-ops/repo-info.mjs`, `create-issue-types*` | 6C | `main` |
| `S6D-3` | Remove bootstrap, setup, token, and settings runners | Chore M | 5848! | `S6D-2` | `scripts/groundwork/bootstrap*`, `bootstrap-repo*`, `bootstrap-pass2*`, `setup-epic*`, `stubs/setup/`, `stubs/setup.test.mjs`, `app-token*`, `apply-settings*`, `check*` | 6C; `B32` | `main` |
| `S6D-8` | Drop admin App and obsolete control paths; keep `controlRepo` | Chore M | 300 | `S6D-1`, `S6D-3` | `scripts/groundwork/bootstrap-tree*`, `.github/CODEOWNERS`, `.github/groundwork/config.json`, `.github/groundwork/settings.json` | 6C | `main` |
| `S6D-9` | Documentation for the two-App end state | Chore M | 300 | `S6D-8` | `docs/setup.md`, `docs/adopt.md`, `docs/spec.md`, `README.md`, `AGENTS.md` | 6C | `main` |
| `S6D-10` | Remove the stage branch bridge outside `issue-model` and `gate/metadata` | Chore M | 200 | `S6D-9` | `claim*`, `release*`, `next*`, `pr-metadata*`, `pr-size*`, `gate/checks*`, CI fixtures | Stage branch removal (`B33`) | `main` |
| `S6D-F` | Finish: remove `legacyEpics`, stage branch resolver and Gate pair rule; end-state check | Chore M | 250 | `S6D-10` | `.github/groundwork/config.json`, `labels.json`, `scripts/lib/config*`, `issue-model*`, `scripts/gate/metadata*`, `docs/overhaul/README.md`, `log.md` | `B1`/`B2`/`B33` removal | `main` |

- **Owner steps:** approve `Gate` size and integrity exceptions on `S6D-1`..`S6D-3` (source and test deleted together). Each PR body lists deleted files and changed lines apart; the exception names deletions only. `S6D-3` has 22 files including `stubs/setup/`, so its exception also lifts the file limit. Disable admin environment after `S6D-8`; close the Epic after `S6D-F` and `plan-lint <epic> --close` pass. `S6D-8` removes `apps.admin` and `app:admin` together; no loader change is needed, and `controlRepo` remains the kit source.

## Changeover rules and end-of-stage invariant check

1. **Today's rules govern their replacement.** Tasks of stages 0, 1a, 1b, 2, 4B, 6C and 6D target `main`. In stages 3, 4A, 5, 6A and 6B the build tasks target `epic/<stage issue number>` and the stage lands on `main` as one squash through its landing task; the stage issue names tasks that stay on `main`. Do not create `epic/<this-epic>`. Separate-session comment review applies to `main` PRs; after `S4B-A`, Gate enforces current-head review there, including Dependabot but excluding releases. Child PRs into stage branches merge on checks alone. The 400-line / 20-file cap applies except through an approved exception; a landing is exempt by its valid branch pair, never by label.
2. **Activation moments are explicit:** `S1A` activates per merged PR; `S1B` activates at `S1B-3` merge; `S2` activates after `S2-C` read-back and drill; `S4B` activates at `S4B-A` owner apply and read-back (not `S4A-1`); `S5` activates per sweep lane in `S5-C`; `S6C` activates after `S6C-4`.
3. **Settings safety:** before any settings run prior to `S6D`, export rulesets and labels, run `check`, resolve drift, obtain owner approval, and read back after.
4. **Release holds:** for a main stage, leave its release PR unmerged from the first behavior PR until its closing task; for a branch stage, hold only from the landing merge until `-C`. Each stage closing task carries `B28` as "release may go". Before a branch lands, an urgent release needs no revert because `main` holds none of that stage. Otherwise follow Epic resume step 14: list current-stage behavior PRs since the last release tag and get owner confirmation; revert them newest first in one Chore, release, then re-land in a second Chore that blocks the closer. Before Stage 1b closes the Chores are children of the current stage; afterwards both are standalone because closed children still count toward 12. The owner re-applies exported live settings before release and after re-land when needed, and applies integrity/size exceptions on both PRs. No agent merges a release PR.
5. **Seven invariant questions** (answered with links/command outputs in every closing PR before closing the stage issue):
   1. Is every merged commit traceable to the intended issue under the active contract?
   2. Do all required checks pass on current head and base, with no older verdict reused?
   3. Can every observed block be read where the agent works, with a concrete next action?
   4. Is exactly one merge authority active, or is `Gate` explicitly shadow-only?
   5. Are owner approvals, agent permissions, and live rulesets identical to the approved stage?
   6. Can the previous coherent state be restored without rewriting history or touching unrelated PRs?
   7. Do generated projects and PR `#333` have a named next action?

## Normal finish, stop after a stage, and pause

- **Normal finish:** after all five stage branches have landed, `S6D-10` removes their rules outside `issue-model` and `gate/metadata`, skipping absent files. `S6D-F` then closes or migrates every other `legacyEpics` entry before removing the key, removes the stage branch resolver and Gate pair rule, and removes `accepted` from `labels.json`/`labelActors` only if `S4B-10` and `S4B-11` are on `main` (otherwise both stay). It skips absent files, removes only existing bridges, records all 94 tasks closed, closes `S6D`, posts the `acceptance-comment.md` mapping `E1`..`E10`, and passes `plan-lint <epic> --close`; the owner closes the Epic.
- **Stop after any stage:** follow Epic resume step 12. Apply `needs-decision` to `S6D-F` and the first task of the first parked stage (or its next open unclaimed task if that first task is already closed); when several tasks of that stage are open, apply it to every one with no open blocker. Use `node scripts/agent/token.mjs exec -- gh issue edit <n> --add-label needs-decision`, then finish stage X through its closing task. For an open stage branch, choose A only when the merged part leaves `main` green and switched off, or harmless: `main`'s checks pass, and the merged part turns on no workflow, ruleset, setting or lane. If it changes a script or rule sessions already use, name each change when asking the owner. Otherwise recommend B. A closes unmerged tasks as not planned with a `## Decisions` line first and then lands merged work; B discards the branch. With no answer, leave the branch parked and apply `needs-decision` to `S6D-10`, which stays on hold until the owner chooses A or B; finish or close remaining open PRs and delete only child `issue/N` branches (`epic/<stage>` refs stay). Add `- YYYY-MM-DD: Stages <list> not planned, parked after stage <Y> by the owner: #..., #...` to `## Decisions`. Do not delete dropped criteria: keep each id, mark it `(dropped <date>)`, and give its final acceptance row "not planned, see Decisions". Close parked tasks last-to-first, removing the label from whichever parked task holds it, then close parked stage issues. Leave `S6D` open with `S6D-10` and `S6D-F`; close `S6D-9`, `S6D-8`, `S6D-3`, `S6D-2`, `S6D-1`, and `S6D-G` in that order as not planned and unlink `S6D-10` from `S6D-9` with `node scripts/agent/token.mjs exec -- gh issue edit 439 --remove-blocked-by 438`; if `gh` refuses the flag, stop and ask the owner to remove the link on the `S6D-10` issue page (never `gh api`). `S6D-10` runs first if any stage branch rule landed, otherwise closes as not planned with a decision line. Then remove the `S6D-F` label and claim it in the same session. After it cleans up and merges, close `S6D`, post acceptance evidence, run `plan-lint --close`, and ask the owner to close the Epic and delete disposable resources by the Owner steps in S6D-F.
- **Pause:** label the next stage's first task `needs-decision` with the reason and add a `## Decisions` line (before Stage 1a, label `S0-2`); everything downstream stays locked. Resume only when the owner removes the label or the sitting session records the answer, removes it, and claims in the same step.

| Stop after | Repository state | Left over |
|---|---|---|
| `S0` | Unchanged code; context docs committed | Nothing |
| `S1A` | Same rules; failure reasons visible in logs/recovery scripts | `#333` blocked |
| `S1B` | Chat-to-issue rules, standalone tasks, `gw start`, `S1B-H` hook, `K2` policy in code | `#333` blocked; `K2` live after apply or manual entry |
| `S2` | Whole epics and stage branches on today's three checks (`epic/N`, `plan/N`, `sync/N`) | Interim `epic/*` workflow-review trade-off until `S4B`; `#333` blocked |
| Open stage branch | `main` holds none of that stage before landing | Land merged work or discard the branch; then continue the stop chain |
| `S3` | As `S2`, baseline defects repaired, `#333` handled | `C3`, `C4`, `C6`, `C12`, `SS-7` |
| `S4A` | As `S3`; `Gate` code present and off (`GATE_MODE` unset) | Old checks decide alone |
| `S4B` | `Gate` decides merges; queue remains on `main` | Release and dependency PRs wait for people |
| `S5` | Queue retired; keeper sweep updates and merges unarmed approved PRs | Admin runner still active |
| `S6A`, `S6B` | `Look` and two-App drift reporting work; admin runner still works | `winzelle-projects` unconverted |
| `S6C` | `winzelle-projects` converted (or rolled back and recorded) | Admin runner unused but present |
| `S6D` | Two-App end state | Nothing |

## Baseline keep-or-replace verdicts and estimate calibration

| Major part | Baseline size | Overhaul verdict |
|---|---|---|
| Validator runner and shared libraries (`scripts/ci`, `scripts/lib`) | 1,521 + 2,417 code; 3,619 test lines | **Keep and extend:** `S1A-1` updates runner; `Gate` reuses pure evaluators |
| Issue model (`scripts/lib/issue-model*`) | 387 code; 656 test lines | **Keep:** extend for standalone (`S1B`), `epic/*` (`S2`), `plan/E` readiness (`S4B`), label types (`S6A`) |
| Agent loop (`scripts/agent/*`) | 2,410 code; 2,308 test lines | **Keep and simplify:** adapt for `epic/*` (`S2`) and `gw status`/sweep (`S5`) |
| PR workflows | 744 lines | **Keep project tests; replace merge aggregation in `S4B`** |
| `main` merge queue | 45-line ruleset | **Keep through `S4B`; retire in `S5-3`** once keeper updates work |
| Protected-label machinery | ~922 lines | **Keep through `S4A` (`K2` fixed in `S1B-K2`); delete in `S4B-11`** |
| Release App -> keeper App | Existing App + workflow | **Keep and widen into keeper in `S4B`** |
| Admin App, wizard, control runner | ~11,000+ lines | **Keep through `S6C`; delete in `S6D`** once `winzelle-projects` runs cleanly without it |
| Kit update (`scripts/kit-update*`) | 402 code; 500 test lines | **Keep:** add new paths, deletion guard (`S4B-11`), exclusion fix (`S6B-4`) |
| Token wrapper and Claude denies | 496 lines | **Keep:** fixed identity separation; add `S1B-H` and `SS-4`/`RE11` fixes |

Estimates use `wc -l` at `ea45538`, recent PR sizes (`#330` 164 lines, `#312` 279, `#316` 327, `#302` 249), and the repository's `1:1.20` code-to-test ratio. Fixtures count toward `pr-size`. Generated projects are not touched by this Epic; after a stage release each opts in via its own Chore issue and kit PR when the owner chooses.

## Open questions still for the owner

The epic's `## Open questions` section is the current list. The entry below is the one recorded on 2026-12-22.

1. **Live probe and admin-apply authorizations:** No answer needed to begin. The default (each disposable probe or apply sitting is authorized at its stage gate, so a failed earlier probe can change or park later work) already applies; pre-authorizing all sittings stays available to the owner. Earlier stages proceed normally; the relevant probe or apply task pauses on `needs-decision` until its owner sitting begins.
