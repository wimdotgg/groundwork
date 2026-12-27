> **#400 merged on 2026-12-27 at 19:54Z as bb712135 (PR #619). This is history: do not apply the draft.**

# #400: at the claim

Draft: `400-draft.diff` (base db512a58, 125 changed lines, 5 files; sha256 in `SHA256SUMS`). Apply with `git apply --index`, never `git am`. It also applies on 6d14a50c, the merged #399. `edit.mjs CHECKOUT` makes the same change and stops where an old text is not there exactly once: use it when the patch no longer applies.

The text describes the state after #396 and #399 have merged ("was drilled", links to `cutover-gate.md`). It is wrong before that.

## Issue text to change (dated note, old text quoted)

- Touches: add `docs/overhaul/06-stages-and-changeover.md`. Then `plan-lint 334` once.
- AC2 and its verification: "the keeper's `Gate`" is a stand-in in this drill: `Gate` from GitHub Actions (App ID 15368), as #396 AC2 says. The keeper App as author belongs to #401. "Enforced on Dependabot and not releases": the release PR is replayed from fixtures (#396 AC5); drill PR 1 of Dependabot lacks the label and is judged as an ordinary PR. State both as limits.
- AC5 and "unlocks": "verify #401 is unblocked" becomes `verify that #405 no longer waits for #400`; it still waits for #404 and #590. #401 waits only for #396.
- AC1: add the other tasks of the stage, all merged: #392, #393, #394, #517, #542, #559, #564, #578.
- "Copies the `Log entry` text from the PRs of #392 to #399": none of the ten merged PRs has one. Read #396 and #399 for theirs. That of #399 is the last comment on PR #617; the drill run of its AC6 is a table in the body of that PR.
- From the note "from #398" in #408: sections 1 to 7 are in this patch (agreed with the overseer on 2026-12-26).

## Order of the steps

