# #408: at the claim

> **2026-12-28, D-174:** #409 and #620 merge first. The two patches are carried over to them: read `after-409.md` too. The conflicts with #405 that step 3 names are solved in them.

Rebuilt by p408-1 on 2026-12-28. Earlier decisions and proofs: commit d50cb0d3 of `drafts/334`.

## Decided

1. **D-98** covers `groundwork` only: in the drill the keeper may merge Dependabot PRs.
2. **AC1 without an import** when a fresh read-back equals the files.
3. **The runbook is not part of the PR.** At the claim the session posts `lane-drills.md` as comments on #408 and the log links them. No link to `drafts/334`: that branch goes away.
4. **AC7:** `active` comes before the apply (D-92).
5. **`sweep-down`:** a full sweep counts, by schedule or by hand; a light one does not; limit 24 hours. Measured in the drill: 3 scheduled runs in 17 planned hours, up to 8 h 38 min apart, and on 2026-12-28 at 10:37Z the newest was 7.8 hours old while the sweep was well. So 12 hours would soon warn wrongly too. A constant and no key in `config.json`: no project needs another value yet.

**D-168, 2026-12-28:**
- One lane at a time means in the drill one lane with a ready PR; the variable names three, then five. Conditions: a ready PR of a lane that is not named is left alone (rows 2.1, 2.5, 3.3), each lane has its proof and its way back, stray ready PRs are excluded before each step. #389 still switches the lanes on one by one.
- The PR that was armed while a rule blocked it stays in the drill: a review thread of the owner is the rule, 4 clicks in visit 2 (row 4.4). If GitHub merges it by itself, #389 shows it (`live-steps-389.md`, step 5).
- 19 spec edits go to #419: they are part of `../issue-419/419.patch`, the same as `tools/edits-for-419.txt`. No test reads those lines, and #409, #620, #416, #604, #605 and #425 leave them as they are (tried on 2026-12-28).

## Order

1. #409 and #620 are merged; #401, #404, #598, #601, #590, #405 and #406 are already. Merge `epic/334` in.
2. The texts of `issue-text.md` stand in the issues since 2026-12-28. `docs/setup.md`: "the proof PRs of #389" are the PRs of #389 and #613 (D-172). Run `plan-lint 334` once.
3. Apply `408-tests.diff`, commit, keep the failing run (6 of 56 fail), then `408-change.diff`.
   ```sh
   git apply --index 408-tests.diff      # moved base: git apply --index -3
   node --test scripts/human/inbox.test.mjs scripts/human/status.test.mjs
   git apply --index 408-change.diff     # documents refuse: node tools/apply-edits.mjs . tools/edits-spec.txt, then edits-guides.txt
   git grep -n "GAP 408"                 # must be empty before ready
   ```
   Solved in the patches since the port; if they come up again with #405: the import lines at the top of `scripts/human/inbox.mjs` (take both, without `isStale`); the row `agent/review-queue.mjs` in spec 13 (take the new text and keep its `--session ID`: "`--session` leaves out the PRs whose footer names that session"); `AGENTS.md` changes another line.
4. Compare `lane-drills.md` with the merged lanes, then do sections 0 to 9.
5. Fill the marks from the runs and the merged PRs, never from a draft. Kimi reads the rebuilt difference.
6. After the merge: `node scripts/agent/token.mjs exec -- gh issue close 342 --reason completed`; #419 unlocks.

## What can only be filled in later

| After | Mark or place | What |
|---|---|---|
| #401, **merged** | 408-11, 408-12, 408-13; runbook section 1, "If A10 failed" | PR #616, squash `2e2e7e17`, [Check](https://github.com/wimdotgg/groundwork/actions/runs/52291394551/job/161715864946). A8 and A10 passed, record `docs/overhaul/probes/stage-5.md`; `v0.12.0` came from the real `release-please.yml`. Log: the first text under `Log entry` in PR #616; the second is for #427. "If A10 failed" falls away |
| #404, #598, #601, #590 | 408-1 | the lane paragraphs of spec 7.2, 7.1 item 4 and "Bot PRs", word for word from the PRs |
| #404, **merged** | 408-1, 408-11, 408-12 | PR #621, squash `b8f2ead1`. It holds the spec text and the log entry; put b8f2ead where the entry says `<SHA>`. PR #618 has a sentence with a condition for PRs that change workflow files: leave it out, as #621 says |
| #598 | 408-2, 408-4, 408-6 | the ruleset without a queue: spec 1, 7.1, 9.1, 11 and 16, `docs/setup.md`, `docs/workflow.md`, `README.md` |
| #405 | runbook section 5; 408-18 | the lines of the lane and its conflict text; the sentence on Dependabot in `groundwork-reviewer/SKILL.md`: "(steps 2 to 4; its linked Chore issue names only the PR and its class, so check the version change and its release notes)" |
| #406 | runbook section 1; 408-17 | the lines of `release-sweep` |
| all of them | 408-11, 408-12, 408-21, 408-24 | table of tasks, `Log entry` texts, limits, test counts |
| #425, only if merged first | `spec-text-sweep.md`, end | two sentences; else the next PR that changes the spec |
| V1 to V3 | 408-3, 408-5, 408-7 to 408-9, 408-14 to 408-20, 408-22, 408-23, 408-25, 408-26 | results, links, numbers, the seven answers |
| the drill | `<...>` in `sitting.md` | PR numbers, `<ENV_MAIN_ID>` (32310627952 on 2026-12-28), the lines of Gate |

Not here, for want of room (400 lines): spec 14.5 (D-165) and `createMissingLabels` go to #419, `no-issue` to #397.

## What #401 left in the drill

- `main` at 45e3c10e, the merge of PR 146. Rulesets `main` 30653299, `epic-branches` 30653362, `release-tag-creation` 30653390, `release-tag-immutability` 30653400. The environments `main` and `release` with the App's key, both proven. Releases `v0.11.2` and `v0.12.0`. Open: PR 1 of Dependabot, Epics 109 and 110.
- `GROUNDWORK_READY` is on, so every merge into its `main` runs `release-please`. Read the open release PR again after each merge. Nobody starts `probe-release.yml` any more.
- The refresh takes the three probe workflows out and keeps the mode `active` and the keeper's client ID in the Gate workflows, or the owner sets the variables first.
- A tag forged with the workflow token is refused with "Reference update failed", without a named rule; moving and deleting are refused by name (10.5).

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

- **Two old names of a button, not in the draft yet:** `docs/setup.md` says "Review changes" for the owner's approval of a release PR ("Field"), and `approveStep` in `scripts/gate/approvals.mjs` tells the owner to "submit Review changes, Approve". GitHub's button is **Submit review**, top right on **Files changed**. Change both, the second with a test in `approvals.test.mjs` that fails first. All three files are in Touches; count the lines again (limit 400).
- Everything the drills show: the live start by `gate` and `release-please`, an update and a merge through it.
- That GitHub leaves an armed PR alone when its last open thread is resolved (row 4.4).
- That Gate accepts a second landing of Epic 109. Read in `pr-metadata.mjs` and `epic-plan.mjs`: nothing there forbids it. If it refuses: a new Epic, and one visit more for its plan.
- That release-please pushes a new head after midnight UTC: read in its source on `main`, not in the pinned version and not seen live.
- When Dependabot looks for the first time after a change of `dependabot.yml`.
- That `updated_at` of a ruleset moves when only its bypass list changes. If in doubt, the owner reads the two lists in visit 1: 4 clicks.
- The page address `/settings/environments/ID/edit` and all click numbers.
