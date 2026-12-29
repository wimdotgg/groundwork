> Done: the port is `../issue-426/613/`, built again by `p405-1` on 2026-12-29 (245 lines, 4 files).

# What this changes for the drafts of #613 (7a, 7b)

Tried with `git apply --index --3way` on the rebuilt #405. Not rebuilt: #613 starts from `main` after the landing.

`7b` applies cleanly in `docs/spec.md`. Three files conflict, once each:

| File | Conflict | Port |
|---|---|---|
| `scripts/gate/lanes.test.mjs` | import lines | keep `assertVoice` and add `issueFor` |
| `scripts/gate/dependency-lane.mjs` | constants | keep `CONFLICT_ADVICE` and add the three constants of 7b |
| `scripts/gate/lanes.mjs` | import from `dependency-lane.mjs` | one line with `CONFLICT_ADVICE` and `findLeftover` |

One thing Git does not show, found by reading: the test helper now runs `assertVoice` on every comment the sweep writes. The comment of 7b, "Closed by the sweep, because PR #N was merged.", has no WHAT, WHY and NEXT, so its own test turns red. It is a notice and no refusal. Decided by the overseer (2026-12-27): the helper checks only comments with the marker `gate-lanes`, and the text of 7b stays.

Size: 149 lines before, a few more after the port, far under 400. Another vendor reads the port. The four criteria of #613 do not change.
