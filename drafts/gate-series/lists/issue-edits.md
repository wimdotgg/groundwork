# Issue edits from order gate-draft

Status: final version from order gate-draft, 2026-12-25. Each OLD text stood exactly once in the live body read at 18:57Z.

## #382

### 1. Touches
OLD
```
- `scripts/lib/config.test.mjs`
```
NEW
```
- `scripts/lib/config.test.mjs`
- `scripts/groundwork/bootstrap-tree.mjs`
- `scripts/groundwork/bootstrap-tree.test.mjs`
- `scripts/owner/steps.mjs`
- `scripts/owner/steps.test.mjs`
```

### 2. New criterion after AC6
OLD
```
The entry links the stage 4A gate entry in `stage-4-apps.md`.
```
NEW
```
The entry links the stage 4A gate entry in `stage-4-apps.md`.
- [ ] AC7 A project created or adopted from groundwork receives neither `legacyEpics` nor `checks` from groundwork's own `config.json`. The list of these keys is `GROUNDWORK_ONLY_KEYS` in `scripts/lib/config.mjs`; the loader's defaults apply until the project names its checks. `kit-update` follows the same rule in #424.
- [ ] AC8 `checks.required` in groundwork's config lists the real project check runs (`verify / verify`, `scripts`, `settings-plan` and the five `security / ...` runs) and none of `Check`, `test-integrity`, `PR metadata` or `pr-size`: Gate replaces those four, and #397 deletes them.
```

### 3. Verification plan
OLD
```
AC6: Read #379, #339, #380 and #381 states and require the predecessor-close and probe-outcome log entry before Gate implementation.
```
NEW
```
AC6: Read #379, #339, #380 and #381 states and require the predecessor-close and probe-outcome log entry before Gate implementation.
AC7: Run the tests of each touched kit file with a groundwork config that holds both keys, for a new and an adopted project.
AC8: Run `node --test scripts/lib/config.test.mjs`; compare the list with `gh pr checks` of a recent PR into `epic/334`.
```

### 4. Size
OLD
```
Size: about 395 changed lines in 8 files, with at most 15 of them
```
NEW
```
Size: about 307 changed lines (counted on the draft of 2026-12-25), with at most 15 of them
```

## #383

### 1. Title
OLD `feat(gate): add Gate guidance writer and trace evaluator (S4A-2)`
NEW `feat(gate): add Gate guidance writer and result aggregation (S4A-2)`

### 2. Outcome
OLD
```
Gate gains a pure guidance formatter and core evaluator that turn trusted facts into consistent, actionable results.
```
NEW
```
Gate gains a pure guidance formatter and a result aggregation that turn evaluator results into one consistent, actionable verdict.
```

### 3. Scope
OLD
```
- Add trace, issue-format, and basic branch/base evaluation over supplied facts, using existing issue and Markdown libraries.
- Define typed inputs and deterministic outputs for the later metadata, approval, review, check, and CLI modules.
```
NEW
```
- Define the result shape and deterministic outputs for the later metadata, landing, approval, review, check, and CLI modules.
```
OLD
```
- Dependabot metadata belongs to #384;
```
NEW
```
- Trace, issue format, branch and base rules and Dependabot metadata belong to #384;
```

### 4. AC4
OLD: the whole line that starts with `- [ ] AC4 Trace evaluation accepts only`
NEW
```
- [ ] AC4 (moved to #384 on 2026-12-25) The metadata evaluator already judges the closing link, trusted author, body syntax and branch pair. A second copy here would report each fault twice.
```

### 5. Verification plan
OLD: the whole line that starts with `AC4: Add fixtures for a valid linked issue`
NEW
```
AC4: Moved to #384.
```
OLD
```
AC5: Run `node --test scripts/gate/guidance.test.mjs scripts/gate/evaluate.test.mjs scripts/lib/issue-model.test.mjs scripts/lib/markdown.test.mjs`, then
```
NEW
```
AC5: Run `node --test scripts/gate/guidance.test.mjs scripts/gate/evaluate.test.mjs`, then
```

