# D-181: changed words of #419 and #427, for rec-1

> On GitHub since 2026-12-29, with three changes: the old texts were those of D-180 of the same day, the 19 edits lie in `drafts/issue-426/427/edits-from-419.txt`, and `docs/spec.md` stood in Touches of #427 already. The live issues win.

Read against the live issues of 2026-12-29, about 05:40 SAST. Each old text is one whole line that stands exactly once. Then `plan-lint` once, because Touches changes.

## 1. #419: Scope, In

Old:
````markdown
- Let the drill read the bypass of the agent App again before it can say "passed" (AC11, D-176), and let Gate list first what the owner has to answer (AC12, D-177).
````
New:
````markdown
- Let the drill read the bypass of the agent App again before it can say "passed" (AC11, D-176), let Gate list first what the owner has to answer (AC12, D-177), and let it pass a PR that changes no file once GitHub proves that (AC13, D-181).
````

## 2. #419: Scope, Out

Old:
````markdown
- Building or repairing the implementation, except AC11, AC12 and the hint of `gw` that names this task as open: the preceding Stage 6A tasks or a linked fix.
````
New:
````markdown
- Building or repairing the implementation, except AC11, AC12, AC13 and the hint of `gw` that names this task as open: the preceding Stage 6A tasks or a linked fix.
````

## 3. #419: Touches

Old:
````markdown
- `scripts/gate/main.test.mjs`
````
New:
````markdown
- `scripts/gate/main.test.mjs`
- `scripts/gate/limits.mjs`
- `scripts/gate/read-pr.mjs`
- `scripts/gate/judge.mjs`
- `scripts/gate/judge.test.mjs`
- `scripts/gate/sync-lane.test.mjs`
````

## 4. #419: criterion AC13, new, after AC12

Old:
````markdown
- [ ] AC12 When Gate lists only part of its refusals, those that ask the owner for an exception line or an approval (size, integrity, missing owner exceptions, plans, approvals) stand first, one of each kind before the others; the check run and the comment go on saying how many are not listed. The limits and what Gate decides are unchanged. The failing test comes first (D-177).
````
New:
````markdown
- [ ] AC12 When Gate lists only part of its refusals, those that ask the owner for an exception line or an approval (size, integrity, missing owner exceptions, plans, approvals) stand first, one of each kind before the others; the check run and the comment go on saying how many are not listed. The limits and what Gate decides are unchanged. The failing test comes first (D-177).
- [ ] AC13 A PR for which GitHub counts and lists no changed file passes the size and integrity rules of Gate only when the tree of its head equals the tree of its merge base, both read from GitHub. When the trees differ, or one cannot be read or understood, Gate refuses and WHAT says which of the two it is; a list shorter than GitHub's count stays incomplete. Every other rule judges such a PR as before (review, metadata, plan, required checks). The lane `sync` still opens its PR when `main` brings no net change, because only a merged PR can bring `main` into `epic/N`: Gate passes it, the lane merges it once, and later runs write nothing for it. The failing tests come first (D-181).
````

## 5. #419: verification of AC13, new, after AC12

Old:
````markdown
AC12: Run `node --test scripts/gate/main.test.mjs scripts/gate/post.test.mjs`; the test "#419 the refusals that ask the owner ..." with 76 refusals fails on the first commit of the PR and passes on its head.
````
New:
````markdown
AC12: Run `node --test scripts/gate/main.test.mjs scripts/gate/post.test.mjs`; the test "#419 the refusals that ask the owner ..." with 76 refusals fails on the first commit of the PR and passes on its head.
AC13: Run `node --test scripts/gate/judge.test.mjs scripts/gate/sync-lane.test.mjs scripts/gate/limits.test.mjs scripts/gate/read-pr.test.mjs`; the two tests "#419 a PR that changes no file ..." and "#419 a sync PR that changes no file ..." fail on the first commit of the PR, which holds the tests alone, and all pass on its head. The second judges the sync with the real Gate and then runs the sweep twice more without a write.
````

## 6. #419: Size

Old:
````markdown
- Size: about 335 changed lines in 15 files, 323 of them drafted: documents 212, the two repairs of code and the hint 111 with their tests. Link bulky drill logs as evidence and keep exact summaries here; if it exceeds the limits of 400 lines and 20 files, split the guide update into a linked predecessor rather than omitting rollback instructions.
````
New:
````markdown
- Size: about 380 changed lines in 20 files, 359 of them drafted: documents 177, the three repairs of code and the hint 182 with their tests. No further file fits: one more means that the hint of `scripts/gw.mjs` goes to `#427`. Link bulky drill logs as evidence and keep exact summaries here; if it exceeds the limits of 400 lines and 20 files, split the guide update into a linked predecessor rather than omitting rollback instructions.
````

