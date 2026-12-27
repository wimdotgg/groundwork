> 2026-12-27: #399 got one corrected line. Its patches are in `issue-399/claim/` now; the `399-rebuilt.diff` named below is `issue-609/patches/1-399.diff`. The patches here are unchanged. The trees below are the older ones, on which the suites ran; the new ones are in `trees.md`.

# #601 at the claim

Common steps: `../issue-594/claim-notes-common.md`. Waits for #598.

**Touches** (as in the issue): `scripts/gate/sync-lane.mjs` (new), `scripts/gate/sync-lane.test.mjs` (new), `scripts/gate/lanes.mjs`, `scripts/gate/lanes.test.mjs`, `scripts/gate/requirements.mjs`, `scripts/gate/requirements.test.mjs`.

**Size:** 379 changed lines in 6 files; 21 are free. **Tree** before: `a494eb80046f889784dbfc041bca4e3f2636f0aa`, after the tests: `f6d44266f839831ca425b104b4b620fe0bc22701`, after the change: `955ac9490db311615ab63bd3980d828de0fb3017`.

**Full suite on that tree:** 3274 of 3274, 0 failed.

The three-way apply on `requirements.mjs` and its test is done in these patches: on this base they apply without `-3`.

**Read again**
- `requirements.mjs`: `pullKind`, `isReleaseApp`, `kindProblems`. The new shape hangs on `pullKind` returning `child` for it.
- #401, Workflows write: the lane skips a sync that brings workflow files until that is proven.
- #401, the login of the release App on a PR it opened: must equal `apps.release` with `[bot]`.
- #396: how the drill judged a sync PR of an agent; nothing else.

**Refusals:** `base-release` has a new WHY. `assertVoice` runs on it in both tests that make it. The lane itself posts nothing.
