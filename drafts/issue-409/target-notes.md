# AC2: re-read of wianvdm/winzelle-projects, 2026-12-26

Working notes; repeated at the claim. Agent App, GET only: `gh repo view`, `gh issue list`, `gh pr list`, `gh issue view 129`, and Look twice (first run from 14:08Z, second finished by 14:16Z, `cmp` equal). Nothing was written there. Raw output: `.artifacts/target/`.

| Fact | 2026-12-22 | 2026-12-26 |
|---|---|---|
| Visibility, account | public, personal | same |
| Default branch | `main` | same |
| Last push | not in the issue | 2026-12-19T10:34:23Z |
| Latest release | not in the issue | `v0.4.0`, 2026-11-18T16:17:23Z |
| Open issues | 24 | 24 |
| Native types | none | none |
| With a parent | 22 | 22: 21 under #129, 1 under #90 |
| Open PRs | 2 from Dependabot | the same number: #154, #155 |
| Rulesets | `main` and the release tag rules | `main`, `release-tag-creation`, `release-tag-immutability`, all active |
| Workflows | not listed | 11: 9 files and 2 of GitHub's own (CodeQL, Dependabot Updates) |
| Labels | not listed | 35 lines in Look's list: 6 `type:*`, 9 `area:*`, 4 `priority:*`, `no-issue`, others |
| Tags | not listed | 6 `v*`, highest `v0.4.0` |
| #129 | open | open, so stage 6C stays locked |

No recorded fact of 2026-12-22 changed. The rest is new detail.

Look today, with `type:bug=Bug`, `type:feature=Feature`, `type:maintenance=Chore`: `BLOCKED (6 blockers, 7 unreadable)`.
- Blockers: no type `Epic`, no type `Spike`, merge queue in the kit's `main` ruleset, three rulesets with the names of ours.
- Against #411 (10 blockers, 5 unreadable): the three false deploy blockers are gone (#540), `Chore` is covered by the third label. The two new unreadable lines are "deployment by workflow" for `failure-alert.yml` and `release-please.yml`: check by hand.
- Unreadable: agent App installation, both merge settings, release App installation, secret names (403), and those two.
