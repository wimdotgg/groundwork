> **History: the final facts stand in PR #664.**

## AC8, facts read on 2026-12-30 (read again at the claim)

Switched on: rulesets changed 2026-12-29T19:06:49Z (`epic-branches`) and 19:06:50Z (`main`), record in `docs/overhaul/cutover-gate.md`. No way back since.

| Class | PR | Head | Merged | Check run of App 5796650 |
|---|---|---|---|---|
| `epic/*` | #649 (#389) | 7c5577b4 | 12-29 19:21:24Z | [passed 19:20:52Z](https://github.com/wimdotgg/groundwork/runs/162746934534) |
| `epic/*` | #660 (sync) | 303618f5 | 12-30 09:41:35Z | [passed 09:40:50Z](https://github.com/wimdotgg/groundwork/runs/163174217965) |
| `epic/*` | #661 (#427) | | | after its merge |
| `main` | #657 (#639) | 63d40ec2 | 12-30 09:19:34Z | [passed 09:18:25Z](https://github.com/wimdotgg/groundwork/runs/163162109863) |
| `main` | #659 (#658) | a9858372 | 12-30 09:36:37Z | [passed 09:35:02Z](https://github.com/wimdotgg/groundwork/runs/163171085247) |
| `main` | release PR #645 | | | after the release |

Refused first, passed later on the same head: #657 and #659 have failed runs of `Gate` before the pass on the same head. The body needs one refused before the owner's approval: read the text of the last failed run, or take #645.
Scheduled `gate-sweep`: [12-29 22:43Z](https://github.com/wimdotgg/groundwork/actions/runs/52629915797) and [12-30 03:32Z](https://github.com/wimdotgg/groundwork/actions/runs/52671707553), both success. Read the last 24 hours again right before the merge.
"Broken Gate" table: no row. Live rulesets: not read now.
