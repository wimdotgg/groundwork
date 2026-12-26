# #393: fixed contract, rev 1 (2026-12-26)

R = <worktree>, A = R/.artifacts/issue-393. Issue text: R/.artifacts/notes/live-393.md. Design rows: docs/overhaul/05-checks-settings-scenarios.md, "Signal or Gate missing or crashed".
Base: tag `base393` in each clone (epic/334 aff5f33 plus the pending patches of #496, #507, #508, #513, #509, #388, #392, #394, #398, #533, #534, #403, plus one contract commit). Nothing of that base is merged yet; change only what this file names.

Shared piece, already in the base: `scripts/gate/gate-result.mjs`, `readGateResult({ client, repo, config }, { headSha, baseRef, modes })` gives the keeper's newest Gate check of a commit, or null. `TITLES` in `scripts/gate/post.mjs` is exported: `passed`, `refused`, `waiting for project checks`. Nobody reads Gate's check another way.

## W4, the sweep (clone A/w4)
Files: `scripts/gate/sweep.mjs`, `scripts/gate/sweep.test.mjs`, new `scripts/gate/observe.mjs` if it reads better apart, `scripts/gate/main.mjs` (only the seam below), `.github/workflows/gate-sweep.yml` and `gate-sweep-pr.yml` (only `checks: read`), `scripts/ci/fixtures/gate-sweep.json` if needed, new `scripts/gate/gate-result.test.mjs` or its cases inside sweep.test.mjs.

`plan` stays as it is: every head goes to the called workflow, and the decision falls inside `judge`, because only there the per-head concurrency group excludes a running event judgement. `judge` hands main.mjs `run` a `judgePull` evaluator that wraps the real one (or the one the test injects). For the PR it was given:
1. `readGateResult` for the current mode's name. A result exists:
   - judge again when it is not completed or its title is `waiting for project checks`; when the workflow run behind `detailsUrl` was cancelled or can no longer be read (404); or when something changed after that run started (`run_started_at`): the newest of the PR's timeline events (renamed, labeled, unlabeled, ready_for_review, convert_to_draft, base_ref_changed, automatic_base_change_succeeded, base_ref_force_pushed, head_ref_force_pushed, reopened, reviewed with submitted_at, review_dismissed), GraphQL `lastEditedAt` of the PR (body edits are not in the timeline), and `updated_at` of the completed `pull_request` runs of this head (a project check that ended or was rerun).
   - otherwise nothing is written: verdict `none`, and the log says why. Comments are not a change: Gate's own comment would otherwise start a judgement every hour.
2. No result exists: never judge and never pass. Read the `pull_request` runs of this head once (same read as above), pick the run of `.github/workflows/gate-signal.yml`, then the cause, in this order:
   - the signal run is queued or in progress: leave it (`none`).
   - its conclusion is `action_required`: a fork PR waits for workflow approval. NEXT: the owner opens the run (its html_url), reads the PR's workflow changes and approves the workflows to run.
   - it completed otherwise: the judge crashed or never started. NEXT: `node scripts/agent/token.mjs exec -- gh run rerun ID`.
   - no signal run and `mergeable` is false: GitHub starts no pull_request workflow for a conflicted PR. NEXT: merge the base in.
   - no signal run and the PR's file list touches `.github/workflows/gate-signal.yml`: the PR removed or changed the signal. NEXT: restore the file from the base.
   - otherwise the event was lost, for example in a GitHub outage. NEXT: a new event: `... gh pr close N && ... gh pr reopen N`.
   The last case and "judge crashed" wait for a grace time of 30 minutes (judge 20 + post 10, named constant) after the newest change known above or the PR's creation; before that `none`.
   Each cause gives one failure through `createFailure` (own kind; WHAT names the missing signal or result and the commit; WHY says that a missing result is not permission to merge) and the ordinary fail judgement, so post.mjs writes it: failing `Gate` or `Gate (epic)` in active, neutral `Gate (shadow)` in shadow. The next sweep finds that result and leaves it until something changes.
3. A read that fails: today's behaviour of the judge for unread facts, a refusal, never a pass and never `none`.
Seam in main.mjs: a judgement `{ none: 'reason' }` from judgePull ends without a verdict, like `subject.none` does. No other change there.
Several PRs on one head are refused by main.mjs before judgePull runs; that stays (accepted: one more neutral or failing check per sweep, the comment is not rewritten).
`checks: read` joins the permissions of `judge` in gate-sweep-pr.yml and of the calling job; the test that compares the job with gate.yml names this as one more listed replacement.
Tests: AC1 for `main` and `epic/N`, shadow and active, exact WHAT/WHY/NEXT, author token (keeper), conclusion, SHA; absence never gives success, even when everything else would pass. AC2 one table row per cause, incl. queued, grace on both sides, and that no PR code is read beyond GETs (the recording fetch already there). AC3 two sweeps in a row: the second writes nothing; judge again for: cancelled run, title change, body edit, label, dismissed review, later ci run, pending result, 404 run; moved head. A check named `Gate (shadow)` by another App counts as none. AC6: the existing recorded-writes test still holds over every new path (extend it, do not weaken it).
Budget: at most 215 changed lines against base393, tests included.

## W5, the inbox (clone A/w5)
Files: `scripts/human/inbox.mjs`, `scripts/human/inbox.test.mjs`, `scripts/human/status.mjs`, `scripts/human/status.test.mjs` and `scripts/human/fixtures/status-world.mjs` only as far as the move needs.

1. Sweep health moves from status.mjs to inbox.mjs, exported, one code for both (status.mjs already imports from inbox.mjs; no import cycle). Same `sweep-down` texts as today, with these corrections: a newest scheduled run that was `skipped` means Gate is off (GATE_MODE unset): no notice. A `cancelled` run is ignored, because GitHub cancels a waiting sweep job when an event judgement of the same head replaces it; the newest run that was not cancelled decides, so a sweep that is cancelled for `staleHours` is still reported by its age. Reads one page of the newest scheduled runs of the default branch.
2. `node scripts/human/inbox.mjs` prints the notices first (group `Notices`, same wording and next step as `gw status`), then the sections. `--json` gains `notices`; `sections` keeps its shape; `empty` is false when a notice exists, and the text "inbox empty" is never printed beside one.
3. A GitHub failure (GitHubError) prints the same `github-unreachable` notice as `gw status` instead of only a reason, never "inbox empty"; exit code stays 1, `--json` keeps `ok:false` and `reason`. Reuse the notice builder of status.mjs by moving it, not by copying it.
4. Each open PR that a section of the inbox lists (protected-path, release, needs-decision PRs) shows Gate's state and the next action in its `detail`, appended to what is there: `Gate: passed`, `Gate: refused; NEXT text`, `Gate: waiting for project checks`, `Gate: no result; ...`. A shadow result says `Gate (shadow): ...`. The state comes from `readGateResult` with modes `['active', 'shadow']`; head SHA, base and URL come from `readOverview` of work-facts.mjs, which both commands already read once. The NEXT text is the first `NEXT: ` line of the summary, control and format characters removed, cut like status.mjs cuts an answer. No result is shown only when Gate is on (the newest sweep run that was not cancelled exists and is not skipped); while Gate is off, nothing about Gate is added. A read that fails with 403 or 404 shows `Gate: unreadable`; other errors behave as elsewhere in the inbox.
   `gw status` shows the same detail as evidence for the same PR, because it uses the same function; it still removes PRs it already shows as dead work.
Existing assertions of both test files stay; only a changed request route may be adapted.
Tests: fresh, stale, down, missing, skipped, cancelled-then-good, only cancelled and old, unreachable; notices lead; each Gate state in inbox and status for the same PR gives the same text; hostile NEXT text; reads only.
Budget: at most 165 changed lines against base393, tests included; moved lines count twice, so move as little as possible.

## Both
Style of the neighbours: long lines are normal there, 2 nesting levels, functions of at most 3 parameters, comments only for why, named constants, no reference to .artifacts or private notes. Failing tests first: save the red output as A/red-w4.log or A/red-w5.log. Work staged, not committed. No push, no GitHub access.
docs/spec.md is written by the orchestrator.
