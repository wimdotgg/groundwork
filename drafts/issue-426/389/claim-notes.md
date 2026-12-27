# #389: at the claim

The runbook is `docs/overhaul/cutover-gate.md` of #396 (its draft: `drafts/issue-396/cutover-gate.md`). The order stands in `live-steps-389.md` of #408. The owner's page: `shared/owner-steps/389-switch-on.md`. The lanes here are `merge`, `update`, `sync`, `dependency`; `release` is named as off, because it joins in #427 (correction of 2026-12-26 in the issue). It replaces the older page of the same name (as of f503b1c), whose part on the landing is now `shared/owner-steps/426-landing.md`.

## Live today (2026-12-26, read back)
- `main` (27449099): three old checks from App 15368, not strict, merge queue, CodeQL, code-owner review, squash only.
- `epic-branches` (30325801): the same three checks, strict, squash and merge.
- `require_extra_approval_for_unattributed_changes` is `true` on both: that half of AC8 already holds. Read it again after the apply.
- Compared with the files of today, the only difference the agent App can see is the required checks of these two (`../evidence/settings-compare-new-scripts.txt`). **The apply writes every declared setting, also those the App cannot see:** secret scanning and push protection, Actions permissions, the event policy for `protected-labels`, variables, environments. So run `W node scripts/admin/request.mjs check --repo groundwork` first. It uses the admin App, so **the owner approves this run too**, step 3.0 of `shared/owner-steps/389-switch-on.md`. Read its log, tell the owner every row that will change, and read the `check` at the end of the apply. The draft of `cutover-gate.md` does not name this first approval; `live-steps-389.md` does since this save. #598 adds more: no queue, strict updates.
- `allow_merge_commit` is already `true`. Environments: `admin` and `release`; no `main` yet.
- Bypass lists are not readable for the agent. The owner's page expects what the five files declare.
- PR #333: one Dependabot commit, no review, `PR metadata` red, `CodeQL` "skipping".

## Visit 1 comes before the claim
The owner reads `GATE_SWEEP_LANES` as absent, approves #613 and sets `shadow` in one visit. Then: #613 merges, the sync merges, #389 is claimed, and only then the sweep that counts for AC2. The hourly sweep may post `Gate (shadow)` before that; it blocks nothing. If a push to #613 voids the approval, the owner approves it again.

## The issue "Settings drift" (#425)
- `shadow`: the first sweep of visit 1 runs the job `drift` for the first time with the real key. Red at the token step: the App lacks one of the three read permissions; switch the state (`issue-425/claim-notes.md`, "A18").
- Send the link of 3.4 only when (a) the check at the end of the 3.1 run shows no difference in any row that the issue calls `unreadable`, and (b) the issue lists no `differ`, `missing` or `extra`. If (a) cannot be read from the log, the owner compares those rows on the linked pages.
- `main` and `epic-branches` are listed as drift from visit 1 (in the summary) until 3.1. With #598 merged that includes the merge queue and strict updates.

## Read again
- The merged `cutover-gate.md`: its FILL marks and "Differences the drill found".
- Results of A8 and A10 (#401), and the lanes that passed their drill (#408). A lane without a drill stays off; shorten the table in `shared/owner-steps/389-switch-on.md`.
- `main.json` after #598: no queue and strict. Then an armed PR waits for an update instead of a queue. If A8 failed: the queue stays and no lane that writes is switched on.
- #613 merged and synced. Every open PR updated once: `W gh pr update-branch N`; #333 by the owner's comment.
- `apply-settings` runs the scripts of `main` with the files at `LANDING_SHA`. #613 changes neither. Another merge that changes `.github/groundwork/`: ask before using the older SHA.
- `apply-settings` requires Gate only when one of the 30 last updated PRs has a passed `Gate` in mode `active` (`gate-rules.mjs`). The PR of #389 gives that.
- **Condition for the switch (D-156):** steps 8.17 and 8.18 of #401 have every result as planned. `BLOCKED` is planned only for the title that Gate refuses. Any other result, an unclear one or no record: no switch. The merge queue with results of the App is shown by neither step.
- **The first `check` run (3.0) is also a proof:** `gate-rules.mjs` reads PRs and check runs with the token of the admin App, which asks for neither permission. That works only because the repository is public. A 403 stops the switch.
- **After the switch** PRs read `UNSTABLE` while the old checks still run (until #397). The lane `merge` takes them (D-157).

## From the drill of #396 (2026-12-27)
- **An import never replaces a ruleset of the same name:** GitHub refuses it (D-153). Where a way back asks for an import: rename the live one, import, read back, delete the renamed one. The owner's page asks for no import.
- **An auto-merge armed while a rule blocked the PR does not start when the rule goes.** After the switch: `W gh pr merge N --disable-auto`, then arm it again.
- **A PR that stays blocked although its newest Gate passed:** a new commit frees it. The cause belongs to the stand-in of the drill, which posts with the workflow token; that an unfinished check blocks is unproven (D-156, `../../shared/blocked-prs.md`).
- The rehearsal of the owner's steps was done by an agent, in the drill, on the owner's one-off order (D-152). Here the coordinating session asks the owner before each visit who does the steps, and only a yes for the named steps counts (D-155).

## Proofs
AC1 PR list and sync · AC2 shadow run link · AC3 both check runs with App 5796650 · AC4 both rulesets before and after, field by field · AC5 commits, trailers, reviews of #333 · AC6 one run per lane · AC7 runs of the three old jobs on an open PR, and the way back per point · AC8 the owner's words and the read-back

## Gaps
- **[GAP]** Whether CodeQL reports on #333 after the rebase. `main` requires a result, so without one #333 cannot merge and the standalone Chore proves `main`.
- **[GAP]** The queue or strict updates: depends on A8.
- **[GAP]** Lanes that passed their drill (#408).
- **[GAP]** The keeper key, the hourly start and `apply-settings` with Gate rules have never run on groundwork.
- **[GAP]** Whether the rows of the `check` run stand in its log. The agent cannot read a job summary through the API; if the log lacks them, the owner reads the table aloud.
- **[GAP]** `gate-sweep.yml` calls `gate-sweep-pr.yml`, and the key comes from environment `main` in the called job. By GitHub's documentation ("Reuse workflows", using environment secrets) that job receives it. No run with the real key has shown it; the first shadow sweep does. A red App token step there: delete `GATE_MODE`, repair through a task.
- **[GAP]** The run link, and the exact words on the approval page.
