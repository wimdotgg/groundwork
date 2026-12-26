# Decision 2 of #334: an approval that outlives a sync

Base: `epic/334` at ff438840. Scratch work of order dp-2, 2026-12-26. Nothing is on GitHub.

## Answer

Safe: yes, in the narrow form below. Take the repair.

- The live code refuses the approval after a clean sync, the repaired code keeps it. Shown with local commits and with the merge GitHub itself made of drill PR #74 (4742e1cd): the chain now reaches be983193, the commit the owner had approved. The hidden edit pushed after it (75e10274) stays refused.
- Each attack is refused, except an older commit that is still on `main` (see limits).
- Review: Kimi, pass, no findings, 16 hostile histories of its own (`kimi/R1.md`). Written by Claude.

## The fault

`epic/E` takes `main` in through `sync/E`. The merge of the sync PR has the sync merge as its second parent, and that commit is not on `main`. `breakReason` in `scripts/gate/clean-update.mjs` therefore stops there, and Gate refuses the approval that GitHub keeps (drill #57, sync PR #74). A direct merge of `main` passes.

## The rule after the repair

P is the epic head before the sync, S the only commit of `sync/E`, M the merge of the sync PR. M counts as a clean update of P when all of this holds:

- M has exactly the parents P, S and S exactly the parents P, b, in this order. P is the same commit in both.
- b is on the base branch now.
- S and M have the same tree, and it is the tree Git computes for merging b into P, without a conflict.

One level only, no recursion. Two syncs one after the other count, each checked on its own.

Why it is safe: M has exactly the files that a direct merge of b into P has, and Gate accepts that merge today. The history gains one commit, S, with the same files as M. So no file content is accepted that was refused by content before; only the route is new.

## What an approval covers

Today: the files the owner had in view, plus what `main` brings in through a direct, conflict-free merge that Gate recomputes. A sync ends it, although GitHub still shows it.
After: the same, and `main` may also come in through a clean `sync/E`. A changed file, a conflict solved by hand, or any further commit on `sync/E` or `epic/E` still needs a new approval.

The same list decides second-agent reviews and the owner's size and integrity exceptions, for every PR base. They outlive a clean sync too.

As with a direct merge today, a clean text merge can still change behaviour. The checks on the new head are there for that, not the approval.

## Limits to know

- An older commit that is still on `main` is accepted, as in a direct merge today. The order asked to refuse it; that would void approvals each time `main` moves while a sync is open, and it would add no protection. A commit that is no longer on `main` is refused.
- A sync that was made from an older epic head is refused, also after `epic/E` is merged into it. Remake `sync/E` from the current epic head, or approve again.
- A squashed sync is an ordinary commit and is refused.
- Local Git options for `git merge` can give other files than Gate computes. Then Gate refuses; it never accepts too much.
- `gw status` lists an approved landing by the commit GitHub names, so it already keeps such a landing.

## Size and place

Source +20/-4, tests +106. With one sentence each in `docs/spec.md` (7.2) and `AGENTS.md` (remake a sync when the epic has moved) about 135 changed lines.

Task: #572. It repairs false refusals in Gate, is estimated at 150 lines, already touches `docs/spec.md` and runs before #426. Its Touches need `scripts/gate/clean-update.mjs`, its test and `AGENTS.md`. Together about 285 of 400 lines. If #571 moves its AC8 there, count again first.

#426 and #440 do not need the repair for their own approval: both land from `issue/N` and merge `main` directly, and Gate is still off at #426. The repair has to be in #426 because #426 brings the Gate code to `main`, where every later `epic/E` landing is judged by it.

## Files

- `sync-approval.patch`: source and tests, applies to ff438840. `git apply sync-approval.patch`
- `tests/clean-update.test.mjs`: the test file as patched.
- `demo.mjs CHECKOUT`: real `git merge` commits; run on `before/` and `clone/`.
- `prove.mjs CHECKOUT [SEED]`: random merges and tampering against an independent check.
- `drill-check.mjs CHECKOUT DRILL_CLONE`: judges the real drill commits; output in `logs/drill-*.txt`.
- `logs/U1.md`: commands, red run, mutations. `kimi/R1.md`: the attack.

## Attacks

| Attack | Test case | Result |
|---|---|---|
| File smuggled into M | `extraInMerge` | refused |
| Into S, M clean | `extraInSync` | refused |
| Into S and M | `extraInBoth` | refused |
| Commit on `sync/E` after or before the merge, also an empty one | `extraAfter`, `emptyAfter`, `extraBefore`, `emptyBefore` | refused |
| b is not on `main` | `syncOfSide` | refused |
| `main` rewritten without b | `sync` with base `release` | refused |
| Older commit still on `main` | `sync` | accepted, see limits |
| Nested, chained, updated from the epic | `nested`, `chained`, `updatedFromEpic` | refused |
| Sync from an older epic head | `olderHead`, `olderHeadSameFiles` | refused |
| Octopus S or M | `octopusSync`, `octopusMerge` | refused |
| Swapped parents of S or M | `swappedSync`, `swappedMerge` | refused |
| Conflict solved by hand | `solvedInBoth` | refused |
| Changes of `main` dropped with `-s ours` | `oursInBoth` | refused |
| Approval before a child, then a sync | `syncAfterChild` | refused |
| Approval given for S | `sync`, given for `update1` | refused |
| Approval of the head just before, or of M after | `sync`, `syncAfterChild` | accepted |

## Not proven without live GitHub

- That GitHub always merges a sync PR as P first, S second, with the files of S. Read on one real merge, 4742e1cd (#74).
- That GitHub keeps the approval with stale dismissal off. The drill had it on, and saw one sync.
- That the branch activity lists the sync merge as an arrival in time. Read once in the drill, type `pr_merge`.
- The whole path in one piece: approval, sync PR, live Gate, merge. #408 AC2 drills a clean `sync/E`.
