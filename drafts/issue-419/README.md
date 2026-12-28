# #419: evidence that groundwork installs and switches on in a new project

State 2026-12-28: papers changed for D-160, rehearsed without GitHub, no claim. **Start with `claim-notes.md`.** The claim comes after #399 (merged), #598, #409, #620, #416, #604, #605, #609, #615 and #408.

| File | For |
|---|---|
| `claim-notes.md` | order at the claim, Touches, for every criterion its proof and the step that gives it |
| `sitting.md` | the owner's page: 2 visits, 84 clicks, and a clean-up of 9 that the proof does not need |
| `runbook.md` | the agent's steps around the visits |
| `419.patch` | the four documents and one line of `AGENTS.md`, on the end of the row, with the 19 spec edits from #408 (D-168) and the rule on names of D-165; 38 marked gaps |
| `issue-text.md` | changed words of the live issue, old and new, for `rec-1` |
| `rehearsal.md` | what was rehearsed, with the results |
| `tools/project/`, `tools/project-main.json`, `tools/project-commit.mjs` | the small project, its own ruleset, and the second commit of the install; the sitting uses them as they are |
| `tools/rehearse.mjs` | the rehearsal, about 30 seconds |
| `ac3-options.md`, `scratch/proof.mjs` | history: why a small project takes the place of the copy (D-142) |

`0-base-409-docs.diff` is history: `419.patch` applies on the row itself now.

## What the small project has, and what it shows

| It has | The sitting shows |
|---|---|
| a ruleset of its own on `main` that requires its check `test` | the drill says "passed" although GitHub answers "2 of 2 required status checks are expected"; the way back names none of the project's rulesets, and `project-main` holds while groundwork's are off |
| a pull request template of its own, which stays | `claim` opens a complete pull request all the same (#620) |
| a format test and a test command over all files | F1: the install commit is red, the second commit green |
| a rule for the text of pull requests | F4: the same |
| `test` only for pull requests into `main` | F6: with the second commit it runs for `epic/*`, and Gate passes the plan |

## Visits and clicks

| | Before | Now |
|---|---|---|
| Visits | 4 | **2**; the clean-up goes into a visit after #434 |
| Clicks for the proof | 82, and 87 with the ruleset of D-160 | **84** |
| Clean-up | 9 | 9, not needed for the proof (AC7 lets the repository stay) |
| Together | 91, and 96 with that ruleset | 93 |

Fewer visits came from the order of spec 14.5: the key and `GATE_MODE` are needed only after the install, so they moved beside its merge, and the import follows in the same visit after a wait of about half an hour. The counts are read from the steps, nobody has clicked through them; opening a link counts as one, as before.

| Step | Clicks before | Now | May an agent of the App do it? | Can a file or a joined step replace it? |
|---|---|---|---|---|
| 1.1 two Apps public | 6 | 6 | No: only the organization's owner | No |
| 1.2 repository | 3 | 3 | No: an installation token cannot create one on a personal account | The link fills in name, owner and visibility |
| 1.3 dependency graph | 2 | 2 | No: Administration | No; Look calls it a blocker |
| 1.4 merge settings | 4 | 4 | No: Administration | No; auto-merge is a blocker of Look, the title is what the drill checks |
| 1.5 the project's own ruleset (D-160) | new | 5 | No: Administration | It is a file already |
| 1.6 two installations | 4 | 4 | No | The link fills in account and repository |
| 2.1 merge of the install | 3 | 3 | GitHub would let it, the contract does not: spec 14.5 and the text of the pull request say that the owner merges | Joined with the key |
| 2.2 environment, key, secret, variable | 18 | 18 | No: Environments and secret values are owner-only | No. The Client ID stands on the page, nobody looks it up |
| 2.3 `GATE_MODE`, and a look at the secrets | 3 and 1 | 4 | No: Variables | The look is one tab further, no page of its own |
| the agent's three answers, to confirm | 1 | 0 | It writes them, the owner confirms | They come in the message "ready", no page to open |
| 2.4 five imports | 25 | 25 | No: Administration | They are files; GitHub takes one ruleset per file |
| 2.5 the way back | 8 | 6 | No | `main.json` comes last, so its page is open already |
| 2.6 approval of the plan | 4 | 4 | No: it has to be the owner | No; AC9 asks for this step |
| Clean-up | 9 | 9 | No | With a visit after #434 |

The question whether the two Apps become public (D-127, recommended: yes) stands at the top of visit 1, with one sentence for each answer.

## Not proven, only the sitting can show it
See the end of `claim-notes.md`.
