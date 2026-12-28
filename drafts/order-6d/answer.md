# What of stage 6D can go before stage 6C? #397, nothing else. (p434-1, 2026-12-28)

**Verdict.** #397 runs after #427 and before #428, with AC1 to AC7 and a new AC8. Its gate (old AC8 to AC14) moves unchanged into #434, as the first commit there. #434, #436, #438 and #440 stay behind stage 6C. No success criterion of the epic changes; D-129 is read as the owner meant it: it protects the runner. Texts: `issue-texts.md` (D-171).

| Task, criteria | Needs 6C? | Why, and where it is proven |
|---|---|---|
| #397 AC1 to AC7 (old checks, E5) | **No** | E5 names no conversion. 6C installs from the release tag of #427 on `main` (`stage-6c/runbook.md` 0.3), and #397 changes `epic/334` only; the files leave `main` with #440. None of the 8 deleted files is used by a paper or script of 6C (the one name they share, `pr-metadata.yml`, is the project's own file). `checks.required` names no removed job. The tree after it: 3,263 tests green |
| #397 AC8 to AC14 (the gate) | **Yes** | AC8 wants #345 closed, AC12 and AC13 want a release, an Epic and an update in `winzelle-projects` |
| #434, #436 (runner, wizard, admin App; E9) | **Yes, by the owner's word** | Agreed answer 6 (`01-goal-and-decisions.md:99`): "only after `winzelle-projects` has run cleanly without it"; E9 says the same. The code does not hold them: no file that stays imports one that goes, and 6C never runs the admin runner. So "it still works on `main`" is no argument against the owner's order |
| #438 (guides) | **Yes** | AC2 describes the verified conversion; AC1 and AC6 describe a repository without the runner, so it follows #436 |
| #440 (last landing) | **Yes** | AC1: every other task closed. E9 names `legacyEpics` and `accepted` too |

**What moves with it**
- Links: #397 waits for #427 instead of #431; #428 waits for #397, so that the order holds by itself; #434 waits for #397 and #431. `plan-lint` on the live plan: 0 failures today and 0 with the new links; without the second link 3 (`proof/lint-orders.mjs`).
- Why not before #427: the old rules require the old jobs until #389 has switched, and AC1 and AC8 need the facts of #389 and #427. Before the landing #426 it would even take the jobs off `main` while they are required (B10).
- Owner: the same five PRs with exceptions and the same two landings. The visit for #397 comes before the ten of 6C instead of after them.
- The gate record adds one file to #434: 20 files, still within the limit.

**When may the old checks go? (new AC8, readable)** Counted since Gate was last switched on (#389, or later after a way back): at least two PRs merged on Gate alone on each of `epic/*` and `main` (#389 and #427 give both); refused first and passed later on the same head: a PR to `main` before the owner's approval (the release PR), and #397 itself before its exceptions; Gate alone in the live rulesets; one linked full sweep of the last 24 hours green, none failed; no open row under "Broken Gate".

**What gets riskier for 6C**
- The old checks come back on `epic/*` only by a revert that the owner lets in: approve, ruleset off, one merge, ruleset on. No exception is needed then. Under a Gate that still answers: size and one integrity exception. On `main` the way back works at once, until #440. Tried: no conflict after five commits of 6C, and the tree is the old one plus those commits (`tools/way-back.sh`). On that PR the old jobs judge nothing, because their scripts come from the base.
- It rarely matters: only the four records of 6C and syncs go into `epic/334` then, and they can wait for a repair of Gate on `main`.
- A repair of the kit during 6C is a Bug on `main` and a sync. Tried with five of the last drafts taken off again on `main`: #406, #615 and #620 merge clean, #405 and #425 conflict in `check.test.mjs` only, whose tests have moved. The others do not come off alone, so they say nothing.
- Nobody starts a project from `epic/334` between #397 and #440. Today's texts say so too; the time is longer now.

**Tests:** row of drafts of 11:32Z with the deletions of #397 (4a2384111400 as base): 3,263 of 3,263, no skip. The new parts of #397: `plan-lint --close` red first (13 of 90), then 90 of 90; the 27 test files that read guides or skills 1,462 of 1,462. The end of the chain, #397 to #440 with all new texts, on the current row (`epic/334` b8f2ead1, drafts b9702d7, final tree b67a48d274fb): full suite 2676 of 2676, no skip.

**Review:** Kimi k-pro, three rounds. Round 1 refuted the first version (nothing made #428 wait, AC8 could never be met again after a way back, a step was missing in the runbook); all repaired. Round 2 passed the verdict and found five faults in the texts, round 3 three more in the guides; all repaired. The three repairs of round 3 (`orchestrate/fix438b.cjs`: the config line and the labels in `setup.md`, D2 in the spec) were not read again, nor one conflict in `docs/adopt.md` that came when the row moved.

**Found on the way**
- #389, #406 and #408 say a release PR with a red old check waits "until #397". Release PRs go into `main`, where the old jobs run until #440.
- `log.md` (stage 4B, answer 6) and `cutover-gate.md` rest the way back on "the old jobs run until #397". The new text in `cutover-gate.md` corrects that.
- The owner's wish in D-164 is met as far as it can be: after #397 nothing is left that can be done without `winzelle-projects`.
