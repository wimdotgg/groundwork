# #427: at the claim

> **2026-12-30, 11:17Z: history.** #427 merged with PR #661 (887fd457, 10:20:24Z), and `v0.12.0` is out. The PR, the comments of #427 and the entry of stage 6B in `docs/overhaul/log.md` win over this file. The yes of D-203 is used.

> **2026-12-30, 10:03Z: claimed by `p426-1` since 09:43Z, PR #661: the PR wins over this file.** #639 and #658 are merged and synced (PR #660, c2eb066b, 09:41:35Z), and the base stays `epic/334` (D-200). What that changes, from the session of #658 and tried on c2eb066b:
> - **`docs/spec.md`:** the hunk at 624 (Owner approval, second-agent review) fails since #658, because one sentence before it changed; the hunk at 1056 (script table) fails since #639. The other 18 apply.
> - **`docs/setup.md`:** 4 of 6 hunks fail, at 195, 211, 232 and 275. The one at 211 ("On `groundwork`, where the old checks are live") fails since #658, whose one line says "items 1 to 3 are done": take the text of this task. In "Gate in a project" the first sentence must not say that an update switches Gate off in a project that has switched: "A new project, and an updated one that has not switched yet, holds Gate switched off."
> - **The triage skill leaves this task.** #658 has the change, and the words in the patch were wrong: `accepted` counts only on an Epic in `legacyEpics` (spec 6.8). So 3 of the 21 edits in `edits-for-427.txt` fall away.
> - **The reviewer skill** applies. In the same line "not queued yet" should read "not armed yet": `scripts/agent/review-queue.mjs` looks at auto-merge.
> - **`docs-after-427.diff` of #639** was made before its repairs: port against the merged text, not against that file.
> - **The log entry:** the way back of the landing is corrected in `log-entry.md`; `427.patch` still says "Its way back is one revert".
> - **Exceptions are lines in the owner's approving review, not labels** (D-200). **A refusal of checks that are green on the head** is judged again once, before anything else (D-202), in the release visit too.
>
> - **Who does the release visit (D-203):** the owner has said yes on conditions, until 21:00Z on 2026-12-30. After the "go" of the coordinating session `p426-1`, with the owner's account, adds `,release`; when `#645` is up to date and `Gate` on that head lacks only the owner, the conditions are checked again, and `p426-1` approves that head. Merging `#645` by hand is not covered, and neither is anything after 21:00Z: both need a new decision of the owner. Where a text below says "the owner" for these steps, read this.
>
> This note wins over the ones below.

> **2026-12-30: #389 is closed and four lanes are on.** `GATE_SWEEP_LANES` is `merge,update,sync,dependency`; in the release visit the owner only adds `,release`. Any other PR to `main` that is ready would merge during that visit: every one is a draft first. The base of this task stays `epic/334` (D-200).
>
> **The order in the release visit, which wins over the steps below:** the owner first adds `,release` to the lanes; then the agent waits until `#645` is up to date with `main` and `Gate` on that head lacks only the owner; then the owner approves exactly that head, all on one UTC day. When no `fix` or `feat` has reached `main` since its last build, only the lane `release` may update that PR. The owner merges by hand only when the agent writes that the lane stays off. We push nothing to `#645`: a commit there that is not the release App's stops the visit. That is a rule of ours; Gate does not enforce it, because it knows a release PR by who opened it, its branch and its base.

