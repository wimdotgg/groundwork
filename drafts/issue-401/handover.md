> 2026-12-27T20:01Z: newer than the text below: the setup PR (112) has merged as c678179d, and visit 2 comes next. State: `README.md`.

> Saved 2026-12-27T19:05Z from the worktree of the thread, while #401 is claimed (PR #616): that copy is newer. Where the last paragraph says that part D comes next: visit 1 is done. `.artifacts/out/` is this folder. The briefs, `scratch/` and the tools exist only in that worktree. ADR-125 and ADR-126 are D-154, ADR-127 is D-155, ADR-128 stands under it.

# Handover p401-1 (#401 with the probes of the former #420)

State 2026-12-27, 17:55Z: **#401 is claimed** (PR #616, branch issue/401, claim 17:44Z, lease 4 hours after the last agent comment). No clean restart.

**Drill, all as the agent App** (clone `.artifacts/drill401/repo`, texts beside it):
| Letter | Issue | PR | Head |
|---|---|---|---|
| F4 | 107 | 111 | 97306ee71e4a7760d76ba0ba9206e4c3d421832a |
| S | 108 | 112 | 0b3cbfc0fb46bfd2b34edca0781ebfa14831891e, tree 7ae1f8ad as reviewed |
| X | Epic 109, child X1 113 | plan 115 | 6ac29b20eda476da5218526a46e378d8407c1c7b |
| Y | Epic 110, child Y1 114 | plan 116 | 0b0cd0626a3617ffdb2d0e0d64d8e2dd731718c1 |

**Merged:** 111 F4 (d9821787), 115 plan X, 122 X1, 116 plan Y (dd8c0159, ADR-129), 123 Y1 (eb58e4e3). Issues 113, 114 closed. Draft landings: X 121, Y 124. S 112 is approved (6522914174), reviewed (6522870832), Gate green.
**S IS ON HOLD** until the overseer releases it, at the latest 20:30Z on 2026-12-27 (smoke drill of #400, experiment of p-blocked). No push, label, reopen or title edit on 112, 121, 124: a second run of protected-labels on a head makes GitHub stop counting Gate there.
**After the release:** `gh pr merge 112 --auto --squash` (queue), then `sh .artifacts/drill401/practice.sh F0` and so on for F1 F2 F3 F5 F6 F7 (issue numbers in drill401/numbers.json), a reviewer session for F1 F2 F3 F5 and both landings (ready first), 0.3, 10.1, 8.15; links of F1, F5, R1 into sitting.md; files of drill/visit into Downloads\groundwork-visit; page to the overseer, who asks the user.
Review of the page for visit 2: `review-brief-9.md`, Kimi, started 18:48Z.
**Owner's login (ADR-127):** only the overseer asks the user, for each part; use it only on a yes passed on for exactly those steps.
**No `accepted` needed** for X and Y: Gate asks for it only on #334; the plan approval is enough.

Files, all under `.artifacts/out/`:
- `sitting.md` owner page, 115 clicks, 118 if repositories are picked: visit 1 66/69 in four parts, visit 2 43, visit 3 6; taking back 46
- `clicks.md` every click sorted, permission per moved step, ideas not taken, what is unproven
- `stage-5.md` (A8, A10, AC6) and `stage-6.md` (A15, A18): runbooks and records, 385 lines together
- `claim-401.md` **start here at the claim**: what to read again, how to rebuild S
- `issue-401-note.md` note to post at the claim; `extra-questions.md` the four questions
- `drill/rulesets/`: four files for visit 2, and `main-with-queue.json` for a failed A8
- `drill/.github/` new files of S, `drill/texts.mjs` issue and PR texts, `a15/` two workflows, `check.mjs` offline checks
- `drill/setup.diff` S, 378 lines in 16 files; `drill/visit/` the owner's six files, the two in `back` equal the live rules
- `drill/rebuild.mjs`, `drill/test.sh`, `drill/integrity.mjs`: make and test S

Repair of #396 (unfinished "waiting" check, overseer 2026-12-27): S keeps the drill's seven repaired files; `rebuild.mjs` stops when they are missing or differ. Probe PRs start from fresh commits after S (rule in `stage-5.md`).

Changed on 2026-12-27: A19 is answered (an import over an existing name is refused), so visit 2 renames, imports, waits for the read-back and deletes. The page names the bypass lists. S takes its files from the epic commit of the drill's last refresh, not from today's `epic/334`. The two D-150 lines of `drafts/334` are in the local papers.

What changed in the plan:
- `GATE_MODE` and the public client ID stand in the drill's files, so the owner sets no variable. The key stays the owner's.
- F4 is new (the `fix`), merged before S. F1 is a Chore now. The first release PR (R1) is opened before visit 2 and approved there.
- The refused merge of a release PR moved from R1 to R2 (10.7). 10.3 records mergeStateStatus; BLOCKED goes to #406.
- Visit 1 has parts A to D, each can be the last of the day; only C holds the key file. B and C also make the environment `main` in `groundwork` with the same key (ADR-118, for #426).
- The owner creates the environment `release` in visit 1 and sets `GROUNDWORK_READY` in visit 3. The plan does not need them before: `probe-release.yml` runs alone. Both stay for #408.
- #588 is merged: landings approved in visit 2 need no second approval.

Review: Kimi (k-pro) on 2026-12-27, briefs `review-brief-7.md` and `-8.md`: round 1 fail with one MUST ("back" in the middle of visit 2 left the `-old` rulesets), round 2 pass. It read `setup.diff`, the whole page, `stage-5.md` 10.8 and all changes since round 4.

Tested on S: full suite 3209 of 3209 in 86 files, actionlint, zizmor, `verify`, size and integrity.

Not proven: click counts and button names (read, not clicked); whether the App is installed on all repositories; whether GitHub takes an import that names an App without statuses:write (0.4); the words on the import form for an App that may always bypass.

Facts for other tasks:
- #426, #389: deleting the newest App key kills the keeper secret in `groundwork` too. The first shadow sweep of #389 is the first proof that the key there is right.
- #408: the release lane of #406 reads `GATE_MODE` and `GATE_SWEEP_LANES` as repository variables; this plan sets neither.
- #406: a release PR reuses its branch name, so older heads of that branch count as seen for 15 minutes before an approval.
- #404: a keeper merge can carry Co-authored-by lines although the message is empty.
- #389: GitHub's picker for a check's App asks for statuses:write; importing the rule by App number avoids it, if 0.4 passes. The two variables of Gate are used for the first time in groundwork.

**Visit 1: parts A, B and C are done** (2026-12-27, 16:17 to 16:38Z, ADR-125 and ADR-126; both permissions have ended). Three secrets stored, one per place, read on the pages. Key file deleted, no copy found. The App has two keys: the older one releases `groundwork`, never delete it. That the key works shows only in 0.3 (drill `main`), 10.8 (drill `release`) and #389 (`groundwork`). Next: CLAIM 401, then part D. Never the owner's login again without a new order from the user.
