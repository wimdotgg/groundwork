# #387 Gate second-agent review evidence (S4A-Q1)

## What this is
Patch 0007: `scripts/gate/review.mjs` and its test.

## State in one line
Drafted (377 lines); first review failed on reasons only, all points fixed; no second review.

## Base and how to apply
Base 8dbe721; see [../gate-series/README.md](../gate-series/README.md) for the fetch step.

```sh
git apply --index .artifacts/drafts/gate-series/patches/ordered/0007-*.patch
```

Commit through the wrapper, with the patch's subject line; no `git am` on the issue branch (see the series README).

On badcc58: `git am` succeeds with 0003 applied (no tests run). Needs #383 merged.

## Files here
- `README.md`: this file. Patches, contract and lists are in `../gate-series/`.

## Reviewed
Gemini. Verdict: fail (reasons only); all points fixed afterwards. Written by Claude.

## Tests run
Full suite with all nine patches on 8dbe721: 2,488 tests, 0 failed, 0 skipped. Not rerun on badcc58. Totals for this patch alone: not recorded.

## Known faults
none recorded. `review.mjs:7` and `:8` hold the A7 and A9 fallbacks (both false).

## What is left
1. Read A7 and A9 of #381 and set the constants: not recorded (minutes).
2. Second review, not by Claude: not recorded.
3. Claim, apply; prove AC2 on the real A7 and A9 observations: not recorded.
4. The missing owner approval on a release PR (AC4) needs #485.

## Do not do again
- Do not wait for #385; this task needs #383, #382's config and the A7 result.

Shared order, suite and review rules: [../gate-series/README.md](../gate-series/README.md).
