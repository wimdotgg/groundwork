> Saved 2026-12-27T17:58Z from the worktree of the thread, while #401 is claimed: that copy is newer. `.artifacts/out/` is this folder `issue-401/`. ADR-125 and ADR-126 there are D-154 here. Who does the owner's steps that are left is asked for each part (D-155).

# At CLAIM 401: read again, then rebuild

`drill/setup.diff` is S on the drill's `main` 6453653, with its final `bootstrap-sha`. Make it again with `drill/rebuild.mjs` when that `main` has moved; if the new diff differs only in the hashes of its `index` lines, the review still counts.

**Parts A, B and C are done** (2026-12-27, in the owner's session, ADR-125 and ADR-126, who did what stands in `stage-5.md`; before and after in `.artifacts/scratch/visit1-before.txt` and `stage-5.md` 0.1, 0.2). Both orders have ended. Part D and visits 2 and 3 still need the owner's login: before each part the coordinating session asks whether an agent does exactly the named steps in the signed-in browser or the owner is walked through them (D-155).

## Reviews

Passed: Kimi (k-pro), round 2 of 2026-12-27, on `setup.diff`, all of `sitting.md`, `stage-5.md` 10.8 and every change since round 4. The owner may get the page once its links are filled in. Only a changed difference is read again.

Why 3.1 of the page and 10.8 say "delete nothing": `groundwork` releases with its own `GROUNDWORK_READY` (its release job ran on 2026-12-02 in run 46989718862). Deleting it there stops the real releases.

## Read again, in this order

| What | Where | Why |
|---|---|---|
| Is #396 closed as completed, and its PR merged | issue, PR #611 | Nothing starts before |
| Is the drill run of #399 recorded | the PR of #399, AC6 | S merges, and visit 2 begins, only after it (D-150): it posts Gate as App 15368. Parts A to D of visit 1 may come earlier. It merges a practice PR, so `main` of the drill moves: if S was approved before, update S and check that the approval still counts |
| `main` of the drill, open PRs, armed or queued PRs, open issues | the drill | Base of S; every practice PR must be closed |
| Rulesets: IDs, names, one per name, every rule | the drill | The page names 30628001 (`main`) and 30631692 (`epic-branches`), live on 2026-12-27 at 15:08Z. The two files for `back` equal them; GitHub adds `dismissal_restriction` (off) and an empty `required_reviewers` by itself |
| A19 | `docs/overhaul/cutover-gate.md` | Answered 2026-12-27: refused, "Name must be unique". The page has this one way only; check that the merged record says the same |
| Bypass list of `main` as the owner saw it | same record | Must equal `1-main.json` |
| `gate.yml`, `gate-sweep.yml`, `gate-sweep-pr.yml`, `gate-signal.yml`, `ci.yml` of the drill and of `epic/334` | both | The mode lines, the stand-in token, new jobs or permissions since #395 |
| `apps.release`, `legacyEpics`, `checks.required`, limits | `config.json`, both | Gate's rules for S, X, Y and R1 |
| Is the repair of the unfinished check on the drill's `main` | the PR of #396 in the drill | Gate left a "waiting" check unfinished, and GitHub then blocks the PR for ever. Yes: drill PR 106, commit 4718b2a, seven files. S keeps the drill's `post`, `gate-result`, `observe`, `main` and their tests, never the versions of 4c963b5 |
| The drill's own edits | `rebuild.mjs` | It stops when the drill differs from its refresh commit in any file but the 11 it knows |
| Rulesets files and `settings.json` of `epic/334` (#608, #612, #614 merged since) | `.github/groundwork/` | `1-main.json` and `2-epic-branches.json` must match them; main without queue and strict, as #401 asks. `main-with-queue.json` is a copy of today's file, for a failed A8 |
| `version.txt`, manifest, tags, releases | the drill | 0.11.2 and 0.12.0 on the page and in the runbook |
| `release-please-config.json`, `release-please.yml` | the drill | `bootstrap-sha`; the release job still wants `GROUNDWORK_READY`, the environment `release`, `RELEASE_APP_CLIENT_ID` and `RELEASE_APP_KEY`, and its runs still end skipped. On 2026-12-26 the file equals `epic/334` |
| Environments of the drill | the drill | None on 2026-12-26; visit 1 creates two |
| Environments of `groundwork`, and `environment: main` in the workflows of its `main` | `groundwork` | `admin` and `release` only, and no workflow uses `main` (read 2026-12-26). If #426 landed first, part B3 has to be read again: Gate would use the key at once |
| Is there a branch `release-please--*` already | the drill | Its old heads would count as seen by the owner |
| `uses:` pins of checkout, setup-node, create-github-app-token, release-please | `epic/334` | The probe files use the same SHAs |
| `scripts/gate/clean-update.mjs`, `scripts/lib/approval-view.mjs` | `epic/334` | The 15 minutes and the sync rule of the runbook |
| The App's permissions | `GET /apps/wimdotgg-release` | Today: Contents, Issues, Pull requests write, Metadata read |
| `main` of `groundwork` and its pins | `groundwork` | `KIT_SHA` of A15; today ea455381 |

## Rebuild

1. Merge F4 in the drill. `BEFORE` is 6453653cc9f266f3a8766858534ee030af2b8563, the drill's `main` when #396 was done there. It stays right when the run of #399 merges its `chore`: the notes do not show that. So the reviewed `setup.diff` stays the same.
2. `node .artifacts/out/drill/rebuild.mjs CLONE BEFORE`, CLONE being a fresh clone of the drill. It pushes nothing. It finds the `epic/334` commit of the last refresh by itself, takes 10 of the 11 stand-in files back from there, removes only the stand-in edits from the drill's own `sweep.test.mjs` (the repair is in it too), sets the mode and client ID lines and their tests, adds the probe files and `bootstrap-sha`, and writes `drill/setup.diff` and the owner's six files into `drill/visit/`. It stops on: a repaired file that is unrepaired on `main` or differs between S and `main`, a second refresh of the drill, another file changed in the drill, a line it cannot find exactly once, a second `fix` or `feat` after BEFORE, more than 400 lines or 20 files.
   Not from today's `epic/334`: `check.test.mjs` there already tests `gate-rules.mjs`, which the drill does not have.
3. Read the lines it prints: they are the whole difference between S and `epic/334` in those files. Expected: mode twice, client ID twice, one `if`, four lines in two tests, and the repair in `sweep.test.mjs`.
4. Tests, `T` = `sh .artifacts/out/drill/test.sh CLONE LOGS`: `T checks .artifacts/tools/al/actionlint.exe .artifacts/tools/zz/zizmor.exe` (half a minute; `post.test.mjs` and the five touched test files, actionlint, zizmor, `verify`, size and integrity). Then `T a` and `T b` side by side: the full suite, about 5 to 10 minutes.
5. Compare `drill/visit/back/` with the live rulesets, field by field.
6. Only what differs from the reviewed `setup.diff` goes to Kimi again.
7. Fill the links of `sitting.md`, then the page. The note `issue-401-note.md` stands in the issue already.
8. Both records stay under 400 lines together when filled in: 385 now. Results replace `pending` in place; raw output becomes a link.

**Order with #399 (D-150):** S may be opened, reviewed and approved before the drill run of #399 is recorded. It merges, and visit 2 begins, only after it. That run merges one `chore`, which the release notes do not show.

**Result, 2026-12-27:** on 6453653: 378 lines in 16 files, tree 7ae1f8ad. Full suite 3209 of 3209 in 86 files, the 114 tests of the touched files, actionlint, zizmor, `verify`, size and integrity pass. Logs: `.artifacts/scratch/logs2`.
