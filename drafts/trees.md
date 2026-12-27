# The row of drafts from #399 to #615, with every tree

State 2026-12-27T00:23Z. On `epic/334` at db512a5: `git apply --index <patch>`, one commit per patch, in this order, which is the order of the merges. Paths are from `drafts/`. All trees below were made again on 2026-12-27, without a conflict.

**Why two trees.** On 2026-12-27 #399 got one corrected line in `docs/setup.md` (step 4 of "Gate in a project"). The patches after it are unchanged, but every tree is another one. The reviews and the full suites after #399 belong to the older trees; a README or handover that names a tree means the older one. New and older differ in that one line, at every step.

| # | Task | Patches | Tree now | Older tree | Now, with #425 right after #409 | Older, the same | Full suite, on the older tree |
|---|---|---|---|---|---|---|---|
| 1 | #399 | `issue-399/claim/`: `399-tests.diff`, `399-change.diff` | 3507e4214576 | 6d37bd311d7e |  |  | 3,242 of 3,242 on the new tree |
| 2 | #594 | `issue-594/`: `594-tests.diff`, `594-change.diff` | ff952a2b1423 | 794615e29b62 |  |  | 3,249 of 3,249 |
| 3 | #404 | `issue-404/`: `404-tests.diff`, `404-change.diff` | 5b87ee7b1cd9 | 68006b450e32 |  |  | 3,258 of 3,258 |
| 4 | #598 | `issue-598/`: `598-tests.diff`, `598-change.diff` | 5e914e42c4d4 | a494eb80046f |  |  | 3,266 of 3,266 |
| 5 | #601 | `issue-601/`: `601-tests.diff`, `601-change.diff` | c555c84a630e | 955ac9490db3 |  |  | 3,274 of 3,274 |
| 6 | #590 | `issue-590/`: `590-tests.diff`, `590-change.diff` | 207ef0cf1996 | cf69077d74eb |  |  | 3,284 of 3,284 |
| 7 | #405 | `issue-405/`: `405-tests.diff`, `405-change.diff` | 26b4587983de | cdb18f159992 |  |  | 3,295 of 3,295 |
| 8 | #406 | `issue-406/`: `a1-tests.diff`, `a2-change.diff`, `b1-tests.diff`, `b2-change.diff` | 48b6b06474e6 | 5893f233412d |  |  | 3,321 of 3,321 without #405 under it; here only the touched and shared tests, 217 of 217 |
| 9 | #409 | `issue-409/`: `409-tests.diff`, `409-change.diff` | 5a6289fa949e | 61e22e91a698 | b41849dbf18d | 3ef379ee1f7f | 3,336 of 3,336; with #425 3,345 of 3,345 |
| 10 | #416 | `issue-609/patches/4-416.diff` | 36914ee3d3e0 | cc263065d395 | 35140890b0b3 | db7ac96b1f73 | touched tests |
| 11 | #604 | `issue-609/patches/5-604.diff` | 188ddfda7f54 | bad66278c222 | 3a9eeb627d25 | c34422b953bc | touched tests |
| 12 | #605 | `issue-609/patches/6-605.diff` | 7f89a825fe52 | b92b64169a95 | 1ca8dcbce57f | 9ffd6f8db6c0 | touched tests |
| 13 | #609 | `issue-609/drafts/`: `1-609-tests.diff`, `2-609-change.diff` | 7646f9792c22 | ea86b741a5e3 | a91185759126 | 1d660bbac9ec | touched tests |
| 14 | #615 | `issue-609/drafts/`: `3-new-tests.diff`, `4-new-change.diff` | ae38eed3f7d7 | d716dd7896cd | 5b6cb4d1a782 | 29b979839ed1 | 3,366 of 3,366, without #425 and with #409 one step older (tree 91e94403) |
|  | #425 last | `issue-425/`: `425-tests.diff`, `425-change.diff` | 5b6cb4d1a782 | 29b979839ed1 |  |  | none on either tree |

On the newest tree of all, `5b6cb4d1`, only the three test files ran that read `docs/setup.md`: 51 of 51. Each claim runs the full suite.

## Other orders

| Order | Tree now | Older tree |
|---|---|---|
| #425 right after #405 | `a75e33a23ff7`; with the A18 switch `3b9b4cb7596d` | `b819c1f0`; `a3b496dd` |
| #425 after #406, then #409 | `b41849dbf18d` | `3ef379ee` |
| A10 of #401 fails: `a1`, `a2` and `fallback-if-a10-fails.diff` of #406 | `6152c9e30331` | `3219b3c6` |
| then #409 | `2858c98f6a82` | `d89e30b2` |
| then #425 | `a5fabefadb7f` | `be4dfa81` |

- **Not in the row:** #400, #401 and #408. They merge in between, so the trees at the claims differ: compare the diff, not the tree.
- The older #399 is in `issue-609/patches/1-399.diff`, byte for byte.
