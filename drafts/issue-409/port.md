# #409 on epic/334 0abd0f29 with #406 (port of 2026-12-28)

No claim. Base: 0abd0f29 and the four patches of `drafts/issue-406/`, tree `b5b10a9e291d`. #405, #416 and #604 have merged since the draft was made.

| Step | Tree |
|---|---|
| base | `b5b10a9e291d` |
| `issue-409/409-tests.diff`, unchanged | `295121366b81` |
| `issue-409/409-change.diff`, ported | `7003b9c30161` |
| #620 `tests.diff`, `change.diff` from `drafts/issue-620/`, unchanged | `9c2bc94ebdc3`, `97f053c8a31b` |
| `issue-408/` | `16a053331d91`, `e3758422503d` |

**On the merged #406** (`epic/334` 3ea34f3, PR #629, tree `35fb27ecfdcc`) all six patches apply without `-3`: #409 `4270f1388118`, `2dfa6aec1c45`; #620 `d3db4bd70ae7`, `10a18c59f1b2`; #408 `90cc3a2e1a78`, `a37674e12e81`. #409 stays at 400 lines, `look-files.test.mjs` 19 of 19. The full suite did not run on this base; the claim runs it. The table above is the base of the review.

- **Ported:** both saved patches applied without a conflict. Five sentences in three documents were out of date, because #416 and #604 have merged: `docs/adopt.md` (2), `docs/setup.md` (1), `docs/spec.md` 14.5 (2). No code changed.
- **Size:** 400 changed lines in 17 files, none free.
- **Touches:** the 17 files of the live issue, no more.
- **Red run:** 13 of 392 fail on the tests tree. Green: the full suite, 3,363 of 3,363 (1,374 and 1,978 side by side, `edit-guard` 11 alone), on tree `f1f95392b5fd`. After it one sentence in `docs/adopt.md` changed (review, R2); no test names that file, and four test files that read the tree or the workflows passed again, 120 of 120.
- **#620:** 294 of 294 in its eight test files.
- **Look and `gate-sweep.yml`:** green on the merged file and with #425. Look knows every line of the jobs `choose`, `act` and `drift`; no line is missing. `look-lines.md` lists those of `drift`.
- **Does #409 need #408?** No. The draft of #408 changes documents, skills and `scripts/human/`, but no workflow and no file of Look, and #409 needs none of those changes. Only AC1 asked for the close of #342.

At the claim: `git apply --index` the two patches on the merged #406, compare the diff and not the tree, then the steps of `drafts/issue-409/claim-notes.md`. Its rows on #408 under "Order", "Read again" and "Still to do" no longer hold.
