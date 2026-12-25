# #384 Gate metadata rules (S4A-3)

## What this is
Patch 0008: `scripts/gate/metadata.mjs` judges by today's `PR metadata` rules (AC1, AC4, AC5, AC6).

## State in one line
Drafted (259 lines), not reviewed by another family.

## Base and how to apply
Base 8dbe721; see [../gate-series/README.md](../gate-series/README.md) for the fetch step.

```sh
git apply --index .artifacts/drafts/gate-series/patches/ordered/0008-*.patch
```

Commit through the wrapper, with the patch's subject line; no `git am` on the issue branch (see the series README).

On badcc58: `git am` succeeds with 0003 (and 0001, 0002) applied (no tests run). Needs #382 and #383 merged.

## Files here
- `README.md`: this file. Patches, contract and lists are in `../gate-series/`.

## Reviewed
none by another family; read by the session that ran the drafting. Written by Gemini, then Kimi.

## Tests run
Full suite with all nine patches on 8dbe721: 2,488 tests, 0 failed, 0 skipped. Not rerun on badcc58. Totals for this patch alone: not recorded.
Replay of the old check on 90 merged PRs: 0 differences in 180 comparisons (reported, log not stored; run it again).

## Known faults
none recorded

## What is left
1. First review (Claude), with 0009, before all others: not recorded (minutes).
2. Claim, apply, run the suite and replay: not recorded.

## Do not do again
- Do not move the pure rules out of `scripts/ci/pr-metadata.mjs` (about 1,180 changed lines). Gate calls them through a policy setting; #397 decides where they live.
- Legacy Epics, landing pairs and grouping issues are #484; AC8, AC9 are #481.

Shared order, suite and review rules: [../gate-series/README.md](../gate-series/README.md).
