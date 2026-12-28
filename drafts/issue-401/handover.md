> **#401 has merged on 2026-12-28 at 12:08Z as 2e2e7e17 (PR #616). This folder is history.** The records are `docs/overhaul/probes/stage-5.md` and `stage-6.md` on `epic/334`; the copies here are older. All three visits are done: never repeat one.

# Handover p401-1 (#401, with the probes of the former #420)

State 2026-12-28, 08:05Z. **#401 is claimed**: PR #616, branch `issue/401`. Visits 1 and 2 are done: never repeat them. **Next: visit 3 of the owner.** Until then nothing is left to do but to keep the claim.

**The claim.** The lease ends 4 hours after the last comment of the agent account on PR #616. The session `p401-1` renews it with a job of its own, which dies with that session. Never restart it clean. If it is gone, a session that the coordinating session names takes over with its own id: `claim 401`, then `resume 401`. It reads the `## State` of the PR, this file, and `stage-5.md` (10.7, 10.8, Cleanup).

## Where the drill stands
- `main` is 2b8ad46f. Rulesets: `main` 30653299, `epic-branches` 30653362, `release-tag-creation` 30653390, `release-tag-immutability` 30653400. Gate comes from the release App (App 5796650) alone.
- **`<R2>` is PR 146**, `chore(main): release 0.12.0`, head `9cc7d78a5ff2c3c941d7cbc1a9064a6ba30ed26f`. A merge before the approval was refused with 405 ([run](https://github.com/wimdotgg/groundwork-drill/actions/runs/52174613986)); Gate names only the owner's approvals.
- **Merge nothing into `main` before 146 is through.** Do not start `probe-release.yml` again.
- Done: A8 (8.1 to 8.18), A15, A18, 10.1 to 10.6. Rows in `stage-5.md` and `stage-6.md`, raw results in `evidence/`. One result is weaker than planned: in 10.5 GitHub refuses the forged tag but names no rule.

## Next, in this order
1. **Visit 3** (`sitting.md`). Only the coordinating session asks the owner (D-155). A yes names exactly: the new repository variable `GROUNDWORK_READY` = `true` in `groundwork-drill`, then the approval of PR 146 at the head above. Check the head first. `groundwork` has a variable of the same name and releases with it: change and delete nothing there.
2. **10.7:** when Gate is green, the merge by the App: `probe-keeper.yml` in the drill with `action=merge`, `pr=146` and `head_sha` = that head. Expected: 200.
3. **10.8:** the merge starts `release-please.yml` twice. Expected: release and tag `v0.12.0` by the App, no new release PR; read too that `deploy` is skipped.
4. **Cleanup** (`stage-5.md`): close PRs 136, 140 and 142, and issues 127, 133 and 134 as not planned; delete the branch `probe/401-pinned`. Epics 109 and 110 stay open, with everything the list there keeps for #408. On the owner's computer the folder `groundwork-visit` in Downloads goes.
5. **The last reading:** fill the rows 10.7, 10.8, clicks (an agent did visits 1 and 2: no click count) and cleanup. Kimi reads them with line 135 of `stage-5.md`, which was repaired in its own words: round 3, the last.
6. **The suite and the merge:** PR body, `epic/334` merged in, full suite, ready, then the chained merge command of `AGENTS.md`, then FINAL.

## What later tasks take from it
- #404, #598, #405: the App needs no Workflows permission to update or merge a PR that changes a workflow; the old approval and review stay valid after its update; the squash message stays empty.
- #406: an approved release PR that is behind reads `BEHIND`, and its approval stays.
- #425: GitHub leaves eight merge settings out for a token that only reads (`stage-6.md`).
- #389: a scheduled sweep does run, but 2 times in the first 14 planned hours (D-161). That one of them posts with the App's key is not shown.
- #426, #389: deleting the newest key of the App also breaks the secret in `groundwork`; the older key releases `groundwork`. Never delete either. The first shadow sweep of #389 is the first proof that the key there is right.
- #408: the release lane reads `GATE_MODE` and `GATE_SWEEP_LANES` as variables; this plan sets neither.

## Only in the worktree of the thread
The clone of the drill, the texts of the practice PRs, the review briefs, and the scripts that write the keeper's calls and the PR body. Nothing of it is needed to go on. Every file asked for passed the search for secrets, addresses and private names; none was left out.
