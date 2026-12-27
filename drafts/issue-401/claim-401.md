> Saved 2026-12-27T15:01Z from the worktree of the thread. `.artifacts/out/` is this folder `issue-401/`; copy it there before you use the commands. `review-brief-7.md` lies here too.

# At CLAIM 401: read again, then rebuild

`drill/setup.diff` is a **rehearsal** of 2026-12-27 on the drill's `main` 991156d, with a wrong `bootstrap-sha`. Do not apply it: `drill/rebuild.mjs` makes the real one. `drill/.github/` and `drill/rulesets/` are the new files it takes.

**All owner steps stay with the owner.** The visit of #396 that an agent did in the owner's session on 2026-12-27 was a one-off (overseer).

## Reviews

Fourth round, 2026-12-27: Kimi fail with two MUST. The older finding (Cleanup 3) is repaired. (1) `GROUNDWORK_READY` typed in `groundwork`: repaired, but not in Kimi's words. Kimi has the owner delete it there; `groundwork` releases with that variable (its release job, which needs it, ran on 2026-12-02 in run 46989718862), so deleting it would stop the real releases. The page says: change and delete nothing. (2) The warning about undoing after #426 now names A, B and C, in Kimi's words. **Nobody has read these three places again** (`sitting.md` 3.1 and "Taking everything back", `stage-5.md` 10.8). The overseer has granted that they are read in the `setup.diff` review.
`setup.diff` is code and gets a review of its own by Kimi at the claim, after the rebuild on the drill's `main` as #396 leaves it. The owner gets no page of this sitting before the papers and `setup.diff` have passed.

**The reviewer's list at the claim** (Kimi, k-pro):
1. The rebuilt `setup.diff`.
2. `sitting.md` 3.1: what the owner does when `GROUNDWORK_READY` was typed in `groundwork`.
3. `sitting.md` "Taking everything back": the warning about parts A, B and C after #426.
4. `stage-5.md` 10.8: the line "Skipped".
5. What changed on 2026-12-27, after A19 was answered: `sitting.md` visit 2 (2.1 and 2.3) and "Taking everything back"; `stage-5.md` preparation 2 and 6, "Owner, visit 2", 0.4, "Names", "0.4 fails"; the sums in `clicks.md`.

The brief is ready: `review-brief-7.md` beside the handover. Fill in its two commits.

Give the reviewer this reason with 2 and 4: the owner must not delete `GROUNDWORK_READY` in `groundwork`. The release job of `release-please.yml` on its `main` runs only while that variable is `true`, and it ran on 2026-12-02 (run 46989718862). Deleting it stops the real releases.

## Read again, in this order

| What | Where | Why |
|---|---|---|
| Is #396 closed as completed, and its PR merged | issue, PR #611 | Nothing starts before |
| Is the drill run of #399 recorded | the PR of #399, AC6 | S merges, and visit 2 begins, only after it (D-150): it posts Gate as App 15368. Parts A to D of visit 1 may come earlier. It merges a practice PR, so `main` of the drill moves: if S was approved before, update S and check that the approval still counts |
| `main` of the drill, open PRs, armed or queued PRs, open issues | the drill | Base of S; every practice PR must be closed |
| Rulesets: IDs, names, one per name, every rule | the drill | `<OLD-MAIN>`, `<OLD-EPIC>`: 30628001 and 30631692 after visit 3 of #396 (14:08Z on 2026-12-27). The two files for `back` must equal the live rules. GitHub adds `dismissal_restriction` (off) by itself |
| A19 | `docs/overhaul/cutover-gate.md` | Answered 2026-12-27: refused, "Name must be unique". The page has this one way only; check that the merged record says the same |
| Bypass list of `main` as the owner saw it | same record | Must equal `1-main.json` |
| `gate.yml`, `gate-sweep.yml`, `gate-sweep-pr.yml`, `gate-signal.yml`, `ci.yml` of the drill and of `epic/334` | both | The mode lines, the stand-in token, new jobs or permissions since #395 |
| `apps.release`, `legacyEpics`, `checks.required`, limits | `config.json`, both | Gate's rules for S, X, Y and R1 |
| Is the repair of the unfinished check on the drill's `main` | the PR of #396 in the drill | Gate left a "waiting" check unfinished, and GitHub then blocks the PR for ever. S keeps the drill's `post.mjs`, `post.test.mjs`, `gate-result.mjs`, `observe.mjs` and `sweep.test.mjs`, never the versions of 4c963b5 |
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

1. Merge F4 in the drill. Note the commit of `main` before it: `BEFORE`. The repair PR of #396 has to be on `main` before that commit: as a `fix` after it, it would stand in the notes of the first release.
2. `node .artifacts/out/drill/rebuild.mjs CLONE BEFORE`, CLONE being a fresh clone of the drill. It pushes nothing. It finds the `epic/334` commit of the last refresh by itself, takes 10 of the 11 stand-in files back from there, removes only the stand-in edits from the drill's own `sweep.test.mjs` (the repair is in it too), sets the mode and client ID lines and their tests, adds the probe files and `bootstrap-sha`, and writes `drill/setup.diff` and the owner's six files into `drill/visit/`. It stops on: a repaired file that is unrepaired on `main` or differs between S and `main`, a second refresh of the drill, another file changed in the drill, a line it cannot find exactly once, a second `fix` or `feat` after BEFORE, more than 400 lines or 20 files.
   Not from today's `epic/334`: `check.test.mjs` there already tests `gate-rules.mjs`, which the drill does not have.
3. Read the lines it prints: they are the whole difference between S and `epic/334` in those files. Expected: mode twice, client ID twice, one `if`, four lines in two tests, and the repair in `sweep.test.mjs`.
4. Tests, `T` = `sh .artifacts/out/drill/test.sh CLONE LOGS`: `T checks .artifacts/tools/al/actionlint.exe .artifacts/tools/zz/zizmor.exe` (half a minute; `post.test.mjs` and the five touched test files, actionlint, zizmor, `verify`, size and integrity). Then `T a` and `T b` side by side: the full suite, about 5 to 10 minutes.
5. Compare `drill/visit/back/` with the live rulesets, field by field.
6. Kimi reviews the five points above, once.
7. Only after that review has passed: fill the links of `sitting.md`, then the page. The note `issue-401-note.md` stands in the issue already.
8. Both records stay under 400 lines together when filled in: 385 now. Results replace `pending` in place; raw output becomes a link.

**Order with #399 (D-150):** S may be opened, reviewed and approved before the drill run of #399 is recorded. It merges, and visit 2 begins, only after it. That run merges one `chore`, which the release notes do not show.

**Rehearsal, 2026-12-27:** on 991156d, taken back from 4c963b5: 378 lines in 16 files, tree 6946b5dd, before the repair of #396 and with the script before it knew the repair. Full suite 3205 of 3205 in 86 files, the 99 tests of the five touched files, actionlint, zizmor, `verify`, size and integrity pass. `rebuild.mjs` also ran against a local copy with a fake F4, and stopped as it should on a second `fix` and on an unknown edit.
