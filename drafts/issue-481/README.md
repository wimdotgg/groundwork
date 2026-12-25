# #481 Gate landing rules (S4A-3b)

## What this is
Patch 0004: `scripts/gate/landing.mjs` and its test. Refuses a landing with open tasks or hidden release notes.

## State in one line
Drafted at 406 lines, over the 400 limit; first review failed, fixed; no second review.

## Base and how to apply
Base 8dbe721; see [../gate-series/README.md](../gate-series/README.md) for the fetch step.

```sh
git apply --index .artifacts/drafts/gate-series/patches/ordered/0004-*.patch
```

Commit through the wrapper, with the patch's subject line; no `git am` on the issue branch (see the series README).

On badcc58: `git am` succeeds with 0003 applied (no tests run). Needs #383 merged.

## Files here
- `README.md`: this file. Patches, contract and lists are in `../gate-series/`.

## Reviewed
Gemini. Verdict: fail (1 blocker); all 4 points fixed afterwards. Written by Claude.

## Tests run
Full suite with all nine patches on 8dbe721: 2,488 tests, 0 failed, 0 skipped. Not rerun on badcc58. Totals for this patch alone: not recorded.

## Known faults
- 406 changed lines; only the owner's `size-exception` lifts the limit.
- Test names use `AC8` and `AC9`, which are this issue's AC1 and AC2.

## What is left
1. Trim below 400 lines or split, without dropping fail-closed tests: not recorded (minutes).
2. Second review, not by Claude: not recorded.
3. Claim, apply, run the suite; facts of a real landing come with #388: not recorded.

## Do not do again
none recorded

Shared order, suite and review rules: [../gate-series/README.md](../gate-series/README.md).
