# Claim notes for #429 (S6C-2: exports and decisions)

**Before the claim:** #428 closed as completed, both runs passed.
**Needs from before:** the decision file and the project commit that were rehearsed; both ways back.
**Gives:** `docs/overhaul/conversion/decisions.md` with every row answered; the exports; the owner's "no" to Q3.

## Order
1. Exports as in runbook 2, kept under `.artifacts/`. The PR gets `SHA256SUMS`, the counts and the rulesets, never an issue export: issue texts there hold contact details of the business. AC1 "links complete exports": link the hashes and say where the files are.
2. Look twice, compare with the rehearsal. New collision: new row, and a new rehearsal of that row.
3. Visit 6. Write the answers into the table; name for each row who decided (D-5 or the owner).
4. The way back per row: runbook 7. Every approved change needs its line there.
5. Release PR of the chosen App against Gate's own test (as in F3).

6. Two rows more, from what #419 has shown (`../findings.md`, last part): the merge settings that `gw on` lists and that no row names yet (`allow_update_branch`, `allow_rebase_merge`, `delete_branch_on_merge`), change or leave each; and, if `PR metadata` was red on a Dependabot PR of the copy, whether the project's script lets Dependabot through as well.

## What is ready
All 24 collisions with the possible words, two left-out files, 3 settings files, labels, rulesets: `decisions.md`. The preview for exactly this set: 201 files, twice the same.

## Gaps
- `[GAP 429-1: the project's main, issues, labels and rulesets on that day]`; on 2026-12-27: e1606ee7, 81 issues, 24 open, 35 labels, 3 rulesets
- `[GAP 429-2: answers Q1 to Q9]`
- `[GAP 429-3: hosting dashboard: no deployment on a push]`
- `[GAP 429-4: bypass lists of the three rulesets]`
- `[GAP 429-5: number of repository-level secrets]`
- `[GAP 429-6: links to the two ways back of #428]`
