> By `p425-1`, 2026-12-29, for #389; attacked once by Kimi. Decided as D-196: a known limit, no code before the switch. **One thing in it is wrong:** where it says that closing a PR stops it at once. Turned to draft, a merge is refused at once; 13 seconds after closing, a merge still went through (drill PR 215, 2026-12-29). `replay.mjs` stayed in its worktree.

# Can a pass of Gate stand beside a newer, unfinished run, and can something merge on it? (main 9fde843e)

**Short:** yes, and GitHub would merge on it. After an event of the PR about a minute or two; after a change that starts no Gate run (issue, Epic, a check outside `ci`) until the next full sweep. No order was found that lets in code that never had a complete green ci on that commit. What can be stale is everything around the code: title, body, issue, review, exception. Judgement: a known limit to write down, no fault, nothing to repair before the switch.

## 1. Code
- `read-pr.mjs` readRuns reads all pull_request runs of the head, then their jobs. unlistedJobs lets the newest run answer for a job it does not list yet. `checks.mjs` newestOfEachWorkflow takes the highest run_number per workflow; a run that is not completed is `check-pending`, also beside an older success.
- `judge.mjs` resultOf: only pending refusals give `pending`. In `active`, post.mjs posts that as an unfinished `Gate`, which blocks; in `shadow` everything is neutral.
- `post.mjs` lookAgain reads the PR again (open, head, base, draft, title and body). It does not read checks or reviews again. The job `post` has no `actions: read`.
- One concurrency group per head covers judge and post, in gate.yml and in the full sweep alike. So an older verdict is not posted over a newer one.
- Tests: "#572 AC1" in checks.test.mjs and read-pr.test.mjs, "waiting project checks give pending only when nothing else is refused" in judge.test.mjs, 'running ci' in sweep.test.mjs. None for a run that GitHub's list leaves out, none for checks that change between judge and post.
- Spec 7.2 has the rule (highest run_number, "also for a job it does not list yet") and says that a result that no longer holds is replaced by the next full sweep. The runbook has a PR judged while ci ran (AC15: waiting). Neither names this window.

## 2. Run 52569246388
- The log shows only "Gate: pass", no list of runs.
- ready 16:58:15Z; ci 1517 created 16:58:18Z; judge step 16:58:21.2Z to 16:58:29.5Z; pass posted 16:58:45Z; `scripts` of 1517 ended 16:58:54Z; next verdict 16:59:44Z.
- Replay (replay.mjs) of readPullEvidence and evaluateChecks on the live data of this head: 1517 absent: pass. 1517 queued without jobs, running with all jobs queued, or running with only `scripts` open: refused as pending. So Gate did not see it: GitHub's list was at least 3 s behind. Inferred from the replay, not logged.

## 3. After the switch (`Gate` alone required, strict up to date, no merge queue)
The window is wider than the lag: an old pass stands from any event until the next judge has posted. Here 89 s (16:58:15Z to 16:59:44Z), about 50 to 85 s after edits. The lag only matters for a judge that was already waiting from an earlier event. The event that starts ci also starts gate-signal, and the judge after it reads much later and sees the run.

| Case | Old pass counts? | What can go wrong |
|---|---|---|
| Ready, reopen: ci runs again on the same head | yes, until the next verdict | A merge does not wait for the second ci round. The commit had a complete green round against the same base. Marking ready and arming at once merges immediately |
| Rerun of a ci job on the same head | yes, until ci completes | The same. If it ends red, the ci completion starts a judge that refuses |
| PR label | yes, about a minute | Owner labels do not count on a PR. `dependencies` and `automated` do (`pr-metadata.mjs:535,551`): taken off, a bot PR would merge once more without an issue |
| Title or body edit | yes, about a minute | A merge with a title or body Gate would refuse: wrong squash title, missing issue link. Only an account with write access can do it |
| New agent review | yes | Gate does not read findings; open threads block at GitHub, live |
| Owner withdraws an approval | yes, about a minute | Protected paths: GitHub's code-owner rule blocks live. Size and integrity exceptions: only Gate knows them, so a merge in that minute is possible |
| Issue closed, edited or marked needs-format; Epic closed; `accepted` taken off a listed Epic (`metadata.mjs:264`) | yes, until the next full sweep | The longest window: no event of an issue starts Gate, and the schedule may come hours late |
| A required check outside `ci` runs again (gate.yml listens to `gate-signal` and `ci` only) | yes, until the next full sweep | Not here: all 8 of `checks.required` are in `ci`. A project with a check elsewhere can merge beside its red or running rerun |
| PR closed, a new one opened from the same head to `main` | yes, about a minute | The code was judged. The new PR's own review, body and exceptions were not |
| New commit | no | A check belongs to a commit. A list that lags gives `check-missing`, a refusal |
| `main` moves | no | GitHub's strict rule is live |
| Base changed | `Gate` and `Gate (epic)` differ by name; runs from before the change do not count | Back to `main` on the same head an old `Gate` pass stands for about a minute |

Who could use it: GitHub on an armed PR and a session with `gh pr merge` both look only at the posted check. The lane `merge` does not rest on it: `choose` judges afresh, `act` reads every fact again, compares the digest and names the head, so a stale posted pass alone never moves it. Two gaps remain: the digest holds no facts of the issue or Epic, so one that closes between `choose` and `act` is not seen (spec 7.2 accepts this for an edited issue), and nothing is read between the last reading of `act` and the merge.

## 4. Judgement
Known limit. Before the switch: nothing in code. No case passes unchecked code, and the owner has ways that hold at once.
Write down in spec 7.2, about 10 lines, no code:
- A pass stands until the next judgement: about a minute after an event of the PR, until the next full sweep after a change of the issue, of its Epic or of a check outside `ci`. GitHub and a session merge on it; the lane `merge` judges again.
- To stop a PR at once, the owner turns it back to draft or closes it. Taking back an approval, an exception or `accepted` works only after the next judgement.
- A session merges or arms after ready or an edit only when `ci` on the head has completed and `Gate` was judged after that. "A result newer than ready" is not enough: the pass of 16:58:45Z was newer than ready.
- After changing an issue or Epic with a green PR, start a full sweep by hand.
Optional later, not needed for the switch: an `issues` trigger that has the PRs of that issue judged again. That would close the longest window; not designed or sized here.
Not recommended: reading the runs again in post.mjs. It needs `actions: read` in the job that holds the keeper key, in two protected workflows, about 25 lines and 40 of tests, and it only shortens the 16 s between judge and post; the old pass stood before that anyway.

## 5. Attacked once
Kimi k3.1-pro: "holds with corrections". B1 label row, B2 `accepted`, B3 the advice "newer than ready", B4 checks outside `ci`, B5 new PR on the same head, B6 the lane's digest: each checked in the code and taken over. Rated by Kimi as known limits or wording, none as a repair before the switch.
Still possible in theory (B3): the list leaves out the newer run in the last judgement too, after it ended red. Then a wrong pass stands until the next full sweep. That judge reads after the whole run has ended, where the lag seen was a few seconds after its creation.
Assumed, not tested: that GitHub merges on a check by commit alone, and how fast draft or close takes hold.