### 6. Unlocks and size
OLD
```
Depends on / unlocks: depends on #382; unlocks #385.
Size: about 400 changed lines in 4 new files. Split extra rendering fixtures into a linked child first; the formatter, evaluator, and their core fail-closed tests remain the coherent unit.
```
NEW
```
Depends on / unlocks: depends on #382; unlocks #384, #385, S4A-3b, S4A-4b and #387, which import its modules.
Size: about 379 changed lines in 4 new files (counted on the draft of 2026-12-25).
```

## #384

This task keeps AC1, AC4, AC5 and AC6. AC8 and AC9 go to S4A-3b; AC2, AC3, AC7 and the grouping-issue rule go to S4A-3c.

### 1. Outcome
OLD
```
Gate reproduces today's PR metadata decisions, including Stage 3's Dependabot evidence, while adding `legacyEpics` ancestry and the transitional base allowances.
```
NEW
```
Gate reproduces today's PR metadata decisions, including Stage 3's Dependabot evidence, and says WHAT, WHY and NEXT for each refusal.
```

### 2. Scope
OLD
```
- Refuse an Epic landing while a task of that Epic is still open (AC8).
- Refuse a landing whose Release notes hold or lose text that a reader does not see (AC9).
- Encode accepted-label continuity for listed legacy Epics, allowed `main` targets, existing heading rules, and trailer-based dependency classification.
```
NEW
```
- Keep existing heading rules and trailer-based dependency classification.
```
OLD
```
- Approval, integrity, size, and check-run decisions belong to #385.
```
NEW
```
- Approval, integrity, size, and check-run decisions belong to #385 and S4A-4b.
- `legacyEpics`, the allowed base pairs of a listed Epic and grouping issues belong to S4A-3c.
- Open tasks at a landing and hidden text around Release notes belong to S4A-3b.
```

### 3. Touches: remove (S4A-3c changes them)
```
- `scripts/ci/pr-metadata.mjs`
- `scripts/ci/fixtures/pr-metadata.json`
- `docs/spec.md`
```

### 4. Criteria
Replace the whole lines of AC2, AC3, AC7, AC8 and AC9 by
```
- [ ] AC2 (moved to S4A-3c on 2026-12-25)
- [ ] AC3 (moved to S4A-3c on 2026-12-25)
- [ ] AC7 (moved to S4A-3c on 2026-12-25)
- [ ] AC8 (moved to S4A-3b on 2026-12-25)
- [ ] AC9 (moved to S4A-3b on 2026-12-25)
```
and their Verification plan lines by `AC2, AC3, AC7: Moved to S4A-3c. AC8, AC9: Moved to S4A-3b.`
AC4 of #383 (trace: closing link, trusted author, body syntax, legal branch and base) is covered here by AC1.

### 5. Depends and size
OLD
```
Depends on / unlocks: depends on #382; unlocks #385.
Size: about 400 changed lines in 6 files. Split extra legacy parity fixtures into a linked child first; do not split away Dependabot fail-closed cases or `legacyEpics` coverage.
```
NEW
```
Depends on / unlocks: depends on #382 and #383 (it imports `guidance.mjs` and `evaluate.mjs`); unlocks S4A-3c and #388.
Size: about 259 changed lines (counted on the draft of 2026-12-25).
```
Remove the two bullets under **Added 2026-12-25** that speak of AC8 and AC9, and add
```
- Split by the coordinating session on 2026-12-25: S4A-3b (AC8, AC9) and S4A-3c (AC2, AC3, AC7, grouping issues). The pure rules stay in `scripts/ci/pr-metadata.mjs`, one copy for both checks; #397 says what happens to them when the old check goes.
```
New link: #384 blocked by #383. #385 imports nothing from #384, so that link can go.

## S4A-3c (new child of #341, by the coordinating session's decision)

