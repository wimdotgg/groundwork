# Handover p409-1 (#409, contract for Look, install, On, and the branch rule of older PRs)

No claim: nothing is written to GitHub. #409 stays behind #408. Second part: maximum 17:15Z on 2026-12-26.

## State, 16:06Z: ready for the claim
- `b2/`, branch `issue/409`: base = tag `base409` (epic 190eedc, #588, #393, #575, #600), then two commits: tests 8d979bd, change 9648667. 374 lines, 17 files. Patch: `part-409.patch`; it applies on the live epic 5dc2efb, where #588 and #393 are merged.
- `judge.mjs` of #575 conflicted with the merged #572; both sides are kept in the base (`res.mjs`). 983 of 983 tests of Gate and PR metadata passed on the base.
- Review (Kimi k3.1-pro): documents pass in round 3; second part fail, fail, pass in round 3, the five lines with the task names included.
- Tests: full suite 3,203 of 3,203 on 72a6aa2; the final commit adds only those five text lines, `setup.test.mjs` 22 of 22 after them.

## Paths, under `.artifacts/` of the thread p409-1; here lie only the patch, findings, evidence, target notes and PR text
- `note-408.md` corrected note for #408, for the overseer to post. `findings.md`, `evidence.md`, `target-notes.md`, `pr-draft.md` from the first part.
- Drafts of the texts: `spec-145.md`, `setup-existing.md`, `adopt-new.md`; `node apply-b2.mjs base409` writes them into `b2/docs`.
- `red-base/` is a worktree of `b2` for the red run; `scratch/` and `final/` belong to the first part.

## Decisions
- The branch name stays only for trusted authors; outsiders and unknown bots keep the refusal (#416 AC3).
- Gate's check for issues with sub-issues ran only on `issue/N`; it now also covers these PRs.
- Look and Gate (order of 15:27Z): in `look-files.mjs` a job is left out only when the project has `.github/groundwork/config.json` and each line is a known line of Gate; the report then has one check-by-hand line for `scripts/gate/`.
- Look: only the advice and the decision words changed, `WHAT` and the blocker flag not (#416 matches on them).

## At the claim (after #408)
1. `git apply --index --3way part-409.patch` on the live epic, once #575 and #600 are merged. Two commits, tests first.
2. AC1 with the closed #342; AC2 again; `plan-lint`. #409 needs new Touches and criteria for the second part (17 files).
