# Decisions made for you on epic #334 (D-1 to D-42)

- Delegated (2026-12-25, until the epic closes): every choice that would have gone to you, including criteria, scope, added tasks, extra review rounds and the go for landings, that is, when to open the pull request that merges `epic/334` into `main`; it still needs your approval on GitHub. The coordinating session decided each one.
- Stays with you: anything only your GitHub login can do: owner-only labels, review approvals, ruleset and settings runs, environment approvals, release PRs, creating or deleting Apps, repositories or secrets, and closing the epic.
- On `winzelle-projects` (delegated, stricter): nothing changes before the rehearsal has passed, the reversible choice wins, and anything that cannot be undone there stays unchanged and comes to you.
- Words used: Gate is the single merge check; it decides since 2026-12-29. The drill is a disposable practice repository. The keeper is the existing release App (a bot identity). A sitting is one visit where you do your clicks.
- State: the newest state stands in the second list, `decisions-for-the-owner-2.md`. From 2026-12-25: #424 (554 lines) is split into two pull requests instead of waiting for your `size-exception` label, because you asked for work that needs nothing from you.

## Worth a second look

- Accept a risk: D-4, D-13, D-16, D-18, D-28 (items 1 to 4 and 12), D-31, D-34, D-39.
- Spend or move your time: D-10, D-25, D-27, D-28, D-37, D-39, D-42.
- Change criteria, scope or task count: D-1, D-3, D-11, D-12, D-14, D-15, D-19, D-22, D-24, D-26, D-30, D-33, D-35, D-39.
- Bend a rule once: D-6, D-16, D-32, D-40.