1. Before the claim: #396, #399 and #578 closed as completed. `git fetch`, merge `origin/epic/334`.
2. Claim, issue text, `plan-lint 334` in the background (10 to 15 minutes).
3. Apply the patch. Commit.
4. Fill the gaps, table below. Each value comes from the live run or PR, opened by the session, never from a draft or this file.
5. AC6 again: read the open stage 5 tasks against the new head; `stage5-recheck.md` is the start, `overlap.mjs` compares the Touches (its lists for #400, #405, #406 and #408 are the corrected ones). Send the overseer what is still wrong and wait until it is written, then GAP-19.
6. Review of the stage as one piece by another vendor and session: the diff of the stage's PRs, not of the whole range, because tasks of stages 5 and 6A lie in between. Findings go to a repair task or to the known limits. GAP-21.
7. Full suite on the final code in two groups, side by side; both groups together cover every test file. GAP-07.
8. No gap left: `git grep -n 'GAP-' -- docs` prints nothing. Review of this PR, ready, one PR at a time, merge with the chained command.
9. `node scripts/agent/token.mjs exec -- gh issue close 341 --reason completed`. #405 has one blocker less.

## Gaps

| Gap | Waits for | Where to read it |
|---|---|---|
| 01, 27 | #399 merged | its PR and spec 13.1: what refuses a deletion, what allows it, what an update carries |
| 02, 03 | this claim | time, own PR |
| 04 | #396 merged | PR #611: squash and `Check` on the final head; `W gh issue view 396 --json state,stateReason,closedAt` |
| 05 | #399 merged | its PR and issue: the same |
| 06 | both | PR texts |
| 07 | step 7 | own run and the CI jobs |
| 08 | #396 | `cutover-gate.md`, drill record; open both runs |
| 09 to 16, 23, 24, 29, 30 | #396, visits 2 and 3 of the owner | the same record; open each PR and compare head and check |
| 17 | #399 AC6 | its drill run |
| 18 | step of this task (AC2) | smoke drill on the drill's head at that time |
| 19, 20 | step 5, step 2 | list, `plan-lint` output |
| 21 | step 6 | review comment |
| 22 | #396, #399, this PR | `gh pr checks` |
| 25 | this claim | commands under AC4 |
| 26 | the final head | commands under AC4 |
| 28 | after the merge of #399 | `next --json`: state what will be offered once #341 is closed |

## Commands for each criterion

`W` is `node scripts/agent/token.mjs exec --`. Write it out in full. No `-f` in a line that names rulesets or environments.

- **AC1:** `W gh issue view N --json state,stateReason,closedAt` and `W gh pr view PR --json baseRefName,mergedAt,mergeCommit,headRefOid,statusCheckRollup` for each row. `W gh pr checks PR` for this PR: `Check`, `PR metadata`, `pr-size` ran.
- **AC2:** `W gh api repos/wimdotgg/groundwork-drill/rules/branches/main --jq '.[] | select(.type=="required_status_checks") | .parameters | tostring'`, the same for a branch `epic/N` of the drill; compare with the file, App ID aside. `W gh pr view PR --repo wimdotgg/groundwork-drill --json headRefOid,reviews,statusCheckRollup,mergedAt` for each drill PR. The smoke drill for GAP-18 writes to the drill repository, so it runs only under the claim: `W gh workflow run gate-sweep.yml --repo wimdotgg/groundwork-drill --ref main`, then `W gh run list --repo wimdotgg/groundwork-drill --workflow gate-sweep.yml --limit 1 --json databaseId,headSha,conclusion,url`; `headSha` has to equal `W gh api repos/wimdotgg/groundwork-drill/commits/main --jq .sha`, the conclusion `success`. Then one small PR of the drill to its `main`, once without and once with a review by another session: the row "PR to `main` without a second-agent review" of the drill record, read back with the `gh pr view` line above.
- **AC3:** `git diff --check`; `git grep -n 'legacyEpics\|#389\|#397\|allow-deletions' -- docs/spec.md docs/setup.md docs/workflow.md`: each of the three names the switch in #389, the removal in #397 and the way back. Doc tests: `node --test scripts/owner/steps.test.mjs scripts/owner/setup.test.mjs`.
- **AC4:** `W gh api repos/wimdotgg/groundwork/rulesets --jq '.[] | [.id,.name,.enforcement,.updated_at] | @tsv'`; `W gh api repos/wimdotgg/groundwork/environments --jq '[.environments[].name]'`; `W gh run list --workflow admin-run.yml --limit 2 --json databaseId,displayTitle,createdAt`; `W gh pr view 333 --json state,headRefOid,updatedAt,autoMergeRequest`. Restoration, in a throwaway clone: `git revert --no-edit 930cb4f5..HEAD`, then `git rev-parse HEAD^{tree}` equals `git rev-parse 930cb4f5^{tree}` (b0bd15bb). Took 12 seconds for 50 commits.
- **AC5:** `sh .artifacts/issue-400/not-on-main.sh` exits 0: none of the squashes in the log table is an ancestor of `origin/main` or of the newest release tag (on 2026-12-26 ea455381 and v0.11.1). Add the squashes of #396 and #399 to its list; after the merge the close and `W gh issue view 341 --json state,stateReason`.
- **AC6:** `node .artifacts/issue-400/overlap.mjs` after a fresh read of the issues; `plan-lint 334 --json`, exit 0.

## Size

125 lines now. The filled gaps replace lines of this patch, so the PR stays near 130 to 160 lines in 5 files. Nothing has to move out.

## Known limits of the draft

- `docs/spec.md` 13.1 and the rest of the notes in #408 stay as they are: a reader finds old API rows until #408.
- 14.2 step 3 and `docs/setup.md` Part 2 step 3 still say that you apply `accepted` to "Project setup": #419 AC9.
- `docs/overhaul/06`: only the five lines of the note are corrected. Its line 9, the counts and the other dropped tasks (`S6B-P`, `S6D-G`) are for #440.
