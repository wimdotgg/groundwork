> 2026-12-28: built again for D-161 and D-167 (no workflow skip, the sweep starts after every `gate`). Issue texts: `../shared/late-sweep-issue-texts.md`. For later tasks: `../shared/late-sweep-for-later-tasks.md`.

# #598 at the claim

Common steps: `../issue-594/claim-notes-common.md`. Waits for #404. #416 waits for this task because of `main.json`.

**Touches** (as in the issue): `scripts/gate/observe.mjs`, `scripts/gate/lanes.mjs`, `scripts/gate/lanes.test.mjs`, `scripts/gate/sweep.test.mjs` (new here), `.github/workflows/gate-sweep.yml`, `.github/groundwork/rulesets/main.json`, `scripts/groundwork/check.test.mjs`, `scripts/human/inbox.mjs`, `scripts/human/inbox.test.mjs`.

**Size:** 399 changed lines in 9 files; 1 are free. **Tree** before: `ba94e79ea20f`, after the tests: `234b1ad725ff`, after the change: `1e97e2264ba0`.

**Tests of this rebuild:** Touched 795 of 795. Kimi: first round one fault (R1, two overlapping sweeps could update two PRs) and one wrong sentence, both repaired; second round pass, no findings. The claim runs the full suite.

**Read again: results of #401**
| Result | If it differs |
|---|---|
| A8, the clean update of F1 (8.5, 8.6): the approval survives | If not, the code stays: Gate asks for a new approval, and the lane waits for it before the next PR (AC2) |
| 8.10, an update that brings a workflow change from `main` | Proven without the grant: nothing is skipped for it any more (AC9) |
| Status and words of a merge refused because `main` moved | "Base branch was modified" is taken to be 405 or 409 (`MOVED_STATUSES`) |
| 0.4, the import without a queue and with strict on | Compare the imported file with `main.json` of this patch, field by field |
| A8 failed | AC10: keep the queue. Leave `main.json` and its test out, and ask the overseer about the lane |

A10 changes nothing here.

**Read again: #396:** the live rules of the drill after its import. A19 is answered: GitHub refuses to import a name that exists, so a live ruleset is renamed first (D-153). `rulesets/main.json` may have changed since db512a5.

**Unproven claim (D-156, `../shared/blocked-prs.md`):** "GitHub blocks a PR on an unfinished check of Gate beside a newer pass" rests on one head of the drill of #396 (PR 103, 30575729), and that head was blocked for another reason. It is unproven, not refuted. Source: GitHub, "Troubleshooting required status checks", section "Check runs created with GITHUB_TOKEN stay Expected" (https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks): a check posted with the workflow token hangs in the suite of some workflow run, and stops counting once that workflow has a newer run on the commit, although it reads green.
- Done in the patches: `observe.mjs:129` and `inbox.mjs` say "may block".

**The sentence in `inbox.mjs` (AC12) is repaired in the patches:** "; an older Gate check is unfinished and may block the PR; if the PR stays blocked, a new commit frees it". The test quotes it.

**The start by event (AC13 to AC15):**
- `workflow_run` on `gate`, any result. The job `sweep` is left out, so no Gate result is posted. The spec text is in `spec-text.md`.
- Groups: `gate-sweep-event`, `gate-sweep-full`, and `gate-sweep-act` for the job that writes. Each workflow group runs one sweep at a time, so at most one `act` waits and none is pushed out.
- No filter on the result of `gate`: a run that does nothing would still take the waiting place of one that would.
- By hand: `node scripts/agent/token.mjs exec -- gh workflow run gate-sweep.yml --ref main`. The agent App has Actions write.
- Unproven until #408: that a finished `gate` starts the sweep live, and an update or merge through it. Seen in the drill on 2026-12-27: a push by the release App at 21:30:32Z, `ci` done 21:31:26Z, `gate` 21:31:27Z.

**Refusals:** a conflict and a failed update use the stop comment of #404, checked by the same helper.
