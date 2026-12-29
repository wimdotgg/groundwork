# #638: trees, tests and review, 2026-12-29

> Everything below is about the patches in commit 01ba68d9 of this branch. The patches here are newer: built and reviewed on 2026-12-29 on `main` 9fde843e with #613, #650 and #599 (`claim-notes.md`, `../trees.md`).

Base of the patches: e6ae535f (head of #637), and `epic/334` e94cba8e. Every order below applies with `git apply --index` on both.

| Order | Tree on e6ae535f | Tree on e94cba8e |
|---|---|---|
| tests, change | 5f2460aa4117 | d452d4c16094 |
| with #636, before or after | 30864409503a | 47bd6a151472 |
| #613 first, then tests, `change-after-613`; #636 anywhere | 9cc2db875536 | 9bd3d325ceed |
| the last one, then the newest #427 (229 lines) | 55f02e37b34a | does not apply: #427 rests on #637 |

`change.diff` and `613-tests.patch` do not apply on top of each other, in either order: both change the head of `scripts/gate/lanes.test.mjs`. #427 shares no file with this Bug.

Tried by `rec-1` on the head 18ea9662 of #419 and on `epic/334` e94cba8e, only applied, no test ran: #613, then #599, then `tests.diff` and `change-after-613.diff`, then #636. Trees after `change-after-613.diff`: `bf1dfca9d7a3` and `3013cf5af702`; after #636: `9f72654bf41e` and `fe2b453d1082`.

## Tests, on the final patches

On e6ae535f with #613, #636 and this Bug (tree 9cc2db875536), two groups side by side, then the guard and `edit-guard` alone:

| Run | Tests | Failed | Seconds |
|---|---|---|---|
| `scripts/groundwork/` without the guard, `CI=1` | 647 | 0 | 260 |
| every other file without `edit-guard` | 2759 | 0 | 523 |
| the guard, `CI=1`: 2666 tests in the foreign project, none left out | 2 | 0 | 396 |
| `edit-guard` | 11 | 0 | 54 |

On e6ae535f with this Bug alone (tree 5f2460aa4117): `node --test "scripts/**/*.test.mjs"` 3413 of 3413, 344 s; the guard with `CI=1` 2660 tests in the foreign project. A plain install ran in full on the first version of the patches (2649 of 2649, `edit-guard` apart); on the final version it ran the changed files (260 of 260).
Two guards with `CI=1` side by side: one failed on two `edit-guard` tests, "Git timed out" (#599).
Not run: anything on Linux, on `epic/334` e94cba8e (patches applied only), or on the tree with #427.

## Review

Written by Claude Opus 5.6, read in full by Kimi k3.1-pro:
1. fail: a project's own `scripts/groundwork/`, an unsound proof for leaving out `edit-guard`, a result line that a failure hid. Repaired.
2. fail: a project's own `release-please.yml` was taken for ours. Repaired with `isKitFile`.
3. pass, no findings, on the final patches and the issue text. After it only the seconds in Risk changed, and this section and the one above were added.
