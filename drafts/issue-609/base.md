# The base of #609 and #615

State 2026-12-27T15:01Z. Order, patches and trees are in `../trees.md`: #609 is row 11 there, #615 row 12. `patches/` is history as a whole.

- #609: 400 lines in 6 files, none is free. #615: 398 lines in 3 files, 2 are free.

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

Files in `drafts/` as they were in commit 7000195b of this branch; the ones there now are newer. Applied in a fresh clone of db512a5 after the six patches, they give the trees of the tags `A` and `B`.

| Patch | Task | Lines | Tree after it |
|---|---|---|---|
| `1-609-tests.diff` | #609 | 171 | 73b2ae94c562 |
| `2-609-change.diff` | #609 | 227 | 25146a8ac8f992fad08ca95ac43fe682e445848f |
| `3-new-tests.diff` | #615 | 231 | 07102e60993f |
| `4-new-change.diff` | #615 | 166 | 25a957fc79c953edbcd2d97bcd3f090e75e9920c |

#609: 398 lines in 6 files. #615: 397 lines in 3 files.
