> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #601 at the claim

Common steps: `../issue-594/claim-notes-common.md`. Waits for #598.

**Touches** (as in the issue): `scripts/gate/sync-lane.mjs` (new), `scripts/gate/sync-lane.test.mjs` (new), `scripts/gate/lanes.mjs`, `scripts/gate/lanes.test.mjs`, `scripts/gate/requirements.mjs`, `scripts/gate/requirements.test.mjs`, `scripts/agent/review-queue.mjs`, `scripts/agent/review-queue.test.mjs`.

**Size:** 392 changed lines in 8 files; 8 are free. **Tree** before: `c3546618d79a`, after the tests: `b9f42844a75b`, after the change: `ffbcff104cc5`.

**Tests on that tree:** touched tests 855 of 855, 0 failed. The claim runs the full suite.

The three-way apply on `requirements.mjs` and its test is done in these patches: on this base they apply without `-3`.

**Read again**
- `requirements.mjs`: `pullKind`, `isReleaseApp`, `kindProblems`. The new shape hangs on `pullKind` returning `child` for it.
- #401, Workflows write: the lane skips a sync that brings workflow files until that is proven.
- #401, the login of the release App on a PR it opened: must equal `apps.release` with `[bot]`.
- #396: how the drill judged a sync PR of an agent; nothing else.

**Refusals:** `base-release` has a new WHY. `assertVoice` runs on it in both tests that make it. The lane itself posts nothing.
