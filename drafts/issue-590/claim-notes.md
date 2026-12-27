> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #590 at the claim

Common steps: `../issue-594/claim-notes-common.md`. Waits for #601. Unlocks #405.

**Touches** (as in the issue): `scripts/gate/sync-lane.mjs`, `scripts/gate/sync-lane.test.mjs`, `scripts/gate/lanes.mjs`, `scripts/gate/lanes.test.mjs`, `.github/workflows/gate-sweep.yml`.

**Size:** 382 changed lines in 5 files; 18 are free. **Tree** before: `427fbec30fb0`, after the tests: `7c9af6d6ed9c`, after the change: `e8f238278cdf`.

**Tests, before #396 and #399 merged:** full suite 3,288 of 3,288, 0 failed. The claim runs the full suite.

`5c-590-fixture.diff` of p405-1 is inside `590-tests.diff`: do not apply it again. The step in `gate-sweep.yml` is now called "Carry out the chosen steps".

**Read again**
| What | Why |
|---|---|
| #401, 8.12: the sync of a landing keeps the approval, live | The proof below is with Git and a stand-in for GitHub |
| #401, Workflows write | A sync that brings workflow files is skipped until then |
| #401, status of `POST merges` on a conflict | Taken to be 409 (`MERGE_CONFLICT`) |
| #396: whether the ruleset of `epic/*` allows a merge commit by the keeper, and deleting `sync/N` | The lane merges with `merge` and deletes only `sync/N` |
| #400, its change to spec 7.1 item 4 | The spec text of this task goes on top of it |
| `clean-update.mjs`, `metadata.mjs`, `judge.mjs` | The AC4 test runs the real judge and breaks when Gate reads a new field |

**Proof again** (about 100 seconds), with the newest `clean-update.mjs`: unpack `git archive origin/epic/334` into `proof588/epic`, then `node proof588/proof.mjs <clone with this task>`. Expected: `19 cases, 0 failed`.

**Refusals:** the stop comment of #404, now with the number of the Epic in NEXT. The helper of `sync-lane.test.mjs` runs `assertVoice` on every comment.
