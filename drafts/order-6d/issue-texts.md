> Written to GitHub on 2026-12-28 with the links; the live issues win. #334 was joined with `../issue-426/issue-texts.md`, and #397 has a row of its own there. #389, #406 and #408 no longer say "until #397".

# Texts: #397 before stage 6C, its gate into #434 (D-171)

43 replacements in 8 issues: #434, #397, #428, #436, #431, #440, #346, #334. Read from the live issues on 2026-12-28, 12:49Z. Form: `@@ ISSUE [name]`, the old text, `====`, the new text, `@@end`. Every old text stands exactly once in its issue; check it and build the new bodies with

```sh
node tools/check-issue-edits.mjs issue-texts.md DIR    # DIR/N.json from: node scripts/agent/token.mjs exec -- gh issue view N --json body
```

## Order

`W` is `node scripts/agent/token.mjs exec --`.
1. Read the bodies again and run the check. An old text that is not found has changed since: read that place, do not force it.
2. #434 first, so that no criterion of the gate is without a home, then #397. Title of #434: `chore(admin): run the gate of stage 6D, then remove the request CLI, the wizard and admin-run (S6D-1, S6D-2)`. Old: `chore(admin): remove request CLI, owner wizard, admin-run and its runners (S6D-1, S6D-2)`.
3. Links, add before remove: `W gh issue edit 434 --add-blocked-by 431`, then `W gh issue edit 397 --add-blocked-by 427`, then `W gh issue edit 397 --remove-blocked-by 431`, last `W gh issue edit 428 --add-blocked-by 397` (not before the third: it would close a circle). Read back: #434 is blocked by #397 and #431, #397 by #427 and #564, #428 also by #397.
4. #428, #436, #431, #440, #346, #334.
5. `W node scripts/agent/plan-lint.mjs 334 --post`: 0 failures expected (`proof/lint-orders.mjs`; without the link from #434 to #431 there are three).

Not in these texts: `docs/overhaul/` part 01 line 99 and part 06 lines 10, 63, 81, 318 and 322 to 325 still name the old place of the gate. #440 corrects them by its own note.

On `drafts/334`: `HANDOFF.md`, `RESUME.md`, `stage-6d/README.md`, `stage-6c/431/claim-notes.md` ("#397 is next", "#397 wants one Epic" are #434 now), `stage-6c/runbook.md` (new section 9, in `drafts/stage-6c/runbook-section-9.md`).

Found on the way, wrong already today: #389, #406 and #408 say that a release PR with a red old check waits "until #397". Release PRs go into `main`, and there the old jobs run until #440. Read "until #440" at their claims.

## The replacements

~~~~text
@@ 434 [criteria]
- [ ] AC12 The owner approval covers `.github/`, `scripts/groundwork/`, and `admin-ops/`; Gate and every configured project check pass on the current head. No live repository, App installation, environment, ruleset, or secret changes are part of this task.
====
- [ ] AC12 The owner approval covers `.github/`, `scripts/groundwork/`, and `admin-ops/`; Gate and every configured project check pass on the current head. No live repository, App installation, environment, ruleset, or secret changes are part of this task.
- [ ] AC13 The session fetches and merges `origin/epic/334`, verifies `#345` closed as completed after `#431`, re-reads every Stage 6D task's Touches, estimate, criteria, blockers, and owner steps against current `epic/334`, and records the result (`B21`, the current-base bridge). If the Stage 6C closer merged but left only its stage issue open, this session closes that stage as completed.
- [ ] AC14 `plan-lint 334 --json` passes. The landing in #426 is on `main`, named with its commit, and #389 recorded the last admin apply. A missing landing or activation record leaves #434 and #440 blocked rather than weakening their criteria.
- [ ] AC15 The gate inventories every known generated or adopted project and shows that none needs the legacy admin runner. The last admin apply is the one recorded by #389; the gate record names its run and every later Stage 6D criterion forbids another one.
- [ ] AC16 The fresh public personal repository from the Stage 6A closing drill still passes read-only Look, On, and its drill without an installed or dispatched admin App. Current SHAs and run links prove the result; unreadable settings are failures, not assumed matches.
- [ ] AC17 `wianvdm/winzelle-projects` has completed one versioned release, one epic with children landing as one squash, and one dependency update, all without the admin runner. The gate record links the release and tag, epic plan/children/landing, dependency issue/review/merge, and their green checks.
- [ ] AC18 The three operations in AC17 preserve the conversion guarantees: untouched pre-existing issues remain unchanged, existing project assets retain their owner decisions, and no operation required an owner login inside an agent session or a legacy admin environment approval.
- [ ] AC19 `docs/overhaul/gates/stage-6d.md` records the gate date in UTC, current `epic/334` SHA, evidence for AC13 through AC18, and upcoming owner exceptions and approvals. A missing or failed condition leaves this task open with a concrete next action and nothing of the runner deleted.
@@end

@@ 434 [verification]
AC12: Read Gate and the current-head owner review through the wrapper, run `git diff --check origin/main...HEAD`, and confirm the PR diff contains only the twelve deletions.
====
AC12: Read Gate and the current-head owner review through the wrapper, run `git diff --check origin/main...HEAD`, and confirm the PR diff contains only the twelve deletions.
AC13: Run `git fetch origin && git merge origin/epic/334`, `node scripts/agent/token.mjs exec -- gh issue view 345 --json state,stateReason`, and `node --test "scripts/**/*.test.mjs"`; inspect the committed task re-check table.
AC14: Run `node scripts/agent/token.mjs exec -- node scripts/agent/plan-lint.mjs 334 --json` and `node scripts/agent/token.mjs exec -- gh pr view PR --json state,mergedAt,baseRefName,mergeCommit`, where `PR` is the pull request number of `issue/426`; require a merged PR to `main`. Read #389's activation record and match its apply run, #426 commit, and read-back to the gate record.
AC15: Read the current project inventory and #389 admin run through the wrapper; search later task bodies for any new admin dispatch and require none. Record `none` only when the inventory and run history support it.
AC16: Run `node scripts/agent/token.mjs exec -- node scripts/look.mjs TEMPLATE_OWNER/TEMPLATE_REPO`, execute the current documented On drill command, and open its green run links; verify repository App installations show no admin App and Actions history shows no admin dispatch.
AC17: Run `node scripts/agent/token.mjs exec -- gh release list --repo wianvdm/winzelle-projects --limit 20` plus wrapped reads of the linked epic, child PRs, landing PR, and dependency PR; require one of each after conversion with no admin run in their evidence.
AC18: Compare the current target issue export with the conversion baseline for issues not intentionally picked up, inspect the linked owner decisions, and read the workflow actors and environment names without exposing secrets.
AC19: Run `git diff --check` and `node --test "scripts/**/*.test.mjs"`; inspect the gate record for all seven evidence groups and confirm a failed gate leaves `needs-decision` with the next action instead of closing this task.
@@end

@@ 434 [touches]
- `scripts/admin/request.mjs`
====
- `docs/overhaul/gates/stage-6d.md`
- `scripts/admin/request.mjs`
@@end

@@ 434 [links]
- Depends on / unlocks: blocked by #397; unlocks #436.
====
- Depends on / unlocks: blocked by #397 and #431; unlocks #436.
@@end

@@ 434 [gate]
- Its gate moved into #397. Where this issue says `S6D-G`, read the gate record `docs/overhaul/gates/stage-6d.md` that #397 writes as its first commit. "`S6D-G` is complete" in AC1 means: #397 has merged. No criterion changes.
====
- Its gate is the first commit of this PR. Where this issue says `S6D-G`, read the gate record `docs/overhaul/gates/stage-6d.md` that this PR writes as its first commit. "`S6D-G` is complete" in AC1 means: that commit is there and meets AC13 to AC19. No criterion changes.
@@end

@@ 434 [note]
- It moved into #436 with all its criteria. Old texts: "`S6D-3`, `S6D-8`, and `S6D-9` own those"; "unlocks #436 and #437". No criterion changes.
====
- It moved into #436 with all its criteria. Old texts: "`S6D-3`, `S6D-8`, and `S6D-9` own those"; "unlocks #436 and #437". No criterion changes.

**Amended 2026-12-28, the gate of stage 6D moves here from #397** (coordinating session, under the owner's delegation, D-171)
- AC13 to AC19 are AC8 to AC14 of #397, word for word, with their verification lines; only references have the new numbers. Before that they were AC1 to AC7 of #433. Why: #397 runs before stage 6C now, and this is the first task that deletes a part of the admin runner.
- **The gate record is the first commit of the PR. No file of the admin runner is deleted before every criterion of the gate is met, and a missing condition leaves this task open with `needs-decision` and nothing deleted.** That is the owner's condition from 2026-12-22 and E9; it does not change.
- The PR has three commits: the gate record, the seven files of AC2, the twelve of AC8. In the whole PR 19 files are deleted and one is added, `docs/overhaul/gates/stage-6d.md`: 20 files, so still within the limit of 20; the lines need the size exception as before. "Exactly these 19 files, and nothing else changes" and "19 `D` rows" mean the deletions. The draft of the record: `drafts/stage-6d/434/stage-6d.md`.
- In AC13 "re-reads every Stage 6D task" leaves out #397, which is closed. AC15 also counts every project that still has to do "Gate in a project" in `docs/setup.md`: it needs `apply-settings`, which leaves `main` with #440. Each one has finished it, or has a decision of its own.
- From the Scope, Risk and Context of #433, still valid: an old drill is no current proof; while any evidence is missing or stale, delete nothing; keep full output as links and the record at about 40 lines; #440 links the record; when the fresh repository is gone, ask the owner before a new one is made. One release, one Epic and one dependency update are the planner's threshold for the owner's wish.
- `epic/334` has had no old checks since #397, so the fresh repository of AC16 proves the end state.
- Old texts: "blocked by #397"; "Its gate moved into #397. Where this issue says `S6D-G`, read the gate record `docs/overhaul/gates/stage-6d.md` that #397 writes as its first commit. ... means: #397 has merged."; "Order in the PR: one commit per old task", which stays true for the deletions.
@@end

@@ 397 [criteria]
- [ ] AC8 The session fetches and merges `origin/epic/334`, verifies `#345` closed as completed after `#431`, re-reads every Stage 6D task's Touches, estimate, criteria, blockers, and owner steps against current `epic/334`, and records the result (`B21`, the current-base bridge). If the Stage 6C closer merged but left only its stage issue open, this session closes that stage as completed.
- [ ] AC9 `plan-lint 334 --json` passes. The landing in #426 is on `main`, named with its commit, and #389 recorded the last admin apply. A missing landing or activation record leaves #397 and #440 blocked rather than weakening their criteria.
- [ ] AC10 The gate inventories every known generated or adopted project and shows that none needs the legacy admin runner. The last admin apply is the one recorded by #389; the gate record names its run and every later Stage 6D criterion forbids another one.
- [ ] AC11 The fresh public personal repository from the Stage 6A closing drill still passes read-only Look, On, and its drill without an installed or dispatched admin App. Current SHAs and run links prove the result; unreadable settings are failures, not assumed matches.
- [ ] AC12 `wianvdm/winzelle-projects` has completed one versioned release, one epic with children landing as one squash, and one dependency update, all without the admin runner. The gate record links the release and tag, epic plan/children/landing, dependency issue/review/merge, and their green checks.
- [ ] AC13 The three operations in AC12 preserve the conversion guarantees: untouched pre-existing issues remain unchanged, existing project assets retain their owner decisions, and no operation required an owner login inside an agent session or a legacy admin environment approval.
- [ ] AC14 `docs/overhaul/gates/stage-6d.md` records the gate date in UTC, current `epic/334` SHA, evidence for AC8 through AC13, and upcoming owner exceptions and approvals. A missing or failed condition leaves this task open with a concrete next action and #397 blocked.
====
- [ ] AC8 Gate has decided alone since it was last switched on, shown by facts and not by time. "Switched on" is #389, or after a way back the latest read-back of the rulesets that require Gate again; PRs from before it do not count. The PR body lists for each branch class the number, the head SHA and the link of the check run from App 5796650. `epic/*`: at least two PRs merged on `Gate (epic)` alone; without a way back those of #389 and #427. `main`: at least two PRs merged on `Gate` alone; without a way back one of them is the release PR of #427. Refused first and passed later on the same head: one PR to `main` before the owner's approval, such as that release PR, and this PR before the owner's exceptions, refused for its size and exactly the files of AC6. The live rulesets require Gate alone on both. One full run of `gate-sweep` from the last 24 hours succeeded and is linked, started by hand when the schedule gave none, and no scheduled run in that time failed. The table under "Broken Gate" in `docs/overhaul/cutover-gate.md` has no open row. A missing fact leaves this PR unmerged and #397 open.
@@end

@@ 397 [verification]
AC8: Run `git fetch origin && git merge origin/epic/334`, `node scripts/agent/token.mjs exec -- gh issue view 345 --json state,stateReason`, and `node --test "scripts/**/*.test.mjs"`; inspect the committed task re-check table.
AC9: Run `node scripts/agent/token.mjs exec -- node scripts/agent/plan-lint.mjs 334 --json` and `node scripts/agent/token.mjs exec -- gh pr view PR --json state,mergedAt,baseRefName,mergeCommit`, where `PR` is the pull request number of `issue/426`; require a merged PR to `main`. Read #389's activation record and match its apply run, #426 commit, and read-back to the gate record.
AC10: Read the current project inventory and #389 admin run through the wrapper; search later task bodies for any new admin dispatch and require none. Record `none` only when the inventory and run history support it.
AC11: Run `node scripts/agent/token.mjs exec -- node scripts/look.mjs TEMPLATE_OWNER/TEMPLATE_REPO`, execute the current documented On drill command, and open its green run links; verify repository App installations show no admin App and Actions history shows no admin dispatch.
AC12: Run `node scripts/agent/token.mjs exec -- gh release list --repo wianvdm/winzelle-projects --limit 20` plus wrapped reads of the linked epic, child PRs, landing PR, and dependency PR; require one of each after conversion with no admin run in their evidence.
AC13: Compare the current target issue export with the conversion baseline for issues not intentionally picked up, inspect the linked owner decisions, and read the workflow actors and environment names without exposing secrets.
AC14: Run `git diff --check` and `node --test "scripts/**/*.test.mjs"`; inspect the gate record for all seven evidence groups and confirm a failed gate leaves `needs-decision` with the next action instead of closing this task.
====
AC8: For each head run `node scripts/agent/token.mjs exec -- gh api "repos/wimdotgg/groundwork/commits/SHA/check-runs?check_name=NAME&filter=all" --jq '.check_runs[] | [.app.id,.conclusion,.completed_at,.html_url] | @tsv'` with NAME `Gate` or `Gate%20(epic)`; read the rulesets with `node scripts/agent/token.mjs exec -- gh api repos/wimdotgg/groundwork/rulesets` and each by its number; run `node scripts/agent/token.mjs exec -- gh run list --workflow gate-sweep.yml --limit 40 --json createdAt,event,conclusion,url`; when no scheduled run is among them, start one with `node scripts/agent/token.mjs exec -- gh workflow run gate-sweep.yml --ref main`. This PR's own refusal is read right before the merge.
@@end

@@ 397 [touches]
- `docs/overhaul/gates/stage-6d.md`
====
- `docs/overhaul/cutover-gate.md`
@@end

@@ 397 [touches-landing]
- `scripts/agent/plan-lint.mjs`
====
- `scripts/agent/plan-lint.mjs`
- `scripts/agent/plan-lint.test.mjs`
- `scripts/gate/landing.mjs`
- `scripts/gate/landing.test.mjs`
@@end

@@ 397 [touches-inbox]
- `.github/groundwork/labels.json`
====
- `scripts/human/inbox.mjs`
- `scripts/human/status.test.mjs`
- `.github/groundwork/labels.json`
@@end

@@ 397 [back-out]
Back-out: revert this PR on `epic/334` to restore the legacy jobs and label automation. If Gate is also faulty, restore the exported rulesets/settings only after the jobs are back. Do not rewrite history or remove the merge queue.
====
Back-out: revert this PR on `epic/334`, in the order of "`epic/*` after #397" in `docs/overhaul/cutover-gate.md`, which this PR adds. On `main` the old jobs run until #440, so there the way back works at once. Do not rewrite history or remove the merge queue.
@@end

@@ 397 [links]
Depends on / unlocks: depends on #431 and #564; unlocks #434.
====
Depends on / unlocks: depends on #427 and #564; unlocks #428 and #434.
@@end

@@ 397 [note]
- `scripts/human/inbox.mjs`: `ACCEPT_STEP` lists an Epic with an approved plan that lacks `accepted`, because the check `PR metadata` asks for the label. Remove it, with its case in `status.test.mjs`, together with that check.
====
- `scripts/human/inbox.mjs`: `ACCEPT_STEP` lists an Epic with an approved plan that lacks `accepted`, because the check `PR metadata` asks for the label. Remove it, with its case in `status.test.mjs`, together with that check.

**Amended 2026-12-28, this task runs before stage 6C** (coordinating session, under the owner's delegation, D-171)
- **It waits for #427 instead of #431, and #428 waits for it.** E5, which it serves, names no conversion. Stage 6C installs from the release tag of #427 on `main`; this task changes `epic/334` only, and `main` keeps the old files until #440. The runbook of stage 6C uses none of the files deleted here.
- **AC8 to AC14 moved unchanged into #434** as AC13 to AC19, with their verification lines: the owner's condition ("only after `winzelle-projects` has run cleanly without it") is about the admin runner and the wizard, and #434 is the first task that deletes a part of them. In the notes above, "the gate record is the first commit", "AC10 also counts" and "AC8 to AC14" are about #434 now. The new AC8 here is the condition for the old checks.
- **D-129 speaks of the runner now:** nothing of the admin runner is deleted before every criterion of the gate is met. Of the old checks nothing goes before AC1 and AC8 are met.
- **The commits:** the jobs and files of the old checks; the old policy, the command lines and `no-issue`; the tests of `plan-lint --close`, then its change (D-59); the guides. Scripts in `drafts/stage-6d/tools/`: `397-a.mjs`, `397-b.mjs`, `397-plan-lint.mjs CHECKOUT tests` and `change`, `397-guides.mjs`. In the rehearsal 2,461 lines in 38 files, 9 files with an integrity line.
- **The way back for `epic/*` during stage 6C** (tried in a scratch clone, also after the records of stage 6C were added): `git revert` of this squash has no conflict and gives back the tree from before. The old jobs prove nothing on that one PR: their scripts come from its base, where `pr-metadata`, `pr-size` and `test-integrity` end with 0 without judging, and `check-results.mjs` is gone, so `Check` is red. So the owner approves it and switches the ruleset `epic-branches` off for this one merge, the agent merges, the owner switches it on again. No exception is needed while the ruleset is off. While Gate still answers, the revert merges under Gate instead, before the old checks are put back, with the owner's size exception (2,461 lines, 38 files) and one integrity exception, for `scripts/groundwork/repository-files.test.mjs`. After either, #397 is open again and is done once more, with its exceptions, when Gate is on again and AC8 is met anew. Prefer the repair under "Broken Gate" in `cutover-gate.md`: during stage 6C only the records of #428 to #431 and syncs go into `epic/334`, and they can wait.
- **A repair of the kit during stage 6C** is a standalone Bug on `main` and reaches `epic/334` by a sync, as before. Tried with five of the last drafts: at most one file conflicts, `scripts/groundwork/check.test.mjs`, whose moved tests stand in `repository-files.test.mjs`: carry the change over there.
- The label `needs-decision` for a failed gate (D-129) is for #434. Old texts: AC8 to AC14 as they stand in #434; "Back-out: revert this PR on `epic/334` to restore the legacy jobs and label automation. If Gate is also faulty, restore the exported rulesets/settings only after the jobs are back."; "depends on #431 and #564".
@@end

@@ 428 [links]
- Depends on / unlocks: blocked by #427; unlocks #429.
====
- Depends on / unlocks: blocked by #397 and #427; unlocks #429.
@@end

@@ 428 [note]
- Old texts and the reason for each change: `drafts/stage-6c/issue-corrections.md` on the branch `drafts/334`.
====
- Old texts and the reason for each change: `drafts/stage-6c/issue-corrections.md` on the branch `drafts/334`.

**Amended 2026-12-28, #397 comes first** (coordinating session, under the owner's delegation, D-171)
- This task waits for #397 too, so that everything that needs nothing of `winzelle-projects` is done before this stage (D-164). Nothing here uses what #397 deletes. Old text: "blocked by #427".
@@end

@@ 436 [gate]
- Its gate moved into #397. Where this issue says `S6D-G`, read the gate record `docs/overhaul/gates/stage-6d.md` that #397 writes as its first commit. No criterion changes.
====
- Its gate is the first commit of #434. Where this issue says `S6D-G`, read the gate record `docs/overhaul/gates/stage-6d.md` that #434 writes as its first commit. No criterion changes.
@@end

@@ 436 [links]
- Depends on / unlocks: blocked by #434; unlocks #438. #416 has to be merged too; the order through #397 and #431 makes sure of it.
====
- Depends on / unlocks: blocked by #434; unlocks #438. #416 has to be merged too; the order through #434 and #431 makes sure of it.
@@end

@@ 431 [out]
- Proving the admin runner is unused; the gate record of #397 owns that separate threshold.
====
- Proving the admin runner is unused; the gate record of #434 owns that separate threshold.
@@end

@@ 431 [ac14]
- [ ] AC14 After the closing PR merges, the session runs `release --merged`, closes `#345` with reason `completed`, reads both states back, and leaves `#397` as the next blocked-chain entry with no Stage 6C task left open.
====
- [ ] AC14 After the closing PR merges, the session runs `release --merged`, closes `#345` with reason `completed`, reads both states back, and leaves `#434` as the next blocked-chain entry with no Stage 6C task left open.
@@end

@@ 431 [back-out]
The record can hide a missed live change or close the stage before its evidence is complete. Back-out: before merge, correct the record and rerun any missing comparison. After merge but before stage close, repair the record through a new Chore and keep #397 blocked if evidence is invalid; do not alter historical issue data to make the comparison pass.
====
The record can hide a missed live change or close the stage before its evidence is complete. Back-out: before merge, correct the record and rerun any missing comparison. After merge but before stage close, repair the record through a new Chore and keep #434 blocked if evidence is invalid; do not alter historical issue data to make the comparison pass.
@@end

@@ 431 [links]
- Depends on / unlocks: blocked by #430 and #615 (the drill can say "passed" only with it); unlocks #397.
====
- Depends on / unlocks: blocked by #430 and #615 (the drill can say "passed" only with it); unlocks #434.
@@end

@@ 431 [separate]
- Conversion success does not prove that the legacy admin runner can retire: #397 requires that separately in `docs/overhaul/gates/stage-6d.md`.
====
- Conversion success does not prove that the legacy admin runner can retire: #434 requires that separately in `docs/overhaul/gates/stage-6d.md`.
@@end

@@ 431 [note]
- Old texts and the reason for each change: `drafts/stage-6c/issue-corrections.md` on the branch `drafts/334`.
====
- Old texts and the reason for each change: `drafts/stage-6c/issue-corrections.md` on the branch `drafts/334`.

**Amended 2026-12-28, #434 comes next, not #397** (coordinating session, under the owner's delegation, D-171)
- #397 runs before stage 6C, and the gate of stage 6D with it moved into #434. Old texts: the same five sentences with #397.
@@end

@@ 440 [touches]
- `docs/plans/README.md`
====
- `docs/plans/README.md`
- `docs/setup.md`
- `docs/workflow.md`
@@end

@@ 440 [note]
- This task also corrects `S6D-8` in `docs/overhaul/`, with the three codes named above. On `epic/334` at bb712135 it stands in part 06 lines 90, 102, 316, 326, 327, 331 and 351, and in part 08 lines 132, 143 and 144. Search for the code: line numbers move.
====
- This task also corrects `S6D-8` in `docs/overhaul/`, with the three codes named above. On `epic/334` at bb712135 it stands in part 06 lines 90, 102, 316, 326, 327, 331 and 351, and in part 08 lines 132, 143 and 144. Search for the code: line numbers move.

**Amended 2026-12-28, the count in AC1 and AC6** (coordinating session, under the owner's delegation, D-171)
- "All 102 leaf tasks" in AC6 and the numbers of AC1 are of 2026-12-25. On 2026-12-28 there are 155 leaf tasks: 144 to be completed and 11 not planned. The log names the counts at the merge; what AC1 and AC6 ask stays the same: every leaf is closed, and each one that is not planned has its line in `## Decisions`.
- The draft of the log entry: `drafts/stage-6d/440/log-entry.md`. The guides: `drafts/stage-6d/tools/440-guides.mjs`, after the text of #438. Touches gained `docs/setup.md` and `docs/workflow.md`.
@@end

@@ 440 [gate-link]
- This task also copies the `Log entry` text from the PRs of #397 and #434 to #438 into the log and links the gate record of #397.
====
- This task also copies the `Log entry` text from the PRs of #397 and #434 to #438 into the log and links the gate record of #434.
@@end

@@ 440 [gate]
- Its gate moved into #397. Old text: "links the gate record of #433".
====
- Its gate is the first commit of #434 (D-171); from 2026-12-26 to 2026-12-28 it was that of #397. Old text: "links the gate record of #433".
@@end

@@ 440 [codes]
  - `S6D-G` (#433, now the first commit of #397): part 01 line 99; part 06 lines 63, 318, 322, 323, 351.
====
  - `S6D-G` (#433, now the first commit of #434): part 01 line 99; part 06 lines 63, 318, 322, 323, 351.
@@end

@@ 346 [scope]
- **In scope:** Tasks `S4B-9` (first the entry gate, confirming zero projects need the admin runner, a fresh public repository seeded from `epic/334` passes `Look`, `On`, and the drill without it, and 1 release, 1 epic, and 1 dependency update landed cleanly on `winzelle-projects` without it; then remove the old check jobs and label automation under Gate), `S6D-1` (#434: remove request CLI, setup skill, and owner wizard, then `admin-run`, selftest, script, repo-info, and create-issue-types with their tests), `S6D-3` (remove bootstrap, setup-epic, stubs, app-token, apply-settings, and check with their tests, then drop the admin App, its trusted-author entry, and obsolete control paths while keeping `controlRepo` as kit source; the former `S6D-8`), `S6D-9` (update docs for two-App end state), and `S6D-F` (final integration and landing: verify or migrate every other `legacyEpics` entry, remove the remaining resolver and Gate landing rule, conditionally remove `accepted`, verify end state, close `S6D`).
====
- **In scope:** Tasks `S4B-9` (#397, before stage 6C: remove the old check jobs and label automation under Gate), `S6D-1` (#434: first the entry gate, confirming zero projects need the admin runner, a fresh public repository seeded from `epic/334` passes `Look`, `On`, and the drill without it, and 1 release, 1 epic, and 1 dependency update landed cleanly on `winzelle-projects` without it; then remove request CLI, setup skill, and owner wizard, then `admin-run`, selftest, script, repo-info, and create-issue-types with their tests), `S6D-3` (remove bootstrap, setup-epic, stubs, app-token, apply-settings, and check with their tests, then drop the admin App, its trusted-author entry, and obsolete control paths while keeping `controlRepo` as kit source; the former `S6D-8`), `S6D-9` (update docs for two-App end state), and `S6D-F` (final integration and landing: verify or migrate every other `legacyEpics` entry, remove the remaining resolver and Gate landing rule, conditionally remove `accepted`, verify end state, close `S6D`).
@@end

@@ 346 [gate]
- **Entry gate:** `S4B-9` (#397), before it deletes anything, verifies `S6C` closed (closing it `--reason completed` if its closing task merged but left it open), confirms no project still needs the admin runner (last `admin` apply at or before the gate record, `B31`), verifies a fresh public repository seeded from `epic/334` passes `Look`, `On`, and the drill without the admin runner, verifies 1 release, 1 epic, and 1 dependency update landed cleanly on `winzelle-projects` without the admin runner (planner threshold, not an owner answer), re-reads `S6D` tasks against the current `epic/334`, and writes `docs/overhaul/gates/stage-6d.md`.
====
- **Entry gate:** `S6D-1` (#434), before it deletes anything, verifies `S6C` closed (closing it `--reason completed` if its closing task merged but left it open), confirms no project still needs the admin runner (last `admin` apply at or before the gate record, `B31`), verifies a fresh public repository seeded from `epic/334` passes `Look`, `On`, and the drill without the admin runner, verifies 1 release, 1 epic, and 1 dependency update landed cleanly on `winzelle-projects` without the admin runner (planner threshold, not an owner answer), re-reads `S6D` tasks against the current `epic/334`, and writes `docs/overhaul/gates/stage-6d.md`.
@@end

@@ 346 [early-stop]
- **Stop after S6D:** Full target end state achieved; nothing left over. If stopping earlier at a stage boundary, follow epic resume step 12: keep `S6D` open with `S6D-F`; close `S6D-9`, `S6D-3`, `S6D-1` and `S4B-9` in that order as not planned and remove the link from `S6D-F` to `S6D-9`. `S6D-F` then removes whatever bridges exist and is the last landing. The old checks (`S4B-9`, `#397`) then stay in the repository.
====
- **Stop after S6D:** Full target end state achieved; nothing left over. If stopping earlier at a stage boundary, follow epic resume step 12: keep `S6D` open with `S6D-F`; close `S6D-9`, `S6D-3`, `S6D-1` and, when it is still open, `S4B-9` in that order as not planned and remove the link from `S6D-F` to `S6D-9`. `S6D-F` then removes whatever bridges exist and is the last landing. When `S4B-9` (`#397`) was not done, the old checks stay in the repository.
@@end

@@ 346 [ac3]
- [ ] AC3 The gate record in `S4B-9` verifies the fresh-repository `Look`/`On`/drill and 1 release, 1 epic, and 1 dependency update on `winzelle-projects` without the admin runner before `S6D-1` starts.
====
- [ ] AC3 The gate record in `S6D-1` verifies the fresh-repository `Look`/`On`/drill and 1 release, 1 epic, and 1 dependency update on `winzelle-projects` without the admin runner before `S6D-1` deletes anything.
@@end

@@ 346 [risk]
high — Deletes ~11,000 lines of legacy admin/wizard/bootstrap code, removes the old checks and label automation, and removes transition bridges conditionally (`B1`, `B2`). Mitigated by gating `S6D` on real `winzelle-projects` operation and a fresh-repository drill (the gate record in `S4B-9`), keeping source and test deletions together in the proven `S6D-1` -> `S6D-3` order, keeping `bootstrap-tree.mjs` and `controlRepo`, and making `S6D-F` the final landing judged by `main`'s Gate.
====
high — Deletes ~11,000 lines of legacy admin/wizard/bootstrap code, removes the old checks and label automation, and removes transition bridges conditionally (`B1`, `B2`). Mitigated by gating `S6D` on real `winzelle-projects` operation and a fresh-repository drill (the gate record in `S6D-1`), keeping source and test deletions together in the proven `S6D-1` -> `S6D-3` order, keeping `bootstrap-tree.mjs` and `controlRepo`, and making `S6D-F` the final landing judged by `main`'s Gate.
@@end

@@ 346 [rules]
- **Rules obeyed by this stage's tasks:** Tasks target `epic/334`; `S6D-F`'s PR is retargeted to `main`. `S4B-9` starts only after `#389` recorded Gate active on `main` and `epic/*`, and merges before `S6D-1`. Grouping issue carries no `size:*` label. `S6D-1` and `S6D-3` run sequentially; `S6D-9` and `S6D-F` follow. Every deletion PR lists exact deleted files separately from changed lines for Gate size/integrity exceptions (`B15`, `B16`), and each exception names the files that Gate refuses, one by one. `S6D-3` has 37 files, 22 of them deleted with `stubs/setup/` counted; its exception also lifts the file limit. `S6D-F` serves only `E10`. For an early stop, follow epic resume step 12: keep dropped criteria with a `(dropped <date>)` mark, keep `S6D` open with `S6D-F`, close `S6D-9`, `S6D-3`, `S6D-1` and `S4B-9` in that order as not planned, remove the link from `S6D-F` to `S6D-9`, then claim `S6D-F` in the same session. The old checks (`S4B-9`, `#397`) then stay in the repository.
====
- **Rules obeyed by this stage's tasks:** Tasks target `epic/334`; `S6D-F`'s PR is retargeted to `main`. `S4B-9` starts only after `#389` recorded Gate active on `main` and `epic/*`, and after `#427`, before stage 6C. `S6D-1` waits for `S4B-9` and `S6C-4`. Grouping issue carries no `size:*` label. `S6D-1` and `S6D-3` run sequentially; `S6D-9` and `S6D-F` follow. Every deletion PR lists exact deleted files separately from changed lines for Gate size/integrity exceptions (`B15`, `B16`), and each exception names the files that Gate refuses, one by one. `S6D-3` has 37 files, 22 of them deleted with `stubs/setup/` counted; its exception also lifts the file limit. `S6D-F` serves only `E10`. For an early stop, follow epic resume step 12: keep dropped criteria with a `(dropped <date>)` mark, keep `S6D` open with `S6D-F`, close `S6D-9`, `S6D-3`, `S6D-1` and, when it is still open, `S4B-9` in that order as not planned, remove the link from `S6D-F` to `S6D-9`, then claim `S6D-F` in the same session. When `S4B-9` (`#397`) was not done, the old checks stay in the repository.
@@end

@@ 346 [record]
**Amended 2026-12-25** (D-37): only this stage's closing task writes `docs/overhaul/log.md`. The entry gate writes `docs/overhaul/gates/stage-6d.md` (#397).
====
**Amended 2026-12-25** (D-37): only this stage's closing task writes `docs/overhaul/log.md`. The entry gate writes `docs/overhaul/gates/stage-6d.md` (#434).
@@end

@@ 346 [note]
- #620, the repair of `claim` in a project that keeps its own PR template, sits under this stage only because #437 left a place free. It is built after #409 and before #419, not with stage 6D.
====
- #620, the repair of `claim` in a project that keeps its own PR template, sits under this stage only because #437 left a place free. It is built after #409 and before #419, not with stage 6D.

**Amended 2026-12-28, #397 runs before stage 6C** (coordinating session, under the owner's delegation, D-171)
- The order is #397 (after #427), stage 6C, #434, #436, #438, #440. The gate, with all its criteria, moved from #397 into #434. No condition changes: nothing of the admin runner is deleted before `winzelle-projects` has run without it.
- Changed here: scope, entry gate, AC3, risk, the rules, the early stop and who writes the record. Old texts: the same sentences with `S4B-9` as the task that holds the gate; AC3 "before `S6D-1` starts"; "and merges before `S6D-1`".
@@end

@@ 334 [table]
| #397, #434, #436, #438, #440: the clean-up of stage 6D | Rehearsed in scratch clones (`drafts/stage-6d/`); the new texts are not written | Per task: its script again, the failing test first where code changes, suite, review, the exceptions of the owner | #397: #431. Then one after the other | `p434-1` |
====
| #397, #434, #436, #438, #440: the clean-up of stage 6D | Rehearsed in scratch clones (`drafts/stage-6d/`); #397 runs before stage 6C, the others after it; the texts are drafts there | Per task: its script again, the failing test first where code changes, suite, review, the exceptions of the owner | #397: #427. #428: #397. #434: #397 and #431. Then one after the other | `p434-1` |
@@end

@@ 334 [order]
Stage 6C: #428 to #431. Stage 6D: #397, #434, #436, #438 and the last landing #440.
====
#397, the first task of stage 6D: the old checks go. It asks nothing about `winzelle-projects`. Then stage 6C: #428 to #431. Then the rest of stage 6D: #434 with the gate of that stage, #436, #438 and the last landing #440.
@@end

@@ 334 [owner-later]
- **Later, in this order** (clicks are estimates): the lane drills in #408, three visits, about 53 clicks; the small public project in #419, two visits, 84 clicks, with a wait of about 30 minutes inside the second, and 9 clicks of clean-up in any later visit; the landing #426, one visit, also from the phone: read four pages, apply `size-exception` and `integrity-exception`, approve; switching Gate on in #389, four short visits: the approval of #613 with `shadow`, `active`, the switch, the helpers one by one; the release in #427, one visit, and one minute for the lane `release`; stage 6C, ten visits, about 278 clicks; in stage 6D the exceptions, each asked for with a list of what goes and where it is proven afterwards (D-147): #397, #434 and #436 size and integrity, #438 size, and the last landing #440 both with the approval. Pages: `drafts/shared/owner-steps/`, `drafts/issue-408/`, `drafts/issue-419/`, `drafts/stage-6c/visits.md`; where an issue says something newer, the issue wins.
====
- **Later, in this order** (clicks are estimates): the lane drills in #408, three visits, about 53 clicks; the small public project in #419, two visits, 84 clicks, with a wait of about 30 minutes inside the second, and 9 clicks of clean-up in any later visit; the landing #426, one visit, also from the phone: read four pages, apply `size-exception` and `integrity-exception`, approve; switching Gate on in #389, four short visits: the approval of #613 with `shadow`, `active`, the switch, the helpers one by one; the release in #427, one visit, and one minute for the lane `release`; the exceptions of #397, one visit; stage 6C, ten visits, about 278 clicks; in stage 6D the other exceptions, each asked for with a list of what goes and where it is proven afterwards (D-147): #434 and #436 size and integrity, as for #397, #438 size, and the last landing #440 both with the approval. Pages: `drafts/shared/owner-steps/`, `drafts/issue-408/`, `drafts/issue-419/`, `drafts/stage-6c/visits.md`; where an issue says something newer, the issue wins.
@@end

@@ 334 [early-stop]
   - Keep `S6D` open with `S6D-F`; close `S6D-9`, `S6D-3`, `S6D-1` and `S4B-9` in that order as not planned and remove the link from `S6D-F` to `S6D-9` with `node scripts/agent/token.mjs exec -- gh issue edit 440 --remove-blocked-by 438`; if `gh` refuses the flag, stop and ask the owner to remove the link on the `S6D-F` issue page (never `gh api`). `S6D-F` then removes whatever bridges exist and is the last landing. The old checks (`S4B-9`, `#397`) then stay in the repository.
====
   - Keep `S6D` open with `S6D-F`; close `S6D-9`, `S6D-3`, `S6D-1` and, when it is still open, `S4B-9` in that order as not planned and remove the link from `S6D-F` to `S6D-9` with `node scripts/agent/token.mjs exec -- gh issue edit 440 --remove-blocked-by 438`; if `gh` refuses the flag, stop and ask the owner to remove the link on the `S6D-F` issue page (never `gh api`). `S6D-F` then removes whatever bridges exist and is the last landing. When `S4B-9` (`#397`) was not done, the old checks stay in the repository.
@@end

@@ 334 [stages]
| 12 | `S6D` | Pending | Stage 6D: retire the admin runner and finish | 4 of 12 | `S6C-4` + clean target run, recorded in `S4B-9` (#397) before it deletes anything | `S6D-F` | Size and integrity exceptions (`#397`, `S6D-1`, `S6D-3`), size (`S6D-9`); final landing `#440` with both; close epic | Two-App end state; admin runner and transitional bridges gone |
====
| 12 | `S6D` | Pending | Stage 6D: retire the admin runner and finish | 4 of 12 | `S4B-9` (#397): `#427`. The rest: `S6C-4` + clean target run, recorded in `S6D-1` (#434) before it deletes anything | `S6D-F` | Size and integrity exceptions (`#397`, `S6D-1`, `S6D-3`), size (`S6D-9`); final landing `#440` with both; close epic | Two-App end state; admin runner and transitional bridges gone |
@@end

@@ 334 [decision]
- 2026-12-28: **Decided by the owner:** "i'll only answer questions about the winzelle-project once we are at that stage and nothing else is remaining in the epic". So Open question 5 is not asked before stage 6C is next and everything that can be done without it is done, and no recommendation there counts as an answer. Before asking, the coordinating session checks which tasks of stage 6D really need stage 6C first (#397 waits for #431 today) and does what does not (D-164).
====
- 2026-12-28: **Decided by the owner:** "i'll only answer questions about the winzelle-project once we are at that stage and nothing else is remaining in the epic". So Open question 5 is not asked before stage 6C is next and everything that can be done without it is done, and no recommendation there counts as an answer. Before asking, the coordinating session checks which tasks of stage 6D really need stage 6C first (#397 waits for #431 today) and does what does not (D-164).
- 2026-12-28: #397 runs before stage 6C, after #427, and deletes the old checks when Gate has decided alone on both branch classes, shown by merged and refused PRs (its AC8). #428 waits for it. The gate of stage 6D moved from #397 into #434 with all its criteria, as the first commit there. #434, #436, #438 and #440 stay behind stage 6C: the owner's answer of 2026-12-22 and E9 let the admin runner go only after `winzelle-projects` has run cleanly without it, #438 describes the conversion, and #440 comes last. So D-129 protects the runner and no longer the old checks; no success criterion changes. The owner has the same visits, the one for #397 earlier. Cost: between #397 and #440 the old checks can come back on `epic/*` only by a revert that the owner lets in by hand; on `main` at once (D-171).
@@end
~~~~
