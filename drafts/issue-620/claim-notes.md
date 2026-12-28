> **#620 merged as 0ee94c7a (PR #632), history.** Do not apply the patches here.

> 2026-12-28: `tests.diff` and `change.diff` apply unchanged after the carried-over #409; tests of its files 294 of 294. Trees on 3ea34f34: `../trees.md`; the table below is from the older base. Since D-174 #408 waits for this task.
>
> 2026-12-28: rebuilt on the sweep that starts from an event (D-167). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #620, at the claim

The issue is written; `issue.md` is its text of 2026-12-28, the live one wins. Place: right after #409, before #408, #609 and #419 (D-160, D-163, D-166). It sits under #346.

## Patches
| Step | Tree |
|---|---|
| Base: `epic/334` 2e2e7e17 and the row of `trees.md` up to #409 | `368765840892` |
| `tests.diff` | `4c81f4506f4e` |
| `change.diff` | `a869623a290c` |

226 changed lines (195 added, 31 removed) in 16 files. Apply with `git apply --index`, tests first, never `git am`. #401 has merged and #408 comes after this task; other merges can still change the tree at the claim, so compare the diff.

## Later drafts, applied after it without a conflict
#416 and #604 have merged. #605 and #425 may merge beside this task; #609 and #615 follow it. The trial order and trees are in `../order.txt` and `../trees.md`.

- #416, #604, #605, #425: no file in common. Checked again on 2026-12-28 with the repaired drafts of p416-1.
- #609 and #615 change `docs/adopt.md` from "On (not available yet)" on; this task adds one paragraph in "Install". Only line numbers move. Read together on 2026-12-28: the texts do not contradict each other.
- #419 changes `docs/adopt.md` at the top and in the "On" part, and `docs/spec.md`. Its patch rests on an older base with marked gaps; its session rebuilds it anyway.
- #408 (not in the row) also changes `docs/spec.md`. Whoever merges second looks at 7 and 13.

## Missing file, and the order of a kit update
- `kit-update` writes the new file and the scripts that read it in one plan, so they are in one pull request and reach the default branch in one merge. Every released `kit-update` (from v0.7.0) has `.github/groundwork/templates/` on its list. Nothing stands still.
- Until that merge Gate runs from the default branch with the old code and the old file. An older `issue/N` checkout does the same with `claim`.
- Never split that pull request. If the scripts came first, `claim` would stop with its reason and Gate would refuse only landings with `## Release notes`; the pull request that brings the file is an ordinary one, so Gate can pass it.

## Between the merge into `epic/334` and the landing #426
It means nothing for open PRs:
- `main` of groundwork has no `scripts/gate/` yet (read on 2026-12-28), so no Gate reads either place there.
- The drill runs Gate from its own `main`, code and template together, and reads `.github/pull_request_template.md` until it is synchronised. That text is the same byte for byte (AC4, AC9), so the comment lines that Gate accepts are the same.
- `claim` on a branch from `main` reads the old file with the old code. The body of an open PR is never written again from the template.

## Exact texts for other papers
All of them were put in place on 2026-12-28, also in the live #419 and #429.

**#419**, last line under "Added 2026-12-27" ("Decided (D-160): ..."), add below it:
```markdown
- The PR template of the small project stays its own (`keep`). It is not joined with ours in the second commit: `claim` and Gate read `.github/groundwork/templates/pull-request.md`. AC9 of this task (#419), where `claim` accepts the first task, shows it: the PR that `claim` opens has `Closes #N`, `## State` and the footer with the session, and no text of the project's template.
```
`drafts/issue-419/runbook.md` 1.3, the list of files that collide:
- old: `` `.gitignore`, `AGENTS.md`, `SECURITY.md`, `docs/README.md`. ``
- new: `` `.gitignore`, `AGENTS.md`, `SECURITY.md`, `docs/README.md`, and a `.github/pull_request_template.md` of its own, without `Closes` and without `## State`. ``

Runbook 3.2: `SECURITY.md` `add-beside`, `docs/README.md` and `.github/pull_request_template.md` `keep`. The words "3.5 (the PR template is joined in the second commit, beside `checks.required`)" in the live note fall away: 3.5 stays as it is. Runbook 7.6, add: `Save the body of the PR that claim opened: Closes, State and the session are there, the project's text is not.`

**Stage 6C**, `drafts/stage-6c/tools/project-commit.mjs`, line 44 and the last line of step 4:
- old: `// 4. groundwork's PR template, with the project's three own questions kept`
- new: `// 4. the copy that claim fills, with the project's three own questions; the project's own template for GitHub's page stays`
- old: `writeFileSync('.github/pull_request_template.md', ours.replace(...` 
- new: `writeFileSync('.github/groundwork/templates/pull-request.md', ours.replace(...` (the rest of the line is unchanged), and after it a line that adds `.github/groundwork/templates/pull-request.md` to `kept` in `.github/groundwork/kept-files.json`, sorted.

`drafts/stage-6c/runbook.md` 3.6 and `tools/9-final.mjs` line 13: the argument becomes `<X>/.github/groundwork/templates/pull-request.md`.
`findings.md` F5, second column: "Settled by the claim task: `claim` never reads the project's template. The project commit puts the three questions into `.github/groundwork/templates/pull-request.md` and lists it in `kept-files.json`."
`428/claim-notes.md`, row `gate/visibility`: "The joined copy in `.github/groundwork/templates/pull-request.md`, if it holds HTML comments of the project. With ours it passes." The count of failing tests has to be taken again.
`decisions.md`, row 1c: "**keep yours**, for people who open a pull request on GitHub's page; your three questions also go into groundwork's copy, which agents fill" and, in the last column, "Without the three questions in the copy, agents' pull requests do not ask them".
**#429**, decision table, row `.github/pull_request_template.md`: `keep`, reason "the project's own page for people; agents use groundwork's copy".

## Decisions of this draft
- Always our copy, never the project's file, also when that one is joined. One place to look at when a PR body is wrong.
- The price: a kept copy gets no later change of ours by `kit-update`, which lists it under `kept`. The project then compares it by hand.
- Own questions are headings or plain lines. `visibility.test` and `templates.test` ship and pin our two comments and our `<...>` placeholders, so a new comment or placeholder in a kept copy turns them red in that project. `claim` and Gate still work.

## Review and tests
- Kimi k3.1-pro, two rounds. Round 1 read everything: one minor finding (the equality test did not name the file to copy), fixed. Round 2: pass, one note on these notes, answered: "AC9" in the #419 text means AC9 of #419.
- Full suite on the final code: 3,352 of 3,352 (973 and 2,368 side by side, `edit-guard` 11 alone).
- A real `runClaim` body in a project with its own template equals the body of the base with our template, byte for byte (AC9). On the base with the project's template it has no closing reference (the bug).
- PR metadata refuses every fresh draft for the empty evidence cell of AC1, before and after this task.
