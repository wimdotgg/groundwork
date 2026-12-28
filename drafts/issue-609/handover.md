> **#609 merged as 81061693 (PR #633) and #615 as 0eb997bf (PR #635) on 2026-12-28, history.** Do not apply the patches here. For the live runs: `after-merge.md`, `drill-outputs.md`, `on-outputs.md`.

> 2026-12-28, 16:32Z: #609 is claimed, PR #633. The patches are the ports to the merged #604, #605, #409 and #620; `claim-notes.md`, first section, wins over this text.
> 2026-12-28, later: repaired once more for D-170 (step 4 with a forged commit status); `refused-merges.md` has the reasons.
> 2026-12-28: repaired for D-160 and D-165; `claim-notes.md` says what changed, `../trees.md` has the trees.
> 2026-12-27: the patches in this branch are newer than this text: rebuilt on the repaired Gate of #396 (D-151). Trees, sizes and test counts below are the older ones; the new ones are in `trees.md`. An armed PR no longer waits (`row-differences.md`).
> Saved 2026-12-26T21:42Z from the worktree of the thread. On this branch the files lie in `issue-609/`. The texts stand on GitHub since 2026-12-26; #609, #416 and #605 got a few more corrections there than `texts/` shows, and the issues win. 2026-12-27T00:18Z: the "six patches on db512a5" below are the older base; the new one is in `../trees.md`.

# Handover p416-1: #609 and its second half, FINISHED 2026-12-26, about 21:30Z

No claim, no process, no allowed GitHub write is left. Paths below `.artifacts/issue-609/`. The finished drafts of #416, #604 and #605: `../issue-416/handover-1725Z.md`.

## Result
| Part | Content | Lines | Kimi | Full suite |
|---|---|---|---|---|
| #609 | `gw drill`, Epic branches, squash texts; can never say "passed" | 398, 6 files | PASS, round 2 | 3,271 of 3,271 |
| #615 | merge without Gate and with a forged one; the first possible "passed" | 397, 3 files | PASS, round 3 | 3,276 of 3,276 |

- `base.md`: six patches on db512a5 (`patches/`), then `drafts/` 1 to 4; every tree sha, proven in a fresh clone.
- `claim-notes.md`: order, what to read again, what the live drill has to show, known limits.
- `texts/`: `609.md`, `new.md`, `431.md`, `corrections.md` for rec-1. `#615` stands for the number of the new task.
- Contract `contract.md`, reviews in `review/`, logs in `logs/`, clone `../work-609` with the tags `A` and `B`.

## At the claim
1. #594, #404, #598, #601, #590, #405, #406 and #408 merge before: read the sweep again. A sweep that merges or updates the add PR before step 5 is proven breaks the drill.
2. No room: 1 and 2 lines left.
