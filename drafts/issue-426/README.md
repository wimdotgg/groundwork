# #426, #389, #613, #427: the landing, the switch and the release

State 2026-12-29: #419 has merged, `epic/334` is 61f544e7, and `p426-1` has the order for the landing since 14:40Z, with #640 before it (D-191). The papers were read again before that, on e94cba8e with the head e6ae535f of #419 (D-184). **Start with `order.md`.** What has to be read again now: `trial-landing.md`, last part.

| | Before | Now |
|---|---|---|
| Owner's visits | 10 (#426 1, #389 7, #427 2) | **4** (#426 1, #389 2, #427 1) |
| Clicks, counted from the pages, not tried on GitHub | 84 | **58** (14, 15, 21, 8) |

How each click was tested, and what an agent does instead: `order.md`, "Every click, asked again".

| File | For |
|---|---|
| `order.md` | what each task needs and gives, the merge queue, visits and clicks |
| `trial-landing.md` | the trial of 2026-12-29: what would refuse the landing today, the owner's files, the text of the squash, checks, what starts at the merge, findings, the way back |
| `426/` | `runbook.md` of the agent, notes for the claim |
| `389/` | `389.patch`: runbook and live record in `cutover-gate.md`, 19 marks, and the README; `edits-for-389.txt`, the three edits of the README alone (D-180); notes for the claim, step by step |
| `613/` | the port of 2026-12-29 as two patches, 245 lines; notes for the claim; `closing-step.md`, the list for the review of the live PR; the text of the PR; `evidence/` |
| `427/` | `427.patch`: the whole PR, 229 lines in 7 files, 29 marks. For a moved base also its parts: `log-entry.md`, `edits-for-427.txt` (21 from #408, D-180), `edits-from-419.txt` (19, D-181); `release-text.md`; notes for the claim |
| `tools/`, `evidence/` | read-only checks and their output; `final-tree.sh` builds the landing and the trees of the patches |
| `../shared/owner-steps/426-landing.md`, `389-switch-on.md`, `427-release.md` | the pages for the owner |
| `review.md` | the review by another vendor |

- The issues win over these papers. The changes are in the issues: those of 2026-12-28 (D-172) in `issue-texts.md`, those of 2026-12-29 (D-184) in `issue-texts-2026-12-29.md`.
- The patches rest on the draft PR of #419. At each claim: apply, compare, and have the difference read by another vendor.
- Gone since the version of 2026-12-26: `401-block.md` (visit 1 of #401 is done), `426/issue-text.md` and `427/issue-text.md` (posted), and the evidence of that trial. All in commit 877ce55e.
- Nothing here asks the owner about `winzelle-projects` (D-164).
