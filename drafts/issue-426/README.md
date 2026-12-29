# #426, #389, #613, #427: the landing, the switch and the release

State 2026-12-28: papers complete on the final tree of the drafts, no claim, nothing written to GitHub. **Start with `order.md`.** The claim of #426 comes after #419, #425 and #620. #401 has merged (2e2e7e17) and is in the final tree.

| | Before | Now |
|---|---|---|
| Owner's visits | 10 (#426 1, #389 7, #427 2) | **4** (#426 1, #389 2, #427 1) |
| Clicks, counted from the pages, not tried on GitHub | 84 | **50** (12, 15, 14, 9) |

How each click was tested, and what an agent does instead: `order.md`, "Every click, asked again".

| File | For |
|---|---|
| `order.md` | what each task needs and gives, the merge queue, visits and clicks |
| `trial-landing.md` | the trial of 2026-12-28: checks, what starts at the merge, findings, the way back |
| `426/` | `runbook.md` of the agent, notes for the claim |
| `389/` | `389.patch`: runbook and live record in `cutover-gate.md`, 17 marks; `edits-for-389.txt`, three edits of the README from #408 (D-180); notes for the claim, step by step |
| `613/` | the port of 2026-12-29 as two patches, 245 lines; notes for the claim; `closing-step.md`, the list for the review of the live PR; the text of the PR; `evidence/` |
| `427/` | `427.patch`: `docs/setup.md`, `docs/adopt.md`, the log entry, 29 marks; `edits-for-427.txt`, 22 edits from #408 (D-180), and `edits-from-419.txt`, 19 from #419 (D-181); `release-text.md`; notes for the claim |
| `tools/`, `evidence/` | read-only checks and their output; `final-tree.sh` builds the tree the patches apply to |
| `../shared/owner-steps/426-landing.md`, `389-switch-on.md`, `427-release.md` | the pages for the owner |
| `review.md` | the review by another vendor |

- The issues win over these papers. The changes of 2026-12-28 (D-172) are in the issues; old and new texts: `issue-texts.md`.
- The patches rest on drafts that have not merged. At each claim: apply with `-3`, compare, and have the difference read by another vendor.
- Gone since the version of 2026-12-26: `401-block.md` (visit 1 of #401 is done), `426/issue-text.md` and `427/issue-text.md` (posted), and the evidence of that trial. All in commit 877ce55e.
- Nothing here asks the owner about `winzelle-projects` (D-164).
