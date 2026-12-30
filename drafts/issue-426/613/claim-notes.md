# #613: at the claim

> **Merged on 2026-12-29 at 19:18:00Z, PR #647, 58698055: the first merge to `main` on Gate alone.** Everything below is history. The lane `dependency` is on since 2026-12-30; such a closing has not come up live yet.

> **Claimed since 2026-12-29 by `p405-1`, PR #647: the PR wins over this file and the patches here.** A fifth round, by Kimi on the live PR, failed on a read-back after the last write. It is repaired since, and Gemini passed the whole closing step on 79ee14b8 (D-193).

**The review is done:** Gemini read the whole closing step of the live PR (`findLeftover` and `closeLeftover` in `dependency-lane.mjs`) on 79ee14b8 and passed it (checkpoint of 2026-12-29, 17:09Z). Left is the owner's approval in visit 1 of #389.

**When:** after the sync of #426, beside #389, by another session (a session holds one draft PR). Its merge is the first one to `main` on Gate alone, in visit 1 of #389. So: PR ready, reviewed by another session, no open thread, green, up to date with `main`, and only the owner's approval missing, before the clean sweep in `shadow` (D-172).

**The two patches here are out of date: the branch `issue/613` counts** (head 79ee14b8, 266 lines). `closing-step.md` and `table.md`, one row for every request, are those of that head. The rest of this file speaks of the port before the claim.

**Patches:** `613-tests.patch`, then `613-change.patch`, each with `git apply --index`. They take the place of the port of 2026-12-28 (151 lines), which is in commit 89cea8c2 of this branch. 245 changed lines, 4 files (230 added, 15 removed), exactly the Touches.

| Step | Tree |
|---|---|
| `origin/issue/408` at 22ec921 (holds `epic/334` 0eb997bf), with the two patches of #419 | 8f86329991b3 |
| with the tests | f1422b335421; 5 of 37 fail in `lanes.test.mjs` |
| with the change | 919052f8d697; 37 of 37 |

**Tried again on 2026-12-29** on the newer head 620f4c6c of `issue/408`, tree `fbf331151e3c`: with the patches of #419 the trees are `fb49d256e3e8` and `2035af987aae`, without them `5cd681b03d01` and `6aded0310cf0`. On the merged #408 (`epic/334` e94cba8e) alone: `547a793f7c5e` and `4157497586d6`. No test ran on these.

## Does the task still make sense beside #405? Yes
#405 opens, links, updates and merges. Nothing in it closes an issue whose PR is closed without a merge, and Dependabot closes such PRs all the time (#322, #332). The condition of #405 (`PR #N` in the issue) holds here in a stricter form: the issue has to be opened by the release App and its title and text have to be exactly what the sweep writes for that PR (only a missing last line break is let through). So neither an issue of a person nor one that a person linked by hand can be closed. The text of a foreign PR can only keep an issue open.

## Changed against the draft
1. The conflict with #405 is gone on this tree: both patches apply. Checked by reading: `readLink` keeps the regex on `PR #N`.
2. The closing step is one decision that is made three times (`choose`, `act`, and between the comment and the closing), two writes and one reading back: `closing-step.md`. The draft trusted what it had read before the comment.
3. A missing or malformed part of an answer closes nothing. The draft took a closed PR without `merged` as "closed without a merge", an open PR without `body` as one that closes nothing, and an empty timeline as untouched. One entry of the issue list that is not understood stops the closing for that sweep, with one line in the log; the next sweep tries again, and the other lanes go on.
4. Blanks added to the end of the issue text count as an edit.
5. The digest of a step (`digestOf` in `lanes.mjs`) holds `merged` too. For the other lanes nothing changes: their PRs are open.
6. Three tests: one table of 44 changes and malformed answers, 126 cases over the three moments, one for the issue list beside another lane, and one for the reading back.

## What Gate will say
Shown with the real `main.mjs` and `post.mjs` on an in-memory GitHub: live issue text with `E6`, `pr-body.md`, the real diff, real Git for the clean update (`evidence/gate-standin.mjs`, `.txt`).

| State | `shadow` | `active` |
|---|---|---|
| Ready, reviewed, no approval | `Gate (shadow)`, neutral, "refused" | `Gate`, failure: `approval-protected` three times and nothing else |
| The owner approved the head | neutral, "passed" | success |
| Approved, then **Update branch** | neutral, "passed" | success |
| Approved, then one more commit | "refused" | approval and `review-stale` |
| Approved, `needs-format` still on #613 | "refused" | `issue-format` |

- Protected (owner's approval): `scripts/gate/dependency-lane.mjs`, `scripts/gate/lanes.mjs`, `scripts/gate/lanes.test.mjs`. `docs/spec.md` is not.
- Title: the one of the issue, `build(gate): close the issue of a dependency update whose PR is closed`. Closing reference: `Closes #613`, the only one. Nothing in the text is a second one.
- Size: 245 of 400 lines, 4 of 20 files. No exception needed.
- **Not shown:** the check posted by the App's key, the real check runs of the head, whether GitHub's rules let the merge through, and the exact answers of GitHub for this PR.

## Read again at the claim
- `main` holds `scripts/gate/dependency-lane.mjs`. Without it, stop.
- The label `needs-format` is off #613. `## Serves` names `E6` since 2026-12-29. With it Gate refuses, also after the approval.
- Base of the claim: `main`, because the issue has no Epic above it.
- `pr-body.md`: fill in the session in the footer and in State, the time, and the checks of the live head. A reviewer from another session starts with `Reviewer: MODEL/HARNESS · session ID`.
- `Gate` in `active` names only the owner's approval. Anything else: repair it before the visit.

## After the owner's approval
1. `W gh pr merge PR --auto --squash --match-head-commit SHA`. No queue is left by then.
2. `release 613 --merged`, then a sync into `epic/334` with a merge commit; it merges on `Gate (epic)`.
3. #638 changes `lanes.test.mjs` too and rests on this merge (`../../issue-638/change-after-613.diff`).
4. `release-please` runs again and renews its PR. It stays unmerged.

If Gate gives a wrong verdict after the switch (refused although everything is right, or passed before the approval): the way back of #389, at once. No exception, no bypass, no disabled ruleset.
