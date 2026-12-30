# Stage 6C: converting `winzelle-projects` (#428 to #431)

State 2026-12-30T21:24Z: the rehearsal of #428 passed with `v0.12.1`, the way back included, and the copy and its key are deleted (last visit, 17:59Z to 18:14Z); the record is `docs/overhaul/conversion/rehearsal.md`, PR #671. For #430 use `v0.12.3` or a newer release: it has the repairs of "Settings drift" (#673) and of the "deployments" (#677, D-218). #429 also carries the first step of a sync, and the sync comes before #430 (D-223): `429/claim-notes.md`. Visits 1, 2 and 5 are over. Nothing is written to `winzelle-projects`. Where a live issue says something else, the issue wins. Older history: this folder's log on `drafts/334`.

## Can #428 start?

> **History:** #428 is merged (PR #671), and one rehearsal was enough (D-213). The gate on `wianvdm/winzelle-projects#129` stands at #429 now: if it is open at that claim, `needs-decision` goes on #429, without a claim.

**Yes, since the owner's answer 1A of 2026-12-30:** the rehearsal on the copy runs now, and the gate on #129 moves to #429. The table is the state before that answer. Read live on 2026-12-30, #129 last at 14:25Z:

| Entry condition | State |
|---|---|
| `wianvdm/winzelle-projects#129` closed (AC1) | **Open: 21 of 21 parts open,** last change 2026-11-30, no branch, no pull request |
| #397, #427, #615, #419, #639, and stage #344 | All closed as completed; #397 was the last, 2026-12-30, 13:14Z |
| A release with the installer | `v0.12.1`. A newer one at the claim counts instead |
| Order in #334 | This stage is next. The last thing before it, the sync of `main` into `epic/334`, merged on 2026-12-30 at 13:57Z (PR #670) |
| Decisions recorded | The owner answered all four on 2026-12-30: 1A, 2A, 3A, 4A (`questions-for-the-owner.md`). The rest is in `decisions.md` |

- **What blocks the claim:** only #129, and only by the owner's own decision of 2026-12-22. No code and no step of the rehearsal needs it.
- **Who can lift it:** the owner. They finish #129, or they say that the rehearsal may run before it (question 1, answer A). No session of groundwork can.
- **What can start without the rest:** all of #428, with that word, the other three answers and the changed AC1. It touches the copy only. #429, #430 and #431 wait for #129 in any case, unless the owner converts now (answer C).
- **Without any word of the owner:** nothing more than these papers. The local trials are repeated.

The epic says what a session does when #129 is open at the claim of #429: `needs-decision` on #429 and a dated line, no claim ("Resume here", step 4). That is the coordinating session's; not done here.

## One rehearsal (D-208)

The coordinating session decided on 2026-12-30: **one rehearsal with its way back, a second one only if the first needed a repair.** Eight visits, about 233 clicks: 142 on the copy (82, 29 and 31), 91 on the real project (12, 30, 8, 29 and 12). A second run adds visits 3 and 4, 47 clicks. Why one is enough: install, import, the whole drill and a merge are proven live in `gw-fresh-419` since 2026-12-29, a project with a ruleset and a PR template of its own. The price: the way back and the pick-up are shown live once, and a step that works only the first time shows up in the real project.

The visits keep their old numbers, because the issues name them. The texts for #428, #429 and #431: `issue-corrections-2026-12-30.md`.

## Stage 6D while #129 is open

**None of #434, #436, #438 and #440 should go first.** p434-1 decided the same in D-171 (`../order-6d/answer.md`): only #397 needed nothing of the conversion, and it has merged. The code would allow #434 and #436: no file that stays imports one that goes. The price would be the owner's own order (the admin runner goes only after the project "has run cleanly without it", E9), three criteria of #434 that cannot be met yet (AC13, AC17, AC18), and the way back of Gate: the run that brings the old checks back is `apply-settings`, which #436 deletes, in just the weeks in which the conversion depends on Gate. #438 describes the verified conversion, so it would be written twice. #440 needs every other task closed; an extra landing in between would cost the owner one more visit with exceptions and gain nothing that a user sees. What can go on: keep the drafts of the four fitting to `epic/334`.

## The files

| File | For |
|---|---|
| `findings.md` | what was tried on which code, and what has to be repaired where |
| `questions-for-the-owner.md` | the four questions for one sitting, what each answer starts, and why the other old questions are struck |
| `decisions.md` | the settled rows, then one line per file, label and ruleset |
| `428/visit-1.md`, `428/visit-2.md` | the pages of visit 1 (done on 2026-12-30) and visit 2, for the owner |
| `runbook.md` | the rehearsals and the way back; also the live run |
| `visits.md` | eight visits of the owner, each with undo and what a yes covers; two more only for a second run |
| `issue-corrections-2026-12-30.md` | the texts to change now, and those for answer A |
| `issue-corrections.md` | history: the texts of 2026-12-27, all on GitHub since 2026-12-28 |
| `428/` to `431/` | notes per claim, open facts marked `[GAP ...]` |
| `tools/` | the scripts; `project-commit.mjs` and `compare-issues.mjs` are used live, the others repeat the trials |
| `evidence/` | outputs |

**What each task gives the next**

| Task | Needs | Gives |
|---|---|---|
| #428 | #397 closed, release of #427, Apps of #419, drill of #615, #129 closed, provisional decisions | A proven run and its way back |
| #429 | #428; the rehearsed decision file | Exports, final decisions, "no deployment on a push" |
| #430 | #429 | Merged install, key in place, `GATE_MODE` active |
| #431 | #430; one PR that Gate passed there | On, drill "passed", first issue, stage closed |

**Tried on 2026-12-30:** `findings.md`, last part. **Not possible without the owner:** everything that writes to GitHub.

**To repeat the trials,** put `tools/` beside a folder `scratch/` with `kit-012` (a clean clone at the release tag), `target` (a clone of the project) and `installed-012` (another one with `npm ci`): scripts 1, 9, 4, 6, 7, 10, 3, 5, 8. `TRIAL_KIT`, `TRIAL_OUT` and `TRIAL_INSTALLED` choose other folders. Script 2 and `evidence/trees.txt` are history. The first run records answers of GitHub and needs the wrapper; it only reads. The outputs then hold texts of the project's issues: do not publish them.

**Review:** Kimi, five rounds on 2026-12-30: 10, 7, 2 and 6 findings, all repaired, then a pass without findings. Rounds 4 and 5 read the repairs of round 3, the update after the sync, the single rehearsal (D-208) and the two options of `tools/project-commit.mjs`. **Not run again after its last change of words** (who merges, in the project's `CLAUDE.md`): the installed tests. The format check passed. The page of visit 1 had three rounds of its own: 8 findings, then 1 major and 2 minor ones, then a pass.
