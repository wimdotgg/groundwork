## 2026-12-25T{{HHMM}}Z: stage 4A gate (part 1)

Every Stage 4A task, acceptance criterion and bridge was re-read at current `epic/334`. #386 is closed as not planned; #380 to #385, #387 and #388 are open. This is the probe-gate entry, not the predecessor-close gate.

**Bases:** `origin/epic/334` `f0bdd61dd3d71895586f33faba710f4a3002c3ab`; `origin/main` `ea4553817f56eee70614b9ffd25901169e0cba28`, unchanged.

**Open predecessor work:** #370, #379 and #339 are open. #370 is covered by #379's stage 2 conditions; #382 AC6 checks #379/#339 and both probe outcomes before Gate implementation. Decision 11 lets #380 and #381 start early.

**Method:** a Node script checked every Touches path with `existsSync` and all 33 cited path/line references against `git show ea45538` and current files; `rg` resolved moved declarations. Touches below are present/new counts.

| Task | Touches | Estimate | Open blockers after decided edits | Note |
|---|---|---:|---|---|
| #380 | 1 present, probe file new | 300 lines, 2 files | none | Part 1 gate; documented A17, one test keeper, org drill only |
| #381 | probe file new | 250 lines, 1 file | #380 | Three approvals; one same-name import; agents operate controls |
| #382 | 7 present | 380 lines, 7 files | #379, #380, #381 | AC6 owns predecessor-close and probe-outcome gate |
| #383 | 4 new | 400 lines, 4 files | #382 | Pure guidance/trace evaluator |
| #384 | 4 present, 2 new | 400 lines, 6 files | #382 | AC8/AC9 postdate estimate; split fixtures first |
| #385 | 2 present, 5 new | 400 lines, 7 files | #383, #384 | Reuses unchanged pure size/integrity evaluators |
| #386 | 1 present, 5 new | 220 lines, 6 files | #385 | Closed not planned; no stage-pair implementation |
| #387 | 2 new | 180 lines, 2 files | #385 | B13/B14 review evidence |
| #388 | 2 present, 4 new | 400 lines, 6 files | #387 | #386 is satisfied as not planned; workflows remain inert |

**Touches overlaps:** active overlaps are `docs/spec.md` (#382/#384/#388) and `scripts/ci/fixtures/pr-metadata.json` (#384/#388); each pair is linked directly or transitively. Inactive #386 also overlaps #384 on Gate metadata and #385 on checks/`gate.json`; those links exist. No unlinked overlap was found.

**Line references moved:** #380/#388 `settings.json:50 -> 70`; #380 `settings.json:56 -> 76`. #381/#386 `review-queue.mjs:31 -> 28`; #387 `:16 -> 17`, `:31 -> 28`, `:63 -> 62`. #382 `config.mjs:158 -> 159`, `:203 -> 204`; #382/#384 `issue-model.mjs:230 -> 359`; #383/#384 `issue-model.mjs:98 -> 123`. #383 `markdown.mjs:155 -> 185`, `next.mjs:34 -> 37`. #384 `pr-metadata.mjs:527 -> 868`, `:238 -> 293-294`. #385 `test-integrity.test.mjs:11 -> 13`, `pr-size.mjs:85 -> 139`, `test-integrity.mjs:160 -> 289`.

**Unchanged references:** `docs/spec.md:68`; `main.json:15,16,22,25,30`; `config.json:10,23`; `CODEOWNERS:4`; `check-results.mjs:44`; `pr-metadata.yml:29`.

**Task-text corrections (report only):** #384's “authors but no messages” is stale: current `pr-metadata.mjs:293-294` loads both. #380's `Lands on: main`, all `epic/340`/creator-sync wording in #382 to #388, and #383/#385's old #389 landing references follow the one-branch rule: target `epic/334`, children merge checks-only, and landing review is #426. No task was edited here.

**Bridges:** B21 #380 AC1 and every gate; B1/B19 #382 AC3/AC4; B1/B7/B18/B27 #384 AC2/AC3/AC4/AC5; B15/B16 #385 AC4/AC5; B13 #381's probe, consumed by #385 AC2 and #387 AC2; B14 #387 AC3. #386's B7/B13/B15/B33/B34 is not planned; B33/B34 were dropped with stage branches on 2026-12-23.

**legacyEpics:** the wrapped open accepted-Epic query on 2026-12-25 returned the complete list: #334 only.

**plan-lint 334:** {{PLAN_LINT}}

**Owner steps:** after fixture preparation, one approximately 13-minute drill sitting for #380/#381: create/install only the test keeper, configure the `main`-only environment and rulesets, import the probe ruleset, and approve three PRs. Agents perform updates, retargets, refreshes and dispatches. No test agent App, personal fixture, A17 secret or live groundwork change is used.

Later sittings follow the edited tasks: #391 reuses drill evidence with no real-App widening; #396 makes the real ruleset import the owner's first post-reseed step and performs the drill cutover; #419 makes the real Apps public at the start of S5 and proves personal installation; #426 widens the real keeper and creates groundwork's `main` environment before landing approval.
