> 2026-12-27: #399 got one corrected line. Its patches are in `issue-399/claim/` now; the `399-rebuilt.diff` named below is `issue-609/patches/1-399.diff`. The patches here are unchanged. The trees below are the older ones, on which the suites ran; the new ones are in `trees.md`.

# #590 at the claim

Common steps: `../issue-594/claim-notes-common.md`. Waits for #601. Unlocks #405.

**Touches** (as in the issue): `scripts/gate/sync-lane.mjs`, `scripts/gate/sync-lane.test.mjs`, `scripts/gate/lanes.mjs`, `scripts/gate/lanes.test.mjs`, `.github/workflows/gate-sweep.yml`.

**Size:** 382 changed lines in 5 files; 18 are free. **Tree** before: `955ac9490db311615ab63bd3980d828de0fb3017`, after the tests: `c719abe5b23d578b10c3461530a9cc27f38525e4`, after the change: `cf69077d74eb5c1165ec93e5f0ddefaffeab73c6`.

**Full suite on that tree:** 3284 of 3284, 0 failed.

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
