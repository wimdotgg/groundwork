# #379 stage 3 closing (S3-C)

## What this is
Finished draft of the stage 3 closing task: repair contracts in `docs/spec.md` worded as present rules, glob hotspot notes in `docs/adopt.md` and `docs/setup.md`, the stage 3 entry in `docs/overhaul/log.md`, PR body, checkpoint input and new issue text.

## State in one line
Drafted, not claimed, nothing of it on `epic/334`; the last repairs were not reviewed again.

## Base and how to apply
On hold until the owner lifts it; see "Where things stand" in #334.

Patch applies on 06f1491 (the build check) and on `epic/334` badcc58: `git apply --check` OK, 4 files +80 -25. `base.sha` (8dbe721) is the base the draft was written against.

    git fetch origin drafts/334
    mkdir -p .artifacts && git archive FETCH_HEAD drafts/issue-379 | tar -x -C .artifacts
    node scripts/agent/token.mjs exec -- node scripts/agent/claim.mjs 379 --session <id> --agent <model>/<harness>
    git fetch origin issue/379 && git switch -c issue/379 origin/issue/379
    git apply .artifacts/drafts/issue-379/s3-c.patch

Do not write `issue-379-body.md` over the live issue: its changes (`docs/setup.md` in Touches, the note on findings 10 to 20) are in the live body, which is newer.
If `log.md` has moved on and the patch fails: add `--exclude=docs/overhaul/log.md` and append `entry.md` to the log.

Fill the two open values of the patch after applying it (`GAP_TIME` is the UTC time of the entry, `GAP_PR` this PR's number as `#N`):

    sed -i -e "s/GAP_TIME/<YYYY-MM-DDTHH:MMZ>/" -e "s/GAP_PR/#<N>/g" docs/overhaul/log.md && grep -n GAP_ docs/overhaul/log.md

If `epic/334` has moved past badcc58, use `git apply --3way` instead; it works because badcc58 is in your history. That replaces the draft's own build script, which needs whole copies of the four documents and is not published.

## Files here
- `s3-c.patch`: the four document edits, log entry included.
- `entry.md`: the log entry alone.
- `pr-body.md`: PR description.
- `checkpoint-draft.json`: input for `.artifacts/checkpoint.json`. Copy it there only when every `GAP_` value is filled and you have checked the "Proven" line yourself: the stop hook posts that file at the end of a turn.
- `issue-379-body.md`: earlier issue text, kept as a record; the live issue wins.
- `base.sha`: draft base commit.

## Reviewed
- Merged stage 3 code at f0bdd61: Claude Fable (Anthropic), passed, no blocking finding.
- Spec, setup and adopt edits: Claude Opus (Anthropic), failed twice. Round 1 findings R1 to R8 fixed. Round 2 failed on one sentence (a slash read as a regular expression, as in `</b>`), inside the limit accepted for PR #471 and named in spec 8.2.
- Log entry and PR texts: Kimi (Moonshot), failed on three sentences, then passed. One log line changed after that pass.

## Tests run
774 of 774 in 10 affected test files, on the first draft (the files are not recorded). Council trial, 2026-12-25, scratch clone at badcc58 with the final patch: full suite 2,052 of 2,052, `git diff --check` clean. The claimed task runs both again after its edits.

## Known faults
- Open values in `entry.md` and in `s3-c.patch`: `GAP_TIME` (UTC time of the entry, heading `## GAP_TIME: stage 3`), `GAP_PR` (PR number, as `#N`). Fill them in the applied `docs/overhaul/log.md`.
- `pr-body.md`:
  - `GAP_SUITE`: totals of `node --test "scripts/**/*.test.mjs"` on the final head.
  - `GAP_DIFFCHECK`: result of `git diff --check`.
  - `GAP_CHECKPOINT`, `GAP_TIME`, `GAP_SESSION`: checkpoint number, UTC time, your session id.
  - `GAP_DONE`, `GAP_IN_PROGRESS`, `GAP_NEXT`, `GAP_PROVEN`, `GAP_UNPROVEN`, `GAP_REJECTED`, `GAP_GOTCHAS`, `GAP_OPEN`: the State fields; take the wording from `checkpoint-draft.json`.
  - `GAP_FINAL_REVIEW`: verdict and model of the outside look at the final diff.
  - Also replace `claude-opus-5-6/claude-code` in the State header and footer with your own model and harness.
- `checkpoint-draft.json`: `GAP_IN_PROGRESS` (what remains), `GAP_SUITE`, `GAP_OPEN` (open questions, or `none`), `GAP_FINAL_REVIEW`.
- `issue-379-body.md`: `370_MERGE_SHA` in Verification AC6 is ead3e32b.
- Not in the draft: counts in `docs/overhaul/README.md` and `docs/overhaul/06-stages-and-changeover.md`.
- `docs/spec.md:62` still names `GET /orgs/{org}/installation`; since #418 it is `GET /repos/{owner}/{repo}/installation`.
- Part 06 uses plan id S4A-6 twice: #386 (dropped) and #480.

## What is left
About 35 active minutes.
1. Claim, apply.
2. Update the counts (102 leaf tasks, 115 issues; 6 leaf tasks not planned, 96 in the plan, 36 of them done; re-check them), fix `docs/spec.md:62`, add the `base` key to the checkpoint result row of spec 13 (#365), settle the reused S4A-6 id, and name in the log entry the reviews still owed: #418 (PR #483) and #480 (PR #482) were read only, or mostly, by the writer's vendor.
3. Have a reviewer that did not write it look at the final diff.
4. Run the full suite and `git diff --check`; fill the open values.
5. PR into `epic/334`, green checks, squash merge, `release 379 --merged`, then close #339 as completed.

## Do not do again
- Do not recover or update PR #333 here: it waits for #426 and is recovered in #389.
- Accepted limits of `test-integrity` are listed in `entry.md` and spec 8.2; do not reopen them here.
