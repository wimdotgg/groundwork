# Review of the papers

Reviewer: Kimi k3.1-pro, another vendor than the writer. Four rounds; the overseer allowed the fourth. The last one ended **fail**.

| Round | Result | What became of it |
|---|---|---|
| 1 | fail, 11 findings | All taken in; round 2 confirmed each |
| 2 | fail, 3 findings | Tool paths corrected; settings row corrected; "the App cannot read environments" refuted by a live read. Round 3 settled all three |
| 3 | fail, 3 findings | P1 (the `check` run needs an owner approval too) and P3 (`GATE_SWEEP_LANES` may not exist yet) corrected. P2 ("the sweep cannot get the key") not taken: GitHub's documentation says the called job with `environment` receives the environment's secret; kept as a gap in `389/claim-notes.md` |
| 4, only the changes since | fail, 5 findings | Confirmed P1 and P3, and agreed on P2. Q1 to Q5 applied with the replacement texts of the reviewer |

**Written after round 4 and not read again:** the replacements for Q1 to Q5 in `427/issue-text.md`, `426/issue-text.md`, `shared/owner-steps/426-landing.md` (1.1) and `427/claim-notes.md`. The wording is the reviewer's, apart from small fitting. Of the writer's own: "Landing again takes a revert of the revert" (`426/issue-text.md`) and the sentence on a new key when the secret is missing (`426/runbook.md`, step 16).
