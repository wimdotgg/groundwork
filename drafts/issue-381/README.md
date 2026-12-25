# #381 Approval and import probes (S4A-P2)

## What this is
A7 (does an approval survive base updates) and A9 (evidence after a base change) in `wimdotgg/groundwork-drill`. A19 (same-name ruleset import) moves to #396 (`D-39` in `../shared/decisions-for-the-owner.md`). The issue text wins over every file here.

## State in one line
Not started; waits for #380; material prepared before the plan changed.

## Base and how to apply
On hold until the owner lifts it; see "Where things stand" in #334.

No patch. The PR targets `epic/334` (AC5). Claim after #380 closes:
```
node scripts/agent/token.mjs exec -- node scripts/agent/claim.mjs 381 --session ID --agent MODEL/HARNESS
git fetch origin drafts/334
mkdir -p .artifacts && git archive FETCH_HEAD drafts/issue-381 drafts/issue-380 | tar -x -C .artifacts
```
Apply check on `badcc58`: not run (no patch).

## Files here
None of its own. Shared, in `../issue-380/`:
- `draft/stage-4-approvals.md`: record skeleton for `docs/overhaul/probes/stage-4-approvals.md`; outdated parts below.
- `probes/probes.mjs`: A7 (`a7-main`, `a7-own-diff`, `a7-sync`) and A9 (`a9-update`, `a9-queue`) on drill PRs #55 and #57.
- `proposal-amendment-1.md`: the accepted plan.
- `drill-text/`: PR texts for the fixtures.

## Reviewed
The shared drafts: see `../issue-380/README.md`. Nothing reviewed against `D-39`.

## Tests run
none recorded

## Known faults
- `stage-4-approvals.md` assumes the test keeper, the probe ruleset with dismissal off, an owner A19 import and drill PR #58.
- `a7-sync` in `probes.mjs` uses #58; the stand-in sync now goes into #57.

## What is left
Estimate: not recorded.
1. After #380: update the record and probes. AC1: stale dismissal stays on; an own-diff edit voiding approval is taken from GitHub's documentation. AC3: remove A19.
2. Owner approvals of #55 and #57 come with #380's visit (about 3 minutes); push nothing to them before the probes.
3. A9 on #55 (workflow comment, then through the queue) and #57. A7 on #57 in order: clean update from `main`, sync PR merged into its branch, base change.
4. Record results, write fallbacks into the affected Gate tasks before #382 is claimed (AC4), PR to `epic/334`.

## Do not do again
- No second owner sitting, settings page or ruleset import here.
- Do not treat same-head evidence as reusable without recorded ids and states.
- Without #57, a voided approval on #55 ends the test early.
