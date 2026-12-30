# Claim notes for #397 (before stage 6C, D-171)

**Before the claim:** #427 closed with the release out; #431 is not needed. Read the live body: AC8 is the condition for the old checks, AC9 to AC14 are gone to #434.

## Order
1. Base with everything merged: `397-a.mjs`, `397-b.mjs`, then `397-plan-lint.mjs CHECKOUT tests` (red: 13 of 90 in the two touched files), `397-plan-lint.mjs CHECKOUT change`, `397-guides.mjs`. One commit each; the first two as in `README.md`.
2. `397-guides.mjs` names every place that no longer fits. Expect some: #389 and #427 change the sentences "here it is off" (spec 7.2, `AGENTS.md` "Gate (7.2)", `workflow.md`), #408 the spec around the sweep. Change the script, never the finished text by hand.
3. Full suite, review by another vendor, checkpoint, body with **Deleted files** and **Fewer tests**.
4. Ready. Gate refuses for the size and the files of AC6: that refusal is part of AC8, so link its check run. Then the owner's page, with the lines that `exceptions.mjs` prints for the final head.
5. AC8 row by row, the last 24 hours of the sweep included, right before the merge.

## Rehearsed on 2026-12-28
| On | Lines, files | Tests |
|---|---|---|
| Row of drafts (tree 4a2384111400) with `397-a`, `397-b` | 2,217, 28 | full suite 3,263 of 3,263 |
| The same with #419, `397-plan-lint` | 2,288, 32 | the two touched files 90 of 90, 13 red before the change |
| The same with `397-guides` | 2,461, 38 | the 27 test files that read guides or skills 1,462 of 1,462; every link and anchor in the changed guides resolves |

Integrity lines: `check-results.test.mjs`, `fixtures/check-results.json`, `fixtures/pr-metadata.json`, `fixtures/protected-labels.json`, `pr-size.test.mjs`, `protected-labels.test.mjs` in `scripts/ci/`; `scripts/gate/metadata.test.mjs`; `scripts/groundwork/check.test.mjs`; `scripts/groundwork/stubs/setup.test.mjs`.

## Watch
- Touches gains `scripts/gate/landing.mjs` and `landing.test.mjs`: Gate and `plan-lint --close` use one copy of the reason rule now. In `issue-texts.md`.
- `inbox.mjs` holds `ACCEPT_STEP` since #636, on `main` since 2026-12-30 (1af743aa), and on `epic/334` after the next sync; it is not in the rehearsed tree. `inbox.mjs`, `status.test.mjs` and, since 2026-12-29, `inbox.test.mjs` are in Touches for it.
- `plan-lint` loads Gate late, behind `requireGateFolder`, as `review-queue` does.
- `plan-lint --close` is stricter now. On the live #334 all twelve not planned tasks still pass.
- The setup skill still names the old checks (line 255); it goes whole with #434.

## Gaps
- [GAP 397-1: D-59 also wanted `pr-metadata.mjs` to read only what a reader sees. Not written: it changes what Gate refuses, so it needs its own failing tests. Do it here or name it in the PR as left out.]
- [GAP 397-2: AC8, every fact.]
- [GAP 397-4: `ACCEPT_STEP` of #636 goes, with its use in `planItem`, the last two cases of the test "#636: a plan step of an agent ..." in `status.test.mjs`, and the line for `issues/70/timeline` in `inbox.test.mjs`. `isAccepted` stays. No script does it yet.]
- [GAP 397-3: the way back with a reopened #397: `claim` on it was not tried.]
