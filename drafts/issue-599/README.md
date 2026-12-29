# #599: the timing tests of the edit guard

State 2026-12-28: draft ready and reviewed by Kimi, no claim. **Start with `claim-notes.md`.** Waits for #426 and is claimed right after it (D-172, D-173).

- **Patch:** `change.diff`, one file, +22/-13, `git apply --index`. It also applies on `epic/334` 0abd0f29: tree `daa049bae5df`.
- **At the claim** repeat 16 of the 20 loaded runs beside two groups of the test suite, as AC3 is worded; the draft ran those 16 beside four busy loops.
- **Scripts:** `runs.sh`, `loaded.sh` (its load is the one of the draft: replace the busy loops), `suite.sh`, `ac5.sh` with `slow-git.mjs`, `integrity.mjs`. They run from the root of a checkout that lies beside them and write to `../logs/`. The logs named in `claim-notes.md` exist only in the worktree of `p425-1`.
- **#638 waits for this merge, and #639 for that of #638** (D-187, D-190): its guard runs these tests beside others. It is claimed right after step 2.2 of `../shared/owner-steps/389-switch-on.md`.
