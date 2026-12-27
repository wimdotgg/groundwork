# Decisions made for you on epic #334 (D-43 to D-155)

This continues the list D-1 to D-42 in `decisions-for-the-owner.md` beside it. The numbers only help to find a decision again. There is no D-66.

- Words used: Gate is the new single merge check. The practice repository is `wimdotgg/groundwork-drill`. The repository check (Look) reads a project and changes nothing. The sweep is the hourly run that finishes approved work.
- Nothing here was switched on in `groundwork`. One thing was added there: the environment `main` with the App's key, which nothing uses before the landing (D-154); the App's two new permissions reach `groundwork` too. An agent used your signed-in browser only on your own orders: for #396 (D-152), with two separate permissions for parts A and B and for part C of #401 (D-154), and for approvals in the practice repository that you were asked about one by one (D-155).
- State on 2026-12-27T19:05Z: Gate's rules are merged into the epic's branch and switched off. The rehearsal (#396) has merged, with the repair of the fault it found (D-151), and so has the update that carries Gate to projects (#399). Of your visits for #401 the first is done. Next comes the second, at the computer; you are asked before it.

## Worth a second look

- Accept a risk: D-46, D-52, D-65, D-72, D-74, D-80, D-84, D-95, D-99, D-105, D-106, D-119, D-120, D-125, D-133, D-134, D-136, D-144.
- Change how you will work: D-64, D-67, D-69, D-70, D-83, D-85, D-92, D-94, D-96, D-99, D-100, D-109, D-135, D-137, D-142, D-144, D-146, D-148, D-149, D-153, D-155.
- One review round more than the limit: D-57, D-63, D-82, D-95, D-103, D-116, D-126.

## Tasks cut into smaller ones

Each cut has the same reason: the change did not fit into the limit of 400 lines. No criterion was dropped.

- D-43, D-47, D-49, D-50, D-51: the repository check became six tasks (#410, #495, #493, #491, #489, #494). All are merged.
- D-58: the landing rules became two tasks. The new one (#499) decides which lines of a text a reader really sees.
- D-59: the size and test rules became two tasks (#385, #500).
- D-64, first part, and D-68: the part that connects Gate to GitHub became seven tasks (#506 to #510, #513 and #388).
- D-70, first part: reading an approved plan became its own small task (#517) before #398.
- D-75: the status command became three tasks (#533, #534, #403). All are merged.
- D-77: leaving existing issues alone became two tasks (#537, #414).
- D-85, first part, and D-87: installing groundwork in an existing project became five tasks (#550, #551, #552, #558, #415). Later cuts made it seven, with #563 and #576.
- D-89: the preview of such an install became two tasks (#563, #552).
- D-88: finding missing Gate results became two tasks (#393, #559). When Gate is first switched on, open pull requests have no result yet; the first sweep names each one with the command to run.

- D-101: "Gate rules only where Gate works" became two tasks (#564, #578).
- D-108: the hourly sweep (#404) was too large. The part that brings `main` into a waiting epic became its own task (#590). It took the place of a task that was no longer planned (#407).
- D-115 and D-119: the sweep was still too large and became three tasks. The first names the pull request it would merge and why it skips the others, and writes nothing (#594). The second merges (#404). The third brings a pull request up to date that has fallen behind, and carries the rule change that takes away the merge queue (#598). Finished epics and stages are merged by #590. One known limit: if somebody changes the target of a pull request in the moment between the last look and the merge, the sweep notices it only afterwards and stops. `main` stays safe, because it asks for a check that such a pull request never has.
- D-122: the repair of misleading next steps (#575) became two tasks. #575 repairs every step that leads nowhere; #600 gives all refusals one wording. With that, every stage of the epic is full. A further cut has to fit into a task that still has room, or wait for your word on the limit of 12.
- D-124: a planned task that only wrote a 40-line record (#391) was dropped, and the record with all its criteria moved into the rehearsal (#396). The place it freed went to the first part of #590, which was too large as well: #601 names the step a waiting epic or stage needs, #590 carries it out.
- D-127, first part: a task with two probes (#420) moved into #401, because both need the same visit from you. The step that switches groundwork on in an existing project (#416) keeps its rules, and its drill becomes tasks of its own.
- D-129: that drill was too large for one task and has two parts, the second after the first and after #399. The second part was cut again later (D-143), so there are three now: #605, #609 and #615. Until all three have proven everything, the drill says that it is not passed. To make room, the 40-line record that opens stage 6D (#433) moved into #397, the task that deletes the old checks. The record comes first there, and nothing is deleted before every one of its conditions is met.
- D-131: the command that switches groundwork on in a project was too large as well and has two parts: first the checks (#416), then the command itself with its labels (#604). To make room, two tasks that only delete parts of the old admin runner became one (#434, with the former #435). So you look at one pull request instead of two: 19 files, about 6,400 deleted lines, one approval with one exception for the size and one that names the deleted tests.
- D-136: a dependency update gets an issue of its own (#405). Closing that issue again when the update is closed or replaced did not fit into the same task, and no stage has a place left. So it became a small task of its own (#613), outside the stages, after the landing (#426) and before the switch-on (#389). Until then such an issue stays open and your inbox lists it; nothing merges wrongly because of it.
- D-143: the second drill of switching groundwork on in a project (#609) came to 708 lines, and the limit is 400. It becomes two tasks. The first brings the command and tries the rules for the branches of epics; it can never say "passed". The second tries a forged Gate and a missing signal, and only after it can the drill say "passed". It comes before #419 and before anything happens on winzelle-projects. Every stage is full, so the record that closes the conversion (#432) moves with all its criteria into #431, as was done twice before (D-124, D-129). Both are written and tested, and the issues are changed: the second half is #615.

## How Gate judges

- D-45: when a task is closed as not planned, Gate accepts the same written reason as the closing check of the epic, except a line a reader cannot see. An open plan change holds back that epic's tasks and landing, but not an update from `main`.
- D-52: a second agent's review still counts after a clean update from the base branch, if Gate has computed the same merge itself. Any other new commit needs a fresh review. Otherwise every merge to `main` would cost a new review of every open pull request.
- D-55: a dependency update that targets another branch than `main` is refused.
- D-63: a reason hidden in a folded block does not count, and release notes may hold only plain links. This repair got a fourth, last review.
- D-64, second part: Gate shows separate results for `main` and for epic branches, so that a result earned on an epic branch never counts for `main`. You switch Gate on with one repository variable, the same effort as before. You grant an exception with one line in your approving review, and Gate prints the line to copy. Known limit: an older green result can stand until the next judgement if an agent cancels a run.
- D-65: Gate's rules merge before your three approvals in the practice repository, because they stay switched off and handle both outcomes. If a test there fails for good, they can be taken back.
- D-67: a new version of a plan that only changes the order of the work does not stop running tasks. Every other change waits for your approval.
- D-70, second part: a task of a closed epic can no longer be started. In other projects an epic needs a plan you approved; the `accepted` label alone is no longer enough.
- D-72: the rule for which of your approvals count also merged before the practice tests. If GitHub turns out to keep your approval after a hidden change, that rule is repaired before Gate can be switched on.
- D-80: if two plan changes with the same text merge in the same second and only one was approved, the plan counts as approved. The text is then exactly the one you approved.
- D-92: Gate is switched on in this order: a clean trial run, then Gate goes active and passes a real pull request while the old checks still decide, and only then the rules require it. So there is no moment in which nothing can merge.
- D-96: the practice tests showed that GitHub moves your approval to a newer version by itself. So Gate does not trust the version an approval names. Your approval counts only for a version that was there when you gave it, or after updates from the base branch that Gate has recomputed. Repaired and merged (#569).
- D-97: a second look at Gate as a whole found four holes and two wrong refusals. They became #570, #571 and #572. All three must be in before the practice switch-on (#396) and the real one (#389).
- D-99: the label `no-issue` no longer lets a pull request through Gate; every change needs an issue. Dependency updates and releases stay exempt, by proven identity. Messages whose next step leads nowhere get their own task (#575). 30 known limits are accepted; one of them goes to #425, one into #572.
- D-100: GitHub lets our own App edit the text of your review, though not the approval itself. So an exception line counts only in a review that was never edited (#572). A page counts as "in view" for 15 minutes, so you need not approve twice when `main` moves shortly after an ordinary push.
- D-105: four limits of the rules for epics (#571) are accepted. A sync over 3,000 files in an epic without the label `accepted` is refused as too large to read; a second rule refuses it as well. If GitHub cannot say when a plan was pushed, no task is offered and one section of your inbox says so; the plan never counts as approved. An approval given within a minute of the plan's push does not count, and a new one repairs that. A pull request to `main` may remove a plan file, but only with your approval. The first three refuse too much rather than too little.
- D-109: **this changes when your approval counts.** Today your approval of an epic ends when a separate pull request brings `main` into the epic, although GitHub still shows it as given. From #588 on it stays valid if Gate can recompute that update itself and finds exactly the same files, without a conflict. The same holds for a second agent's review and for an exception you granted. Two such updates one after the other both count. Every other update still needs your approval again:
  - a conflict that somebody solved by hand;
  - a file added on the way, or changes of `main` left out;
  - any further commit on the epic or on the update's branch, even an empty one;
  - an update that was squashed into one commit;
  - an update made from an older state of the epic, even if the files are the same;
  - an update built on another update, or one that took in the epic again;
  - an update that joins more than two versions, or joins them in the wrong order;
  - an update with a commit that is not, or no longer, on `main`.

  As before, a merge without a conflict can still change how the code behaves; the tests on the new version are there for that. Another vendor's reviewer attacked the repair with 16 made-up histories and found no hole. The task took the place of one that was no longer planned (#378) and merges before the rehearsal (#396) and the landing (#426).
- D-123: another vendor read Gate's rules as one piece, not only part by part. Nothing passes that should not. One later part (#572) merged during that reading and is not covered by it; it had four readings of its own. Two correct pull requests would be refused or overlooked: when GitHub fails to answer one question (repaired in #588), and an update by Dependabot that was brought up to date (repaired in #405).
- D-125: somebody from outside can make Gate slow, but only on their own pull request: about 3 seconds with a long text, up to about 45 with thousands of very long file names. That is accepted for now.
- D-151: the rehearsal found a real fault. While your project's own checks still ran, Gate wrote "waiting" as a check that never ended, and its verdict as a second one. GitHub waits for both, so such a pull request could never merge. The trial mode could not show this. The repair is part of the rehearsal's task (#396) and was tried in the practice repository with a real pull request, which then merged.
  - The hourly helpers learn the same: a pass beside an unfinished check does not count.
  - They also merge approved work for which somebody has already switched on GitHub's automatic merge. GitHub does not start that by itself when it was switched on while a rule still blocked.
  - One thing is not explained: a pull request that was stuck in this way still counted as blocked minutes after its old check was closed. A new commit freed it, and we promise no more than that.
  - Not chosen: writing "waiting" as a failure, because that throws a pull request out of the merge queue; and stopping early judgements, because that would have proved a way that real pull requests do not take.
- D-128: a pull request that repairs the settings Gate itself reads is refused by Gate, because Gate cannot judge with broken settings. You then merge it by hand: with your bypass, or, in a project without one, by switching the rule off for that one pull request. A pull request into an unknown branch is refused for that reason alone.
- D-134: four choices for the hourly sweep. A pull request from another repository never keeps `main` from being brought into a waiting epic. When a finished epic is in conflict with `main`, the sweep only writes a comment. When the sweep skips an update, it still brings `main` in; when it stops because something is wrong, it does not. One known limit: if somebody makes such an update by hand under the name of our release App and Gate lets it pass, your approval of that epic is lost and you approve once more. Nothing reaches `main` without you.
- D-137: groundwork will tell you when the live settings no longer match the files on `main` (#425). Five choices belong to it:
  - The key of our App is used only to read. The one issue with the report is written with the ordinary built-in key of the run, and your status list shows it among the alerts.
  - The comparison runs with every hourly sweep. While Gate is only on trial it writes a summary and no issue. The issue changes only when the state changes. You close it once you have looked at the settings our App may not read; it opens again only for something new.
  - Which settings the App may not read is not written down in advance: the report shows what GitHub really refused. The visit for #401 can still change three lines about the App's permissions.
  - The steps for importing a rule file are worded so that they hold whatever GitHub does with a name that already exists.
  - The first import step says: import a file that requires Gate only after Gate has passed a pull request there. The report does not check that itself.

  The report changes no setting and stops no merge.

## Reviews and dependency updates

- D-46: two late outside reviews found three small defects. None lets a wrong change through or loses data, so they got no task of their own at first (see D-91).
- D-57: the script that runs after your three approvals got a fourth review round, because an error there would cost you a second visit. It failed again, so the steps are run by hand from a checked list.
- D-69: the reviewer's list now includes dependency updates and marks one for merging only after a second agent has reviewed it.
- D-81: that list merged first without the rule of D-52; a small task (#542) added it afterwards. It is merged.
- D-82: one part of the status command got a fourth, narrow review of a one-line repair. It passed.
- D-103: the coordinating session allowed one fourth review round each for #388 and #552. In #388, judge and post could have run in different modes; in #552, a silent failure gave no reason and a test that ships to projects needed the installer, which does not ship. Both were new findings with small repairs. Three rounds stay the rule.
- D-116, first part: the install (#415) got a fourth round, because the third had found four real faults, two of them about security, and the command writes into other people's repositories.
- D-126: #598 and #572 each got one fourth reading, for the repair of a single finding.
- D-135: **you may choose otherwise here.** Dependency updates arrive when nobody is working, and each needs a second agent's review. From #405 on, any working session reviews the waiting updates before it takes a new task. You can also open a session for it yourself. With no session open, an update waits, a security update too. Two other ways were rejected: an agent on a schedule costs money, needs a new secret, and nobody watches it read texts of strangers; no review at all goes against your answer of 2026-12-22. Changing this later means changing one sentence in the rules. Two limits belong to it: only an update proven to come from Dependabot gets its issue automatically, and an update that changes workflow files gets its issue but is neither updated nor merged by the sweep until the visit for #401 has shown that the App may do that.
- D-149: when a dependency update is in conflict, the sweep writes one comment that says: wait for Dependabot, or you comment `@dependabot recreate` on it. No agent repairs such a branch, because it belongs to Dependabot. The comment that closes a leftover issue (#613) is only a notice, so the test for refusals leaves it out.

- D-98: today's live check has a hole for dependency updates too. Until its repair (#570) is on `main` with #426, no agent touches such a pull request, #333 included. There is no urgent separate fix, because only our own agents could use the hole, and #333 needs you anyway.

## Gaps found and repaired

- D-44: two existing tests of the settings comparison became stricter: a rule with an extra live value now counts as different. A value GitHub hides from us is reported as not readable, never as correct.
- D-60: today's check could let a large deletion in a test file pass when GitHub leaves out its text. Repaired at once (#501), because that check judges our pull requests until Gate takes over.
- D-62: two small repairs before the epic lands: repeating an interrupted claim now checks that its branch started from the right place (#503), and epics marked by a label get the automatic checks too (#504).
- D-73: the sweep looks at every open pull request once an hour; in the practice repository it is started by hand. A test that failed twice on a busy computer got its own repair (#532).
- D-74: that test showed a real fault: on a busy computer the guard against edits without an issue let an edit through. It now has 10 seconds in total. If Git hangs for good, it still warns and lets the edit through.
- D-78: the repository check now judges type labels exactly like the other scripts.

## The status command

- D-61: it names five kinds of stuck work instead of four: finished or approved pull requests that are red, in conflict or out of date count too. A pull request with running checks is never called stuck, and waiting for you is not a failure.
- D-84: one known limit stays: a draft with an expired claim and more than 100 check results can be listed as stuck although a check is about to start. Taking over such a draft is allowed anyway.

## winzelle-projects and other existing projects

- D-48: the setup guide may get one more sentence, so that a project set up by hand does not copy settings that belong to groundwork alone.
- D-79: the first real run of the repository check on `winzelle-projects` changed nothing there. It found 10 obstacles: 7 are real and 3 were false alarms, which are repaired (#540). The 7 stand in #429 for the decisions there. One is yours: which App creates the release tags. Recommended: the project's own App stays.
- D-83: a project's first update from release 0.11.1 must use the new update script, because the old one leaves files out and can overwrite others. The release notes and the setup guide will say so.
- D-85, second part: when groundwork is installed in an existing project, every issue that exists then is left alone, closed ones too. Files you decide to keep stay kept in later updates. A project with its own releases gets none of our release files. If a project's rule would take the protected files of groundwork away from you, the install stops and shows it (changed by D-95).
- D-90: setting up or updating a project must not give it rules that require Gate while Gate does not run there, because then nothing could merge. A new task (#564) sees to that before the release.
- D-102: whether Gate has passed a pull request in a project is read from the 30 most recently updated ones (#564 AC2 and AC7). A miss only holds the Gate rules back; it never lets them in too early. The text of #564 is changed at its claim.
- D-93: picking up an old issue after a conversion gets its own command (#566).
- D-94: that pick-up is recorded in the issue itself, if a check shows that this opens no hole. Then it needs neither a pull request nor your approval.
- D-95: if you keep a file under which someone else owns the protected paths, the install warns with the line instead of stopping, because you chose it. The task (#558) got a fourth, narrow review for this.
- D-86: the instruction for sorting outside reports is corrected earlier than planned (#408).
- D-106: three choices for the install in an existing project, each the one that never destroys or changes something of somebody else. A folder left over from an earlier install that stands on another branch is refused, and nothing in it is deleted (#576). An install pull request that is already open is never changed; the command that adds its missing labels is printed instead (#415). If somebody creates the same branch in the seconds before the push, that branch moves forward; a commit of theirs makes the push fail, so no work is lost.
- D-116, second part: the install now reports success only when this very run opened its pull request with the right labels. If it finds one that is already open, it always ends as not done and says what to do.
- D-120: the fourth round found two more faults in the install, both only with a wrongly prepared computer: the App's key could have gone to another address, or the push could have used another login. Both are repaired. Whoever can prepare your computer like that can already do anything there, so further cases of this kind are named as limits, not repaired one by one.
- D-127, second part: when a project switches groundwork on, pull requests that were already open may keep their branch name; an issue, evidence and a review are still needed. Rules are imported under names of their own that begin with `groundwork-`. The project's main branch gets no way around the rules; if Gate breaks, you switch the rule off. Missing labels are added, existing ones are never changed. Gate runs the project's own checks once, not twice, and may post results shortly before the rules are imported, right before the drill.
- D-130: the rules a project gets when it switches groundwork on are worked out from groundwork's own rules, not kept in a second file, and a test holds the result for the main branch. If the project already has a rule set of the same name, the command only says so and does not compare the two; the drill has to prove that it works. The repository check took groundwork's own Gate workflow for one that deploys, which would have blocked every project; that is repaired in #409.
- D-133: the contract for existing projects (#409) is written. Only a pull request of a trusted author from before the switch-on may keep its branch name. The repository check passes over groundwork's own Gate workflow only when it knows every line of it, and it asks you to look once whether the folder `scripts/gate/` really is groundwork's. Three limits are accepted: a pull request opened after the first run of the install needs the usual branch name, not only one opened after the switch-on; until the old checks are gone (#397) they read the date of the install from the branch a pull request goes to, and Gate reads it from `main`; and the check may call our hourly release step a deploy when a workflow of the project starts others without naming them. One rule of Gate for the sweep's own pull requests moved from #590 to #601.
- D-148: in a project that switches groundwork on, the helpers of the hourly run stay off until the drill has said "passed". A helper that is on could merge or change the trial pull request too early, and the drill would have to start over. They are off by default, so you do nothing. After "passed" you may switch them on, one at a time. This holds for your visit for #419, for both rehearsals of winzelle-projects (#428) and for the real one (#431).
- D-142: **your visit for #419 changes.** The plan was that you copy groundwork itself into a new repository and switch it on there. A test showed that this cannot work: the install refuses a repository that already holds groundwork, and rightly. So one small public project without groundwork takes its place, which is also what a real project looks like. An agent tries the repository check on a repository that does hold groundwork, in the practice repository, without a click of yours. The new steps are written: four visits, about 91 clicks, two of the visits at the computer, and no terminal any more. You get the page when the tasks before #419 are done.
- D-127, third part, for you to decide, at the visit for #419 at the latest and before #430: both Apps are private to the organization, so they cannot be installed on your personal account, where winzelle-projects lives. Recommended: make them public. That shares no key and gives nobody access to your repositories; it only allows others to install them on their own.

## Order of the work

- D-53, D-56: Gate's settings no longer wait for the repository check. The order became #382, #402, #412, #413. All four are merged.
- D-54: if changing the target branch cancels an approval in the practice repository, the last approval goes to the most important test, the one with a hidden change. The record then says what was not tested.
- D-71: labels in place of issue types (#412) did not wait for the first real run of the repository check.
- D-76: approved plans decide what is next (#398) without waiting for a task that needs you (#393). That freed three more tasks.
- D-104: refreshing the drill repository for #392 and #396 needs two things that a real project does not: its copy changes the expected values in the tests that compare the keeper's name, App and workflows (nothing deleted or skipped, named in the evidence), and the owner adds `size-exception` before approving, because the refresh is about 18,000 lines. An agent creates that label in the drill and never applies it.
- D-107: the rehearsal (#396) cannot show a pull request by the real release App, because the practice repository has no key of that App before the visit for #401. The rehearsal replays it from saved examples and says so; the visit for #401 shows it for real. Three of your steps leave the list for the switch-on (#389): the App's permission to post checks moves to the visit for #401, the environment and its key to the landing (#426; since D-146 to visit 1 of #401).
- D-132: the trial run of the sweep with the new rules (#395) started from a side branch of the practice repository, so that you did not have to approve another refresh. A side branch cannot show everything. Therefore the rehearsal (#396) shows two things right after the practice repository is refreshed, both on its `main`: one run of the sweep, and one judgement that starts by itself because something happens on a pull request. The hourly start by itself and the App's own key are shown only at the real switch-on (#389).
- D-141: the sentences in the specification about how an approved plan makes tasks ready were planned for a task after stage 4B (#408). The closing task of stage 4B (#400) has to show that the documents agree, so it writes them for sections 1 to 7. The technical tables in sections 13 and 13.1 stay with #408.
- D-144: four answers for trying each part of the hourly sweep in the practice repository (#408):
  - The practice repository gets the environment `release`, limited to `main`, and one variable. You set both during the visits for #401. Without them no release could be tried there.
  - The rule that no agent touches a dependency update before the landing (D-98) protects groundwork. In the practice repository our App may merge one, after Gate has passed it.
  - If the rules there still equal the files on the epic's branch, you do not import them a second time. You only confirm who may go around them, because our App cannot read that list.
  - The step list goes as comments on #408, where you can follow it, not into a pull request.
- D-145: the hourly release step (#406) also gets one entry in the list of files an update carries, because existing projects would otherwise never receive it (see D-117). Two texts were put right as well: #400 corrects some of its criteria when it starts, and the open tasks of stage 5 got the right sizes, files and order. The size of #408 followed with its draft: about 300 lines in 9 files. No criterion was dropped.
- D-146: how the new system gets onto `main` (#426), decided after a trial in a copy of the repository. The trial had no conflict, and taking everything out again worked there too.
  - The title of that pull request is `feat(gate)!: add Gate and its sweep, Epic branches, Look and the additive install`. GitHub takes only the title into the release text, so it has to say what is new.
  - What a project must do before its first update goes into `docs/setup.md` with #427. An agent adds the same words to the published release; that changes neither the version nor the files. If GitHub refuses the agent, you paste them.
  - Your visits change. In visit 1 of #401 you also prepare `groundwork` itself for the App's key, 15 clicks more, because the key file is open then. That visit has four parts now, and you may stop after any of them; the three visits for #401 take 115 to 118 clicks (D-153). The landing then takes about 6 minutes and also works from the phone. You approve the small clean-up #613 in the same visit in which you start the trial run of Gate.
  - At the landing, the Gate log proves that `GATE_MODE` is unset; you read `GATE_SWEEP_LANES` again when #389 starts.
  - The switch in #389 needs two approvals of runs, not one: the first run only compares and shows you what will change.
  - The hourly release step is switched on last, after the new version is out (#427). If its test in the practice repository failed, it stays off and you go on merging releases by hand.
  - If the landing is ever taken back, that step back must never be copied into the epic's branch, because it would delete the work there. The texts say so.
- D-117: the draft of the hourly release step (#406) is accepted. It runs at minute 47 and merges a release only when the release notes are complete. If GitHub refuses the merge, you see a red run but get no alert. Existing projects do not get this step automatically.
- D-147: how the last stage takes the old parts out, after every deletion was tried in a copy. The order stays #397, #434, #436, #437, #438, #440.
  - Taking out the old checks (#397) stays one pull request, and you are asked once for both labels: the stage has no place for a second task, and a cut would cost you another visit. Before anything goes, eight tests of files that stay move to a new place, so that no proof is lost. One test that would have become weaker is made strict again.
  - Rewriting the guides (#438) is one pull request too, about 900 lines, most of them deleted, with a size exception. The guides then also say who switches on releases in a new project (the variable `GROUNDWORK_READY`): you do, because the program that did it goes away.
  - The repository check has to learn the new lines of our own hourly run (#409). Otherwise it takes that run for one that deploys, and a project could not switch groundwork on when a workflow that a push starts there (to `main` or of a version tag) calls that run, starts it by name, or starts others without naming them.
  - What you will be asked for, always with a list of what goes and where it is proven afterwards: in #397, #434 and #436 an exception for the size and one for deleted tests; in #437 one for two test files; in #438 one for the size; in the last landing #440 both, and your approval.
- D-118: the tidying of old settings (#423) waited for two tasks it did not need. It went first, and three others followed it.
- D-150: two tasks start side by side after the rehearsal: Gate for other projects (#399) and your visits for the App (#401). Both use the practice repository, so there is an order in it. The trial run of #399 comes first; only then the setup of #401 is merged there and your visit 2 begins. You may do visit 1 earlier. The trial run needs nothing from you.
- D-153: your visits with rules follow one way. GitHub does not take a file with rules whose name already exists. So you first give the old rules another name, then import the new file, and delete the old rules when the agent has read the new ones. The old rules keep working meanwhile, so nothing is ever unprotected. The three visits for #401 take 115 to 118 clicks. Visit 1 of #408 takes up to 29, only if rules differ there.
- D-121: the drill of #392 worked. Gate judged a Dependabot pull request there as an ordinary one, and rightly: a label is missing in the practice repository, and an agent adds it. Before the landing (#426) the finished work goes through GitHub's security scan once in the practice repository, so that nothing new shows up at your approval.
- D-110: the hourly sweep does not merge the parts of an epic, because closing a part needs a step the App cannot do. The visit for #401 answers three more questions: whether the App needs the right to change workflow files, what GitHub writes when a merge has no text, and whether your approval survives an update by the App. A fourth is answered by GitHub's documentation: the setting that asks for an extra approval does nothing while a rule requires no approval, as ours do. If the App needs that right, giving it is your choice at the switch-on (#389).
- D-111: in the visit for #401 and #420 you import the rules as files instead of editing them on the page. The pull request that looks like a dependency update is written by our agent App, so Dependabot's own stays untouched. The environment, the key and the permissions stay in place until #408, with a list for taking them back. The practice epics stay open, because only you close an epic.
- D-112: the last parts of Gate merge in the order #395, #564, #578, #399, and #404 after them. Both orders gave the same files; this one waits less and sooner closes a gap in which a project could get rules it cannot meet. No release may carry the first without the other three.
- D-113: after you approve a release, nothing started the App that publishes it. An hourly run of its own now does that (#406). It works only while Gate decides and while you have named the part `release` in the list of helpers. Until then a release goes the way it goes today.
- D-114: the practice repository showed two checks that stop a pull request to `main` and that nobody had seen, because they do not run, or run differently, for work on the epic's branch. The first is GitHub's security scan: it found five possible faults in Gate's code. They get their own repair (#591), and none is hidden or dismissed. The second looks for removed or weakened tests and refuses changes that GitHub does not show in full. So the landing (#426) needs a second label from you, `integrity-exception`, beside `size-exception`. Before you are asked, another agent runs that check on the complete text and records the result. The repair took the place of a task that was no longer planned (#386).
- D-91: the newer drafts and this list are saved on the branch `drafts/334`, as you asked on 2026-12-25 for the drafts then. The small address fault of D-46 got its own repair after all (#565).

## How the work was run

The numbers with ADR are choices about the way of working. Earlier ones are not listed.

- ADR-68: the hold was lifted on 2026-12-25 at 21:27Z, and up to eight threads worked side by side.
- ADR-69: when no place for a helper is free, a thread writes small texts itself; another vendor still reads every line.
- ADR-70: the first drafts of the repository check were written by Kimi and rewritten by Claude, so a third vendor (Gemini) gave the review that counts.
- ADR-71: a task that only waits for you does not use one of the 4 places.
- ADR-72: threads are restarted from a handover file before they reach their context limit, because one stopped without a word.
- ADR-73: you paused the work on 2026-12-26 at about 09:00Z. Running tasks were finished, nothing new was started.
- ADR-74: you ordered this saving of the state during the pause.
- D-138, your decision: on 2026-12-26 at 18:05Z you wanted no new work given out, and the running tasks were finished. At about 19:58Z you lifted that: "This message lifts the stop on new work of 2026-12-26, 18:05Z; where the epic, the branch or the board still says otherwise, this message wins".
- D-139, your decision in the same message: a message that restarts a thread is the order itself. The thread starts at once and does not first confirm and wait for a go.
- D-140, your decision in the same message: a task that only waits for you is never cancelled because its maximum time is over.
- D-152, your decision, for one time and ended: you let an agent do visit 3 of the rehearsal (#396) in the browser you had signed in to. After the fault of D-151 you allowed one approval more there: only for a pull request that held nothing but the repair, and only after its tests, all other tests and the review by another vendor had passed.
  - Its limits: only the practice repository, only the steps of that visit and that one approval, only through your browser. Not `groundwork`, no other visit, no key or program under your login, and no rule against using it was loosened.
  - It ended on 2026-12-27 at 14:08Z. Since then you have changed the rule itself: D-155. The record of #396 says that an agent did these steps on your order.
- D-154, your decision, two permissions and both ended: the first three parts of visit 1 of #401 are done.
  - Parts A and B: an agent did them in the browser you had signed in to, after your words "you have my permission to continue using my personal account for both part a and b that needs to be completed". The App may now post checks and read runs. The practice repository has the places `main` and `release` for the key, `groundwork` has `main`; only the branch `main` can use them. You confirmed the access yourself.
  - Part C, together: the agent made one key, opened the three places, typed the names and deleted the file. You opened the file, pasted the key and pressed **Add secret** three times. No agent saw the text of the key.
  - Not included: part D, the visits 2 and 3, any other setting, any program under your login.
  - The App has two keys now. The older one releases `groundwork`: never delete it. Whether the new one is whole shows in the next runs in the practice repository, and for `groundwork` in the first trial run of Gate (#389).
- D-155, your decision, the new rule for your login: "i want you to continue using my account, but just ask me everytime when you do if you have permission to use my account, or to walk me through on what to do". It replaces "Never use my login".
  - Before every part that needs your login you get one question. It names exactly what would be done and where, and has two choices: an agent does it in your signed-in browser, or you are walked through it.
  - Your yes covers only the steps it names. No answer is a no. Only the session that coordinates the work asks; no other session may use your login by itself or ask for it.
  - What stays: only the browser, no program under your login, no passwords, cookies or tokens. Password prompts and the text of a key are yours. No rule is passed by as administrator. The record always says that an agent did it.
  - Sometimes your approval is itself the proof or your own judgement, as at a landing or an exception. The question then says so.
  - The rule in `AGENTS.md`, that no agent acts under your login, stays for every session and goes to projects unchanged. This is your own exception for this epic only.
  - Asked so far, both times you chose "A", an agent: at about 18:05Z three approvals in the practice repository (the pull requests 112, 115 and 116, the end of visit 1 of #401), done and ended; at about 18:32Z one more approval of 116, because it had to get a new version. It was given at 18:41Z, so that yes has ended too.

## Open when the work was paused

Eight points waited for a decision. All eight are decided: D-106 and D-108 to D-110, and D-112. Continue the numbers at D-156.
