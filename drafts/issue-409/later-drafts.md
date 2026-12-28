> 2026-12-27: the patches in this branch are newer than this text: rebuilt on the repaired Gate of #396 (D-151). Trees, sizes and test counts below are the older ones; the new ones are in `trees.md`. An armed PR no longer waits (`row-differences.md`).

> Saved 2026-12-27T00:18Z from the worktree of the thread. `patches/` and `drafts/` below lie in `../issue-609/`; `logs/` exists only in that worktree.

> 2026-12-28: history. The later patches and their trees are in `../trees.md`.

# The drafts after #409, tried on its final tree (for p416-1)

Base: 5893f233 (#399, five sweep drafts, #405, #406 with part B), #409 on it: tree `61e22e91a698`. One commit per patch, `git apply --index` without `-3`. Script: `logs/later.sh`.

| Patch | Applies | Tree after it | With #425 merged before #409 or right after it | Tests at that step |
|---|---|---|---|---|
| `patches/4-416.diff` | clean | `cc263065d395` | `db7ac96b1f73` | 82 of 82 |
| `patches/5-604.diff` | clean | `bad66278c222` | `c34422b953bc` | 59 of 59 |
| `patches/6-605.diff` | clean | `b92b64169a95` | `9ffd6f8db6c0` | 10 of 10 |
| `drafts/1-609-tests.diff`, `drafts/2-609-change.diff` | clean | `ea86b741a5e3` | `1d660bbac9ec` | 25 of 25 |
| `drafts/3-new-tests.diff`, `drafts/4-new-change.diff` (#615) | clean | `d716dd7896cd` | `29b979839ed1` | 49 of 49 |
| #425 last, on the whole stack | clean | `29b979839ed1` | | |

**Conflicts: none. Red tests: none.** The full suite of the whole stack, 3,366 of 3,366, ran with #409 at tree 91e94403, before the lines for #425 in `look-files.mjs` and its test. The step tests in the table ran on the final tree.

- `2-598-ruleset.diff` is no longer applied: the whole of #598 is in the base. `3-409.diff` is replaced by `409-tests.diff` and `409-change.diff`.
- #408 is not in this base. It merges before #416, so the trees will differ.
- `docs/adopt.md` line 74 is untouched by #409, because #615 replaces it.
- Point for #615: its guide has to say that `GATE_SWEEP_LANES` stays unset until the drill says `passed`. Its draft does not name the variable.