Title: `feat(gate): judge legacy epics and grouping issues in Gate (S4A-3c)`. Type Feature, size:M. Blocked by #384 and #382. Blocks #388.
```
## Outcome

Gate judges a task of a label-accepted Epic by today's rules, a task of a new Epic by its approved plan, and refuses an issue that only groups other tasks. The old check keeps every verdict and message.

## Serves

E5

## Scope

In:
- Give the rules in `scripts/ci/pr-metadata.mjs` a policy parameter; the old check passes today's policy, Gate its own.
- Judge `legacyEpics`, plan approval, the base of a child and the one landing exception of a listed Epic.
- Refuse a grouping issue and facts that could not be read.

Out:
- Today's other metadata rules belong to #384; open tasks and hidden text at a landing belong to S4A-3b.
- Collecting the facts belongs to #388.

## Touches

- `scripts/gate/metadata.mjs`
- `scripts/gate/metadata.test.mjs`
- `scripts/ci/pr-metadata.mjs`
- `docs/spec.md`

## Acceptance criteria

- [ ] AC1 For an Epic number in `legacyEpics`, a valid owner `accepted` label on that open ancestor satisfies the same ancestry rule as today; an unlisted Epic follows the new plan-based contract, and a missing, closed, or wrongly labelled legacy Epic does not pass (B1).
- [ ] AC2 For a listed legacy Epic E with a branch `epic/E`, a child targets `epic/E`. One exception: `issue/L` may target `main` when L is an open, unblocked descendant of E, at any depth, whose `## Touches` contains `lands epic/E`. That landing needs no `docs/plans/E.md`, and its size and integrity need the owner's recorded exceptions. Without the branch, a child targets `main` (B7).
- [ ] AC3 A listed legacy Epic with a branch `epic/E` is exempt from the rule that a PR into `epic/E` needs an open epic or plan PR; an unlisted Epic is not. Fixtures cover both.
- [ ] AC4 On a head `issue/N`, Gate refuses an issue that has sub-issues, and one whose sub-issue count could not be read, each with WHAT, WHY and NEXT.
- [ ] AC5 The old check's verdicts, messages and details stay byte for byte the same, shown by a replay on the merged PRs and by the existing fixtures for plan, sync and landing PRs.

## Verification plan

AC1: Add legacy-listed, unlisted, closed, missing-label, wrong-actor-label, and nested-ancestor fixtures; run the Gate metadata suite.
AC2: Exercise ordinary children, an eligible deep descendant landing, a blocked or unmarked landing, missing owner exceptions, and a listed Epic without a branch; assert actual pair and repair guidance in failures.
AC3: Add a listed and an unlisted Epic fixture, each with a branch `epic/E` and no open epic or plan PR; run `node --test scripts/gate/metadata.test.mjs` and assert the listed one passes and the unlisted one fails.
AC4: Add a grouping-issue and an unread-count fixture; run `node --test scripts/gate/metadata.test.mjs`.
AC5: Run `evaluate` of the base and of the head on the facts of at least 80 merged PRs, as merged and with the merged state undone, and compare the complete results; run `node --test scripts/ci/pr-metadata.test.mjs`.

## Risk

high: these rules decide the base and the approval of every Epic child, and the old check runs through the same file until #389.
Back-out: revert this child on `epic/334`; #384 and the old check keep working without it.

## Context

Re-check first: merge `origin/epic/334`; read #382's `legacyEpics` and the row table of #384. `loadIssueFacts` gives ancestors no state, so the state of the Epic is a fact of its own (`epicState`); null or missing is a refusal.
Split from #384 on 2026-12-25 by the coordinating session (553 lines together). Its parent is #341 because #340 already has 12 sub-issues; it is built with stage 4A.
Lands on: `epic/334`, merged on checks alone and closed with `release N --merged`.
Depends on / unlocks: depends on #384 and #382; unlocks #388.
Size: about 315 changed lines (counted on the draft of 2026-12-25).
Owner: none on this child; the landing review reads it.
```

## S4A-3b (new child of #340)

Title: `feat(gate): refuse incomplete landings and hidden release notes (S4A-3b)`. Type Feature, size:M. Blocked by #383. Blocks #388.
```
## Outcome

