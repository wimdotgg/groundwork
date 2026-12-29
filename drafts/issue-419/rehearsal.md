# Rehearsal of #419 without GitHub, 2026-12-28

`node tools/rehearse.mjs <checkout of groundwork> <output folder>`, about 20 seconds. The checkout is `epic/334` 0eb997bf with #408 and #419 on top, with a local tag `v0.0.419`. Every answer of GitHub comes from local git trees and fixed rows; nothing is sent. Look, the install, `claim`, `gw on` and `gw drill` are the merged code; the last two also run as the session types them, with and without both `--name` pairs of stage 6C. All 38 checks pass:

```text
ok   the project is green before groundwork: 2 tests
ok   its rule for pull requests takes its own template
ok   Look twice: equal bytes, GET only
ok   Look: no blocker: Look wianvdm/gw-fresh-419: NOT PROVEN (2 unreadable)
ok   Look lists the ruleset of the project and does not call it ours
ok   unreadable are the installation of the release App and the secrets, and nothing else
ok   Look with the dependency graph off is BLOCKED
ok   collisions are the files of the runbook and no others: .github/pull_request_template.md, .gitignore, AGENTS.md, README.md, SECURITY.md, docs/README.md
ok   a moved head refuses
ok   preview twice the same: 214 files; .github/pull_request_template.md keep, .gitignore merge, AGENTS.md merge, README.md keep, SECURITY.md add-beside, docs/README.md keep
ok   `PR metadata` and `pr-size` are not installed, `ci.yml`, `gate.yml` and `gate-sweep.yml` are
ok   `ci.yml` pins the installed commit: 2 places
ok   F1: the format test of the project is red on the install commit: 182 files break it; its test runner would also take 67 test files of ours
ok   F4: its rule for pull requests refuses the text of the install
ok   `gw on` refuses without checks.required
ok   F1: green after the project commit: 2 tests
ok   F4: its rule takes the text of the install, and still refuses others
ok   F6: `test` runs for pull requests into epic/*
ok   the template of the project is byte for byte its own
ok   the revert of the install equals the tree before it: 27e250e9a726
ok   `claim` opens a usable pull request
ok   no text of the project template is in it
ok   with the project template it would have had neither
ok   `gw on` refuses before Gate has passed a pull request
ok   `gw on` leaves eight points to the owner, those of the runbook: called code of workflow ".github/workflows/ci.yml"; code that workflow ".github/workflows/gate-sweep-pr.yml" runs; code that workflow ".github/workflows/gate-sweep.yml" runs; code that workflow ".github/workflows/gate.yml" runs; deployment by workflow ".github/workflows/gate-sweep.yml"; deployment by workflow ".github/workflows/release-please.yml"; release App "wimdotgg-release" installation; secrets
ok   the way back of `gw on` names five rulesets and none of the project
ok   the ruleset of the project is listed as untouched
ok   five files, only release-tag-creation with a bypass
ok   `gw on` with both --name: exit 0, three files, the two tag rulesets left out of the way back
ok   the same command without --name gives the text of the runbook
ok   the drill says "passed" on "2 of 2 required status checks are expected": after 4 runs
ok   its steps 4 and 5 rest on that answer
ok   `gw drill` with both --name: exit 0 and "passed"
ok   a forgotten --name is refused before the first write, the right one passes
ok   D-176: a bypass for the agent App on groundwork-main ends in a refusal and never in "passed"
ok   when the workflow `on: create` never starts, step 4 stays "has no forged Gate yet" and nothing is merged
ok   an answer that counts a check in progress stays "not proven", nothing worse
ok   a failed step names groundwork-main for Disabled and leaves project-main on
```

## What it cannot show
- `--write`, the push and the pull request; the imports; Gate; every live answer of GitHub on a personal account.
- **The drill:** GitHub is the stand-in of its own tests, where the project is called `acme/shop`. The stand-in was given the rules that `main` has here (`Gate` and `test`) and GitHub's answer "2 of 2 required status checks are expected". That GitHub gives this answer is what the sitting has to show. The wording for a check in progress ("1 expected and 1 pending") is invented.
- What the agent App can read: parents and workflows answer as they did in the live Look of 2026-12-27, with other fields a personal repository may differ.
- `next` and the plan of the Epic: only the project's side, `test` for `epic/*`, was run.
- After the install only the format test of the project ran on the red commit. Its whole test command would also start 67 test files of groundwork, which takes minutes.

## Again on 2026-12-29 with D-181, tree `f7fac93760ec`
All 38 checks pass, exit 0. Full suite on the same tree: 3,408 of 3,408, none skipped: two groups (1,684 and 1,713) and the edit guard alone (11).
