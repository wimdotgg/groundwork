# #390 closes stage 4A

- State: the review of stage 4A as one piece is done, at `a133103`. The closing PR and its log entry are not written. It waits for #388, #570 and #571. Handover: `../handover/s4a-c.md`.
- Its findings became #570, #571, #572 and #575.

| File | Use |
|---|---|
| `reports/` | nine reports: A1 to A4 attacks, C1 and C1b dead ends, C2 rules against agent scripts, RUN the merged command on real PRs, LIM limits |
| `limits.md` | the 30 known limits; `limits-decisions.md`: the recommendation for each, accepted by D-99, except that limit 16 went into #572 now |
| `evidence.json` | 18 build tasks with merge commit and `Check` run. Add #569, #388, #570, #571 and the probes |
| `proofs/` | the scripts behind the reports. History: they import `scripts/` by a path of the first computer; put them under `.artifacts/issue-390/` of a checkout and correct the imports. Not run from here |

`.artifacts/issue-390/<X>/` in a report is `proofs/<X>/` here. Logs and copies of PR data were left out.

## For the PR and the log entry
- Known limits to add: a comment review whose `commit_id` GitHub could move (seen once not to move, drill PR 57); deleted runs, which belong in the text of #572.
- `scripts/lib/markdown.mjs` ends a code span too early at `2.` or a table bar: limit 28, accepted.
- AC6, the three leftovers of #480: a footer without `---` is accepted (Gate refuses it), a lone carriage return goes to #575, the case-sensitive name in `resolve-thread` is accepted.
- AC7: compare #380 and #381 with spec 7.2, `scripts/gate/` and #388. A7 is settled by #569.
- Not covered by the review: merge groups, forks and posting live; a real landing, plan or sync PR; submodules in merges.
