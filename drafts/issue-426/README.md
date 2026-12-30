# #426, #389, #613, #427: the landing, the switch and the release

State 2026-12-30T10:03Z: **the landing and the switch are done** (#426: `426/result.md`; #389, closed: `docs/overhaul/cutover-gate.md` on `epic/334` and the last comments of the issue). Gate decides alone, and the lanes `merge`, `update`, `sync` and `dependency` are on since 2026-12-30, 07:15Z. The Bugs #638, #639 and #658 are merged and synced. Left: #427, claimed (PR #661), with the release. **Start with `order.md`.** The way back of the landing has changed: `426/runbook.md`.

| | Before | Now |
|---|---|---|
| Owner's visits | 10 (#426 1, #389 7, #427 2) | **4** (#426 1, #389 2, #427 1); three are done |
| Clicks, counted from the pages; the release is not tried yet | 84 | **53** (14, 11, 11, 3 each for #638, #639 and #658, 8) |

How each click was tested, and what an agent does instead: `order.md`, "Every click, asked again".

| File | For |
|---|---|
| `order.md` | what each task needs and gives, the merge queue, visits and clicks |
| `trial-landing.md` | the trial of 2026-12-29: what would refuse the landing today, the owner's files, the text of the squash, checks, what starts at the merge, findings, the way back |
| `426/` | `result.md`: the landing and what #440 takes from it; `runbook.md` of the agent, notes for the claim |
| `389/` | History, #389 is closed. `389.patch`: runbook and live record in `cutover-gate.md`, 19 marks, and the README; `edits-for-389.txt`, the three edits of the README alone (D-180); notes for the claim, step by step |
| `613/` | #613 is merged (PR #647, 58698055); these papers are history. `closing-step.md` and `table.md`: what the closing step reads and writes on 79ee14b8. The two patches are the older port and out of date; notes for the claim; the text of the PR; `evidence/` |
| `427/` | `427.patch`: the whole PR in its older form, from before #643; what falls away stands on top of `claim-notes.md` (D-192). For a moved base also its parts: `log-entry.md`, `edits-for-427.txt` (21 from #408, D-180), `edits-from-419.txt` (19, D-181); `release-text.md`; notes for the claim. `edits-gw-hint.diff` is history: done in #643 |
| `tools/`, `evidence/` | read-only checks and their output; `final-tree.sh` builds the landing and the trees of the patches |
| `../shared/owner-steps/426-landing.md`, `389-switch-on.md`, `427-release.md` | the pages for the owner |
| `review.md` | the review by another vendor |

- The issues win over these papers. The changes are in the issues: those of 2026-12-28 (D-172) in `issue-texts.md`, those of 2026-12-29 (D-184) in `issue-texts-2026-12-29.md`.
- The patches rest on the draft PR of #419. At each claim: apply, compare, and have the difference read by another vendor.
- Gone since the version of 2026-12-26: `401-block.md` (visit 1 of #401 is done), `426/issue-text.md` and `427/issue-text.md` (posted), and the evidence of that trial. All in commit 877ce55e.
- Nothing here asks the owner about `winzelle-projects` (D-164).
