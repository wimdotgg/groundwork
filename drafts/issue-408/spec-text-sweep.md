# Spec text for #408: the sweep, #594 to #590

> Compared with the rebuilt drafts on 2026-12-26: nine places differ. `spec-differences.md` has the text to use there, and it wins over this file.
>
> 2026-12-28: `issue-598/spec-text.md` replaces the last sentence of "Lanes" (how a sweep starts). A8 has passed and #401 has shown that no Workflows permission is needed: use every **(A8)** text, leave out every **(Workflows)** one.

Left unwritten by thread s5-3. **Source: the drafts** on `drafts/334` (`issue-594`, `issue-404`, `issue-598`, `issue-601`, `issue-590`) and the live issues, read 2026-12-26. None of the five is merged. So:
- Each worker compares its part with its merged code and puts it into its PR under `Spec text for #408`.
- #408 copies from the PRs, not from this file. Until then the patch of #408 holds the marks GAP 408-1 to 408-3.
- Sentences marked **(A8)** or **(Workflows)** hold only for that result of #401; the other version stands beside them.

## #594: the choice

7.2, new paragraph after "Sweep":

> **Lanes.** The same workflow can finish approved work after the judgements. The variable `GATE_SWEEP_LANES` of the environment `main` names the lanes that are on, separated by commas: `merge`, `update`, `sync`, `dependency` (10.2) and `release` (11). Unset, empty and unknown values turn nothing on. The job `choose` holds no keeper key and only reads. It takes the oldest candidate first, judges it afresh before it chooses it, stops at the first one that passes, and prints one line for every open PR: the lane that takes it, or the reason why none does. No lane takes a draft, a PR from another repository, one by an author who is not trusted, or one whose posted `Gate` is not a pass by the App that `main` requires it from. While `main` has a merge queue, does not require an up-to-date branch, or does not require `Gate` from an App, no lane works, and the run says which of these it is. A read that fails or is cut short is a reason to skip, never to act. Two sweeps of one repository never overlap, and a running one is not cancelled.

**(Workflows)** not proven or refused, add: "A PR whose own changes touch `.github/workflows/`, or whose file list is not complete, is skipped." Proven and granted by the owner: leave it out, and the skip leaves the code with it.

## #404: the lane `merge`

7.2, after the paragraph above:

> The job `act` alone holds the keeper key. It runs only in `active` and only when `choose` handed a step over. It reads every fact again and writes nothing when one differs from what was judged. It never pushes to `main` or `epic/*`, forces, rebases, approves, arms auto-merge, or merges with a check that is red, pending or missing.
>
> **Lane `merge`** squashes the oldest approved green PR to `main` that is up to date, armed or not, at most one in a run, with its title and number as the subject and no text. It works beside `gh pr merge N --auto --squash`, which stays the command of a session (6.3). The merge is read back; GitHub may add `Co-authored-by` lines by itself.
>
> **A stop.** A write that GitHub refuses, does not answer or shows differently ends the run red, with one comment on the PR that names the cause and `say: continue #N`. The sweep leaves that PR alone until its head changes. Known limits: GitHub takes no expected base with a merge, so a PR retargeted in that moment is only noticed afterwards; an issue edited between the judgement and the merge is not seen.

6.3 step 7, sentence about the command, **(A8)**: "Enqueue a PR to `main` with ..." becomes

> 7. Arm a PR to `main` with `node scripts/agent/token.mjs exec -- gh pr merge N --auto --squash`: GitHub merges it once the requirements are met, including your approval on protected paths. In a repository whose `main` still has a merge queue the same command enqueues it. The sweep merges it when a session leaves it unarmed, or when GitHub does not start the armed merge (7.2).

The rest of step 7 stays. A8 failed: step 7 stays as it is.

## #598: the lane `update` and the ruleset

7.2, after "Lane `merge`":

> **Lane `update`** merges `main` into the oldest approved green PR that is behind, naming the head it expects. Nothing merges the PR in the same run: it waits for a fresh `Gate` on the new head. One PR at a time: while a PR it updated is still open, it updates no other, unless `Gate` refuses that one for more than a missing owner approval, the sweep stopped at its head, or it is no longer ready for `main`. After a merge of the same run the update follows only when that merge happened. A conflict gets the comment of a stop without a red run. A merge that is refused only because `main` moved is a skip. The lane never updates the head of a landing.

**(Workflows)** not proven or refused: the skip also counts the workflow files that `main` would bring.

Ruleset, **(A8)**; copy the JSON of 9.1 from the merged `rulesets/main.json`:

