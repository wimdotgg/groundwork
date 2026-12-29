# Claim notes for #430 (S6C-3: install)

**Before the claim:** #429 closed, Q3 answered "no", every row answered.
**Needs from before:** the decision file, `tools/project-commit.mjs` as rehearsed, the same release tag. A newer release in between: rehearse again.
**Gives:** the merged install, `GATE_MODE` active, `docs/overhaul/conversion/install.md`.

## Order
1. Visit 7. Read back: `node scripts/look.mjs` in `X` no longer says "no installation". Environment `main` and its branch rule are readable, secret names are not.
2. Runbook 3 with `T` = `wianvdm/winzelle-projects`. The first run makes a new decision file: carry `files`, `leaveOut` and `typeLabels` over, never the head or the issues.
3. Visit 8: merge, comparison by the agent, then `GATE_MODE`.
4. After the merge: issues equal except the setup issue; rulesets and settings equal except the merge settings of 7.3; four labels more; no new release or deployment; the release workflow ran and opened no pull request.

## Watch
- The setup issue has to exist before the first run and to stay out of the list of old issues; the tool does that. An issue opened between the first run and the merge is on neither side: the preview names it under "issues opened since".
- The owner's first small issue (Q7) has to exist before the first run.
- From the merge until visit 9 the project's own check already passes over the agent App, and Gate is not required yet. The agent merges nothing in that time but the PR of runbook 4.1.
- Dependabot's PRs stay under the project's own `PR metadata`: the second commit lets through groundwork's two Apps only, unless #429 decided otherwise (seen in #419).
- Visit 7.3 changes three merge settings. If #429 decided on `allow_rebase_merge` or another one that `gw on` lists, it joins that step and the comparison after the merge.
- Both Apps are the same as in groundwork: never use `GITHUB_REPOSITORY` in front of a command; work in `X`.

## Gaps
- `[GAP 430-1: permissions that the two Apps ask for on that day]`
- `[GAP 430-2: number of the setup issue, install PR, merge SHA]`
- `[GAP 430-3: result of the comparison; links to the runs right after the merge]`
- `[GAP 430-4: repository-level secrets: none, or how many moved]`