Gate refuses an Epic landing that is not complete, and one whose Release notes hold or lose text that a reader of the PR does not see. `main` never gets half an Epic or a commit message nobody saw.

## Serves

E5

## Scope

In:
- Refuse a landing while a task of that Epic is still open.
- Refuse a landing with hidden text in or above `## Release notes`.

Out:
- Recognizing a landing and all other metadata rules belong to #384; reading the facts belongs to #388.

## Touches

- `scripts/gate/landing.mjs`
- `scripts/gate/landing.test.mjs`

## Acceptance criteria

- [ ] AC1 Gate refuses a landing of Epic E while a task of E is still open. A task is an issue below E, at any depth, that has no sub-issues; a stage Feature is not judged itself, only the tasks under it. The PR's head branch shows the landing: `epic/E` carries no task, so every task counts; `issue/L`, allowed by S4A-3c's AC2, carries task L, so only L is left out. The refusal names each open task and the next step: finish and merge it into `epic/E`, or close it as not planned with its reason in E's `## Decisions`. A task closed as not planned with that reason does not block; without the reason it does. If the sub-issues cannot be read completely, Gate refuses and says which read failed.
- [ ] AC2 Gate refuses a landing when its raw body holds text in or above `## Release notes` that a reader of the rendered PR does not see, or when the whole section is hidden. The refusal names the line and the next step: remove the hidden text, or close the comment. Beyond the comments and fences that `PR metadata` already refuses inside the section, this covers link definitions, also inside a bullet (`- [//]: # (text)`), processing instructions (`<?text?>`), and an unclosed comment above the section, which today gives an empty squash body and no warning. The two fixed comments of `.github/pull_request_template.md` above the section stay allowed word for word, and so do groundwork markers. A landing without a `## Release notes` heading anywhere in its raw body, and one with an empty visible section, keep today's result.
- [ ] AC3 The reason of a task closed as not planned follows the rule that `plan-lint --close` uses, so that both give the same answer. An empty task list, or one without the landing's own task, counts as an incomplete read.

## Verification plan

AC1: Add fixtures for an `epic/E` landing with one open task, with all tasks closed as completed, and with a not-planned task with and without its reason; for an `issue/L` landing whose stage Feature and L are open and every other task is closed, and the same with one more open task under another stage Feature; and for a failed or incomplete sub-issue read. Run `node --test scripts/gate/landing.test.mjs` and assert the conclusion, the named task and the next step.
AC2: Add a fixture for each hidden form named in AC9, one landing filled in from the unchanged template, one with an empty visible section and one without the heading. Run `node --test scripts/gate/landing.test.mjs` and assert the conclusion, the named line and the next step.
AC3: Run `node --test scripts/gate/landing.test.mjs` with a reason `plan-lint` accepts, one it refuses, an empty list and a list without the landing's task.

## Risk

medium: a rule that is too lenient lets half an Epic onto `main`; one that is too strict blocks a landing the owner approved.
Back-out: revert this child on `epic/334`; Gate is off until #389.

## Context

