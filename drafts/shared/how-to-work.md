# How threads work on epic #334

Merged on 2026-12-26 from the coordinating session's working rules. `AGENTS.md` and the spec win over this file. The order a thread gets from the coordinating session (the overseer) wins over this file.

## The owner's words that bind every thread
- "Work fast. Use fast mode for your own orchestrate session and start every thread with "$orchestrate default fast", with "$loop delivery" per task. We have usage to spare, so run as many threads side by side as the work allows, and prepare the next tasks as drafts while the repository's 4 claims are taken. Continue the saved drafts instead of starting over. Tests, reviews and checks are never skipped for speed, and a reviewer is from another vendor than the writer."
- "Work without me as far as you can. All decisions are yours until the epic closes, within the limits the epic's Decisions name; record each one for the summary at the end. When something seems to need me, first try to prove it in a sandbox (the drill repository, a scratch clone, a fixture), or use the council skill to reach the decision." ("Yours" is the overseer: a thread sends it the question with a recommendation and goes on with what does not depend on it.)
- Their login, since 2026-12-27: "i want you to continue using my account, but just ask me everytime when you do if you have permission to use my account, or to walk me through on what to do" (D-155). It replaces "Never use my login"; "or work around a rule" stands.
  - **For a thread:** never use the owner's login by yourself, never assume a yes, and never ask for one. Tell the coordinating session which steps need it, exactly what and where. Only the coordinating session asks the owner, and only a yes that it passes on with the owner's words counts, for the steps it names. No answer is a no.
  - With such a yes: only in the browser the owner has signed in to. No `gh` or API under that login, no cookies, tokens or passwords, no bypass as administrator. Password prompts and the text of a key are the owner's; an agent handled a key twice, on 2026-12-29 and 2026-12-30, each time on the owner's exception for that one key (D-211), and both are used up. The record says plainly that an agent did it. When the last named step is done, the yes has ended.
  - A browser session that is still signed in is not a permission. All earlier permissions have ended: for #396 (D-152), for visit 1 of #401 with one approval more (D-154 and the first two yeses under D-155), for visit 2 of #401 (the third), for visit 3 of #401 (the fourth, used and ended on 2026-12-28) for visit 1 of #408 (the fifth, used and ended that day), and on 2026-12-29 for visits 2 and 3 of #408 and visits 1 and 2 of #419, the two Apps included, and the clean-up after its merge, for the landing #426 with `GATE_MODE` = `shadow`, for visit 1 of #389 with the approval of #613, and on 2026-12-30 for visit 2 of #389 with the approval of #333, for the approvals of #638, #639 and #658, for the release visit of #427, and for the approvals of #662, #665, #667 and #397 and of the release 0.12.1 , and for visits 1 and 2 of #428 and its last visit, with one new key, the deletion of the copy `wianvdm/gw-copy-428` and of that key, the approval of #672, that of the release 0.12.2, that of #678, and that of PR 217 in the drill repository (all used and ended). In visit 2 of #419 an agent handled the text of one key, by the owner's exception for that one key; the rule on key texts stands. **Four yeses of the owner were given in the evening of 2026-12-30, for clicks by `p426-1` only; each holds until its step is done, at the latest until 2026-12-31, 16:00Z (18:00 SAST), and on its conditions (D-219, D-221): PR #679 (#678), used at 19:08:16Z, merged and ended; PR 217 in `groundwork-drill`, used at 18:56:53Z, merged and ended; and still open PR #677 (#676), from 06:00Z on 2026-12-31; and the release 0.12.3 with exactly #677 and #679, after the "go" of the coordinating session.** All earlier ones are used and have ended. A thread acts on one only when the coordinating session tells it to.
  - After you save a setting in the browser, wait until the page has filled before you leave it, and read the value back. On 2026-12-30 a page was left too early and nothing was saved.
  - `AGENTS.md` forbids acting under the owner login and stays the rule for every session; projects get it unchanged. D-155 is the owner's own exception for this epic: it holds only for a step for which the owner said yes in the coordinating session, passed on with their words. No session stops over the difference.
- "If a text contradicts a newer decision, live GitHub or the code, trust those, correct the text and go on."
- **Ask as soon as a step is ready.** On 2026-12-29 the owner asked "why are you stalled?", because the question for visit 1 of #389 had been put off for a proof that this visit did not need. So a thread reports a step for the owner the moment it is ready, and the coordinating session asks then. Do not hold a step for a proof that the step itself does not need; name what is not proven in the question.
- For PRs into `epic/334` the owner chose: "Task PRs merge on green checks, without asking you", with "push allowed after every commit".