## 7. #419: state of the draft

Old:
````markdown
- Drafted and reviewed again on 2026-12-28 on the merged On, 323 changed lines in 15 files, with the 19 edits of the spec that come from `#408` (D-168) and the repairs of D-176 and D-177; 36 marked gaps wait for the sitting, the merge of `#408` or the day of the claim. Start with `drafts/issue-419/claim-notes.md` on the branch `drafts/334`; the owner's page is `sitting.md` there (2 visits, about 84 clicks, and a clean-up of 9 that the proof does not need).
````
New:
````markdown
- Drafted and reviewed again on 2026-12-29 on the merged On, 359 changed lines in 20 files, with the repairs of D-176, D-177 and D-181; 36 marked gaps wait for the sitting, the merge of `#408` or the day of the claim. Start with `drafts/issue-419/claim-notes.md` on the branch `drafts/334`; the owner's page is `sitting.md` there (2 visits, about 84 clicks, and a clean-up of 9 that the proof does not need).
````

## 8. #419: base of the patches

Old:
````markdown
- `419-tests.patch` and `419.patch` rest on `epic/334` 0eb997bf with the draft of `#408`: compare them with the merged `#408` at the claim. They correct all of the texts above.
````
New:
````markdown
- `419-tests.patch` and `419.patch` rest on `issue/408` 22ec921e, which holds `epic/334` 0eb997bf: compare them with the merged `#408` at the claim. They correct all of the texts above.
````

## 9. #419: the note on D-168

Old:
````markdown
- From `#408` (D-168): 19 edits of `docs/spec.md` that only record earlier tasks. They are in `419.patch`; as old and new texts they stand in `drafts/issue-408/tools/edits-for-419.txt`. That file is in Touches already. The sentence of section 14.5 on names (D-165: the prefix `groundwork-`, `gw drill --name`, which rulesets the way back names) is in the patch too. This takes the place of the note that the papers of `#408` hold for this task.
````
New:
````markdown
- From `#408` (D-168): 19 edits of `docs/spec.md` that only record earlier tasks. They moved on to `#427` on 2026-12-29 (D-181), as old and new texts in `drafts/issue-419/edits-for-427.txt`. From `#408` this task has three other edits of that file (D-180), in `419.patch`: `GROUNDWORK_ONLY_KEYS`, the fields of `IssueFacts`, and the rows of `isLegacyEpic`, `adoptionStateOf` and `loadIssueFacts`. The sentence of section 14.5 on names (D-165: the prefix `groundwork-`, `gw drill --name`, which rulesets the way back names) is in the patch too.
````

## 10. #427: Touches (leave out a line that is there already)

Old:
````markdown
- `docs/overhaul/log.md`
````
New:
````markdown
- `docs/overhaul/log.md`
- `docs/spec.md`
````

## Note to add at the end of #419

````markdown
**Amended 2026-12-29, a PR without a net change** (coordinating session, under the owner's delegation, D-181)
- AC13 is new, and with it five files of `scripts/gate/` in Touches. Why: PR 192 of the drill repository, a sync after a change on `main` and its revert, changed no file, and Gate refused it for good, with a text that named the wrong cause. The landing behind it would have waited for ever.
- Decided: `sync` opens the PR all the same. Without it the landing stays behind `main`, which requires an up-to-date branch, and no other way may write `epic/N`.
- Seen live (read only): GitHub shows that PR with 0 files, `MERGEABLE`, and the same tree at its head and its merge base. Not seen live: GitHub merging such a PR. When GitHub refuses, the lane leaves one comment on the landing and stops at that head.
- A PR that holds only the empty claim commit passes the size and integrity rules now too; the evidence, the review and the checks are asked for as before.
- To make room, the 19 edits of D-168 moved to `#427`. Old size: "about 335 changed lines in 15 files, 323 of them drafted".
````

## Note to add at the end of #427

````markdown
**Added 2026-12-29, spec records passed on by `#419`** (coordinating session, under the owner's delegation, D-181)
- 19 edits of `docs/spec.md`, 49 changed lines, first from `#408` (D-168): they only record earlier tasks (the additive install, kept files of `kit-update`, the events of `issue-format`, the adoption baseline in `next`, `teamAccess`, limits that are gone). Old and new texts: `drafts/issue-419/edits-for-427.txt` on the branch `drafts/334`, applied with `tools/apply-edits.mjs` there. Tried before and after the 22 edits that this task got from `#408` (D-180); both orders fit.
- `docs/spec.md` joins Touches.
- Add 49 lines to the size.
````
