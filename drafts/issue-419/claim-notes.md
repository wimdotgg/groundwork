# Claim notes for #419

> **2026-12-28, D-174: build `419.patch` again.** It no longer applies: on 0ee94c7a, with #409 and #620 merged, it conflicts in `docs/adopt.md`, `docs/setup.md` and `docs/spec.md`, and after #408 in `docs/overhaul/log.md` too. This wins over the paragraph on its base.
> - **Old texts that #409 has changed:** in `docs/adopt.md` the lines "On is not available yet" and "This is what #416 ..."; in `docs/setup.md` step 3 of "Existing repositories"; in spec 14.5 the first paragraph and the one on "On".
> - **After #615** `docs/adopt.md` says in two places that the drill has not passed on a live project yet. Once it has, this task corrects both. The issue has a note on it, and on what the sitting has to show of #620.
> - **AC10 is new:** #342 is closed as completed, with its seven answers in the log. Before, #409 checked that. The runbook needs a step for it.
> - **#408 merges after #409 and before this task,** and `tools/edits-for-419.txt` in `drafts/issue-408/` stays the source of the 19 edits.

**Base of `419.patch`:** `epic/334` 2e2e7e17 with the whole row of `trees.md`, end tree `63cb2b8364e3`; with the patch `b97aea01144b`. On 2026-12-28 two context lines in `docs/adopt.md` followed the new words of #609 and #615 (D-170); no added or removed line changed. #408 is not in it. `git apply --index 419.patch`. Since D-171 the gate of stage 6D is in #434: the line of the patch for `docs/overhaul/log.md` that names #397 as the next user of the small project has to name #434; change it at the claim.

## Order at the claim
1. All of #409, #620, #416, #604, #605, #609, #615, #399, #598 and #408 merged. Where merged sentences differ, the merged text wins.
2. Check that the issue has the texts of `issue-text.md`.
3. Run `node tools/rehearse.mjs X OUTPUT_FOLDER` on the merged code; every row says `ok`. Compare each sentence of `docs/adopt.md` on `gw on` and `gw drill` with its outputs `5-on.txt` and `6-drill*.txt`.
4. The patch holds the 19 edits of the spec that come from #408 (D-168), and the rule on names of D-165. #408 merges first and touches the same file: where a line conflicts, `drafts/issue-408/tools/edits-for-419.txt` has the 19 edits as old and new texts. In `docs/setup.md` one line around a change still says "Generate a private key", because the file says so today; #408 changes it to **Credentials**, **Key pairs**, **New key**. Take the text of #408 there.
5. The question of D-127 and visit 1, then the runbook, steps 0 to 8. AC8. Fill the gaps, only from saved evidence or live GitHub.
6. `git grep -n 'GAP 419' docs` prints nothing before ready.
7. No code, so no failing test first. Full suite in two groups, `plan-lint` once in the background.

## Touches
As in the issue: `docs/adopt.md`, `docs/setup.md`, `docs/spec.md`, `docs/overhaul/log.md`, `AGENTS.md`. The last one is a protected path; into `epic/334` it needs no approval.
- The guide names `.github/groundwork/templates/epic.md` nowhere yet, and `scripts/groundwork/stubs/setup/epic.md`, which #436 deletes, neither (D-147).
- Section 7.1 of the spec still says that `accepted` approves an Epic. Its new text is in #408.
- #408 names the `look-*` files in section 3; add here what is still missing.
- #343 has the type Feature, not Epic, so this session closes it, as with #339.

## Every criterion: its proof, and the step that gives it
V = visit in `sitting.md`, R = step in `runbook.md`.