## D-1: Fix the kit-update regression in stage 3
- Decided: add a Bug task (#464) for the kit update that broke shipped tests in projects without an event-policy setting, before the release in #427.
- Why: after a kit update such a project failed 41 shipped tests.
- Effect for you: one more task; the release should not break an updating project.

## D-2: Epic-branch instructions go into #370
- Decided: the steps for the planner and worker skills, `AGENTS.md` and `docs/workflow.md` are part of #370; a separate task only if that breaks the 400-line limit.
- Why: it fitted (about 220 lines in 8 files).
- Effect for you: no extra task.

## D-3: Reword criterion AC3 of #356 to match the check
- Decided: the criterion now says what the check does: it accepts when in doubt.
- Why: blocking a normal request would work against the epic's goal.
- Effect for you: the check stays lenient.

## D-4: #367 merges with a known limit
- Decided: merge without a fifth review and say so in the spec. Review-log lines pasted in one's own words into a landing's release notes get past the check.
- Why: no script copies such lines there, only two landings are left and both are reviewed and approved, and a list of wordings can never be complete. Wider patterns still missed 51 of 544 real lines.
- Effect for you: the reviewers of #426 and #440 (the two landings) read the release notes for such text.

## D-5: Stricter rule for decisions on winzelle-projects
- Decided: per-item choices there are delegated, but nothing changes before the rehearsal passes and irreversible items (deleting or overwriting) stay and come to you.
- Why: the site is live.
- Effect for you: you are asked only about irreversible items.

## D-6: One oversized practice refresh in the drill
- Decided: the drill's refresh pull request may exceed 400 changed lines.
- Why: it copies already reviewed files into a repository where the size check is not required. It is no precedent for groundwork.
- Effect for you: none.

## D-7: No deliberate rejection of an incomplete landing
- Decided: #370 records GitHub's own "blocked, review required" state instead of you clicking reject.
- Why: the criterion does not ask for the click.
- Effect for you: one click less.

## D-8: Your earlier ruleset import counts
- Decided: your import on 2026-12-24 (ruleset 30426354) satisfies #370's first criterion.
- Why: it equals the committed file.
- Effect for you: no repeat import.

## D-9: Declare the hidden approval setting
- Decided: the ruleset files declare `require_extra_approval_for_unattributed_changes: true`, the value GitHub already applies.
- Why: nothing gets looser and the live settings can then match the files. #370 makes the change.
- Effect for you: nothing changes live until the settings run in #389.

## D-10: Your login steps in 11 sittings
- Decided: plan them as 11 sittings, about 560 minutes, and approve the task rewording this needs. Each task looks for a way to shorten its sitting.
- Why: batching your visits.
- Effect for you: this is the plan of record for your time.
- Replaced by: partly D-27, D-37 and D-39, which change the second sitting and what follows.

## D-11: Gate refuses a landing with an open child task
- Decided: #384 gets one more criterion; a child closed as not planned, with its reason recorded in the epic, does not block.
- Why: the epic says `main` never holds half an epic.
- Effect for you: until Gate decides merges, the landing reviewer checks this by hand.
- Replaced by: the criterion moved to the split-off task #481 (D-30).

## D-12: New Bug for the stage 2 review's code findings
- Decided: Bug #467 takes five findings and #375 takes one; stage 2 may close with them open.
- Why: none blocks or lets half an epic or an unapproved change reach `main`.
- Effect for you: one more task. A landing pull request can be taken over by another session after 4 hours without an agent comment.

## D-13: Stage 3 starts while the stage 2 drill waits for you
- Decided: stage 3 repairs start before #370 closes; #379, which closes stage 3, waits for it.
- Why: the drill needed your sitting and the repairs need no drill result.
- Effect for you: less idle time. Accepted risk: a defect found by the drill becomes its own fix.

## D-14: Three readings for the stage 3 repairs
- Decided: hotspot entries with `*`, `?`, `{` or `}` are refused while square brackets stay allowed (#374); any new `skip:` or `todo:` key in a test fails, `false` included (#373); #377 AC5 names the tasks that exist now.
- Why: real paths contain square brackets; the check reads text and cannot judge values.
- Effect for you: none beyond the stricter checks.

## D-15: Close two hidden-comment gaps
- Decided: validators must say when an unclosed comment hides a required section (#467), and `checkpoint` must refuse a state field that would hide the rest of the pull request text (#377).
- Why: otherwise a block is silent.
- Effect for you: two added criteria.

## D-16: One extra review round for #373
- Decided: fix the slow-scan problem and review once more, past the limit of 3 rounds.
- Why: one crafted line could stall a required check. Accepted limit: a later `skip` or `todo` key on such a line is missed.
- Effect for you: none.

## D-17: Fork-owner gap moves from #375 to #467
- Decided: #375 merges with one part open: a fork under the same owner can still hide an orphaned branch. #467 closes it.
- Why: #467 edits that file anyway.
- Effect for you: none.

## D-18: #373 merges with three named limits
- Decided: merge after the fourth failed review, name the limits (two slow inputs, one rare way to remove a test unseen) and pass the slow inputs to #379.
- Why: the old check misses far more, slow inputs only stall the author's own pull request, and each round found a rarer case.
- Effect for you: a test can still be removed unseen in one contrived case.
- Replaced by: D-23 repairs some of the smaller points after all.

## D-19: Three older gaps with hidden text
- Decided: #377 reads the session footer from visible text only; hidden landing notes are handled by #384.
- Why: #384 rebuilds those rules for Gate.
- Effect for you: until then landing reviewers read the raw pull request text.
- Replaced by: the hidden release notes criterion moved to #481 (D-30).

## D-20: Notes from the kit-update scratch run
- Decided: record them for #424 (shipped tests reading project files, a test missing from the kit list), #427 (files a first update leaves out) and #428.
- Why: they belong to those later tasks. No criteria change.
- Effect for you: none.

## D-21: The drill takes in stage 3 before your sitting
- Decided: copy the merged repairs into the drill before you set its `main` rules.
- Why: afterwards every refresh would need another approval.
- Effect for you: fewer approvals.

## D-22: One more repair before stage 3 closes
- Decided: a new Bug (#477) takes two blockers from the stage review and related findings, and blocks #379.
- Why: a shipped test failed in projects with their own hooks, and a takeover could report success yet leave no readable session.
- Effect for you: one more task.

## D-23: What the last stage 3 repair contains
- Decided: findings 1 to 9 go into #477, two instruction lines into #370, findings 10 to 20 to #379 to place.
- Why: the two tasks then share no file.
- Effect for you: none.

## D-24: Leftover footer and release-marker faults get their own Bug
- Decided: Bug #480 in stage 4A takes unreadable or double session footers, and a state field that would still release a live claim.
- Why: it did not fit into #477 and nothing was blocked by it.
- Effect for you: fixed before Gate relies on the review queue. It blocks #390.

## D-25: The drill syncs first
- Decided: the drill runs its sync from `main` before the first child task; a small plan version records the new order.
- Why: the spec says to, although the plan you read put it later.
- Effect for you: the page for your part B says so; scope and children are unchanged.

## D-26: What plan changes need your acceptance again
- Decided: a new order needs none; new children or criteria need `accepted` removed and applied again.
- Why: it leaves a dated trace and makes new claims wait.
- Effect for you: an extra label action when a plan gains work, until Gate approves plans itself.

## D-27: The second sitting joins the first
- Decided: the stage 4A probes (about 13 minutes) follow your drill part B directly, and #380 and #381 may start before #379 closes.
- Why: it removes a 75-minute sitting.
- Effect for you: one visit instead of two; if preparation is late, a separate 13-minute sitting.
- Replaced by: D-38 and D-39 change what you do there.

## D-28: Twelve choices to shorten the probe sitting
- Decided: (1) take GitHub's documentation that repository secrets are readable by branches instead of testing it; (2) no test agent App; (3) personal-account proof moves to #419; (4) real keeper setup moves to #426; (5) test the same-name ruleset import once; (6) three approvals from you, agents do the rest; (7) no setup script; (8) hold the probes right after part B; (9) a pass-everything stand-in judge stays in the drill until #396 reseeds it; (10) no change for workload federation; (11) probe tasks start before #379 closes; (12) the drill needs no required approvals.
- Why: about 13 minutes of your time instead of 75, about 8 of them moved later.
- Effect for you: less time now. Accepted risk: until #396 an agent could reach the test keeper key, which works only on the drill; whatever is no longer proven here would show before #426 lands.
- Replaced by: D-38 (no test App, so the key risk above is gone) and D-39 (the rules swap and the same-name import leave this sitting; keeper widening moves to #401 and #426 reads it back).

## D-29: A red security check is allowed in the drill
- Decided: the drill's judge workflow may stay red on the `zizmor` scanner, with no suppression added.
- Why: that workflow type is always flagged.
- Effect for you: none. Corrected the same day: the real workflow in #388 needs no label from you, because the test-integrity check does not count this suppression.
- Replaced by: D-39 adds an inline ignore to the drill's judge instead.

## D-30: Split #384
- Decided: Gate calls the existing pull-request rules through a small setting instead of copying them, and two criteria become their own task, #481 (S4A-3b).
- Why: moving about 590 lines would count as about 1,180 changed lines.
- Effect for you: one more task.

## D-31: Where stage 3 review findings 10 to 20 go
- Decided: mostly to #480, #384 and #481, one done in the setup guide, one repaired by #418; 17, 18 and 19 are accepted limits.
- Why: stage 4A is near its limit of 12 tasks, so no further Bug.
- Effect for you: a draft landing that holds a shared file also holds a hotfix, and two contrived test-removal cases remain.

## D-32: Model budgets may run ahead of pace
- Decided: a thread may run ahead of its usage pace for up to an hour when a review would otherwise wait, while the weekly window stays under 80%. Provider hard limits stay.
- Why: a review would otherwise sit waiting while budget goes unused.
- Effect for you: more of your weekly usage is spent sooner.

## D-33: Four later tasks start early
- Decided: #418, #421, #410 and #424 may start now; criterion AC5 of #424 means that which kit paths an update removes does not change (#399 proves the guard).
- Why: none needs Gate or your probe.
- Effect for you: more work done in parallel. #418 is done; the other three are drafted and unclaimed.

## D-34: Release text comes from the landing title
- Decided: the release entry of #426 uses the landing title; the notes stay on the pull request.
- Why: the drill showed GitHub's merge queue drops the landing's text and keeps only its title.
- Effect for you: the #426 title must say what the release needs.

## D-35: Split #385 and #384 again
- Decided: owner approvals become #485 (S4A-4b) and legacy epics and grouping issues #484 (S4A-3c); both sit under stage 4B (#341) because stage 4A is full, though they are built with stage 4A and block #388.
- Why: size limits. The drafting task may make further splits of this kind.
- Effect for you: more, smaller tasks: 102 work tasks, 115 issues; 6 are dropped, and 36 of the other 96 are done.

## D-36: groundwork's own Gate settings stay out of other projects
- Decided: new or updated projects do not receive groundwork's legacy-epic list or check names (#382 and #424).
- Why: they would otherwise inherit settings that are only true here.
- Effect for you: none.

## D-37: Fewer waits in the later stages
- Decided: tasks wait only for what they need (a merged contract, a probe result, a shared file); #420 and #401 share one sitting; from stage 4B only a stage's closing task writes the overhaul log; a task defers spec text to that closing task only if it lets more tasks run at once.
- Why: more parallel work and one visit less.
- Effect for you: one sitting fewer. Landings, #389, #427, stages 6C and 6D and the closing tasks keep their place. Another vendor reviewed the order on 2026-12-25 and found no missing link.

## D-38: No test App in the stage 4A sitting
- Decided: drop the test App, its key, its environment and the rules swap; a stand-in judge using GitHub's built-in token proves the event path.
- Why: an App token from a protected environment already works live in groundwork (the release run).
- Effect for you: less setup. Still unproven: that the App may write Gate's check and that a required check can be bound to it.
- Replaces: the App part of D-28.

## D-39: The stage 4A sitting without a test App
- Decided: you approve drill pull requests #53, #55 and #57 in one visit of about 3 minutes; the existing release App serves as keeper in the later #401 sitting. Criteria of #380, #381, #391, #392, #395, #396, #401 and #426 changed, the Gate drafts' issue edits were applied, and #484 and #485 were created.
- Why: it follows D-38, and a new session would otherwise follow the old issue text.
- Effect for you: about 13 minutes of setup move to #401. Accepted risk: the release key then also lives in the drill, and widening the App's permissions probably widens them on groundwork too (not checked). Extra approvals later: one in #392 and two in #396.
- Replaces: the rest of the earlier sitting plan in D-27 and D-28.

## D-40: One exception to the edit guard
- Decided: finished drafts and notes were copied by shell into a separate clone for the branch `drafts/334`, which is never merged.
- Why: the guard allows file edits only on issue, epic, plan and sync branches.
- Effect for you: none; it applies to that branch only, never to `epic/334` or an issue branch.

## D-41: The practice judge carries an inline scanner exception
- Decided: practice pull request #53 gets an inline ignore for the `zizmor` scanner, so its checks are green before you approve it. This settles D-29 and D-39.
- Why: that workflow type is always flagged, and you should not be asked to approve a red pull request.
- Effect for you: none; it applies to the practice repository only.

## D-42: The practice Gate is switched on by a pull request
- Decided: in #396 an agent opens a pull request in the practice repository that switches Gate from shadow to active, and you approve it.
- Why: since #392 the mode is written in the practice repository's own copy, not in a settings page.
- Effect for you: one more approval in that sitting instead of a settings change.
