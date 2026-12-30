# Claim notes for #397 (before stage 6C, D-171)

> **History: #397 merged on 2026-12-30 at 13:13:54Z with PR #664 (0eed1764).** The PR wins over this file.

**Before the claim:** #427 closed with the release out. Read the live body; put in the edits of `issue-edits-2026-12-30.txt` first (Touches lacks one file). AC8 is the condition for the merge, not for the claim.

## Order
1. Claim, merge `origin/epic/334`. Compare it with 3b7bad74, the head of #427 this was built on: `git diff 3b7bad74 origin/epic/334 --stat`.
2. The scripts in the order of `tools/build-397.sh`: `397-a`, `397-b`, `397-plan-lint tests`, then `change`, `397-accept tests`, then `change`, `397-guides`. On the real branch run them one by one and commit through `token.mjs exec`; `build-397.sh` is for a scratch clone. Keep the red runs: 13 of 90 in `plan-lint.test.mjs` and `landing.test.mjs`, 1 of 59 in `status.test.mjs` and `inbox.test.mjs`.
3. A place that no longer fits is named and nothing is written: change the script, never the finished text.
4. Full suite, review by another vendor, checkpoint, body with **Deleted files** and **Fewer tests** (`tests-gone.md`).
5. Ready. Gate refuses for the size and the nine files below: that refusal belongs to AC8, so link its check run. Then `owner-page.md` with the lines from Gate's comment.
6. AC8 row by row (`ac8-facts.md`), the last 24 hours of the sweep included, right before the merge. No push after the owner's review: it ends the exceptions.

## What it is, on 3b7bad74 (2026-12-30)

| | |
|---|---|
| Size | 2,582 changed lines (436 added, 2,146 deleted) in 41 files; 8 files go whole. Over both limits (400 lines, 20 files) |
| By step | `397-a` 1,666 in 17 files, `397-b` 563 in 11, `397-fixtures` 73 in 2, `397-plan-lint` 25 and 46 in 4, `397-accept` 12 and 12 in 3, `397-guides` 187 in 8 |
| Protected paths | 32 of the 41 files: `.github/` (config, labels, settings, 3 workflows), `.claude/skills/` (planner, worker), `AGENTS.md`, `docs/plans/README.md`, `scripts/ci/`, `scripts/gate/`, `scripts/groundwork/`. Into `epic/334` they need no approval; the owner sees them at #440 |
| Exceptions | One size line and nine integrity lines, below |
| The owner, at #397 | One approving review with these lines on the final head: `owner-page.md`. Without it Gate refuses |
| The owner, at #440 | Reads the protected paths in the landing, and gives its exceptions there again: the lines here count for this PR only |

Lines for the review, from `tools/exceptions.mjs`; the final ones are those in Gate's comment on the PR. Never a label, never a reason behind the path:
```
size-exception: 2582/41
integrity-exception: scripts/ci/check-results.test.mjs
integrity-exception: scripts/ci/fixtures/check-results.json
integrity-exception: scripts/ci/fixtures/pr-metadata.json
integrity-exception: scripts/ci/fixtures/protected-labels.json
integrity-exception: scripts/ci/pr-size.test.mjs
integrity-exception: scripts/ci/protected-labels.test.mjs
integrity-exception: scripts/gate/metadata.test.mjs
integrity-exception: scripts/groundwork/check.test.mjs
integrity-exception: scripts/groundwork/stubs/setup.test.mjs
```

## Tests
Full suite on 2026-12-30: 3,299 of 3,299 in 95 files, in two halves and the edit-guard file alone. After it only two sentences in `docs/spec.md` and `cutover-gate.md` changed; the 20 test files that read guides then 771 of 771. Red before the change: 13 of 90 (`397-plan-lint tests`), 1 of 59 (`397-accept tests`). Kimi read all of it in two rounds; its last two one-sentence repairs were made as it wrote them and not read again. Not read by Kimi: the files deleted whole. The real branch needs its own review.

## Decided
- **Texts:** "Gate decides where the live rulesets require it", as #658 says; a project before its switch is judged by the checks its own rulesets require. That holds because such a project cannot take these guides together with the deletion: `kit-update` refuses, before any write, an update that deletes the two workflows without `gate-cutover.json`, also with `--allow-deletions` (`node 397/proof-guard.mjs`, tried on 2026-12-30). A project that never had the files updates and loses nothing.
- **D-147, full refusal lists in the fixtures:** was decided and never written. `397-fixtures.mjs` does it with the texts of Gate from before the change: 222 cases, no difference.
- **Kimi's two proposals for `plan-lint --close` not taken:** ignoring a success criterion that a reader does not see would ask for less evidence; leaving out `PARTIAL` lines would drop every table, because `visibility.mjs` counts tables so.
- `isAccepted`, `accepted`, `labelActors`, `validLabels` stay until #440. The labels `size-exception` and `integrity-exception` stay declared and count for nothing: `scripts/gate/limits.mjs` takes them out before it judges.

## Gaps
- [GAP 397-1: D-59 for `pr-metadata.mjs`, reading only what a reader sees. Left out: it changes what Gate refuses, so it needs failing tests of its own. Name it in the PR. All stages are full, so the coordinating session decides where it goes.]
- [GAP 397-2: AC8, the rows that only #427, the release and this PR can give: `ac8-facts.md`.]
- [GAP 397-3: the way back with a reopened #397: `claim` on it was not tried.]
- [GAP 397-5: three fixtures of a malformed body expect only "body is invalid", which covers six or seven refusals each. One more refusal of the body goes unnoticed there; the single headings have cases of their own.]
- GAP 397-4 (`ACCEPT_STEP`) is closed by `397-accept.mjs`.

## Not true in groundwork until #440
`protected-labels.yml` and the three old jobs still run from `main`: "Nothing takes one off" in `AGENTS.md` and spec 5 is right for `epic/334` and everywhere after the landing. Nobody makes a new project from `epic/334` before #436: `apply-settings` would still ask for the three old checks there, and nothing posts them.

## Left for others
The setup skill, line 255 (#434). `docs/setup.md` and `docs/adopt.md` (#438).