| AC | Proof | Step |
|---|---|---|
| 1 | Log, "Early Look": filled from the merged `docs/overhaul/conversion/look.md` | none, in the patch |
| 2 | Test names in the log, "Evidence from the tests", and live: a decision of each kind, refusal after a moved head, old issues and `old-work` unchanged; children closed, read back | in the patch; R3.2 to R3.4, R4.1, R8 |
| 3, repository and Look | A public repository with only a README, two equal reports without a blocker, `project-main` listed as the project's own | V1.2, R1.5, R2 |
| 3, owner checks of unreadable fields | The owner's words on the release App's installation and on the secrets; after the install also on the six points about workflows, with the agent's three answers before them; one comment holds all eight | V1.6, V2.3, V2.4, R4.7 |
| 3, install | One pull request with `keep`, `merge` and `add-beside`; the project's checks red, then green after the second commit | R3.4, R3.5, V2.1 |
| 3, import | Six rulesets read back, five from the files | V2.4, R5.3 |
| 3, drill | Its last output, "passed": forbidden merge and tag, missing signal, forged Gate, squash texts, clean-up; GitHub's "2 of 2" | R6.2 to R6.5 |
| 3, no admin | Two installations, environments, no run of `admin-run` | V1.6, R4.6, R6.5 |
| 3, test and release path | `checks.required` names `test`; `Check` runs and is not required; `pr-metadata.yml` with its jobs `PR metadata` and `pr-size` is absent; `release-please.yml` skipped | R3.5, R4.1, R6.7 |
| 3, the drill repository | Two equal reports, each blocker explained | R0.4 |
| 3, D-160 | The way back of `gw on` names five `groundwork-` rulesets; with `groundwork-main` off, `project-main` still holds | R4.9, V2.5, R5.4 |
| 4 | Look refuses before the installation and works after it; the job off `main` is refused; `winzelle-projects` equal before and after, read only | R0.3, V1.1, R1.2, R4.4, R0.5, R8.1 |
| 5 | `419.patch`; every documented command followed against the record | R8.3 |
| 6 | Log: children, counts, outputs, way back of the rules and of the files, seven answers | V2.5, R5.4, R7, R8 |
| 7 | `release 419 --merged`, then close #343; the repository stays for the gate in #434 | after the merge |
| 8 | List of the open tasks of #344, `plan-lint` exit 0 | R8.2 |
| 9 | `next` before the approval names the missing step, after it offers the task, `claim` accepts it; its pull request is complete although the project keeps its own template | R5.2, V2.6, R6.6 |

A failed step of the drill, which names the project's rulesets as staying on, is shown by the rehearsal only: live it would need a broken rule on purpose.

## Marked gaps
41 before, 38 now. Closed: 419-2 (sentences on `gw on` and `gw drill` compared with their real output), 419-13, 14 and 15 (test names), 419-17 (`gw on` without `adoption.json`), and the first half of 419-10, 419-12 and 419-16. New for D-160: 419-42 and 419-43. The rest needs the sitting, a merge or the day of the claim.

## Not proven, only the sitting can show it
- The question of D-127: whether the install page offers the personal account after **Make public**, and what that button asks.
- Whether the link with account and repository filled in works for our Apps; without it visit 1 has 8 clicks more.
- Whether GitHub accepts the six import files on a personal account, and whether **Create** stays on the page of the new ruleset (2.5 counts on it, else one click more).
- `/issue-types` on a personal account: the rehearsal answers with an empty list. A refusal there stops the drill before any write.
- **GitHub's words for a forged Gate beside a missing `test`** (step 4 of the drill). No check of the project starts there any more: the forged commit has `[skip actions]` (D-170). What counts: "2 of 2 ... are expected", an answer that names a missing `Gate`, or the documented sentence about the wrong App. With other words the step stays "not proven" and #615 needs another repair. The states: `../issue-609/refused-merges.md`.
- That a workflow `on: create` starts from a new branch whose commit has `[skip actions]` (runbook 6.2). If it does not, step 4 stays at "has no forged Gate yet", a finding for #615.
- That Gate's workflows work in an installed project, with the key in the environment `main`.
- Every click count and time: read from the steps.

## Size
200 changed lines of 400, the edits of D-168 included. The filled gaps need about 40 (rows in the tables of the log, longer lines). Then about 160 stay free. If the log entries of the tasks do not fit, link them in the PR.

## Review
Kimi k3.1-pro, three rounds: fail (6 findings, repaired), fail (one repaired, two declined with evidence, which round 3 accepts), pass. Its one minor finding of round 3, when `kit-update` gives `notices[]`, was repaired afterwards in its own words and not read again. The changes of 2026-12-28 for D-170 (runbook 6.2 and 6.3, the point above) were read by Kimi with the texts of #615.
