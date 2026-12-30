# #599: the timing tests of the edit guard

> **Merged on 2026-12-30 at 06:54:32Z, PR #648, 48550467: the first merge by the lane `merge`.** The PR counts; everything here is history.

State 2026-12-29: 16 of 16 loaded runs, suite 3,411 of 3,411, passed by Kimi (D-172, D-173).

- **Patch:** `change.diff`, one file, +22/-13, `git apply --index`. It also applies on `epic/334` 0abd0f29: tree `daa049bae5df`.
- **At the claim** repeat 16 of the 20 loaded runs beside two groups of the test suite, as AC3 is worded; the draft ran those 16 beside four busy loops.
- **Scripts:** `runs.sh`, `loaded.sh` (its load is the one of the draft: replace the busy loops), `suite.sh`, `ac5.sh` with `slow-git.mjs`, `integrity.mjs`. They run from the root of a checkout that lies beside them and write to `../logs/`. The logs named in `claim-notes.md` exist only in the worktree of `p425-1`.
- #638 waited for this merge, because its guard runs these tests beside others (D-187); it has merged too.
