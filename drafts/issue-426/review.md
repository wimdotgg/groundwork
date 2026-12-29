# Review of the papers, 2026-12-28

Reviewer: Kimi k3.1-pro, another vendor than the writer (Claude Opus). It read the owner pages, both runbooks, the notes, the three patches, the port of #613 and the issue texts against the final tree. A first round was stopped before a verdict, because the text changed with D-172. The reviews of the version of 2026-12-26 are in commit 877ce55e.

| Round | Result | What became of it |
|---|---|---|
| 1, the final text | fail: 3 medium, 2 low | R1 (a PR that needs no owner could merge and start `release-please` between approval and merge), R2 (who reads the 33 hidden fields), R3 (D-136 still put #613 before #389) and R4 (which merges into `epic/334` are allowed) repaired. R5 (test counts of #613) not taken: the reviewer counted declarations, the runner says 34 |
| 2, only the repairs | **pass** | R1 to R5 settled, nothing new |

Confirmed against the code in round 1: no owner reading of bypass lists, grants or environment is needed; an agent may update #333 when its Chore is linked first; Gate and a merge queue never meet on `main`; the way back brings the old checks, strict, without the queue; the verdicts in `shadow` can be read back. The port of #613 behaves like its draft.

**The port of #613 of 2026-12-29 is newer than this review.** Kimi read it in four rounds, each a fail; every finding is repaired, and nobody has read the last repair. The review of the live PR does (`613/claim-notes.md`).
