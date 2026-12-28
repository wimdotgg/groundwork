> 2026-12-28: built again for D-161 and D-167 (no workflow skip, the sweep starts after every `gate`). Issue texts: `../shared/late-sweep-issue-texts.md`. For later tasks: `../shared/late-sweep-for-later-tasks.md`.

# #601 at the claim

Common steps: `../issue-594/claim-notes-common.md`. Waits for #598.

**Touches** (as in the issue): `scripts/gate/sync-lane.mjs` (new), `scripts/gate/sync-lane.test.mjs` (new), `scripts/gate/lanes.mjs`, `scripts/gate/lanes.test.mjs`, `scripts/gate/requirements.mjs`, `scripts/gate/requirements.test.mjs`, `scripts/agent/review-queue.mjs`, `scripts/agent/review-queue.test.mjs`.

**Size:** 388 changed lines in 8 files; 12 are free. **Tree** before: `1e97e2264ba0`, after the tests: `b8f83decc9d9`, after the change: `b374a4a3d386`.

**Tests of this rebuild:** Touched 804 of 804. Kimi: first round one fault (R1, two overlapping sweeps could update two PRs) and one wrong sentence, both repaired; second round pass, no findings. The claim runs the full suite.

The three-way apply on `requirements.mjs` and its test is done in these patches: on this base they apply without `-3`.

**Read again**
- `requirements.mjs`: `pullKind`, `isReleaseApp`, `kindProblems`. The new shape hangs on `pullKind` returning `child` for it.
- #401, the login of the release App on a PR it opened: must equal `apps.release` with `[bot]`.
- #396: how the drill judged a sync PR of an agent; nothing else.

**Refusals:** `base-release` has a new WHY. `assertVoice` runs on it in both tests that make it. The lane itself posts nothing.
