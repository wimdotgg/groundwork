# #613: at the claim

**When:** after the sync of #426, beside #389, by another session (a session holds one draft PR). Its merge is the first one to `main` on Gate alone, in visit 1 of #389. So: PR ready, reviewed by another session, no open thread, green, up to date with `main`, and only the owner's approval missing, before the clean sweep in `shadow`: `Gate (shadow)` judges it first, and has to refuse it for that approval alone (D-172).

**Patches:** `613-tests.diff`, then `613-change.diff`: the drafts 7a and 7b of #405, ported on 2026-12-28 to the final tree of the drafts (151 lines, 4 files). The conflicts are solved as `../../issue-405/changes-for-613.md` says, and the test helper checks only comments with the marker `gate-lanes` (D-149). On the old code 32 of 34 tests of `lanes.test.mjs` pass, with the change 34 of 34. Kimi: `../review.md`.

## Read again
- `main` holds `scripts/gate/dependency-lane.mjs`. Without it, stop.
- `needs-format`: edit the issue once after the landing; the new check accepts the empty `## Serves` of a standalone task. Not tried: that the run removes the label.
- Base of the claim: `main`, because the issue has no Epic above it.
- `Gate` in `active` names only the owner's approval. Anything else: repair it before the visit.

## After the owner's approval
1. `W gh pr merge PR --auto --squash --match-head-commit SHA`. No queue is left by then.
2. `release 613 --merged`, then a sync into `epic/334` with a merge commit; it merges on `Gate (epic)`.
3. `release-please` runs again and renews its PR. It stays unmerged.

If Gate gives a wrong verdict after the switch (refused although everything is right, or passed before the approval): the way back of #389, at once. No exception, no bypass, no disabled ruleset.
