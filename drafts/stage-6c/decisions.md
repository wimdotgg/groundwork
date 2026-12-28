# Decisions for `winzelle-projects`

Read the bold word; it is the recommendation. By D-5 the coordinating session records what can be undone. **Only you** marks what needs you. Everything in parts 1 to 3 is one pull request: one revert undoes all of it.

## The questions that matter

| | Question | Choices | Why | Undo |
|---|---|---|---|---|
| Q1 | **Only you.** Who merges from now on? Today you merge everything, or allow it per session | **Gate decides**: agents merge what passes Gate; you approve protected files, plans, landings and releases. Or: agents still ask you before every merge | It is what groundwork is for. Your own pull requests also go through Gate, and you cannot approve your own, so for protected files an agent opens them | Revert, and disable three rulesets |
| Q2 | **Only you.** Who makes the releases? After the switch-on Gate refuses the release PRs of the project's own release App | **groundwork's release App**: 3 lines in one workflow, and you add the App to the bypass list of the tag rule. Your own App stays installed, unused. Or: your own App stays, and groundwork first learns to trust it (a new task). Doing nothing means no more releases | The first way is what groundwork itself uses. It is not proven there until the first real release | Revert the 3 lines, take the App off the list |
| Q3 | **Only you.** Does a push to `main` deploy, from the hosting side? | Look in the dashboard, visit 6. **Yes means stop** | The files there deploy only when a release is published. A setting in the dashboard nobody but you can see | none needed |
| Q5 | Settings | **Merge commits allowed; default squash message "Pull request title", which leaves the text empty; auto-merge allowed** | Epic branches take updates by merge commit. Your `main` still takes only squash | Untick |
| Q6 | #154 and #155 | **Leave both.** After the drill they are ordinary updates. Or: close them, Dependabot brings newer ones | Both hold only small updates, so they need no issue. Gate will write a red check and a comment on each; that is right | Nothing to undo |
| Q7 | Which old issue is picked up first? When #129 is closed, only #90 and #103 are left, and neither has code | **You write one small issue before the install** that needs a small code change. Or: one small sub-issue of #129 moves to an issue of its own and stays open | The test needs an issue that is older than the install and gets a pull request | The text can be restored; the history of the issue stays |
| Q8 | **Only you.** #129 has 21 open parts of 21 | **Wait, as you decided on 2026-12-22**, and say roughly when. Or: convert first, and pick the 21 up one by one | The end of the whole overhaul waits for this | Your decision can change any time |
| Q4 | **Only you.** Secrets at repository level (visit 6) | **None expected.** If there is one: move it to the environment that uses it | An agent cannot see the names | Keep a copy until its workflow has run |
| Q9 | #90 is still open | **Convert around it.** Or: wait until it is closed | It stays as it is, on the list of old issues | Nothing to undo |

## 1. Files that exist on both sides

| | File | Choice | What it means |
|---|---|---|---|
| 1a | `.gitignore`, `CODEOWNERS` | **merge** | Our lines above yours; yours win. With "keep" nobody guards 31 of our files |
| 1b | `AGENTS.md`, `CLAUDE.md` | **merge**, and one sentence in each | Our rules stand below yours in a marked block. The sentence says: our block wins for branches, texts of issues and pull requests, labels, reviews and merges. Your rules on production, secrets and proof by screenshot stay. This is Q1 in words |
| 1c | Pull request template | **keep yours**, for people who open a pull request on GitHub's page; your three questions also go into groundwork's copy, which agents fill | Without the three questions in the copy, agents' pull requests do not ask them |
| 1d | `ci.yml` | **keep**, change two lines | It also runs for Epic branches, and gets the name that Gate listens to |
| 1e | `pr-metadata.yml` | **keep**, and its script skips groundwork's two Apps | Gate judges those. For everybody else your check stays |
| 1f | `bug.yml`, `config.yml` and your five other issue forms | **keep** | Ours for chore, epic, feature and spike come beside them. An issue from one of your forms gets the label `needs-format` until an agent has put it in shape |
| 1g | `failure-alert.yml`, `dependabot.yml`, `.gitattributes`, `SECURITY.md` | **keep** | Unchanged |
| 1h | `release-please.yml` and its two files, `CHANGELOG.md`, `LICENSE`, `README.md` | **keep**, the only choice | Unchanged by the install |

"add-beside" is possible for most of these. It puts ours in a folder that nothing reads, so it helps nobody here.

## 2. Our files that stay out

| | File | Choice | Why |
|---|---|---|---|
| 2a | `deploy.yml` | **leave out** | Yours deploys. Ours would start at the same release, do nothing, and share the waiting line with yours |
| 2b | `release-sweep.yml` | **leave out** | It works only with groundwork's own release files |

## 3. Three settings files of the project

| | File | Choice | Why |
|---|---|---|---|
| 3a | `.oxfmtrc.json`, `.oxlintrc.json`, `vitest.config.ts` | **our folders are skipped** | Otherwise your check `Verify` fails on 172 of our files, and the install cannot merge |

## 4. Labels

| | Item | Choice | What it means |
|---|---|---|---|
| 4a | Nine names on both sides: four `priority:*`, `no-issue`, `dependencies`, `automated`, two `autorelease:*` | **keep yours unchanged** | `priority:*` starts to count for an issue once it is picked up. No open issue has one. `no-issue` no longer lets a pull request pass |
| 4b | New, eleven: `type:epic`, `type:spike`, `size:S` and `size:M` before the install or the first task, seven more with `gw on` | **add** | Nothing is renamed or removed. Undo: delete them; an issue that has one loses it |
| 4c | What stands for our five types | **`type:bug`, `type:feature`, `type:maintenance` for Chore, `type:epic`, `type:spike`** | `type:content`, `type:docs` and `type:security` stand for none; one label per type is the limit |

## 5. Rulesets

| | Item | Choice | What it means |
|---|---|---|---|
| 5a | Your `main` | **stays**; ours comes beside it as `groundwork-main` | Both hold: your two checks and Gate |
| 5b | Your `release-tag-creation` | **stays**; ours is not imported | The only change is Q2: one App more on its bypass list |
| 5c | Your `release-tag-immutability` | **stays**; ours is not imported | Same rules. You read who may bypass it |
| 5d | New: `groundwork-epic-branches`, `groundwork-issue-branches` | **import** | They touch only branches named `epic/...` and `issue/...` |

## What cannot be undone
- A published release and its deployment. No step here publishes one.
- A deleted secret. If one is found at repository level (Q4), copy it first and delete the old one last.
- A deleted repository: only the copy, and only when its proof is saved.
- Comments, closed pull requests and the edit history of the picked-up issue stay visible.
