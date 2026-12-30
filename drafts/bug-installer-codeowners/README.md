# A Bug on `main`: the installer and the spelling of `CODEOWNERS`

> **Filed as #662 on 2026-12-30; the patches here were not reviewed** (D-201, 2026-12-30). Drafted by `p409-1` beside #639. **Since the release `p409-1` builds it as #662, PR #663 (D-204): these win over this folder.**

GitHub reads `CODEOWNERS` in any letter case (D-199). Gate, `inbox`, `gw status` and `kit-update` do so since #639. `scripts/groundwork/install-preview.mjs` and `scripts/groundwork/bootstrap-repo.mjs` still know only the exact names. It can wait: `winzelle-projects` has exactly `.github/CODEOWNERS`.

| File | What |
|---|---|
| `issue-body.md` | the text of the issue, a standalone Bug on `main` |
| `tests.diff` | the tests; with them alone 3 fail: two in `bootstrap.test.mjs`, one in `install-preview.test.mjs` (run on bba6a6db) |
| `change.diff` | the change; 27 changed lines in 5 files with the tests |

The patches were made on a2b13cdd, a head of #639 before its last repair. They apply on `main` bba6a6db, the tests first (tried; with the change no test was run there). Before the claim: apply again, full suite, a review by another vendor. A question of letter case has to be tested on Linux, because Windows hides it. The PR touches `scripts/groundwork/`, so the owner approves it.
