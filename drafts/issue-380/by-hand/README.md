# #380 and #381: the steps after the owner's three approvals, 2026-12-26

Newer than everything else in `issue-380` and `issue-381`. The steps are run by hand (D-57).

- `manual.md`: the checked list, one write per line, for #380 and #381 together. Start here.
- `read.mjs`, `sha.mjs`: read-only helpers; `manual.md` calls them `r2/read.mjs` and `r2/sha.mjs`. They write to `.artifacts/issue-380/evidence/`.
- `visit.mjs`, `visit.test.mjs`: use only `visit.mjs check` (reads). Its `run` failed the fourth review.
- `stage-4-approvals.md`: draft of the record of #381; the record of #380 is on `issue/380` (PR #479).

To use them: copy the two helpers to `.artifacts/issue-380/r2/` and the rest to `.artifacts/issue-380/probes/`, create `.artifacts/issue-380/evidence/`, clone the practice repository to `.artifacts/drill`, and run every script through `node scripts/agent/token.mjs exec --`.
The heads named in step 0 were right on 2026-12-26; if one has moved, stop.
