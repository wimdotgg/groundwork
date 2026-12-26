# Decisions made for you on epic #334 (D-43 to D-114)

This continues the list D-1 to D-42 in `decisions-for-the-owner.md` beside it. The numbers only help to find a decision again. There is no D-66.

- Words used: Gate is the new single merge check. The practice repository is `wimdotgg/groundwork-drill`. The repository check (Look) reads a project and changes nothing. The sweep is the hourly run that finishes approved work.
- Nothing here was switched on, no setting was changed, and your login was not used.
- State on 2026-12-26 about 10:00Z: the work is paused on your word. Gate's rules are merged into the epic's branch and switched off. You gave the three approvals in the practice repository at 07:17Z. The next step only you can do is one approval there, after #392.

## Worth a second look

- Accept a risk: D-46, D-52, D-65, D-72, D-74, D-80, D-84, D-95, D-99, D-105, D-106.
- Change how you will work: D-64, D-67, D-69, D-70, D-83, D-85, D-92, D-94, D-96, D-99, D-100, D-109.
- One review round more than the limit: D-57, D-63, D-82, D-95, D-103.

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

## Reviews and dependency updates

- D-46: two late outside reviews found three small defects. None lets a wrong change through or loses data, so they got no task of their own at first (see D-91).
- D-57: the script that runs after your three approvals got a fourth review round, because an error there would cost you a second visit. It failed again, so the steps are run by hand from a checked list.
- D-69: the reviewer's list now includes dependency updates and marks one for merging only after a second agent has reviewed it.
- D-81: that list merged first without the rule of D-52; a small task (#542) added it afterwards. It is merged.
- D-82: one part of the status command got a fourth, narrow review of a one-line repair. It passed.
- D-103: the coordinating session allowed one fourth review round each for #388 and #552. In #388, judge and post could have run in different modes; in #552, a silent failure gave no reason and a test that ships to projects needed the installer, which does not ship. Both were new findings with small repairs. Three rounds stay the rule.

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

## Order of the work

- D-53, D-56: Gate's settings no longer wait for the repository check. The order became #382, #402, #412, #413. All four are merged.
- D-54: if changing the target branch cancels an approval in the practice repository, the last approval goes to the most important test, the one with a hidden change. The record then says what was not tested.
- D-71: labels in place of issue types (#412) did not wait for the first real run of the repository check.
- D-76: approved plans decide what is next (#398) without waiting for a task that needs you (#393). That freed three more tasks.
- D-104: refreshing the drill repository for #392 and #396 needs two things that a real project does not: its copy changes the expected values in the tests that compare the keeper's name, App and workflows (nothing deleted or skipped, named in the evidence), and the owner adds `size-exception` before approving, because the refresh is about 18,000 lines. An agent creates that label in the drill and never applies it.
- D-107: the rehearsal (#396) cannot show a pull request by the real release App, because the practice repository has no key of that App before the visit for #401. The rehearsal replays it from saved examples and says so; the visit for #401 shows it for real. Three of your steps leave the list for the switch-on (#389): the App's permission to post checks moves to the visit for #401, the environment and its key to the landing (#426).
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

## Open when the work was paused

Eight points waited for a decision. All eight are decided: D-106 and D-108 to D-110, and D-112. Continue the numbers at D-115.
