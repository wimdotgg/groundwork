# Stage 6C: converting `winzelle-projects` (#428 to #431)

> Saved 2026-12-28. The texts of `issue-corrections.md` are written into #345 and #428 to #431, and as notes into #419, #604 and #615; the live issues win. Decided since (D-160): #615 was repaired before its claim and has merged, #419 gets a ruleset and a PR template of its own, and `claim` with a project's own PR template is #620, before #419 (D-163, D-166). The papers follow it since 2026-12-28: the project's template stays, its three questions go into groundwork's copy. `tools/project-commit.mjs` was changed for that and has not run since; `evidence/project-commit.diff` shows the older way. The questions in `decisions.md` are asked only when this stage is next and nothing else is left in the epic (D-164). Not saved, because they hold texts of the project's issues: `out/`, `cache/`, `src/`; `tools/corrections.mjs` reads `src/`, so it does not run from here.

State 2026-12-27: papers ready, no claim. **Start with `findings.md`.** Added 2026-12-29, seen live in #419: the last part of `findings.md`; the steps stand in `runbook.md` and in the notes of each task. The stage waits for #397 (D-171) and for `wianvdm/winzelle-projects#129`; #426, #389 and #427 are closed, and `v0.12.0` (2021b727) is out since 2026-12-30.

| File | For |
|---|---|
| `findings.md` | what was tried on which code, and what has to be repaired where |
| `decisions.md` | the owner's list: Q1 to Q9, then one line per file, label and ruleset |
| `runbook.md` | the rehearsals and the way back; also the live run |
| `visits.md` | ten visits of the owner, each with undo and what a yes covers |
| `issue-corrections.md` | exact old and new texts for #345, #428 to #431, notes for #419 and #615 |
| `428/` to `431/` | notes per claim, open facts marked `[GAP ...]` |
| `tools/` | the scripts; `project-commit.mjs` and `compare-issues.mjs` are used live, the others repeat the trials |
| `evidence/` | outputs |

**What each task gives the next**

| Task | Needs | Gives |
|---|---|---|
| #428 | #397 closed, release of #427, Apps of #419, drill of #615, #129 closed, provisional decisions | Two proven runs and ways back |
| #429 | #428; the rehearsed decision file | Exports, final decisions, "no deployment on a push" |
| #430 | #429 | Merged install, key in place, `GATE_MODE` active |
| #431 | #430; one PR that Gate passed there | On, drill "passed", first issue, stage closed |

**Prepared today:** Look, all previews, the decision file, the project commit, On's three files, the pick-up preview, the git part of the way back. **Not possible before the release and the Apps:** everything that writes to GitHub.

**To repeat the trials** in a folder with `scratch/kit-b` (the kit, tagged `vX.Y.Z` locally), `scratch/target` and `scratch/installed` (clones of the project, the second with `npm ci`): scripts 1, 2, 9, 4, 6, 7, 10, 3, 5, 8. The first run records answers of GitHub and needs the wrapper; it only reads. `out/` and `cache/` then hold texts of the project's issues: do not publish them.

**Review:** Kimi, three rounds: 9, 10 and 3 findings, all repaired. The three repairs of the last round were not read again: `runbook.md` 4.4 and 7.7, `431/claim-notes.md` order 2, and the Outcome of #430 with one line of the note for #431 in `issue-corrections.md`.
