# Resume epic #334

**The owner lifted the pause on 2026-12-26 at about 10:50Z ("The pause is lifted."). Work runs again**, in fast mode, with at most 4 claimed tasks. One coordinating session grants the claims; read the live claims from GitHub.

The rest of this file is the state of 2026-12-26, about 10:00Z, saved during the pause.

Read this file, then one handover file per line of work. A thread reads its handover, then its issue, then the draft folders named there. Nothing else is needed to start. Where texts differ: live GitHub and the code first, then the issue, then these files.

- `epic/334` is ff438840, `main` is ea455381. 92 of 138 planned tasks are done; count again on GitHub.
- Nothing is claimed. The only open PR is Dependabot's #333. Nobody touches it before #570 is on `main` with #426 (D-98).
- Gate, the new single merge check, is merged in parts and switched off. The old three checks decide.
- Stages 4A (#390), 4B, 5, 6A to 6D are open.

Get the files: `git fetch origin drafts/334 && mkdir -p .artifacts && git archive FETCH_HEAD drafts | tar -x -C .artifacts`

## Lines of work

| Line | Tasks | State | Read | Waits for |
|---|---|---|---|---|
| s4a-5 | #388, later #572 | #388 written and reviewed, applies on the live epic; #572 no code | `handover/s4a-5.md` | nothing |
| s4b-6 | #392, #393, #559, #395, #564, #578 | all written; #392 needs one small outside reading, #559 a rebuild | `handover/s4b-6.md` | #388; from #393 on also #572 |
| s4a-c | #570, #571, #575, #390 | #570 reviewed, #571 not reviewed, #575 no code, #390 evidence collected | `handover/s4a-c.md` | #388 |
| s6a-5 | #552, #576, #415 | #552 reviewed, conflicts with #581; #576 and #415 failed review round 2, not repaired | `handover/s6a-5.md` | nothing for #552; decisions 5 to 7 for the others |
| s4b-11 | #399 | written and reviewed | `handover/s4b-11.md` | #396, #415, decision 8 |
| s5-3 | #404 | contract only | `handover/s5-3.md` | decisions 1 to 4, #401, #575 |

## Order

1. #388.
2. #392 (then the owner approves one drill PR), and #570, then #571, then #572.
3. #390 closes stage 4A, then #391 (gate of stage 4B).
4. #393, #559, #395; #575 after #393.
5. #396, the rehearsal in the practice repository, then #401.
6. #399, #564, #578 (order: decision 8), then #400.

Beside these from the first minute: #552, #576, #415. #404 is prepared after decisions 1 to 4.
`next` does not offer every task: some sit under closed stages (#336, #337, #338). Name the number in the order.

Start at once, side by side: s4a-5 with #388, s6a-5 with #552, s4b-6 with the outside reading of #392, s4a-c with the outside review of #571.

## Open decisions

The recommendations are the author's; the coordinating session leaned to yes on 1 to 7. **None is decided.** They fall under the owner's delegation, so the coordinating session decides and records them.

1. **#404 is too large** (about 600 lines, limit 400), and every stage is full. Recommended: free a place by taking a not planned task out of its stage; make "sync lane and decision 2" its own task of about 200 lines.
2. **A sync costs the owner a second approval.** After `sync/E` is merged into `epic/E`, Gate refuses the approval that GitHub keeps. Recommended: repair `scripts/gate/clean-update.mjs` before #426: accept a second parent that is itself a recomputed clean merge of `main`. Shown by `issue-404/probe-clean-update.mjs`.
3. **Children into `epic/E`** in the sweep. Recommended: leave them out; their merge needs `release --merged`, which the keeper cannot do.
4. **Four more checks for #401** (A8). Recommended: add them. Does the keeper need Workflows write to update or merge a PR with workflow changes? Does an empty squash message stay empty through the API? Does `require_extra_approval_for_unattributed_changes` react to a keeper update? Does the approval survive a keeper update?
5. **#576, R1:** a leftover worktree on another branch is deleted with its work. Recommended: refuse it.
6. **#415, R2:** labels are added to an install PR that has changed. Recommended: never write to an open PR, print the label command. Changes AC3.
7. **#415, R3:** a branch `issue/N` created by somebody seconds before our push moves forward. Recommended: accept as a known limit; no work is lost.
8. **#399 against #564 and #578**, found while saving. GitHub lets #564 and #578 wait for #399, but the draft of #399 was built on both and does not apply without #578. Recommended: turn the links around (#395, #564, #578, then #399). The alternative is to rebuild the draft of #399. Not discussed with anybody yet.

## What only the owner can do

| When | Step | List |
|---|---|---|
| after #392 | approve one PR in the practice repository | `shared/owner-steps/392-drill-approval.md` |
| #396 | rehearse the switch, 5 steps | `shared/owner-steps/396-rehearsal.md` |
| #426 | approve the landing of `epic/334` on `main` | the PR |
| #389 | switch Gate on, 10 steps | `shared/owner-steps/389-switch-on.md` |

Later owner steps (S3 sitting of #401 and #420, the conversion in stage 6C) stand in the issues; the older list `shared/owner-steps.md` helps to find them, but parts of it are out of date.

## What is proven, and what is not

- Every patch was applied on 2026-12-26 on its stated base and on the live ff438840. Each README says what applies and where a conflict is.
- **No test has run on ff438840 with any draft.** Suite numbers in the READMEs are from older bases.
- Every draft therefore needs, after its claim: a rebuild on the live epic, the full suite, and an outside reading of what changed.

Conflicts known on the live epic:

| Draft | Conflict |
|---|---|
| #388, #392, #395, #564 | none in the documented order |
| #570, #578 | plain apply fails in one document; `--3way` solves it alone |
| #571 | one paragraph of `docs/spec.md` |
| #393 | one fixture; take the draft's version |
| #559 | `inbox.mjs` and its test, because of #573 |
| #552 | `gw.mjs` and its test, because of #581; #415 inherits it |
| #576 | none after #552 |
| #399 | none after #578; does not apply without it |

## Also worth knowing

- `shared/how-to-work.md`: how threads work, report, review and merge.
- `shared/decisions-for-the-owner-2.md`: D-43 to D-101 in plain words, for the summary at the end. New ones continue at D-102.
- `shared/open-points.md`: small gaps without a task, and texts that are still owed.
- `README.md`: which folders are live and which are history.
