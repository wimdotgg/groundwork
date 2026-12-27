> Saved 2026-12-27T15:01Z from the worktree of the thread. `.artifacts/out/` is this folder. `review-brief-7.md` lies here; the other briefs, `scratch/` and the tools exist only in that worktree. The note stands in #401 since 2026-12-27.

# Handover p401-1 (#401 with the probes of the former #420; papers only, no claim)

State 2026-12-27: the user lifted the pause on 2026-12-26 at 19:58Z. Papers and rebuild are prepared, nothing is written to GitHub or either repository. Waits for `CLAIM 401` from the coordinating session, after #396 has merged.

**First step at CLAIM 401:** `claim-401.md`: read again, merge F4, `drill/rebuild.mjs`, `drill/test.sh`, then one review by Kimi with `.artifacts/review-brief-7.md`. The owner gets no page before that review has passed. S merges only after the drill run of #399 (D-150). All owner steps stay with the owner: the visit of #396 done by an agent was a one-off.

Files, all under `.artifacts/out/`:
- `sitting.md` owner page, 115 clicks, 118 if repositories are picked: visit 1 66/69 in four parts, visit 2 43, visit 3 6; taking back 46
- `clicks.md` every click sorted, permission per moved step, ideas not taken, what is unproven
- `stage-5.md` (A8, A10, AC6) and `stage-6.md` (A15, A18): runbooks and records, 385 lines together
- `claim-401.md` **start here at the claim**: what to read again, how to rebuild S
- `issue-401-note.md` note to post at the claim; `extra-questions.md` the four questions
- `drill/rulesets/`: four files for visit 2, and `main-with-queue.json` for a failed A8
- `drill/.github/` new files of S, `drill/texts.mjs` issue and PR texts, `a15/` two workflows, `check.mjs` offline checks
- `drill/setup.diff` rehearsal on 991156d, never apply it; `drill/visit/` the owner's six files, also from the rehearsal
- `drill/rebuild.mjs`, `drill/test.sh`, `drill/integrity.mjs`: make and test S

Repair of #396 (unfinished "waiting" check, overseer 2026-12-27): S keeps the drill's five repaired files; `rebuild.mjs` stops when they are missing or differ. Probe PRs start from fresh commits after S (rule in `stage-5.md`).

Changed on 2026-12-27: A19 is answered (an import over an existing name is refused), so visit 2 renames, imports, waits for the read-back and deletes. The page names the bypass lists. S takes its files from the epic commit of the drill's last refresh, not from today's `epic/334`. The two D-150 lines of `drafts/334` are in the local papers.

What changed in the plan:
- `GATE_MODE` and the public client ID stand in the drill's files, so the owner sets no variable. The key stays the owner's.
- F4 is new (the `fix`), merged before S. F1 is a Chore now. The first release PR (R1) is opened before visit 2 and approved there.
- The refused merge of a release PR moved from R1 to R2 (10.7). 10.3 records mergeStateStatus; BLOCKED goes to #406.
- Visit 1 has parts A to D, each can be the last of the day; only C holds the key file. B and C also make the environment `main` in `groundwork` with the same key (ADR-118, for #426).
- The owner creates the environment `release` in visit 1 and sets `GROUNDWORK_READY` in visit 3. The plan does not need them before: `probe-release.yml` runs alone. Both stay for #408.
- #588 is merged: landings approved in visit 2 need no second approval.

Review: four rounds by Kimi, the last one fail with two MUST, both repaired and not read again. Those places and everything of 2026-12-27 are read once, with `setup.diff`.

Tested: Full suite 3205 of 3205 in 86 files, the 99 tests of the five touched files, actionlint, zizmor, `verify`, size and integrity pass. `rebuild.mjs` also ran against a local copy with a fake F4, and stopped as it should on a second `fix` and on an unknown edit.

Not proven: click counts and button names (read, not clicked); whether the App is installed on all repositories; whether GitHub takes an import that names an App without statuses:write (0.4); the words on the import form for an App that may always bypass.

Facts for other tasks:
- #426, #389: deleting the newest App key kills the keeper secret in `groundwork` too. The first shadow sweep of #389 is the first proof that the key there is right.
- #408: the release lane of #406 reads `GATE_MODE` and `GATE_SWEEP_LANES` as repository variables; this plan sets neither.
- #406: a release PR reuses its branch name, so older heads of that branch count as seen for 15 minutes before an approval.
- #404: a keeper merge can carry Co-authored-by lines although the message is empty.
- #389: GitHub's picker for a check's App asks for statuses:write; importing the rule by App number avoids it, if 0.4 passes. The two variables of Gate are used for the first time in groundwork.
