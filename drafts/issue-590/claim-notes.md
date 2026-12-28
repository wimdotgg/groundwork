> 2026-12-28: built again for D-161 and D-167 (no workflow skip, the sweep starts after every `gate`). Issue texts: `../shared/late-sweep-issue-texts.md`. For later tasks: `../shared/late-sweep-for-later-tasks.md`.

# #590 at the claim

Common steps: `../issue-594/claim-notes-common.md`. Waits for #601. Unlocks #405.

**Touches** (as in the issue): `scripts/gate/sync-lane.mjs`, `scripts/gate/sync-lane.test.mjs`, `scripts/gate/lanes.mjs`, `scripts/gate/lanes.test.mjs`, `.github/workflows/gate-sweep.yml`.

**Size:** 395 changed lines in 5 files; 5 are free. **Tree** before: `b374a4a3d386`, after the tests: `1e82a88da82c`, after the change: `212919270039`.

**Tests of this rebuild:** Full suite 3,290 of 3,290. Kimi: first round one fault (R1, two overlapping sweeps could update two PRs) and one wrong sentence, both repaired; second round pass, no findings. The claim runs the full suite.

`5c-590-fixture.diff` of p405-1 is inside `590-tests.diff`: do not apply it again. The step in `gate-sweep.yml` is now called "Carry out the chosen steps".

**Read again**
| What | Why |
|---|---|
| #401, 8.12: the sync of a landing keeps the approval, live | The proof below is with Git and a stand-in for GitHub |
| #401, status of `POST merges` on a conflict | Taken to be 409 (`MERGE_CONFLICT`) |
| #396: whether the ruleset of `epic/*` allows a merge commit by the keeper, and deleting `sync/N` | The lane merges with `merge` and deletes only `sync/N` |
| #400, its change to spec 7.1 item 4 | The spec text of this task goes on top of it |
| `clean-update.mjs`, `metadata.mjs`, `judge.mjs` | The AC4 test runs the real judge and breaks when Gate reads a new field |

**Proof again** (30 to 100 seconds; repaired on 2026-12-28, because its fake check runs had no `status` and every case failed since D-151, also on the older draft), with the newest `clean-update.mjs`: unpack `git archive origin/epic/334` into `proof588/epic`, then `node proof588/proof.mjs <clone with this task>`. Expected: `19 cases, 0 failed`.

**Refusals:** the stop comment of #404, now with the number of the Epic in NEXT. The helper of `sync-lane.test.mjs` runs `assertVoice` on every comment.