That covers claim, commits, pushes to `issue/N`, the PR and its comments, the merge into `epic/334` and closing the task. It does not cover `main`, labels reserved for the owner, settings or rulesets, other issues or PRs, or the owner's login. If GitHub refuses something, report it; do not work around it.

## Pause
**Work runs again since 2026-12-28, about 08:57Z, on the owner's word (D-162).** Their message: "This message lifts the stop on new work of 2026-12-27; where the epic, the drafts branch or the board still says that no new work may start, this message wins." State: `../HANDOFF.md`.

Work runs in fast mode with at most 4 claimed tasks. One coordinating session grants the claims; read the live claims from GitHub. A session that only reads this file has not been told to start: it waits for its order. A message that starts or restarts a thread is that order: begin at once, without ACK and GO (D-139). A task that only waits for the owner is never cancelled for its maximum time (D-140).

Only the coordinating session asks the owner about `winzelle-projects`. The owner has answered the four questions (D-209), and the rehearsal on the copy has passed (#428). #429 to #431 wait for `wianvdm/winzelle-projects#129`; nobody writes to that project before it is closed. Each visit is asked for by itself.

## Reading
Read your handover file, the live issue, the draft folder, then the spec clauses the issue names. Do not read #334's comments, stage issues, closed tasks or old threads unless a decision needs them.

## GitHub commands
- Write the wrapper command in full every time: `node scripts/agent/token.mjs exec -- gh ...`. Never shorten it: no shell variable or alias in its place, nothing in front of it, not `timeout` either.
- One GitHub command per call of the shell.
- A refused short form refuses only the form: run the full form. A refusal of the full form refuses the action: report it, do not work around it.

## Claiming and drafting
- At most 4 claimed tasks at a time in the repository. A task that only waits for the owner does not count. Claim when the overseer sends `CLAIM N`.
- Without a claim, work in a scratch checkout of `origin/epic/334` under your own `.artifacts/`. Everything on GitHub needs the claim. The edit guard blocks tracked files before it.
- Session id: your own harness session id, read again after every restart. Never copy one from a draft or handover.
- Use the scripts of a worktree that is up to date with `epic/334`. A claim starts from a checkout with `epic/334` merged in: `claim` runs the code of its own checkout, and since #620 it fills `.github/groundwork/templates/pull-request.md`.
- A task runs early: mentions of `main`, of a stage gate or of an open earlier task in its body are stage order only, unless the order says otherwise.
- No new task and no cut without asking: all open stages are full (12 sub-issues each), and #336, #337 and #338 have no place left.

## Building
- Apply a saved patch with `git apply --index` and commit through `token.mjs exec`. Never `git am`: a patch made with `git format-patch` carries the local author, name and private address included. Before every push, check author AND committer of every new commit.
- Base and target are `epic/334`. Merge it in, never rebase.
- At least two commits: the failing tests, then the change. Show the failing run in the PR.
- No test is deleted or weakened. Lines that quote suppression names (`eslint-disable` and similar) stay as they are, or `test-integrity` fails.
- At most 400 changed lines and 20 files per PR.
- Touch only the files in Touches. If you need more, change Touches and run `plan-lint` once.
- A spec sentence your change makes wrong and that is not in your Touches goes as a dated note into #438, which writes the guides of the end state (#427 is closed).

## Tests
- Full suite: every test file under `scripts/`, on the final code. List them with `git ls-files | grep -E '^scripts/.*\.test\.mjs$'`: `git ls-files 'scripts/**/*.test.mjs'` misses the nine directly in `scripts/`. Split it into at most 2 groups that together cover all files (48 or more files), and run them side by side. All threads share 8 processors.
- If a test fails, run it alone before you trust the failure. The same test failing twice for no reason gets a `flaky` issue.
- `bootstrap-tree.test.mjs` needs `sh`: put Git's `usr/bin` on PATH.
- Never stop a `node --test` process without checking whose it is.

## Reviews
- Another vendor than the writer reads every line. In practice: Claude writes, Kimi reviews. Mixed writers: each file is read by a vendor that did not write it.
- At most 3 rounds. A fourth needs the overseer.
- A review counts for the code it read. What changed after it is read again, even when it is small.
- Kimi has 4 places for all threads. Take the place (lease) first, then start the reviewer, and release it when the reviewer is done. A review that a merge waits for goes before a review of a draft.
- The line `Reviewer: MODEL/HARNESS · session ID` takes one slash only, the one between model and harness. A model name with a slash of its own is written without that slash, or the review does not count. Check with `review-queue`: the PR is no longer listed.
- Kimi or Gemini may review. If one is out of quota, use the other; one failed attempt can pause reviews for your whole orchestrate session.
- A model pool that is only ahead of its pace may be forced for up to an hour while it is under 80% of its week (D-32). A provider's own limit stays a limit.
- If no place is free, write documents, records and small fixtures yourself; another vendor still reads them (ADR-69). Do not go over the caps and do not cancel another thread's lease.
- `!` commands belong to the user.

## PR and merge
- The line `Generated with Claude Code` stands above the agent footer of a PR body: below it, Gate calls the footer malformed.
- Finish body, evidence and checkpoint before you mark the PR ready. No closing words beside other issue numbers, in `## State` neither: "close #N" there counts as a second closing reference, and Gate refuses the PR (seen on 2026-12-30). Check the author of every commit before a push.
- Each merge makes every other PR outdated. So one at a time: before "ready" and again before the merge, list the open PRs into `epic/334` that are not drafts. If another one is ready, wait for it; the lower number goes first. If it is red or has not moved for 20 minutes, tell the overseer and go on.
- A watch on a PR may never fire. Do not wait for it alone: read the checks yourself with `node scripts/agent/token.mjs exec -- gh pr checks N`, when they should be done and again right before the merge.
- Merge with the chained command in `AGENTS.md` ("Commands"). Do not close the issue by hand.
- **Gate is what counts, since 2026-12-29T19:06:50Z:** `Gate` for a PR to `main`, `Gate (epic)` for one into `epic/*`. `Check`, `PR metadata` and `pr-size` may be red beside it on a PR to `main`; they decide nothing. On `epic/334` they are gone since #397 (2026-12-30). Its text says what is missing and who does what next.
- **An exception is a line, not a label (D-200).** Where Gate decides, only a line in the owner's approving review of the current head lifts a limit: `size-exception: LINES/FILES`, or `integrity-exception: PATH` for each refused file. Gate's comment on the PR names the exact lines; put them into the question for the owner, ready to paste. Never ask for the label `size-exception` or `integrity-exception`: they count only for the three old checks. No exception lifts the cap of a sync.
- **Gate refuses checks that are green on the head** ("have no run on the current head"): let it judge again once, before anything else, with `node scripts/agent/token.mjs exec -- gh run rerun RUN` of that `gate` run. Since #665 Gate names this step itself on `main`. Do not close, reopen or push for it: a push ends the review and the approval (D-202).
- **Merge or arm only when `ci` on the head has completed and `Gate` was judged after that.** A result that is only newer than "ready" or an edit is not enough: a pass can be out of date for a short time (D-196).
- **A PR has to be up to date with its base.** Into `epic/*`: merge the base in, wait for `ci` and Gate, then merge at once. To `main`: do it before the review; once Gate has passed, the lane `update` does it.
- **The lanes `merge`, `update`, `sync` and `dependency` are on since 2026-12-30, 07:15Z, and `release` since 10:31Z.** Any PR of ours to `main` that is ready, green and up to date merges within minutes, without a session and, for ordinary work, without a question to the owner. Their approval is still needed for protected files, exceptions, major updates by Dependabot, plans, landings and releases. **So a PR that must wait stays a draft.** Nobody updates or merges by hand what a lane does. After the merge the session still runs `release N --merged` for the handover. To stop all lanes the owner deletes `GATE_SWEEP_LANES`.
- **No label, title edit or reopening on a PR that Gate has passed with the workflow token**, as in the drill with its stand-in: a newer run of the workflow that holds the check makes the pass not count, and only a new commit freed such a PR (D-156, `blocked-prs.md`). In `groundwork` Gate posts as the release App, whose result keeps counting.
- Keep words that start with `+`, the option `-f` and any mention of `main` out of a command line that pushes; a deny rule matches them, also when they belong to another command on that line.
- **`groundwork` has no merge queue since the switch,** so no `--auto`. A PR to `main` is merged by the lane; a task PR into `epic/*` by its session with the chained command. A PR from `sync/N` is merged by the lane `sync` when it is for an approved landing, otherwise by its session with `--merge`. An auto-merge that was armed while a rule blocks does not start when that rule goes (seen on #651): disarm it (D-151).
- In a repository with a merge queue `gh pr merge`, with or without `--auto`, does not refuse a PR that is not ready: it arms it, and GitHub merges it later. After you have tested a refusal, read the state with `node scripts/agent/token.mjs exec -- gh pr view N --json state,autoMergeRequest`, and if it is armed, disarm it with `node scripts/agent/token.mjs exec -- gh pr merge N --disable-auto`. If it is already in the queue, tell the coordinating session: **Remove from queue** on the page of the PR takes it out.
- **Every approval of a release PR is a release since 2026-12-30** (the lane `release`, D-204): it merges and publishes within minutes. Only the coordinating session asks the owner for one, by version, and nobody approves one without that yes. Nobody pushes to a release PR: a commit that is not the release App's stops the visit. Steps: `../issue-426/427/agent-steps.md`.
- **A head that has not moved gets a fresh judgement only from a full sweep:** `node scripts/agent/token.mjs exec -- gh workflow run gate-sweep.yml --ref main`. Used on #645 in the release visit.
- `epic/334` is synced up to `v0.12.2` (PR #675, 2026-12-30, 18:07:50Z). Every later merge to `main` needs another one before the next claim on `epic/334`, by a session that the coordinating session names: the lane `sync` acts only for an approved landing. **A sync carries no edit of its own:** a sentence that a merge on `main` makes necessary on `epic/334` goes as a dated note into the task that owns the file (D-217).
- **Two labels on one PR:** one after the other, not in one second. Each starts `pr-metadata.yml`; a cancelled run can block the PR although every check looks green. Rerun it: `node scripts/agent/token.mjs exec -- gh run rerun RUN`.
- **CodeQL:** a push starts it; a change of base or "ready" does not. Push before the review, because a push ends the review and the approval.
- **A sweep gives no verdict on a PR that has no result of Gate yet and changed in the last 30 minutes,** as long as one can still come. Wait, then start it by hand. A PR with a result is judged again as usual.
- **A full sweep can end as `cancelled` when a PR changes while it runs.** That is no fault: read the newest one.
- **To stop a PR at once, turn it back to draft. Closing it is not enough:** tried in the drill repository on 2026-12-29 with PR 215: as a draft a merge was refused at once, but 13 seconds after closing it a merge went through (D-196). A label, an approval or an exception taken back counts only from the next judgement, about a minute later.
- **After you change an issue or an Epic that has a green PR,** start a full sweep by hand: `node scripts/agent/token.mjs exec -- gh workflow run gate-sweep.yml --ref main`. No event of an issue starts Gate.
- Do not run `apply-settings` on `groundwork`: the run in visit 1 of #389 was the switch, and another one is the way back, which needs a yes of the owner of its own.

## Pages for the owner
- GitHub has renamed the button for a review: on **Files changed**, **Submit review** (top right) → **Approve** → **Submit review**. "Review changes" is gone.
- Each step says what to click, what the owner sees, how to undo it, and what starts by itself afterwards, or "nothing".

## Reports
- To the overseer: `CHECKPOINT` when a draft is reviewed and tested, `QUESTION` with a recommendation, `BLOCKED`, and `FINAL` with `Outcome:` (done or failed), `Review:` (vendor, pass or fail, note) and `Usage:`. No round to agree on the order first: speak up only when you see a conflict.
- Name in `FINAL` the decisions you took, texts you corrected and what a later task must know.
- Record decisions as made by the coordinating session, not as answers from the owner. Do not raise `needs-decision` yourself.

## Context and outages
- A thread that reaches its context limit stops without a message. Keep `.artifacts/handover.md` current: after each merge, before each long step, with every report. At most 60 lines: state, paths, reviews, what is left, decisions.
- Write logs to files and read only the lines you need.
- After two or three tasks, or when the context is long (about 600 items), report `CONTEXT <order>: handover ready` and stop at a safe point. The overseer restarts the thread from that file, at the latest at about 800 items.
- **A thread that holds a claim is never restarted clean.** The new session has a new id and cannot renew the lease of the old one, so the task lies still until the lease has run out (4 hours after the last comment of the agent account on the PR) and the new session can take it over. Restart before a claim or after the merge.
- **A thread whose context is full while it holds a claim is compacted, not restarted:** the coordinating session sends it `/compact Keep: ...` as a message, then a queued message that begins with "read .artifacts/handover.md first". The session id stays, and with it the lease. Do not wait for "Prompt is too long": write the handover and ask for it at about 1,000 items since the clean start.
- A network failure also stops a thread without a message. The overseer looks at every running thread about every 30 minutes.
- A connect timeout is not a failed step: retry after a few minutes, up to three times.
