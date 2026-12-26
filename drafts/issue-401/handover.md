> Saved 2026-12-26T22:23Z from the worktree of the thread. On this branch the files of `out/` lie here in `issue-401/` itself. `.artifacts/scratch/` exists only in that worktree. In `check.mjs` a session id became `{{SESSION_ID}}`. What `issue-401-note.md` says stands in #401 since 2026-12-26.

# Handover p401-1 (#401 with the probes of the former #420; papers only, no claim)

State 2026-12-27: papers only, nothing written to GitHub or either repository. CLAIM 401 comes after #396 has merged; every earlier grant is withdrawn.

**First step at CLAIM 401:** `claim-401.md`: its review state, read again, rebuild S, then Kimi reviews `setup.diff` and the three places listed there by name. The owner gets no page before the papers and `setup.diff` have passed. `apply-settings` stays out (overseer, 2026-12-26).

Files, all under `.artifacts/out/`:
- `sitting.md` owner page, 105 to 114 clicks (118 if GitHub refuses ruleset names): visit 1 66/69 in four parts, visit 2 33/39/43, visit 3 6
- `clicks.md` every click sorted, permission per moved step, ideas not taken, what is unproven
- `stage-5.md` (A8, A10, AC6) and `stage-6.md` (A15, A18): runbooks and records, 384 lines together
- `claim-401.md` **start here at the claim**: what to read again, how to rebuild S
- `issue-401-note.md` note to post at the claim; `extra-questions.md` the four questions
- `drill/rulesets/`: four files for visit 2, and `main-with-queue.json` for a failed A8
- `drill/.github/` new files of S, `drill/texts.mjs` issue and PR texts, `a15/` two workflows, `check.mjs` offline checks
- `drill/setup.diff` is OUT OF DATE on purpose; rebuild it at the claim

What changed in the plan:
- `GATE_MODE` and the public client ID stand in the drill's files, so the owner sets no variable. The key stays the owner's.
- F4 is new (the `fix`), merged before S. F1 is a Chore now. The first release PR (R1) is opened before visit 2 and approved there.
- The refused merge of a release PR moved from R1 to R2 (10.7). 10.3 records mergeStateStatus; BLOCKED goes to #406.
- Visit 1 has parts A to D, each can be the last of the day; only C holds the key file. B and C also make the environment `main` in `groundwork` with the same key (ADR-118, for #426).
- The owner creates the environment `release` in visit 1 and sets `GROUNDWORK_READY` in visit 3. The plan does not need them before: `probe-release.yml` runs alone. Both stay for #408.
- #588 is merged: landings approved in visit 2 need no second approval.

Review: four rounds by Kimi, the last one fail with two MUST, both repaired and not read again; one of them not in Kimi's words, see `claim-401.md`. The overseer has granted their reading in the `setup.diff` review.

Tested: 70 of 70 in four test files, actionlint and zizmor, on a scratch copy of the old base (`.artifacts/scratch/S5`, 374 changed lines). The full suite runs on the rebuilt S.

Not proven: click counts and button names (read, not clicked); whether the App is installed on all repositories; whether GitHub takes an import that names an App without statuses:write (0.4); which name case applies (#396, A19).

Facts for other tasks:
- #426, #389: deleting the newest App key kills the keeper secret in `groundwork` too. The first shadow sweep of #389 is the first proof that the key there is right.
- #408: the release lane of #406 reads `GATE_MODE` and `GATE_SWEEP_LANES` as repository variables; this plan sets neither.
- #406: a release PR reuses its branch name, so older heads of that branch count as seen for 15 minutes before an approval.
- #404: a keeper merge can carry Co-authored-by lines although the message is empty.
- #389: GitHub's picker for a check's App asks for statuses:write; importing the rule by App number avoids it, if 0.4 passes. The two variables of Gate are used for the first time in groundwork.
