# #380 Stage 4A app probes (S4A-P1)

## What this is
Drill-only probes for the Gate event path, in `wimdotgg/groundwork-drill`. On 2026-12-25 the plan changed (`D-38`, `D-39` in `../shared/decisions-for-the-owner.md`): no test App, key, environment or rules swap. A stand-in judge posts `Gate` with `GITHUB_TOKEN`. The issue text wins over every file here.

## State in one line
Draft PR #479, head `d684ba3`, fixtures prepared, no A6 or A12 result yet, on hold.

## Base and how to apply
No patch. The record is on `issue/380`. Its lease runs until about 2026-12-25T23:28Z; before that `claim` exits 3. After it:
```
node scripts/agent/token.mjs exec -- node scripts/agent/claim.mjs 380 --session ID --agent MODEL/HARNESS
node scripts/agent/token.mjs exec -- node scripts/agent/resume.mjs 380 --session ID
git fetch origin drafts/334
mkdir -p .artifacts && git archive FETCH_HEAD drafts/issue-380 | tar -x -C .artifacts
```
The preparation record was written against `epic/334` `f0bdd61d`; merge `origin/epic/334` in. It says children target `epic/334`, the older issue text said `main`: check the PR base. Apply check on `badcc58`: not run (no patch).

## Files here
- `proposal-amendment-1.md`: the accepted plan (`D-39`); current.
- `owner-page-draft.md`: the owner's page for the three approvals; a draft, not ready until the task says so.
- `drill-after.json`: drill state read during preparation.
- `drill-text/`: fixture issue and PR texts; reusable.
- `evidence/`: keeper permission and rules read-back files.
- `probes/`: `probes.mjs`, `probes.test.mjs`; reusable after edits (Known faults).
- `s4a-prep/recon-github.md`: GitHub facts with sources; still valid.
- `s4a-prep/workflows/`: `signal.yml`, `signal-target-fallback.yml` reusable; `judge.yml` needs the stand-in edit; `env-access.yml`, `secret-visible.yml` outdated.
- `s4a-prep/rulesets/`: probe rules for the dropped swap; outdated.
- `s4a-prep/runbook.md`, `steps.md`, `decisions.md`: outdated wherever they need a test App, its key, an environment or a rules swap.
- `draft/sitting-2.md`: outdated (test App, key, environment, rules swap).
- `draft/stage-4-apps.md`: outdated (same).
- `draft/stage-4-approvals.md`: outdated where it uses the keeper, the swap, A19 or #58 (#381).
- `draft/log-entry.md`: outdated (test keeper, environment).
- `draft/results-380.md`: outdated (A12 and keeper rows).
- `draft/pr479-final.md`: outdated (test App).
- `draft/issue-comment.md`: the posted checklist; outdated (test App). Do not follow it.

## Reviewed
- PR #479 preparation: a Claude (Anthropic) reviewer; round 1 failed the owner page, round 2 passed, small findings fixed without another look. Two later edits to `stage-4-apps.md` (at `d684ba3`) are unreviewed.
- Second-sitting drafts (`s4a-prep/`): Claude pass in round 3 after two fails; ten exact-text fixes after the pass, not re-reviewed.
- `proposal-amendment-1.md`: no review recorded. All of the above predates it except the proposal.

## Tests run
- `plan-lint 334 --post` exit 0 at 2026-12-25T16:51Z; `git diff --check` passed; embedded workflows and `probe-main.json` byte-identical to the prepared files.
- `signal` ran on `pull_request` for drill PR #53.
- Full suite and `probes.test.mjs` result: not recorded.

## Known faults
- `drill-text/fixture-pr.md` and its filled copy still ask for a protected environment and refuse an inline `zizmor` ignore. Both are void: merge after the stand-in judge is green, and add `# zizmor: ignore[dangerous-triggers]` to the judge (D-41).
- `probes.mjs` still expects the test keeper and environment (`KEEPER_SLUG`, `keeper-permissions`, `fill-app-id`, `a12-env`) and drill PR #58 (`a7-sync`). It reads `.artifacts/drill` (a clone of the drill repository), `.artifacts/issue-380/` and `.artifacts/s4a-prep/rulesets/` relative to the run directory. After the fetch step run `cp -r .artifacts/drafts/issue-380 .artifacts/issue-380 && cp -r .artifacts/drafts/issue-380/s4a-prep .artifacts/s4a-prep`; then `node --test .artifacts/issue-380/probes/probes.test.mjs` gives 5 of 5.
- `probes.mjs cleanup` closes drill PRs #55, #57 and #58, every open PR from a `probe/380-*` branch, and issues #52, #54 and #56. Do not run it before the owner's approvals and the probes; close #58 by itself. Every writing command of the script writes to `wimdotgg/groundwork-drill` at once unless `--dry-run` is given.
- The record in PR #479 and the checklist comment on #380 still describe the test App.
- Drill #53 carries the App-based judge.

## What is left
About 45 active minutes to PRs that can be approved, about 40 after the approvals.
1. Claim, resume. Rewrite criteria-dependent parts of the record to `D-39` (AC3: stand-in judge, "no secret" shown by empty permissions and the refused PR refs of #247; AC4: cite the release App evidence, two open points to #401).
2. Drill (`main` `86e7b1e1`, rulesets Active): change the judge on #53 to the stand-in, add an inline `zizmor` ignore (D-41), wait for green `Check`. Keep #55, #57, #56; close #58.
3. Owner, one visit of about 3 minutes, no settings page: approve drill PRs #53, #55, #57 (open, not armed). Then queue #53.
4. Run probes, record, full suite, review, merge, close.

## Do not do again
- No test App, key, environment or rules swap in this task.
- No live repository-secret probe: GitHub's documentation answers A17.
- A19 is not here; it moves to #396. The keeper's `Gate` write, check binding and key move to #401.
- Unproven until #401: that the keeper App may write `Gate`, and that a required check binds to it.
