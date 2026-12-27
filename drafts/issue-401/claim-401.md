# At CLAIM 401: read again, then rebuild

`drill/setup.diff` is **out of date on purpose**: base, `F4`, `bootstrap-sha`, the two variables. Do not apply it. `drill/.github/` and `drill/rulesets/` are the current new files.

## Reviews

Fourth round, 2026-12-27: Kimi fail with two MUST. The older finding (Cleanup 3) is repaired. (1) `GROUNDWORK_READY` typed in `groundwork`: repaired, but not in Kimi's words. Kimi has the owner delete it there; `groundwork` releases with that variable (its release job, which needs it, ran on 2026-12-02 in run 46989718862), so deleting it would stop the real releases. The page says: change and delete nothing. (2) The warning about undoing after #426 now names A, B and C, in Kimi's words. **Nobody has read these three places again** (`sitting.md` 3.1 and "Taking everything back", `stage-5.md` 10.8). The overseer has granted that they are read in the `setup.diff` review.
`setup.diff` is code and gets a review of its own by Kimi at the claim, after the rebuild on the drill's `main` as #396 leaves it. The owner gets no page of this sitting before the papers and `setup.diff` have passed.

**The reviewer's list at the claim** (Kimi, k-pro):
1. The rebuilt `setup.diff`.
2. `sitting.md` 3.1: what the owner does when `GROUNDWORK_READY` was typed in `groundwork`.
3. `sitting.md` "Taking everything back": the warning about parts A, B and C after #426.
4. `stage-5.md` 10.8: the line "Skipped".

Give the reviewer this reason with 2 and 4: the owner must not delete `GROUNDWORK_READY` in `groundwork`. The release job of `release-please.yml` on its `main` runs only while that variable is `true`, and it ran on 2026-12-02 (run 46989718862). Deleting it stops the real releases.

## Read again, in this order

| What | Where | Why |
|---|---|---|
| Is #396 closed as completed, and its PR merged | issue, PR #611 | Nothing starts before |
| Is the drill run of #399 recorded | the PR of #399, AC6 | S merges, and visit 2 begins, only after it (D-150): it posts Gate as App 15368. Parts A to D of visit 1 may come earlier. It merges a practice PR, so `main` of the drill moves: if S was approved before, update S and check that the approval still counts |
| `main` of the drill, open PRs, armed or queued PRs, open issues | the drill | Base of S; every practice PR must be closed |
| Rulesets: IDs, names, one per name, every rule | the drill | `<OLD-MAIN>`, `<OLD-EPIC>`; the two files for `back` |
| A19: updated in place, twice, or refused | `docs/overhaul/cutover-gate.md` | Which of three lines stays in 2.1 |
| Bypass list of `main` as the owner saw it | same record | Must equal `1-main.json` |
| `gate.yml`, `gate-sweep.yml`, `gate-sweep-pr.yml`, `gate-signal.yml`, `ci.yml` of the drill and of `epic/334` | both | The mode lines, the stand-in token, new jobs or permissions since #395 |
| `apps.release`, `legacyEpics`, `checks.required`, limits | `config.json`, both | Gate's rules for S, X, Y and R1 |
| The edits p396-1 used last: `drill-edit-395.diff`, `drill-tests-395.diff`, now with `judge.test.mjs` | `drafts/issue-396/` or its record | S has to take back all of them |
| Every test that names the release App, the mode or the client ID: at least `requirements`, `sweep`, `workflows`, `judge` in `scripts/gate/`, `check` in `scripts/groundwork/` | the drill | `judge.test.mjs` is new against the old S, so 15 files may become 16 |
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

1. Merge F4 in the drill. Note the commit of `main` before it.
2. On the new `main`: take the five Gate and rules files, `config.json` and the tests from `epic/334`, then put back `GATE_MODE: active` (`gate.yml`, `gate-sweep.yml`) and the literal client ID (`gate.yml`, `gate-sweep-pr.yml`). In `gate-sweep.yml` the `if` of `plan` loses `vars.GATE_MODE != ''`.
3. Tests that change with it: in `workflows.test.mjs` the expected client ID, the expected mode line and `count(GATE, 'vars.')` is 0; in `sweep.test.mjs` the `if` of `plan`.
4. Add `drill/.github/` and `bootstrap-sha`.
5. Full suite in two groups side by side, `sh scripts/verify`, actionlint, zizmor, size and integrity. Then Kimi reviews the four points of the list above.
6. Only after that review has passed: fill the links of `sitting.md`, keep one name line, post the note `issue-401-note.md`, then the page.
7. Both records stay under 400 lines together when filled in: 384 now. Results replace `pending` in place; raw output becomes a link.
