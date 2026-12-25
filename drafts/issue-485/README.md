# #485 Gate owner approvals (S4A-4b)

## What this is
Patch 0006: `scripts/gate/approvals.mjs`, its test and `scripts/ci/fixtures/gate-approvals.json`.

## State in one line
Drafted (178 lines); first review failed, both points fixed; no second review.

## Base and how to apply
Base 8dbe721; see [../gate-series/README.md](../gate-series/README.md) for the fetch step.

```sh
git apply --index .artifacts/drafts/gate-series/patches/ordered/0006-*.patch
```

Commit through the wrapper, with the patch's subject line; no `git am` on the issue branch (see the series README).

On badcc58: `git am` succeeds with 0003 applied (no tests run). Needs #383 merged and #381 closed.

## Files here
- `README.md`: this file. Patches, contract and lists are in `../gate-series/`.

## Reviewed
Kimi. Verdict: fail (1 blocker); both points fixed afterwards. Written by Claude.

## Tests run
Full suite with all nine patches on 8dbe721: 2,488 tests, 0 failed, 0 skipped. Not rerun on badcc58. Totals for this patch alone: not recorded.

## Known faults
none recorded. `approvals.mjs:7` and `:9` hold the A7 and A9 fallbacks (both false).

## What is left
1. Read A7 and A9 of #381 and set the constants: not recorded (minutes).
2. Second review, not by Claude: not recorded.
3. Claim, apply; replay the real A7 and A9 observations: not recorded.

## Do not do again
- Keeping this inside #385: 506 lines together.

Shared order, suite and review rules: [../gate-series/README.md](../gate-series/README.md).
