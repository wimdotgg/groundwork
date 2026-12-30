# Claim notes for #429 (S6C-2: exports and decisions)

**Before the claim:** #428 closed as completed, its run passed. `wianvdm/winzelle-projects#129` closed, also after answer 1A; only answer 1C lifts that. After 1A first compare the project with the commit that #428 copied (AC9 in `issue-corrections-2026-12-30.md`).
**Needs from before:** the decision file and the project commit that were rehearsed; the way back.
**Gives:** `docs/overhaul/conversion/decisions.md` with every row answered; the exports; the owner's look at the hosting page (visit 6.2).

## Order
1. Exports as in runbook 2, kept under `.artifacts/`. The PR gets `SHA256SUMS`, the counts and the rulesets, never an issue export: issue texts there hold contact details of the business. AC1 "links complete exports": link the hashes and say where the files are.
2. Look twice, compare with the rehearsal. New collision: new row, and a new rehearsal of that row.
3. Visit 6. Write the answers into the table; name for each row who decided (D-5 or the owner).
4. The way back per row: runbook 7. Every approved change needs its line there.
5. Release PR of the chosen App against Gate's own test (as in F3).
6. `allow_update_branch`: a row only if `gw on` lists it on the copy; leave it as it is. The other two settings from #419, and Dependabot under `PR metadata`, are settled (`../findings.md`, last part).
7. AC10, the first step of the sync (below): a commit of its own.

## The first step of the sync (AC10, D-223)

`epic/334` lacks `main` since 0.12.2: #676, #678 and 0.12.3. This task is claimed before that sync, the one exception.

- `step1-epic.patch`, against `epic/334` 89598fbd: `gate-sweep.yml` as on `main`, and two pins in `scripts/groundwork/repository-files.test.mjs`. 2 files, 5 lines added, 5 removed, patch id c3168a17849ed045a117d4d0c6d68de93ecf624a. Apply it with `git apply --index`.
- **Not done yet:** a review by another vendor, and the full suite. Only the seven affected test files ran: 213 of 213, with the sync on top 214 of 214.
- Failing first: the workflow change without the pins makes `#404` and `#425 AC1` red.
- After the merge of this task and before #430: the sync, `sync-note.md`. If `main` or `epic/334` has moved, try the merge again first.

## What is ready
All 24 collisions with the possible words, two left-out files, 3 settings files, labels, rulesets: `decisions.md`. The preview for exactly this set: 205 files, twice the same, on `v0.12.0` and `v0.12.1`.

## Gaps
- `[GAP 429-1: the project's main, issues, labels and rulesets on that day]`; on 2026-12-27: e1606ee7, 81 issues, 24 open, 35 labels, 3 rulesets
- GAP 429-2 is filled: 1A, 2A, 3A, 4A on 2026-12-30; the other rows are recorded (D-5)
- `[GAP 429-3: hosting page: still "versions upload"]`; what an agent can read says so already
- `[GAP 429-4: bypass lists of the three rulesets]`
- `[GAP 429-5: number of repository-level secrets]`; no workflow needs one
- `[GAP 429-6: link to the way back of #428]`
