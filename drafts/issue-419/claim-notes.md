> Decided since (D-178): visit 1 is asked for beside visit 2 of #408, before the claim of #419, as a page and a question of its own; visit 2 of #408 goes first, and a no to one does not stop the other. So visit 1 comes before steps 1 to 6 below, and AC10 is read after it. The texts of `issue-text.md` are in the live issue, joined with what stood there.

# Claim notes for #419

**Base of both patches:** `epic/334` 0eb997bf with the two patches of #408 as p408-1 has them (tree `ce2548cbcdea`). `git apply --index 419-tests.patch`, commit, then `git apply --index 419.patch`, commit. Trees: base `ce2548cbcdea`, after the tests `9b26b8cd82e3`, after the change `4093ca0d9a5c`.

## Order at the claim
1. #408 merged; everything else is. Where merged sentences differ, the merged text wins. #408 fills its own gaps in `docs/overhaul/log.md` right above our entry: apply with `--3way` if that conflicts, and keep both.
2. Check that the issue has the texts of `issue-text.md`.
3. Two commits on `issue/419`: the tests (4 red: "#419 a branch ruleset of On counts only when ...", "#419 a finished drill does not say passed ...", "#419 the refusals that ask the owner ...", and "#604 the command runs with a token ..." for the changed hint), then the change. Full suite in two groups, review of what differs from the reviewed patches, push, `Check` green. **The sitting runs on this head** (runbook 0.2): the drill has to hold D-176, and `epic/334` gets it only with the merge of #419.
4. Run `node tools/rehearse.mjs X OUTPUT_FOLDER`; every row says `ok`.
5. The patch holds the 19 edits of the spec that come from #408 (D-168), and the rule on names of D-165. Where a line conflicts, `drafts/issue-408/tools/edits-for-419.txt` has the 19 edits as old and new texts. Two of them read a little differently in the patch: the layout has a line more, for `on.mjs` and the drill, and `notices[]` of `kit-update` says when it comes.
   Since 2026-12-29 (D-180) `edits-for-419.txt` in this folder holds three more edits from #408, 10 lines, not in the patch. The file of the same name in `issue-408/tools/` is the older one with the 19. On `issue/408` 22ec921e `419-tests.patch` applies and `419.patch` conflicts in one place of `docs/spec.md`, the list of files in section 3, because #408 gave up its lines there; they go to #427.
6. AC10, then what runbook 0.7 lists, the question of D-127 and visit 1, then the runbook, steps 1 to 8. AC8. Fill the gaps, only from saved evidence or live GitHub.
7. `git grep -n 'GAP 419' docs` prints nothing before ready. Suite once more if anything but documents changed; `plan-lint` once in the background.

## Touches
`docs/adopt.md`, `docs/setup.md`, `docs/spec.md`, `docs/overhaul/log.md`, `AGENTS.md`, and new for D-176 `scripts/groundwork/live-rules.mjs`, `on.mjs`, `drill.mjs`, the tests of these three and of `drill-merges.mjs`, and `scripts/gw.mjs` (one hint that names this task as open); for D-177 `scripts/gate/main.mjs` with its test. No other open task names one of the scripts in its Touches; only the stage issues #342 and #343 name `gw.mjs` (read 2026-12-28). `AGENTS.md` is a protected path; into `epic/334` it needs no approval.
- The guide names `.github/groundwork/templates/epic.md` nowhere yet, and `scripts/groundwork/stubs/setup/epic.md`, which #436 deletes, neither (D-147).
- Section 7.1 of the spec still says that `accepted` approves an Epic. Its new text is in #408.
- #408 names the `look-*` files in section 3; add here what is still missing.
- #343 has the type Feature, not Epic, so this session closes it, as with #339.

## Every criterion: its proof, and the step that gives it
V = visit in `sitting.md`, R = step in `runbook.md`.