Re-check first: merge `origin/epic/334` and read the result shape of #383 and the `landing` field of #384.
Split from #384 on 2026-12-25 by the coordinating session: with these two rules #384 would pass 400 lines.
Lands on: `epic/334`, merged on checks alone and closed with `release N --merged`.
Depends on / unlocks: depends on #383; unlocks #388. It shares no file with #384, so both can run at the same time.
Size: about 406 changed lines in 2 new files; the claimed task must bring that under 400 (counted on the draft of 2026-12-25).
Owner: none on this child; the landing review reads it.
```

## #385

### 1. Title
OLD `feat(gate): add Gate approvals, checks, integrity and size (S4A-4)`
NEW `feat(gate): add Gate project checks, integrity and size (S4A-4)`

### 2. Outcome
OLD
```
Gate can judge owner approvals, required project checks, size limits, and test integrity from recorded facts.
```
NEW
```
Gate can judge required project checks, size limits, and test integrity from recorded facts.
```

### 3. Scope
OLD
```
- Add approval and check-result evaluators with current-head and missing-evidence rules.
```
NEW
```
- Add the check-result evaluator with current-head and missing-evidence rules.
```
OLD
```
- Second-agent review parsing belongs to #387.
```
NEW
```
- Owner approvals belong to S4A-4b.
- Second-agent review parsing belongs to #387.
```

### 4. Touches: remove
```
- `scripts/gate/approvals.mjs`
- `scripts/gate/approvals.test.mjs`
```

### 5. AC1, AC2 and the base change
OLD: the two whole lines that start with `- [ ] AC1` and `- [ ] AC2`
NEW
```
- [ ] AC1 (moved to S4A-4b on 2026-12-25)
- [ ] AC2 (moved to S4A-4b on 2026-12-25)
```
Add after AC6
```
- [ ] AC7 A check run that started at or before the newest base change of the PR does not count, unless #381's A9 result allows it; an unread base change fails.
```
In the Verification plan, replace the whole lines `AC1: ...` and `AC2: ...` by `AC1, AC2: Moved to S4A-4b.` and add
```
AC7: Run `node --test scripts/gate/checks.test.mjs` with a run before and after a base change, for both A9 outcomes, and with an unread base change.
```

### 6. Size
OLD: the whole line that starts with `Size: about 400 changed lines in 7 files.`
NEW
```
Size: about 374 changed lines in 5 files (counted on the draft of 2026-12-25).
```

## S4A-4b (new child of #341, by the coordinating session's decision)

Title: `feat(gate): add Gate owner approvals (S4A-4b)`. Type Feature, size:S. Blocked by #383 and #381. Blocks #388.
```
## Outcome

Gate counts an owner approval only when the owner gave it for the current head of the PR, and names each item that still waits for one.

## Serves

E5

## Scope

In:
- Judge owner approvals for protected paths, adopted code, major updates and exceptions.
- Encode what a clean base update and a base change do to an approval.

Out:
- Project checks, size and integrity belong to #385; second-agent review belongs to #387; collecting the facts belongs to #388.

## Touches

- `scripts/gate/approvals.mjs`
- `scripts/gate/approvals.test.mjs`
- `scripts/ci/fixtures/gate-approvals.json`

## Acceptance criteria

- [ ] AC1 `approvals.mjs` accepts only the required owner's approval of the current PR head for each listed protected path, adoption, major update, or exception; a stale, self, agent, or missing approval fails with the exact item to review.
- [ ] AC2 A clean base-only update follows #381's A7 result, while an own-diff edit invalidates approval; if A7 recorded the fallback, every base update requires re-approval and the guidance says so.
- [ ] AC3 An approval given at or before the newest base change of the PR does not count, unless #381's A9 result allows it; an unread base change fails.

## Verification plan

AC1: Run `node --test scripts/gate/approvals.test.mjs` with current and stale heads, owner, agent and self reviews, and protected-path, adoption and major-update fixtures from `gate-approvals.json`.
AC2: Run the same suite for both A7 outcomes: clean update, own-diff edit, and the fallback that asks for approval after every update.
AC3: Run the same suite with an approval before and after a base change, for both A9 outcomes, and with an unread base change.

## Risk

high: these approvals decide protected merges after the cutover; a stale or self-given one must never count.
Back-out: revert this child on `epic/334`; Gate is off until #389.

## Context

