# #383 Gate guidance writer and result aggregation (S4A-2)

## What this is
Patch 0003: `scripts/gate/guidance.mjs`, `evaluate.mjs` and their tests (AC1, AC2, AC3, AC5).

## State in one line
Drafted (379 lines); first review failed, all points fixed; no second review.

## Base and how to apply
Base 8dbe721; see [../gate-series/README.md](../gate-series/README.md) for the fetch step.

```sh
git apply --index .artifacts/drafts/gate-series/patches/ordered/0003-*.patch
```

Commit through the wrapper, with the patch's subject line; no `git am` on the issue branch (see the series README).

On badcc58: `git am` succeeds with nothing else applied (no tests run).

## Files here
- `README.md`: this file. Patches, contract and lists are in `../gate-series/`.

## Reviewed
Claude. Verdict: fail (no Gate hole); all points fixed afterwards. Written by Gemini.

## Tests run
Full suite with all nine patches on 8dbe721: 2,488 tests, 0 failed, 0 skipped. Not rerun on badcc58. Totals for this patch alone: not recorded.

## Known faults
none recorded

## What is left
1. Second review, not by Gemini: not recorded (minutes).
2. Claim after #382 merges, apply, run the suite: not recorded.

## Do not do again
- Trace evaluator here (old AC4): removed, it repeated the rules of #384 and would report each fault twice. AC4 moved to #384.

Shared order, suite and review rules: [../gate-series/README.md](../gate-series/README.md).
