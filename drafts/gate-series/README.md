# Gate series (stage 4A drafts)

## What this is
Nine draft patches for #382, #383, #384, #385, #387, #481 (S4A-3b), #484 (S4A-3c) and #485 (S4A-4b). None is claimed, has a PR or has passed a review. `contract.md` is a draft shape contract, not a decision. `lists/state.md` has per-patch state and test names per criterion. `lists/issue-edits.md` is a record: its edits are applied to the issues, and its S4A-3b, S4A-3c, S4A-4b are #481, #484, #485. #388 still has to collect the facts; its list is under #388 there.

## State in one line
Drafted on 8dbe721; full suite green there; reviews incomplete; 0004 over 400 lines; 0009 has a known wrong NEXT text.

## Order and apply
| Patch | Task | Needs merged first (imports) | Probe (#381) |
|---|---|---|---|
| 0001, 0002 | #382 contract, config | none | none |
| 0003 | #383 guidance, aggregation | #382 (issue link; no import) | none |
| 0004 | #481 landing rules | #383 | none |
| 0005 | #385 checks, size, integrity | #383 | A9 |
| 0006 | #485 owner approvals | #383 | A7, A9 |
| 0007 | #387 review evidence | #383 | A7, A9 |
| 0008 | #384 metadata rules | #382, #383 | none |
| 0009 | #484 legacy epics | #384, #382 | none |

- Fetch once: `git fetch origin drafts/334 && mkdir -p .artifacts && git archive FETCH_HEAD drafts/gate-series | tar -x -C .artifacts`.
- On the claimed `issue/<N>` branch apply only that task's patches, one commit per patch: `git apply --index .artifacts/drafts/gate-series/patches/ordered/<patch>`, then `node scripts/agent/token.mjs exec -- git commit -m "<the patch's Subject line without [PATCH]>"`.
- Do not use `git am` on an issue branch: it keeps the patch author `draft <draft@localhost>` even under the wrapper, and every commit must have the bot as author. `git apply --index` takes the same `--exclude` options and gives the same tree (checked for 0001 and 0002 on badcc58 in a clean clone, not through the wrapper). The `git am` results below are checks in scratch clones.
- Lands on `epic/334`, merged on checks alone, then `release <N> --merged`. Older issue text saying `epic/340` is stale.
- Check on badcc58: `git am 0001*` alone fails in `.github/CODEOWNERS` and `docs/overhaul/log.md`. `git am --exclude=.github/CODEOWNERS --exclude=docs/overhaul/log.md 0001*`, then 0002 to 0009 applies (all nine: 30 files, +2508 -35). Add by hand `/scripts/gate/                  @wianvdm` to CODEOWNERS and the log entry from 0001.
- Each task's patches also apply with only its predecessors' patches present (checked with `git am` on badcc58, no tests run).
- All nine apply unchanged on 8dbe721fec61050cd0883e1e9b1b2e5f8523cbfe (`git fetch origin pull/466/head && git switch --detach 8dbe721fec61050cd0883e1e9b1b2e5f8523cbfe`; `FETCH_HEAD` itself is two commits later, and 0001 fails there).
- With `drafts/issue-379/s3-c.patch`: it applies after the series; the series after it needs the same exclusions.

## Suite
On 8dbe721, all nine: 2,488 tests, 0 failed, 0 skipped. Council trial on badcc58, 2026-12-25, all nine with the CODEOWNERS line and log entry added: 2,510 of 2,510; 0001 and 0002 alone: 2,064 of 2,064. Command: `node --test "scripts/**/*.test.mjs"` (Node 24+).

## Replay
Old `pr-metadata` check on 90 merged PRs, as merged and with the merged state undone: 0 differences in 180 comparisons, as the drafting session reported; the log was not stored, so the claimed task runs it again. None of the 90 is a plan, sync or landing PR; those rest on the existing fixtures.
- Scripts import `../../../scripts/`: copy `replay/*.mjs` to `.artifacts/gate-draft/replay/`.
- Collect (read-only, about 1 MB `facts.json`, not published; the recorded run collected 90 PRs in 1,332 client calls): `node scripts/agent/token.mjs exec -- node .artifacts/gate-draft/replay/collect.mjs`.
- Compare: `node .artifacts/gate-draft/replay/compare.mjs <old> <new>`. Both must be copies of `pr-metadata.mjs` whose relative imports resolve, e.g. the base version saved beside it as `scripts/ci/pr-metadata.old.mjs` (delete afterwards).
- `failing.mjs` prints PRs that fail with the merged state undone. It needs only that `facts.json`, no mutated copy. A mutant copy used as a control for `compare.mjs` is not published.

## Lines that depend on a probe
| Probe | Place | Now | Change when |
|---|---|---|---|
| A7 | `scripts/gate/approvals.mjs:7`, `review.mjs:7` | `CLEAN_BASE_UPDATE_KEEPS_EVIDENCE = false` | a clean update keeps approval and review: true |
| A9 | `approvals.mjs:9`, `checks.mjs:8`, `review.mjs:8` | `BASE_CHANGE_KEEPS_EVIDENCE = false` | evidence survives a base change: true |
| A6, A7, A9, A12, A19 | `docs/spec.md:597-605` | fallback in force | write the outcome |
| A6 (App writes a required check) | `docs/spec.md:566`, `:601` | written as contract | unproven; if it fails, change the check's author |

Line numbers are those of the patched tree on 8dbe721.

## Review order
The findings of the first reviews, and what was repaired without a second look, are in `reviews.md`.
1. 0008 and 0009 first: they decide most and no other family read them. Written by Gemini, then Kimi.
2. 0001 and 0002 (written by Claude): first review by another vendor.
3. Second review, after fixes, of 0003 (written by Gemini) and 0004 to 0007 (written by Claude), each by another vendor than the writer.

## What is left
1. Run #381 and set the probe constants. Estimate: not recorded.
2. Trim 0004 and repair the 0009 text. Estimate: not recorded.
3. Reviews in the order above. Estimate: not recorded.
4. Claim each task in dependency order, apply, run the suite on the current base. Estimate: not recorded.
