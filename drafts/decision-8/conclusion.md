# Decision 8: #399 against #564 and #578

Base: `epic/334` ff438840, live issues of 2026-12-26 about 11:00Z. Nothing on GitHub was changed.
Evidence beside this file: `report-proposed.md`, `report-present.md`, `lint-links.mjs`, `issues/*.json`.

## Conclusion
Turn the links around: **#395, #564, #578, #399**. Both orders work and end in the same tree (compared byte for byte on a base without #559, #570 and #571), so this is a choice of cost and risk, not of correctness.

For the turned order:
1. **The drafts fit without a change for the order.** The last change of #564 ("N read") still needs its outside reading, in either order.
2. **Less waiting.** Through #399, the present links make #564 and #578 wait for #396 (five owner steps in the drill) and #415 (failed review round 2, blocked by #576 and #552). Neither task needs them. Turned, both can merge right after #395. The plan gets one lane shorter: 33 instead of 34.
3. **A shorter unsafe window.** From #395 on, the kit's `epic-branches.json` requires `Gate (epic)`, and `apply-settings` with the kit's files writes `Gate` on `main`. #564 and #578 close that. Turned, they follow #395 directly; today the window also spans #396, #415 and #399.

Against it, and what remains of each point:
- **The rebuild is cheap.** #399 alone is 361 lines (draft: 369); about 20 lines need a new review (7 in #399, 13 in #578), plus two small merges. Cost alone does not decide this.
- **#564 merges before a live active Gate result exists.** Its reader (`readGateResult`) is then proven only by tests. Under the present links #396 comes first. The drill of #399 AC6 still runs after both, before #426.
- **The next step named by #564 and #578 cannot be followed yet.** Both notices send a project to Gate; an updated project gets the Gate workflows only with #399. No release lies between.
- **Between #392 and #399 a project without `checks.required` fails 4 of 15 sweep tests**, so its `Check` is red. Only #399 repairs that. This holds in both orders.
- **#578 and #415 lose their order.** They share no file. #576 and #415 import `auditPlan` and `commitPlan`, which #578 leaves alone.

## Why the links stood the way they do
#564's Context names two reasons: the Gate workflows reach projects with #399, and both tasks change `scripts/kit-update.mjs`. It also says "this task needs nothing else from it". The second reason left #564 with the cut of D-101; for #578 it asks for some order, not for this one. The first is no need: no criterion of #564 or #578 uses a file, a drill or a record that only #399 or #396 delivers (`report-present.md`, section 7).

## Safety for projects
`kit-update` takes only release tags, and `apply-settings` runs from a commit of `main`. Neither sees `epic/334` before #426, which waits for #395, #564, #578 and #399 in both orders (through #400 and #405). So no project gets Gate rules early in either order. The condition: no release with #395 but without #564, #578 and #399.

## Between the merge of #395 and the merge of #564
- **`epic/334`:** only the files change; they require `Gate` and `Gate (epic)`. The live rules here still require `Check`, `PR metadata` and `pr-size`, because #395 applies nothing and an apply runs from `main`. So tasks go on merging on the old checks. An `apply-settings` with these files would block `main`; no route runs it from this branch.
- **Drill repository:** unchanged by the merge. It keeps the old three checks until the owner imports the new rulesets by hand in #396 (step 4 of the rehearsal). That import comes after Gate has passed a PR there, and uses no code of #564. So #396 and #564 can run side by side.

## Does #400 or #428 start earlier?
By one task in the chain, no more. On the longest chain of open tasks #400 moves from place 13 to 12 and #428 from 22 to 21, because #564 and #578 no longer stand behind #396 and #399. #400 still needs all three. In days it gains the time of one merge at most, and only if #396 and #415 are done by then; if one of them is late, #399 waits for it, while #564 and #578 are already in.

## Links (the repo's own plan-lint over the live plan, links changed in memory)
| Links | Cycles | Failures | Lanes |
|---|---|---|---|
| present | 0 | 0 | 34 |
| turned | 0 | 0 | 33 |
| either one, with #399's real Touches | 0 | 3 (#575, #404 and #416 each share a file with #399) | same |
| turned, real Touches, plus #399 after #575 and #404 after #399 | 0 | 0 | 33 |

## Commands (not run)
```
W="node scripts/agent/token.mjs exec --"
$W gh issue edit 564 --remove-blocked-by 399
$W gh issue edit 578 --remove-blocked-by 399
$W gh issue edit 399 --add-blocked-by 578
```
In this order: adding first would make a cycle. #564 stays before #399 through #578.
When #399's Touches are widened, at the same moment:
```
$W gh issue edit 399 --add-blocked-by 575
$W gh issue edit 404 --add-blocked-by 399
$W node scripts/agent/plan-lint.mjs 334 --post
```

## Texts to correct
No acceptance criterion changes in #399, #564 or #578.
- #564 Context: "Depends on #395 and #399" becomes "Depends on #395"; its State note.
- #578 Context: "Depends on #564 and #399" becomes "Depends on #564"; its State note.
- #399: the open decision in its State note; "waits for" gains #578. Touches as listed in the draft's README, plus `scripts/human/inbox.mjs` and `scripts/human/dead-work.mjs`.
- #419: "it merges after #399 and #564" becomes "after #564".
- #334: the rows of the three tasks, order item 4, decision 8. `drafts/RESUME.md`: decision 8 and the order; the READMEs of `issue-399`, `issue-564` and `issue-578`, which call the link undecided.

## Results of the turned order on ff438840
| State | Full suite, with the fixture repair of #571 |
|---|---|
| after #395 | 3137 of 3137 |
| after #564 | 3151 of 3151 |
| after #578 | 3159 of 3159 |
| after #399 with the inbox guard | 3174 of 3174 |

- #399 needs the check for the Gate folder in `inbox.mjs` and `dead-work.mjs` in its own PR, because #559 merges first: 12 lines, together 381 of 400. Without it the AC8 test fails.
- Outside review (Kimi): pass, 4 minor points, all corrected here. These results and the hand merges came after it or were not part of it.

## Not proven
- #572, #415, #552, #575 and #576 are not in the stack. #572 and #575 change Gate files, so the drafts still need their rebuild on the live epic.
- #564 at 400 lines has no line free; a rebuild after #572 can push it over.
- Nothing ran on GitHub: no live Gate result, no real project update, no drill.