| Place | Old | New |
|---|---|---|
| 9.1, JSON | `strict_required_status_checks_policy` false; the rule `merge_queue` | true; without that rule |
| 9.1, first bullet | "`strict` is off because the merge queue tests each group on top of `main`." | "`strict` is on, so every PR is judged on top of the present `main`; there is no merge queue. The sweep updates what a merge leaves behind (7.2)." |
| 9.1, bypass bullet | "A bypass merge also skips the merge queue (V6)." | delete |
| 9.1, bullet | "The merge queue cannot be combined with wildcard branch patterns; `~DEFAULT_BRANCH` is fine." | delete |
| 1, D7 | "Merge queue only serves `main`; Epic branches use checks without a queue." | "PRs merge on checks on an up-to-date branch, without a queue." |
| 7.1 item 8 | "Where `main` has a merge queue, GitHub drops the explicit body: ... Put what the release must say in the landing title." | "Without a merge queue GitHub keeps the explicit subject and body, so the Release notes reach the squash. A repository whose `main` still has a queue loses the body there (#370 drill)." |
| 11, release PRs | "pass through the same required checks and the merge queue" | "pass through the same required checks" |
| 11, landing text | "Explicit landing text does not survive the merge queue, so release-please sees only the landing title there (7.1, #370 drill)." | "Explicit landing text survives without a merge queue, so release-please reads the title and the Release notes (7.1)." Copy only after 5.1 of the lane drills showed the body on `main` |
| 16 | "Merge queue group \| build 3, merge up to 3; 1 automatic re-enqueue" | delete the row |
| `docs/setup.md`, `release-merge` | "Then "Merge when ready"." | "Then "Squash and merge", or leave it to the lane `release` when that is on." |
| `docs/workflow.md`, diagram | `Q[Merge queue]` | `Q[Merge on green Gate]` |
| `docs/workflow.md` | "merge on green checks through the queue" | "merge on a green Gate" |
| `README.md`, 3 places | "rulesets, a merge queue"; "Rulesets, the merge queue and CodeQL are free only there"; "PRs to `main` use its merge queue" | "rulesets"; "Rulesets and CodeQL are free only there"; "PRs to `main` merge on a green Gate, also without an open session where the sweep is on" |

Not changed: D2, V1, V6, V10, V20, 4.4 `queued`, section 21 and `AGENTS.md`: they are history, or the code still handles a queue. `AGENTS.md` still says that the queue refuses `--auto` without `--squash`; it is not in the Touches of #408.

**A8 failed:** nothing of this table. 9.1, first bullet, gets the addition: "Probe A8 (#401) did not pass, so the sweep only reports and the queue stays." The lanes `merge` and `update` get no paragraph; the last sentences of #594 stay.

## #601: the step for a landing, and Gate

7.2, "Bot PRs", replace "A PR of the release App is exempt only from `release-please--*` in this repository into `main`; Gate refuses any other and says to close it." with

> A PR of the release App is trusted in two shapes only: from `release-please--*` in this repository into `main`, which is exempt, and from `sync/N` in this repository into `epic/N`, which is judged like any sync. Gate refuses any other and says to close it.

7.2, table "Branch pairs", row `plan/E`, `sync/E`: no change; the keeper may open the second one.

## #590: the lane `sync`, and landings

7.2, after "Lane `update`":

> **Lane `sync`** brings `main` into an approved green landing that is behind, whatever the type of its issue, and never through the landing's own head. One step in a run: make `sync/N` from the head of `epic/N` with one merge of `main` and open its PR; merge that PR as a merge commit once `Gate (epic)` passes; or make it again when `epic/N` has moved since. When only `main` has moved, the sync is still merged. A `sync/N` or a PR that is not the keeper's own is somebody's work: it is named and left alone. A conflict gets one comment on the landing with `say: continue #N`, and a session resolves it (7.1). A clean sync keeps the owner's approval of the landing.
>
> The lane `merge` also merges a landing that is up to date, with exactly the bullets of its `## Release notes` as the text.

7.1 item 4, "`sync/E` brings `main` in", add: "by a session, or by the sweep when the lane `sync` is on (7.2)". #400 edits that item first.

7.2, known limits, add to "A stop": "GitHub takes no expected commit with a deletion, so the branch is read right before it. A sync PR of the keeper that somebody closes by hand is opened again."

## Not from these five

- #405 changes 8.3, 10.2 and the `review-queue` row itself, #406 changes 8.2, 8.5 and 11 itself. #408 adds nothing there.
- #425 has two sentences. Copy them only if it has merged by then; otherwise they go into the next PR that changes the spec:
  - Section 7.2, after "Sweep": "**Settings drift.** Each sweep also compares the settings files on `main` with the live repository, with a keeper token that can only read. It writes the result to the job summary and, in `active`, to one issue by `github-actions[bot]` that changes only when the state changes. A field the keeper may not read is `unreadable` and the owner checks it; a name groundwork does not declare is `not ours`. The report changes no setting and blocks no merge."
  - Section 8.2, `settings-plan`: "Labels, rulesets, environments, variables and teams that groundwork does not declare read `not ours`, by name alone. A second name that differs only in case is `differ`."
