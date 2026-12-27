# How to rebuild the base of #609 and #615

Corrected 2026-12-27T00:18Z. On `epic/334` at db512a5: `git apply --index <patch>`, in this order, which is the order of the merges. Paths are from `drafts/`. Every tree was made again on 2026-12-27, without a conflict.

| # | Task | Patches | Tree after them | With #425 right after #409 |
|---|---|---|---|---|
| 1 | #399 | `issue-399/399-rebuilt.diff` | 6d37bd311d7e | |
| 2 | #594 | `issue-594/`: `594-tests.diff`, `594-change.diff` | 794615e29b62 | |
| 3 | #404 | `issue-404/`: `404-tests.diff`, `404-change.diff` | 68006b450e32 | |
| 4 | #598 | `issue-598/`: `598-tests.diff`, `598-change.diff` | a494eb80046f | |
| 5 | #601 | `issue-601/`: `601-tests.diff`, `601-change.diff` | 955ac9490db3 | |
| 6 | #590 | `issue-590/`: `590-tests.diff`, `590-change.diff` | cf69077d74eb | |
| 7 | #405 | `issue-405/`: `405-tests.diff`, `405-change.diff` | cdb18f159992 | |
| 8 | #406 | `issue-406/`: `a1-tests.diff`, `a2-change.diff`, `b1-tests.diff`, `b2-change.diff` | 5893f233412d | |
| 9 | #409 | `issue-409/`: `409-tests.diff`, `409-change.diff` | 61e22e91a698 | 3ef379ee1f7f |
| 10 | #416 | `issue-609/patches/4-416.diff` | cc263065d395 | db7ac96b1f73 |
| 11 | #604 | `issue-609/patches/5-604.diff` | bad66278c222 | c34422b953bc |
| 12 | #605 | `issue-609/patches/6-605.diff` | b92b64169a95 | 9ffd6f8db6c0 |
| 13 | #609 | `issue-609/drafts/`: `1-609-tests.diff`, `2-609-change.diff` | ea86b741a5e3 | 1d660bbac9ec |
| 14 | #615 | `issue-609/drafts/`: `3-new-tests.diff`, `4-new-change.diff` | d716dd7896cd | 29b979839ed1 |
| | #425 last | `issue-425/`: `425-tests.diff`, `425-change.diff` | 29b979839ed1 | |

- **Tests.** Full suite passed after each of rows 1 to 7, and after row 9 with and without #425. After row 8 only the tests of the touched and shared files ran, after rows 10 to 14 those of the touched files. The full suite after row 14, 3,366 of 3,366, ran without #425 and with #409 one step earlier (tree 91e94403, without its lines for #425). No full suite has run on 29b979839ed1, the row with #425 in it. Details: the `README.md` of each folder and `issue-409/later-drafts.md`.
- **Not in here:** #400, #401 and #408, which merge in between, so the trees at the claims differ. If A10 of #401 fails, row 8 has other patches (`issue-406/README.md`, `issue-409/claim-notes.md`).
- **#399 gets one more corrected sentence** in `docs/setup.md` (line of work `s4b-11`). After it every tree of this table is another one.
- `patches/README.md` says which of the older patches are replaced.
- #609: 398 lines in 6 files. #615: 397 lines in 3 files.

# History: the base of 2026-12-26, before the rebuilds

The drafts of #609 and #615 were written and reviewed on it. Not for a claim.

On `epic/334` at db512a5 (`git checkout db512a5`): `git apply --index patches/<file>` and one commit per patch, in this order. It is the order in which the tasks will merge.

| # | Patch | Tree after it | Origin |
|---|---|---|---|
| 1 | `1-399.diff` | 6d37bd311d7e | `drafts/issue-399/399-rebuilt.diff`, unchanged |
| 2 | `2-598-ruleset.diff` | da1afb716d50 | #598, only `rulesets/main.json` without the merge queue and with `strict`, and its line in `check.test.mjs`. #416 needs it: Look calls a queue a blocker on a personal account. The rest of #598 is not in here |
| 3 | `3-409.diff` | f9df7802757b | `drafts/issue-409/part-409.patch`; one conflict with #399 in `docs/setup.md`: both new sections kept, that of #399 first |
| 4 | `4-416.diff` | ad84211dc72f | `drafts/issue-416/1-416.diff`, unchanged |
| 5 | `5-604.diff` | a68697c4e671 | `drafts/issue-604/2-604.diff`, unchanged |
| 6 | `6-605.diff` | 7c832e26df98 | `drafts/issue-605/3-605.diff`, unchanged |

Tree of the base: 7c832e26df981cf467a4d40eeef0053c97f34900. Its full suite: 3,267 of 3,267 (1,373 and 1,894). `patches/SHA256SUMS` holds the checksums.

- `0-base.diff` of the earlier stack is not needed any more: #588, #393, #559, #395, #564 and #578 are merged.
- Not in the base, because no line here needs them: #594, #404, the rest of #598, #601, #590, #405, #406 and #408. They merge before this task; `claim-notes.md` says what to read again.

## The two halves on top

Files in `drafts/`, checksums in `drafts/SHA256SUMS`. Applied in a fresh clone of db512a5 after the six patches, they give the trees of the tags `A` and `B`.

| Patch | Task | Lines | Tree after it |
|---|---|---|---|
| `1-609-tests.diff` | #609 | 171 | 73b2ae94c562 |
| `2-609-change.diff` | #609 | 227 | 25146a8ac8f992fad08ca95ac43fe682e445848f |
| `3-new-tests.diff` | #615 | 231 | 07102e60993f |
| `4-new-change.diff` | #615 | 166 | 25a957fc79c953edbcd2d97bcd3f090e75e9920c |

#609: 398 lines in 6 files. #615: 397 lines in 3 files.
