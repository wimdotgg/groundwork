# #389: at the claim

> **2026-12-30, 07:20Z: #389 is closed as completed; everything here is history.** Visit 2 ran from 06:52Z to 07:15Z: `GATE_SWEEP_LANES` = `merge,update,sync,dependency`. The record is the comment of 07:19:51Z on the issue, the runbook `docs/overhaul/cutover-gate.md` on `epic/334`. Of the gaps at the end these stay open: the way back live, and `sync` with a real landing.

> **2026-12-29, 19:21Z: visit 1 is done, steps 1 to 11 below are history.** The PR #649 has merged into `epic/334` as 6fcd89e3 without `release`; the live runbook in it, `docs/overhaul/cutover-gate.md`, wins over these notes. The armed PR was #651 (#650), no docs PR (D-195); it did not start by itself and was merged by hand. Left are steps 12 and 13: visit 2.

> **Claimed since 2026-12-29, 17:15Z by `p426-1`, PR #649: the PR and the issue win over this file.** Steps 1 and 4 are done: `shadow`, two green full runs, the App's key works. Of the four verdicts in step 3 the two for `main` are there and right: #648 passed; #647, #645 and #333 refused. New: #650 (D-194) is the PR that is armed before the switch, in the place of a docs PR of its own (D-195), and merges after it, before #333; `389.patch` here still says "docs Chore", the live PR counts; the PR of this task gave the right refusal for `epic/*`, the pass is still to come; a pass can be out of date for a short time, so merge or arm after "ready" or an edit only when `ci` on the head has completed and `Gate` was judged after that (D-196); a PR open since before 16:34Z without a result needs its `gate-signal` rerun.

`389.patch` is the PR: the live runbook and the live record in `docs/overhaul/cutover-gate.md`, and three edits of `README.md`, on the head e6ae535f of #419 (PR #637): 69 lines in 2 files, 19 marked gaps (`GAP 389-1` to `389-19`). The order: `../order.md`. The owner's page: `../../shared/owner-steps/389-switch-on.md`, two visits. `W` = `node scripts/agent/token.mjs exec --`, written out in the shell.

**Live, read 2026-12-29, 10:08Z:** `main` (27449099) with the old three checks, not strict, a merge queue, CodeQL, code-owner review; `epic-branches` (30325801) with the same checks, strict. `require_extra_approval_for_unattributed_changes` is `true` on both. Environments `admin`, `main`, `release`. Nothing is armed. #333: one commit 78a32fb7, 11 workflow files, no review, `BLOCKED`, no conflict with the landing.

**From #408 (D-180):** the three edits of `README.md` (6 lines) are in `389.patch` now; `edits-for-389.txt` holds them alone, in case the patch does not apply. The merge queue leaves the README with the switch. **A waiting group PR of Dependabot,** such as #333, hides major updates of actions, so it is dealt with first (seen in the drill repository on 2026-12-28). After it has merged, Dependabot, which looks weekly here, can offer the majors: each needs its Chore, a review and the owner.

## Order