Re-check first: read the A7 and A9 results of #381 and set the two constants in the probe-dependent block at the top of `approvals.mjs`.
Split from #385 on 2026-12-25 by the coordinating session (506 lines together). Its parent is #341 because #340 already has 12 sub-issues; it is built with stage 4A.
Lands on: `epic/334`, merged on checks alone and closed with `release N --merged`.
Depends on / unlocks: depends on #383 and #381; unlocks #388.
Size: about 178 changed lines in 3 new files (counted on the draft of 2026-12-25).
Owner: none on this child; the landing review reads it.
```

## #387

### 1. AC2
OLD
```
with fresh review after every base update as the fallback (B13).
```
NEW
```
with fresh review after every base update as the fallback (B13). A review given at or before the newest base change of the PR does not count, unless #381's A9 result allows it.
```

### 2. Depends and size
OLD
```
Depends on / unlocks: depends on #385; together with #386 it unlocks #388.
Size: about 180 changed lines in 2 new files.
```
NEW
```
Depends on / unlocks: depends on #383 and #381; unlocks #388. The draft needs nothing from #385, so the link to #385 can go and both can run at the same time.
Size: about 377 changed lines in 2 new files (counted on the draft of 2026-12-25).
```

## #388

### 1. Depends
OLD
```
Depends on / unlocks: depends on #387 and #386; unlocks #389.
```
NEW
```
Depends on / unlocks: depends on S4A-3c, S4A-3b, #385, S4A-4b and #387; unlocks #389.
```

### 2. New section at the end
```
**Carried over, 2026-12-25**

The evaluators are pure, so this task must collect these facts. A fact that cannot be read must arrive as unread, never as empty:
- The time of the newest base change of the PR (`baseChangedAt`; null only when the base never changed).
- For a landing: every issue below the Epic at any depth with its sub-issue count, and the first failed read.
- For a child into `epic/E`: the open Epic or plan PR, and whether the plan is approved.
- The state of the nearest Epic (`epicState`), because `loadIssueFacts` gives ancestors none.
- The complete changed-file list. `test-integrity` does not notice a list that GitHub cut off at 3,000 files, so compare it with `changed_files` as `pr-size` does.
- Which evaluators are required per PR kind: `combineResults` fails a `skip` from a required one, so `review` is not required for release PRs and children, and `landing` only for landings.
- `scripts/gate/` must join `KIT_PATHS` in `scripts/kit-update.mjs` when projects start to use Gate; decide here or name the task that does.
```

## #397

### 1. Scope, after "Remove `test-integrity` and `Check` from `ci.yml` ..."
OLD
```
- Delete the protected-label workflow, evaluator, test, and fixture and remove only its declared Actions event policy.
```
NEW
```
- Keep `scripts/ci/pr-metadata.mjs`, `pr-size.mjs`, `test-integrity.mjs` and their tests: Gate imports their rules. Only the workflows that run them as separate checks go. Remove from these files what only the old checks used: the command-line entry at the end and the policy of the old check in `pr-metadata.mjs`.
- Delete the protected-label workflow, evaluator, test, and fixture and remove only its declared Actions event policy.
```

### 2. Touches, add
```
- `scripts/ci/pr-metadata.mjs`
- `scripts/ci/pr-metadata.test.mjs`
- `scripts/gate/metadata.test.mjs`
```
The parity test between the old and the new policy ends with the old policy; the fixtures stay and run through Gate.

## #394 (note only)
```
The review queue and Gate must agree on what counts. Today the queue also counts APPROVED and CHANGES_REQUESTED reviews and does not check MODEL/HARNESS, so it can drop a PR that Gate still refuses. Use the rules of `scripts/gate/review.mjs`.
```

## #424 (new criterion, wording proposal)
```
A project updated from groundwork receives neither `legacyEpics` nor `checks` from groundwork's own `config.json`, and keeps the values it has. The key list is `GROUNDWORK_ONLY_KEYS` in `scripts/lib/config.mjs`; until #382 merges, `scripts/kit-update.mjs` carries a copy with a comment that names the constant.
```
