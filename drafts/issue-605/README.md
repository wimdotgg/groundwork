> **#605 merged as dbcf0546 (PR #628), history.** Do not apply the patches here.

# #605: the first drill of On

Claimed on 2026-12-28 by `p416-1`, draft PR #628; the merged PR wins. `3-605.diff`, 399 lines, is carried over to the merged #604: three lines of `drill.test.mjs` changed, `current_user_can_bypass: 'never'` in `tagRuleset` and the new refusal text in two expectations. On `epic/334` 0abd0f29: tree `61a0ccd8b378`. The merged code is stricter than this draft: a malformed answer is an error, a drill issue counts only with its text unchanged, a record only in the exact words. Older notes: `../issue-416/handover.md`.