> **`427.patch` is the older form** (2026-12-29, built on 61f544e7, before #643). Tried on the landed tree 924562f8: six files apply, three do not.
> - **Falls away, done in #643 before the landing (D-192):** the hint of `gw` in `scripts/gw.mjs` and `scripts/groundwork/on.test.mjs`; the permission Actions read for the release App (LEAD-1), which was to join this task and stands in `docs/setup.md` already; the hunk in `docs/setup.md` that takes out "Until #426 lands". Without these it has about 225 lines in 7 files.
> - **To do, once, after the sync that brings #639:** port `docs/setup.md` and `docs/spec.md`, and put in the sentence on the CODEOWNERS lines in the words of D-190; the patch has other words, `release-text.md` the right ones.
> - To apply the rest: `git apply --index --exclude=docs/setup.md --exclude=scripts/gw.mjs --exclude=scripts/groundwork/on.test.mjs 427.patch`.
>
> Where the text below speaks of 229 lines, of e6ae535f or of a patch that is being rebuilt, this note wins.

`427.patch` is the whole PR on the head e6ae535f of #419 (PR #637) with `389.patch`: 229 changed lines in 7 files (178 added, 51 removed), 29 marked gaps (`[[GAP 427-N]]`; 4 and 11 are not used). It holds the 21 edits from #408 and the 19 from #419 too. `release-text.md` has the part for the release. The owner's page: `../../shared/owner-steps/427-release.md`, one visit.

```sh
git apply --index 427.patch      # does not apply as a whole: see the note on top
git grep -n "GAP 427"            # must be empty before ready
node --test scripts/owner/setup.test.mjs
node --test --test-name-pattern "#578" scripts/owner/steps.test.mjs   # both read docs/setup.md
```

## Read again
- #389 closed, each lane on or off with a reason. #426, #613 and the syncs closed. #343 closed as completed.
- `Log entry` texts: PRs of #425 and #389; that of #401 is in the patch. #421 to #424 and #488 are older than that rule and have none.
- The text around each change: #408 and #419 edit `docs/setup.md` and `docs/adopt.md` first, #389 edits `cutover-gate.md`, to which the log links ("Live record").
- **When the base has moved.** It has: on 61f544e7, the merged #419, the part in `docs/overhaul/log.md` does not apply, the other six files do (2026-12-29). `p426-1` rebuilds the patch there and puts `edits-gw-hint.diff` into it: the hint of `gw` from #419 (D-189), 6 lines in `scripts/gw.mjs` and `scripts/groundwork/on.test.mjs`; it applies on 61f544e7 too and is not in the patch yet. Then: `git apply --reject --exclude=docs/overhaul/log.md 427.patch`, append `log-entry.md` to `docs/overhaul/log.md`, put rejected hunks in by hand. For the spec, the README and the two skills use the two lists of edits: `node ../../issue-419/tools/apply-edits.mjs CHECKOUT FILE` for `edits-for-427.txt` (21, from #408, D-180) and `edits-from-419.txt` (19, D-181), in any order.
- The list from #408 had 22 edits. One is done in #408 itself (the `sync/E` sentence of 7.1). "line 593 of the base" stands here in the short form: the long one from the worktree of #408 does not apply after #419, which adds a sentence to the same paragraph.
- Tried on 2026-12-29: the patch also applies with the drafts of #613, #636 and #599 on the tree, and with #613, #636 and #638, without a conflict. #638 shares no file with it. **#639 does:** with it on the tree the parts in `docs/setup.md` and `docs/spec.md` do not apply (tried on 61f544e7), so the patch needs one more port after the sync that brings #639. The words that both changes give together: `../../issue-639/docs-after-427.diff`, made against the patch of 229 lines.
- **The CODEOWNERS lines (D-190).** `427.patch` says "or the kit's own tests fail", and so did `release-text.md` until 2026-12-29. #638 makes that false. Both have to say: "An update never changes `CODEOWNERS`. Add the lines it prints on the same branch, unless a line there covers those paths; without one, changes to them do not wait for your approval." The rebuilt patch has it, or the claim puts it in.
- The two skills are protected paths; into `epic/334` that needs no approval.
- The sentence of D-183 on a PR in conflict is in it: `docs/setup.md`, "Sweep lanes, one at a time".
- Left alone, because later drafts repair them: `docs/spec.md` 9.6 ("live apply is #389"; the sentence "Until #426 lands" is gone since #643) in #438, `AGENTS.md` 7.2 in #397 (`stage-6d/tools/397-guides.mjs`). They are wrong from the switch until then (D-184).
- Blocked by #636, #638 and #639 too: merged on `main` and synced before this work starts.
- `docs/setup.md`, "Settings: who applies them": right only while the admin App stays until #436.
- Nothing asks the owner about `winzelle-projects` (D-164). The text says only which route it will have and that nothing was changed there.

## Order at the end
1. The PR merges into `epic/334` on `Gate (epic)`: `W gh pr merge PR --squash --match-head-commit SHA`, without `release`. Close #344 as completed. #427 stays open.
2. #399 is in the commit that will be released: `git grep -n -e "workflows/gate.yml" -e "allow-deletions" origin/main -- scripts/kit-update.mjs` finds both.
3. **The lane may be named** when all of this is read back: A10 passed (#401: in the drill the App merged an approved release PR and published 0.12.0 on 2026-12-28); the lane passed its drill (#408: 0.12.1 on 2026-12-28 and 0.13.0 on 2026-12-29, approval to publication 8 and 2 minutes); the live `main` ruleset has no `merge_queue` and `strict_required_status_checks_policy` is `true`; `GROUNDWORK_READY` works (the last `release-please` run was not skipped). Otherwise write "the release helper stays off" and send the last part of the page.
4. **The release PR is ready, read on its present head:** by the release App, `LANDING_SHA` in it; the newest `Gate` of App 5796650 refuses it only for the owner's approval of the version files. It cannot be `passed` before the approval. The lane reads the same check again and merges only on `passed` (`release-sweep.yml`); `mergeStateStatus` is `BLOCKED` for that alone, and the old checks beside it are green: a red one gives `UNSTABLE`, which the lane leaves alone (D-158). Then the owner merges by hand.
5. **No run of `release-please` between the approval and the merge (D-168).** The text of the release PR holds the date, so the first run after 00:00 UTC (02:00 SAST) pushes a new head and ends the approval. Runs start with every closed PR to `main` and by hand: so before "release may go" the release PR is the only open PR to `main` that is not a draft (one that needs no owner, such as #599, could merge through a lane), and every session is told: no other merge to `main` and no start of `release-please` until this PR has merged. A PR that cannot be finished first goes back to draft: no lane takes a draft. Approval and merge fall on one UTC day. Do not send the page shortly before 02:00 SAST. A new head needs a new approval.
6. Write "release may go" with the links. The owner names `release` and approves. `gate` finishes, `release-sweep` starts and merges. No run within 15 minutes: `W gh workflow run release-sweep.yml --ref main`, and read why it waits.
7. `W gh release view TAG --json tagName,isDraft,isPrerelease,publishedAt`; `git merge-base --is-ancestor LANDING_SHA TAG`. Append the text of `release-text.md`.
8. AC8: comment the links of PR, `release-sweep` run, tag and release on #427; the log entry, merged before, points there. `release 427 --merged`. What follows is #397, and #428 waits for it (D-171).

## Way back
Before the merge: the owner takes `release` out of the variable, or requests changes. After it: tags cannot be moved or deleted. A wrong release is followed by a fixed one; the conversion stays blocked meanwhile.
Lane off later: take `release` out; the next run skips the job `release`.

## Gaps, only the switch and the release show them
- Every `[[GAP 427-N]]`.
- The version: 0.12.0 by `release-please-config.json`.
- The first release PR merged by the App in `groundwork`. In the drill #401 has shown it with a probe and #408 twice with the lane.
- The name of the merge button, needed only when the lane stays off.
- An edit of a release text by the agent App.
