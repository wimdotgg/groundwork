# Issue texts for rec-1: the late sweep (D-167) and the workflow skip (D-161)

> On GitHub since 2026-12-28: the texts below stand in the live issues, which win. The notes for #408 of all sources were joined into one text there.

Every "Old" was compared with the live issue on 2026-12-28 by a script: each occurs exactly once. Replace the whole quoted text, nothing around it. Keep the old wording in the amendment note, as before.

## #404

**1. AC1.** Old:
```text
When the read-back shows another base than `main`, because the PR was retargeted in the moment between the last read and the merge, the run stops red and names the PR and both bases.
```
New:
```text
When the PR was retargeted in the moment between the last read and the merge, the read-back shows that its commit is not on `main`, and the run stops red and names the PR. Naming both bases is `#601`.
```

**2. AC9.** Old:
```text
- [ ] AC9 Until `#401` has shown that the keeper may write workflow files, the sweep skips a PR when its own changes touch `.github/workflows/`, and says so. A file list that is cut or cannot be read counts as touching them.
```
New:
```text
- [ ] AC9 A PR whose changes touch `.github/workflows/` is merged like any other: `#401` has shown that the keeper needs no Workflows permission for it (steps 8.8 to 8.10). The skip that `#594` built leaves the code with its tests.
```

**3. Verification, AC1.** Old:
```text
a read-back with and without `Co-authored-by` lines, and one with another base.
```
New:
```text
a read-back with and without `Co-authored-by` lines, and one whose commit is not on `main`.
```

**4. Verification, AC9.** Old:
```text
AC9: `node --test scripts/gate/lanes.test.mjs` with a workflow change in the PR, a renamed file, a cut list and a failed read.
```
New:
```text
AC9: `node --test scripts/gate/lanes.test.mjs` with a workflow change in the PR: it is merged.
```

**5. Note to add at the end:**
```text
**Amended 2026-12-28, the late sweep and the workflow skip** (coordinating session, under the owner's delegation, D-161 and D-167)
- Answer to the question before the claim: every finished run of `gate` starts a light sweep. It is built in `#598`, where a merge first leaves PRs behind that need an update; nothing is live before `#389`, so the order costs nothing. A session can start a sweep by hand: `node scripts/agent/token.mjs exec -- gh workflow run gate-sweep.yml --ref main`. The agent App has Actions write for it.
- The skip of AC9 goes. `#594` had merged it, so its removal costs about 21 lines here instead of freeing any. To stay at 400, two pieces moved: naming both bases when a PR was retargeted (AC1) to `#601`, and the test that a refused merge stops at the judged head whatever its PR has become to `#598`, which rewrites it. Until then such a merge still stops red.
- Old texts of AC1 and AC9: in the notes above and in `drafts/shared/late-sweep-issue-texts.md` on the branch `drafts/334`.
- Size: 400 changed lines in 6 files, none is free.
```

## #598

**1. Scope, In, a new line after** `- One PR at a time, because every merge puts the other PRs behind.`:
```text
- The start of the sweep by an event: every finished run of `gate` starts a light one, so that no approved PR waits for the schedule.
```

**2. Touches, a new line after** ``- `scripts/gate/lanes.test.mjs` ``:
```text
- `scripts/gate/sweep.test.mjs`
```

**3. AC9.** Old:
```text
- [ ] AC9 Until `#401` has shown that the keeper may write workflow files, a PR is skipped when its own changes, or the changes the update would bring from `main`, touch `.github/workflows/`, and the run says so. A file list that is cut or cannot be read counts as touching them.
```
New:
```text
- [ ] AC9 A PR is updated like any other when its own changes, or those that `main` brings, touch `.github/workflows/`: `#401` has shown that the keeper needs no Workflows permission for it (steps 8.8 to 8.10).
```

**4. New criteria after AC12:**
```text
- [ ] AC13 Every finished run of `gate` starts `gate-sweep` by `workflow_run`, whatever its result; that covers an approval, finished checks and a push to `main`. Such a run judges no head again and posts no Gate result: it only chooses, which includes a fresh judgement of the PR it takes, and acts. It does not ask how that run ended, only how each PR stands now: a PR whose `Gate` is missing, waiting or refused gets no write and a line that says so. With no PR ready the run ends green without a write; another PR that is ready is taken as in any sweep. The schedule and a start by hand stay the full sweep.
- [ ] AC14 A light sweep never pushes out a waiting full one: both have a workflow group of their own, and neither is cancelled while it runs. `act` has one group for both, so two never write side by side. Each workflow group runs one sweep at a time, so at most one `act` waits and none is pushed out. A waiting `act` whose PR has changed meanwhile skips it, and the write that changed it starts the next sweep. Right before an update `act` also looks again for a keeper update that is still open (AC2), because a sweep of the other group may have made one since the choice.
- [ ] AC15 The run uses nothing of the run that started it: no checkout of its head, and no title, branch name or other value of it, in a shell line or elsewhere. Code and workflow come from the default branch. The sweep starts no sweep itself, because it is not named `gate`; only its merge or update does, and each of those uses up a PR or needs one that is behind.
```

**5. Verification, AC9.** Old:
```text
AC9: `node --test scripts/gate/lanes.test.mjs` with a workflow change in the PR, one on `main`, a cut list and a failed read.
```
New:
```text
AC9: `node --test scripts/gate/lanes.test.mjs` with a workflow change in the PR: it is updated.
```

**6. Verification, AC11.** Old:
```text
AC11: `node --test scripts/gate/lanes.test.mjs`. AC12: `node --test scripts/human/inbox.test.mjs`.
```
New:
```text
AC11: `node --test scripts/gate/lanes.test.mjs`. AC12: `node --test scripts/human/inbox.test.mjs`.
AC13 to AC15: `node --test scripts/gate/sweep.test.mjs scripts/groundwork/check.test.mjs scripts/gate/lanes.test.mjs`: the events, the two workflow groups and the group of `act`, no value of the starting run in the file, every checkout on the default branch, a missing, refused and waiting Gate without a write, and two sweeps that chose different PRs before either wrote: one update. The live start is proven in `#408`.
```

**7. Size.** Old:
```text
- Size: 392 changed lines in 7 files.
```
New:
```text
- Size: 399 changed lines in 9 files.
```

**8. Note to add at the end:**
```text
**Amended 2026-12-28, the late sweep and the workflow skip** (coordinating session, under the owner's delegation, D-161 and D-167)
- New: AC13 to AC15, one Touch (`scripts/gate/sweep.test.mjs`), and a test from `#404`. AC9 no longer skips. Old texts: `drafts/shared/late-sweep-issue-texts.md` on the branch `drafts/334`.
- Why light: a full sweep of the drill's 5 open PRs took 139 requests, a light one 12, plus about 30 for each PR it judges. The workflow token has 1,000 an hour per repository, and one hour of the drill had 53 runs of `gate`.
- Not started by any event: the last review thread is resolved, or a required check outside `ci` finishes last. The session then starts the sweep by hand: `node scripts/agent/token.mjs exec -- gh workflow run gate-sweep.yml --ref main`. Without a session the schedule finds it.
- For the PR, `Spec text for #408`: `drafts/issue-598/spec-text.md` on the branch `drafts/334`.
```

## #601

**1. AC7.** Old:
```text
 While `#401` has not shown that the keeper may write workflow files, a sync that would bring changes of `.github/workflows/` is skipped and named.
```
New: nothing, the sentence goes.

**2. Verification, AC7.** Old:
```text
AC7: `node --test scripts/gate/sync-lane.test.mjs` with every read answering false, missing or failing, and with a `main` that changes a workflow.
```
New:
```text
AC7: `node --test scripts/gate/sync-lane.test.mjs` with every read answering false, missing or failing.
```

**3. New criterion after the last one**:
```text
- [ ] AC10 When the keeper's merge is read back with another base than `main`, because the PR was retargeted in the moment before it, the stop names the PR and both bases. Moved here from `#404` (AC1) on 2026-12-28 for room; until then such a merge already stops red, because its commit is not on `main`.
```
Verification, a new line:
```text
AC10: `node --test scripts/gate/lanes.test.mjs` with a merge that is read back with another base.
```

**4. Size.** Old: `- Size: 392 changed lines in 8 files.` New: `- Size: 388 changed lines in 8 files.`

## #590

**1. AC6.** Old:
```text
 While `#401` has not shown that the keeper may write workflow files, a sync that brings changes of `.github/workflows/` is skipped and named.
```
New: nothing, the sentence goes.

**2. Verification, AC6.** Old:
```text
with every read before a write and every read-back answering false, missing or failing, and with a `main` that changes a workflow; assert
```
New:
```text
with every read before a write and every read-back answering false, missing or failing; assert
```

**3. Size.** Old: `- Size: 382 changed lines in 5 files.` New: `- Size: 395 changed lines in 5 files.`

## #408, note to add at the end
```text
**Added 2026-12-28, the start of the sweep by an event** (coordinating session, under the owner's delegation, D-167)
- **To prove in the drill:** with nobody dispatching a sweep, an approval alone leads to the merge of a current PR, and the push of that merge leads to the update of the next approved PR that is behind and then to its merge. Record for each step the run of `gate`, the run of `gate-sweep` with event `workflow_run`, and the times; the light run must post no Gate result and start no job of `sweep`. Then, while a full sweep started by hand is running, let one `gate` finish: both runs end, none is cancelled, and no two `act` jobs overlap.
- **`sweep-down`** (added above on the same day): a run with event `workflow_run` does not count. It judges no head again, so it does not show that the full sweep works. Only `schedule` and `workflow_dispatch` count.
- More starts per hour in the cron line matter less now: the schedule is the net for what no event starts.
```

## #389, note to add at the end
```text
**Added 2026-12-28, which sweeps are still started by hand** (coordinating session, under the owner's delegation, D-167)
- Still by hand: the first sweep in `shadow` and the first one after `active`. Only a sweep by schedule or by hand judges every open PR; a sweep that a finished `gate` starts posts no result.
- For each lane: the owner names it, then any finished run of `gate` starts it, and that run is its clean run when it is green and names the lane. When no `gate` runs, a session starts one by hand: `node scripts/agent/token.mjs exec -- gh workflow run gate-sweep.yml --ref main`.
- From the first lane on, an approval alone can lead to a merge within minutes. Tell the owner before the lane `merge` goes on.
```
