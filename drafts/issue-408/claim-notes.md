# #408: at the claim

Rebuilt by p408-1 on 2026-12-28. Earlier decisions and proofs: commit d50cb0d3 of `drafts/334`.

## Decided

1. **D-98** covers `groundwork` only: in the drill the keeper may merge Dependabot PRs.
2. **AC1 without an import** when a fresh read-back equals the files.
3. **The runbook is not part of the PR.** At the claim the session posts `lane-drills.md` as comments on #408 and the log links them. No link to `drafts/334`: that branch goes away.
4. **AC7:** `active` comes before the apply (D-92).
5. **`sweep-down`:** a full sweep counts, by schedule or by hand; a light one does not; limit 24 hours. Measured in the drill: 2 scheduled runs in 14 planned hours, and on 2026-12-28 at 10:37Z the newest was 7.8 hours old while the sweep was well. So 12 hours would soon warn wrongly too. A constant and no key in `config.json`: no project needs another value yet.

**D-168, 2026-12-28:**
- One lane at a time means in the drill one lane with a ready PR; the variable names three, then five. Conditions: a ready PR of a lane that is not named is left alone (rows 2.1, 2.5, 3.3), each lane has its proof and its way back, stray ready PRs are excluded before each step. #389 still switches the lanes on one by one.
- The PR that was armed while a rule blocked it stays in the drill: a review thread of the owner is the rule, 4 clicks in visit 2 (row 4.4). If GitHub merges it by itself, #389 shows it (`live-steps-389.md`, step 5).
- 19 spec edits go to #419: they are part of `../issue-419/419.patch`, the same as `tools/edits-for-419.txt`. No test reads those lines, and #409, #620, #416, #604, #605 and #425 leave them as they are (tried on 2026-12-28).

## Order

1. #404, #598, #601, #590, #405, #406 and #401 are merged. Merge `epic/334` in.
2. The texts of `issue-text.md` stand in the issues since 2026-12-28. `docs/setup.md` still has to name #613 beside the two approvals. Run `plan-lint 334` once.
3. Apply `408-tests.diff`, commit, keep the failing run (6 of 56 fail), then `408-change.diff`.
   ```sh
   git apply --index 408-tests.diff      # moved base: git apply --index -3
   node --test scripts/human/inbox.test.mjs scripts/human/status.test.mjs
   git apply --index 408-change.diff     # documents refuse: node tools/apply-edits.mjs . tools/edits-spec.txt, then edits-guides.txt
   git grep -n "GAP 408"                 # must be empty before ready
   ```
   Expected to conflict with #405: the import lines at the top of `scripts/human/inbox.mjs` (take both, without `isStale`); the row `agent/review-queue.mjs` in spec 13 (take the new text and keep its `--session ID`: "`--session` leaves out the PRs whose footer names that session"); `AGENTS.md` changes another line.
4. Compare `lane-drills.md` with the merged lanes, then do sections 0 to 9.
5. Fill the marks from the runs and the merged PRs, never from a draft. Kimi reads the rebuilt difference.
6. After the merge: `node scripts/agent/token.mjs exec -- gh issue close 342 --reason completed`; #409 unlocks.

## What can only be filled in later

| After | Mark or place | What |
|---|---|---|
| #401 | 408-11, 408-13; runbook section 1, "If A10 failed" | PR and squash; A8 passed, A10 after visit 3; `v0.12.0` |
| #404, #598, #601, #590 | 408-1 | the lane paragraphs of spec 7.2, 7.1 item 4 and "Bot PRs", word for word from the PRs |
| #598 | 408-2, 408-4, 408-6 | the ruleset without a queue: spec 1, 7.1, 9.1, 11 and 16, `docs/setup.md`, `docs/workflow.md`, `README.md` |
| #405 | runbook section 5; 408-18 | the lines of the lane and its conflict text; the sentence on Dependabot in `groundwork-reviewer/SKILL.md`: "(steps 2 to 4; its linked Chore issue names only the PR and its class, so check the version change and its release notes)" |
| #406 | runbook section 1; 408-17 | the lines of `release-sweep` |
| all of them | 408-11, 408-12, 408-21, 408-24 | table of tasks, `Log entry` texts, limits, test counts |
| #425, only if merged first | `spec-text-sweep.md`, end | two sentences; else the next PR that changes the spec |
| V1 to V3 | 408-3, 408-5, 408-7 to 408-9, 408-14 to 408-20, 408-22, 408-23, 408-25, 408-26 | results, links, numbers, the seven answers |
| the drill | `<...>` in `sitting.md` | PR numbers, `<ENV_MAIN_ID>` (32310627952 on 2026-12-28), the lines of Gate |

Not here, because #409 and #604 merge later: spec 14.5 (D-165) and `createMissingLabels` go to #419, `no-issue` to #397.

## Size

319 lines. The marks add about 70: the lane text 16, the ruleset 45, the rest 10. So about 390 of 400, 13 files with the reviewer skill. If it grows: the edits `402 16 failure`, `412 13.1 own keys`, `398 537 13.1 facts` and `398 13.1 loadIssueFacts` (13 lines) can follow to #419.

## Proofs

- Runbook and owner page: Kimi k-pro, three rounds on 2026-12-28, the third PASS. The two patches were read in round 1, without a finding, and have not changed since.
- Failing first: 6 of 56 in the two touched test files. After the change: `scripts/human/` 71 of 71.
- Full suite on tree `6d79ecdfe2bb`, 2026-12-28: 3,333 of 3,333 (786, 2,536, and `edit-guard` alone 11).
- `gw status` without a connection: `github-unreachable` with the refused connection, exit 1.
- `sweep-down` on the real runs of the drill, 2026-12-28 10:37Z: silent now, and with the clock 24 hours ahead "the newest full sweep is 31h old" (`tools/sweep-down-2026-12-28.txt`).
- Drill read on 2026-12-28: rulesets 30653299 and 30653362 equal `main.json` and `epic-branches.json` of the row; no lane code on its `main`; its merge options match `settings.json`.

## Not proven

- Everything the drills show: the live start by `gate` and `release-please`, an update and a merge through it.
- That GitHub leaves an armed PR alone when its last open thread is resolved (row 4.4).
- That Gate accepts a second landing of Epic 109. Read in `pr-metadata.mjs` and `epic-plan.mjs`: nothing there forbids it. If it refuses: a new Epic, and one visit more for its plan.
- That release-please pushes a new head after midnight UTC: read in its source on `main`, not in the pinned version and not seen live.
- When Dependabot looks for the first time after a change of `dependabot.yml`.
- That `updated_at` of a ruleset moves when only its bypass list changes. If in doubt, the owner reads the two lists in visit 1: 4 clicks.
- The page address `/settings/environments/ID/edit` and all click numbers.
