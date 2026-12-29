# #419: evidence that groundwork installs and switches on in a new project

**#419 has merged on 2026-12-29 at 14:36Z (PR #637, 61f544e7), so this folder is history.** `gw drill` said "passed" in `gw-fresh-419` at 14:10Z. The key made for it and `GATE_MODE` there are deleted. The merged code and the entry of stage 6A in `docs/overhaul/log.md` win over the patches here, which hold neither AC14 nor AC15. Still of use, for #428 and #434: `sitting.md`, `visit-2.md`, `runbook.md` and `tools/`.

| File | For |
|---|---|
| `claim-notes.md` | order at the claim, Touches, for every criterion its proof and the step that gives it |
| `visit-1.md` | the owner's page for visit 1, 24 clicks: done on 2026-12-29, with the labels that GitHub showed |
| `visit-2.md` | the page of visit 2 as it was used, in two parts, 60 clicks: done on 2026-12-29; it replaces visit 2 in `sitting.md` |
| `sitting.md` | the older page for visit 2, and the clean-up after #434; both visits 84 clicks, and a clean-up of 9 that the proof does not need |
| `runbook.md` | the agent's steps around the visits |
| `419-tests.patch` | the first commit: 6 tests red |
| `419.patch` | the second: the drill reads the bypass again (D-176), Gate lists first what the owner has to answer (D-177), one hint of `gw`, four documents and one line of `AGENTS.md`, with the rule on names of D-165 and three spec edits from #408 (D-180), and Gate on a PR without a changed file (D-181); 36 marked gaps |
| `../issue-426/427/edits-from-419.txt`, `tools/apply-edits.mjs` | the 19 spec edits of D-168, for #427, and the command that applies them |
| `edits-for-419.txt` | the three spec edits from #408 (D-180) as old and new texts; they are in `419.patch`, so do not apply them again |
| `issue-text-d181.md` | changed words of #419 and #427 for D-181, on GitHub since 2026-12-29; the live issues win |
| `issue-text.md` | changed words of the live issue, old and new, for `rec-1` |
| `rehearsal.md` | what was rehearsed, with the results |
| `tools/project/`, `tools/project-main.json`, `tools/project-commit.mjs` | the small project, its own ruleset, and the second commit of the install; the sitting uses them as they are |
| `tools/visit-1.mjs` | the agent's two commands in visit 1: the first Look with the links, and the check at the end |
| `tools/rehearse.mjs` | the rehearsal, about 20 seconds, in the version that ran for the sitting |
| `tools/snapshot.mjs` | reads a repository into one file, to compare before and after; it only reads. The file holds issue texts: never save one of a real project here |
| `tools/read-rules.mjs` | compares each live ruleset with its import file; it only reads |
| `ac3-options.md`, `scratch/proof.mjs` | history: why a small project takes the place of the copy (D-142) |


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
| Visits | 4 | **2**; the clean-up goes into any later visit |
| Clicks for the proof | 82, and 87 with the ruleset of D-160 | **84** |
| Clean-up | 9 | 9, not needed for the proof (AC7 lets the repository stay) |
| Together | 91, and 96 with that ruleset | 93 |

Fewer visits came from the order of spec 14.5: the key and `GATE_MODE` are needed only after the install, so they moved beside its merge, and the import follows in the same visit after a wait of about half an hour. The counts are read from the steps, nobody has clicked through them. A link, a button and a choice count as one each; typing into a field that the page has already selected does not. Counted as the page of #408 does, with every field, it is 89.

**One visit less (D-178):** visit 1 joins visit 2 of #408, before the claim, as a page and a question of its own. #419 keeps one visit of its own.

| Step | Clicks before | Now | May an agent of the App do it? | Can a file or a joined step replace it? |
|---|---|---|---|---|
| 1.1 two Apps public | 6 | 6 | No: only the organization's owner | No |
| 1.2 repository | 3 | 3 | No: an installation token cannot create one on a personal account | The link fills in name, owner and visibility |
| 1.3 dependency graph | 2 | 2 | No: Administration | No; Look calls it a blocker |
| 1.4 merge settings | 4 | 4 | No: Administration | No; auto-merge is a blocker of Look, the title is what step 6 of the drill compares |
| 1.5 the project's own ruleset (D-160) | new | 5 | No: Administration | It is a file already |
| 1.6 two installations | 4 | 4 | No | The link fills in account and repository |
| 2.1 merge of the install | 3 | 3 | GitHub would let it, the contract does not: spec 14.5 and the text of the pull request say that the owner merges | Joined with the key |
| 2.2 environment, key, secret, variable | 18 | 18 | No: Environments and secret values are owner-only | No. The Client ID stands on the page, nobody looks it up |
| 2.3 `GATE_MODE`, and a look at the secrets | 3 and 1 | 4 | No: Variables | The look is one tab further, no page of its own |
| the agent's three answers, to confirm | 1 | 0 | It writes them, the owner confirms | They come in the message "ready", no page to open |
| 2.4 five imports | 25 | 25 | No: Administration | They are files; GitHub takes one ruleset per file |
| 2.5 the way back | 8 | 6 | No | `main.json` comes last, so its page is open already |
| 2.6 approval of the plan | 4 | 4 | No: it has to be the owner | No; AC9 asks for this step |
| Clean-up | 9 | 9 | No | With any later visit after #434 |

Walked through once more against the merged code on 2026-12-28: no click fell away. In answer A of the page an agent does all of them in the owner's browser but the key (2.2, from **New key** on) and GitHub's password prompts.

The two Apps are public since 2026-12-29, by the owner's yes (D-127).

## Not proven, only the sitting can show it
See the end of `claim-notes.md`.