| AC | Proof | Step |
|---|---|---|
| 1 | Log, "Early Look": filled from the merged `docs/overhaul/conversion/look.md` | none, in the patch |
| 11 | `live-rules.test.mjs` and `drill-merges.test.mjs` "#419 ..."; live: the field read on all five rulesets before the drill | in the patch; R5.3 |
| 12 | `main.test.mjs` "#419 ..." with 76 refusals; the check run and the comment come from one text, `post.test.mjs` | in the patch |
| 2 | Test names in the log, "Evidence from the tests", and live: a decision of each kind, refusal after a moved head, old issues and `old-work` unchanged; children closed, read back | in the patch; R3.2 to R3.4, R4.1, R8 |
| 3, repository and Look | A public repository with only a README, two equal reports without a blocker, `project-main` listed as the project's own | V1.2, R1.5, R2 |
| 3, owner checks of unreadable fields | The owner's words on the release App's installation and on the secrets; after the install also on the six points about workflows, with the agent's three answers before them; one comment holds all eight | V1.6, V2.3, V2.4, R4.7 |
| 3, install | One pull request with `keep`, `merge` and `add-beside`; the project's checks red, then green after the second commit | R3.4, R3.5, V2.1 |
| 3, import | Six rulesets read back, five from the files | V2.4, R5.3 |
| 3, drill | Its last output, "passed": forbidden merge and tag, missing signal, forged Gate, squash texts, clean-up; GitHub's "2 of 2" | R6.2 to R6.6 |
| 3, no admin | Two installations, environments, no run of `admin-run` | V1.6, R4.6, R6.6 |
| 3, test and release path | `checks.required` names `test`; `Check` runs and is not required; `pr-metadata.yml` with its jobs `PR metadata` and `pr-size` is absent; `release-please.yml` skipped | R3.5, R4.1, R6.7 |
| 3, the drill repository | Two equal reports, each blocker explained | R0.4 |
| 3, D-160 | The way back of `gw on` names five `groundwork-` rulesets; with `groundwork-main` off, `project-main` still holds | R4.9, V2.5, R5.4 |
| 4 | Look refuses before the installation and works after it; the job off `main` is refused; `winzelle-projects` equal before and after, read only | R0.3, V1.1, R1.2, R4.4, R0.5, R8.1 |
| 5 | `419.patch`; every documented command followed against the record | R8.3 |
| 6 | Log: children, counts, outputs, way back of the rules and of the files, seven answers | V2.5, R5.4, R7, R8 |
| 7 | `release 419 --merged`, then close #343; the repository stays for #434 (its AC16) | after the merge |
| 8 | List of the open tasks of #344, `plan-lint` exit 0 | R8.2 |
| 9 | `next` before the approval names the missing step, after it offers the task, `claim` accepts it; its pull request is complete although the project keeps its own template | R5.2, V2.6, R6.7 |
| 10 | #342 closed as completed, and the seven answers of the stage 5 entry | R0.1, gap 419-44 |

A failed step of the drill, which names the project's rulesets as staying on, is shown by the rehearsal only: live it would need a broken rule on purpose.

## Marked gaps
38 before, 36 now: 419-9 (the rows of the seven tasks merged on 2026-12-28), 419-12 (only #409 has a "Log entry") and 419-16 (every test name found in the merged code) are filled, and 419-44 (AC10) is new. Closed earlier: 419-2 (sentences on `gw on` and `gw drill` compared with their real output), 419-13, 14 and 15 (test names), 419-17 (`gw on` without `adoption.json`), and the first half of 419-10, 419-12 and 419-16. New for D-160: 419-42 and 419-43. The rest needs the sitting, a merge or the day of the claim.

## Not proven, only the sitting can show it
- The question of D-127: whether the install page offers the personal account after **Make public**, and what that button asks.
- Whether the link with account and repository filled in works for our Apps; without it visit 1 has 8 clicks more.
- Whether GitHub accepts the six import files on a personal account, and whether **Create** stays on the page of the new ruleset (2.5 counts on it, else one click more).
- **Whether the workflow `on: create` starts** from a branch whose file is not on `main` and whose commit says `[skip actions]`. GitHub's documentation names no condition. It is the first thing to watch (runbook 6.3).
- Whether GitHub gives `current_user_can_bypass` to the agent App for a ruleset on a personal account. It does in `wimdotgg/groundwork-drill`: `never` for 30653299 and 30653362, read by their ids on 2026-12-28; the list leaves the field out. Without it the drill refuses at once, so the session reads it right after the import (5.3).
- **GitHub's words for a forged Gate beside a missing `test`** (D-170). The forged commit says `[skip actions]`, so `test` does not run beside it. The drill counts three answers (runbook 6.4); any other stays "not proven", nothing worse, rehearsed with an invented wording. After three rounds it is a finding whose repair needs a new `X`, no new visit.
- That Gate's workflows work in an installed project, with the key in the environment `main`.
- Every click count and time: read from the steps.

- **A known limit of D-177:** with more than 50 refusals about test integrity and long paths, not every path that the owner has to name fits into the result. The limits of Gate stay as they are.

## Size
323 changed lines of 400, 15 files of 20: documents 212, the drill 81 with tests, Gate 24 with its test, the hint 6. The gaps stand in lines that are counted already, so filling them adds only the rows that are missing now. 77 lines and 5 files are free. Nothing has to move.

## Review
Kimi k3.1-pro on 2026-12-28, evening. Code and documents: pass, no finding. Papers: fail with nine findings, eight repaired, one declined: it wanted **Review changes** back, but GitHub calls the button **Submit review** now (`docs/setup.md` says so too). Round 2 of the papers left one line open (Risk, back-out), round 3: pass, no finding. D-177: fail, fail, pass in round 3; what is left is the known limit above. In all, seven reviews.
Full suite on the tree `4093ca0d9a5c`: 3,405 of 3,405, none skipped.
