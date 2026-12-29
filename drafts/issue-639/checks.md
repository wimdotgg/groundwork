# #639: trees, tests and review, 2026-12-29

> Everything below is about the patches in commit 01ba68d9 of this branch. The patches here are newer: built and reviewed on 2026-12-29 on `main` 9fde843e with #613, #650 and #599 (`claim-notes.md`, `../trees.md`).

Base of the patches: e6ae535f (head of #637) with #613, #636 and #638, the first Bug (D-185): tree 9cc2db875536. Every order applies with `git apply --index`.

| Order | Tree |
|---|---|
| base, `tests.diff` | 69924b4e31d3 |
| base, `tests.diff`, `change.diff`, `docs.diff` | 42e6d29436ff |
| the same without #636 | 3124be322a8d |
| the same on `epic/334` e94cba8e, with #636 | 09177703a4d6 |
| base, #427 (229 lines), `tests.diff`, `change.diff`, `docs-after-427.diff` | 45c2dd4ce7e1 |

#636 also applies on top of this Bug, with the same tree (tried before the last repair). `docs.diff` does not apply on #427, and `docs-after-427.diff` only there.

Tried by `rec-1` on the merged #419, `epic/334` 61f544e7, only applied, no test ran: #613, #599, #638, then `tests.diff`, `change.diff` and `docs.diff`: trees `623c6d53839b`, `684a85a7e1db`, `83b8fdbf55f7`. With #636 on top, or before #638, the last tree is `125653064e9b`. On such a tree `427.patch` of 229 lines does not apply in `docs/setup.md` and `docs/spec.md`.

## Tests

On the final tree 42e6d29436ff, two groups side by side, then the guard and `edit-guard` alone:

| Run | Tests | Failed | Seconds |
|---|---|---|---|
| `scripts/groundwork/` without the guard, `CI=1` | 647 | 0 | 232 |
| every other file without `edit-guard` | 2762 | 0 | 436 |
| the guard of the first Bug, extended, `CI=1`: 2669 tests in the project, none left out | 2 | 0 | 519 |
| `edit-guard` | 11 | 0 | 63 |

In groundwork no test printed "not checked here": nothing is skipped there.

With `tests.diff` alone (69924b4e31d3) 5 tests fail in `judge`, `inbox`, `look-files` and `kit-update`: 3 new ones and 2 changed ones. The guard fails there too; that run was made before one test case was added to `look-files.test.mjs`.
On the tree with #427: `scripts/lib/`, `look-files`, `judge` and `inbox`, 599 of 599.
`test-integrity`: pass, 20 files checked (`evaluate` run on the diff, not in CI).
Not run: anything on Linux, the full suite on `epic/334` e94cba8e or with #427.

## Review

Written by Claude Opus 5.6, read in full by Kimi k3.1-pro:
1. fail: Look compared kept paths with letter case. Repaired, with a test that failed first.
2. pass on the final patches, both docs patches, issue text and claim notes. One nit: this file did not exist yet. Kimi has not read this file, and section 6 and the counts in `report.md` were added after it.