1. **Claim** when the sync of #426 has merged. `GATE_MODE` = `shadow` is set by then: step 5 of the landing page.
2. **Give every open PR to `main` a signal:** `W gh pr update-branch N`, #333 too. For #333 in this order:
   - A new Dependabot PR may have replaced it. One opened after the landing has a signal and needs no update.
   - Open a standalone Chore for it, put `Closes #N` on top of its body, the rest unchanged (`W gh pr edit`). First, because after the update the lane `dependency` would no longer make that issue itself: it wants every commit to be Dependabot's.
   - Then the update. Gate recomputes it and leaves its commit out (#570). From then on Dependabot does not rebuild that branch by itself; a conflict would need the owner's `@dependabot recreate`. In a conflict GitHub starts no workflow at all: no signal, no `ci`, no Gate. Read `mergeable` first.
   - All five updates minor or patch. **Who reviews:** the session that reviews #613, never the one that updated it. **When it merges:** in visit 2, after 2.5, by the lane `dependency`. Nothing waits for a comment of the owner.
3. **Four right verdicts in `shadow`, posted with the App's key here (D-172).** Without all four no visit 1. Read each back: check `Gate (shadow)`, App ID 5796650, title and text (`W gh api repos/wimdotgg/groundwork/commits/SHA/check-runs`). Its conclusion is always `neutral`; the title says `passed` or `refused`.

   | Base | Verdict | PR | If it does not exist |
   |---|---|---|---|
   | `main` | refused, only for the owner's approval | #613, ready and reviewed. It has to be open and ready before the clean sweep | Wait for it: without #613 there is no switch |
   | `main` | passed | #599, the edit guard tests: ready, reviewed by another session; no protected path, so no owner is needed. It wants a size label first (an agent may set it) and stays open and unmerged for visit 2. | A standalone Chore of size S with one unprotected docs file, reviewed. Not ready in a day: take this way |
   | `epic/*` | refused, for missing evidence | The PR of #389 itself, as the draft that `claim` opens: its Evidence is still empty | Save its first verdict before you fill the body. Too late: a throwaway edit of the Evidence section, read, put back |
   | `epic/*` | passed | The same PR, with `389.patch`, the evidence so far and green checks | Repair what the verdict names |

   A verdict is right when it says what `AGENTS.md` and the spec say about that PR, no more and no less. A wrong one, or none: no switch. The owner deletes `GATE_MODE` or leaves it, the fault goes through a task into `main`, and all four start again.
4. **The sweep in `shadow`, by hand:** `W gh workflow run gate-sweep.yml --ref main`, until it is clean. First live proof of the App's key here: red at the token step means a wrong key or a missing grant. Then the owner deletes `GATE_MODE`, and a new key follows C1 of `../../issue-401/sitting.md`. The job `choose` prints `GATE_SWEEP_LANES` in its step environment: empty.
5. **Visit 1** (asked by the coordinating session, D-155). After 1.1: a sweep by hand, then `Gate (epic)` passed on the PR of #389, and on that of #613 a `Gate` that lacks only the owner's approval. `apply-settings` wants one such pass among the 30 newest PRs (`gate-rules.mjs`); without it the run would keep the old checks and say so.
6. Before the link for 1.2: nothing armed, nothing queued (`W gh pr list --state open --json number,title,autoMergeRequest,mergeStateStatus`; disarm with `W gh pr merge N --disable-auto`). Save both rulesets. Tell every session: no merge, no arming until "the new rules are right".
   **Then arm the PR of #650, and only it (D-183, D-195).** The standalone Bug of `p409-1`, size S, one unprotected test file: ready, reviewed, open since before the sweep in `shadow` that counts. #599 stays unarmed for visit 2. The drill did not show whether GitHub starts a PR that was armed while a rule blocked, when the rule itself goes. The PR has to be blocked by an old check alone:
   - Its newest `Gate` has passed (after 1.1 and the sweep), it is up to date, no thread is open.
   - `W gh run rerun RUN` for its newest run of `pr-metadata`, then at once `W gh run cancel RUN`. `PR metadata` or `pr-size` then reads cancelled. Gate does not use either: it judges both itself, and `checks.required` does not name them.
   - **Read `mergeStateStatus` first: `BLOCKED`.** Anything else: do not arm, because the queue would merge it at once. Then `W gh pr merge PR --auto --squash` and read `autoMergeRequest`.
   - The cancelled rerun was tried once on PR #651, unarmed, on 2026-12-29: `BLOCKED` within seconds, `Gate (shadow)` still passed, and `CLEAN` again after a full rerun. Rerun the newest run and cancel at once: its jobs take 7 to 11 seconds. If it does not give `BLOCKED`, do not arm: tell the coordinating session, because D-183 wants this proof. The switch itself does not depend on it.
7. `check`: read the group "admin-run summary" in its log, `W gh run view RUN --log`. Send the owner every row that differs. Expected: `required_status_checks` of `main` and `epic-branches`, `merge_queue` of `main` (`extra`), the policy `protected-labels-events`. A `gh` error 403 on PRs or check runs, or a row `unreadable`: no switch. Notice "keep the old checks": Gate has not passed a PR yet, back to 5.
   The rows also show the four settings that the owner read in the landing visit (D-183) (Dependabot alerts, security updates, secret scanning with push protection, workflows that may approve). The admin App reads and sets all of them.
8. `apply-settings` with `--ref LANDING_SHA`. It runs the scripts of `main` with the files at that commit. Another merge since that changes `.github/groundwork/`: ask before you use the older SHA.
9. Read the armed PR of #650 for ten minutes without touching it: no push, no rerun. Does GitHub start the armed merge? Record either answer with times, and leave it armed. If GitHub merged it, bring #613 up to date before 1.4 (a clean update keeps its review).
   Read back, and "the new rules are right". A full sweep; then close "Settings drift" with the link of the green `check`, when only `unreadable` rows are left. A row `differ`, `missing` or `extra`: leave it open and look.
10. Merge the PR of #389 without `release`: `W gh pr merge PR --squash --match-head-commit SHA`. **Not the chained command of `AGENTS.md`: it would close the task before the lanes.**
11. #613: 1.4 of the page, its merge, its sync (`../613/claim-notes.md`). **A wrong verdict on #613 after the switch** (refused although all is right, or passed before the approval): the way back of the runbook, at once. No exception line, no bypass, no disabled ruleset.
12. **Visit 2.** Before it starts: the change of #638 is built, tested and reviewed on `main` with the patch of #599, by its own session (`../../issue-638/claim-notes.md`), and that of #639 on top of it by the same session (`../../issue-639/claim-notes.md`); ask for both when visit 1 is done. Before 2.2: `W gh pr update-branch` for #599 and wait until its new `Gate` has passed; then the lane `merge` has a real PR. The armed PR of #650 is merged by then: by GitHub itself, or right after visit 1 by its own session, brought up to date and with a new `Gate` (D-194, D-195). Record which. One lane after the other (D-168). After each change read the run that a finished `gate` started, or start one. Clean means: green, `choose` names the lane, `act` did nothing else. #333 waits for 2.5; then the lane updates it, Gate judges the new head with both reviews kept, and the next run merges it. Allow about 10 minutes: 6 min 38 s in the drill (PR 197). `sync` has no landing to work on here, so its clean run says so.
    **2.6, the approval of #638 (D-187):** when #599 has merged in 2.2, that session claims #638 and opens its PR. Before the owner is asked: green, reviewed by another session, and up to date with `main`, so also after the merge of #333 in 2.5. Then the lane `merge` takes it. This task does not wait for it; #427 does.
    **2.7, the approval of #639 (D-190):** the same way, as soon as #638 has merged: claim, PR, checks, review, up to date with `main`, then the link for the owner. Tell them after 2.6 how long it will take, about an hour by estimate, or that it comes on another day.
13. Record steps 4 and 5 of the runbook as a comment on #389, the text `Log entry` in the body of its merged PR. Then `release 389 --merged`.

## Leaving something out
- A lane without a passed drill in #408 stays off with that reason; send the owner the shorter value.
- **The armed PR (D-151):** row 4.4 of #408 did not show the fault, so step 6 arms the PR of #650, always (D-183, D-195), and leaves it armed as long as it is open. The proof is the reading in step 9. If GitHub has not merged it during step 9, its own session brings it up to date, waits for a new `Gate` and merges it right after visit 1, before #333 (D-194, D-195); record which way it went. The lane's way with an armed PR then rests on tests (`lanes.test.mjs`): say so in the record. Way back: disarm it; after a merge, a revert PR.
- **A PR in conflict (D-183):** GitHub starts no workflow for it, so none of its own runs starts a sweep. Start a full sweep by hand; the comment of the lane comes with it: `W gh workflow run gate-sweep.yml --ref main`.
- **All lanes off:** the owner deletes the environment variable `GATE_SWEEP_LANES`. The drill showed it: "turns on no lane", nothing written.
- **An agent does the clicks (D-155):** GitHub's confirmation of identity is the owner's and counts only in T3 Code's own browser.
- #333 cannot be saved: record why; #613 has proven `main` already.

## After the switch
- PRs read `UNSTABLE` while an old check beside Gate is red: on `epic/*` until #397, on `main` until #440. The lane `merge` takes them (D-157), the lane `release` does not (D-158).
- Every PR has to be up to date with `main` before it merges.
- A PR that stays blocked although its newest Gate passed: with the App as the author that should not happen (#401, 8.17 and 8.18). Take the way back.
- An auto-merge armed while a rule blocked: `W gh pr merge N --disable-auto`, then arm it again.

## Proofs
AC1 PR list and sync · AC2 shadow run · AC3 both check runs with App 5796650, 8.17 and 8.18 · AC4 rulesets before and after, both runs, the merge on `Gate (epic)` · AC5 #613, then #333 · AC6 one run per lane · AC7 runs of the three old jobs, the way back per step · AC8 the closing `check`

## Gaps, only the live steps show them
- The App's key in `groundwork`; `gate-sweep-pr.yml` gets it from the environment in the called job.
- Whether CodeQL reports on #333. In the drill it did on a Dependabot PR that the App had updated (PR 197). Without a result `main` refuses the PR.
- Whether GitHub keeps an armed merge when the queue goes, and whether it starts it.
- Whether #599 merges by the lane `merge` in visit 2. It is the natural candidate, not a condition.
- That the admin App's token can read PRs and check runs. It asks for neither grant, and that works only because the repository is public.
- That GitHub takes the queue out with the PUT (`../order.md`).
- The way back through `apply-settings`: tested in code, not run live.
- The run links and the words on the approval page.
