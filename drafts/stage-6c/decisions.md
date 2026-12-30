# Decisions for `winzelle-projects`

Read the bold word; it is the recommendation. By D-5 the coordinating session records what can be undone. What only you can answer stands on its own page, `questions-for-the-owner.md`. Everything in parts 1 to 3 is one pull request: one revert undoes all of it.

## The questions that matter

**The owner answers four questions,** in `questions-for-the-owner.md`: what happens until `wianvdm/winzelle-projects#129` is done (was Q8), who merges (Q1), who makes the releases (Q2), and how large a pull request may be (new). **Answered on 2026-12-30, each as recommended:** practise on the copy now and convert after #129; agents merge what Gate has passed; groundwork's release App; 400 lines and 20 files. The rows below follow these answers.

The rest is settled, or the coordinating session records it (D-5). Checked live on 2026-12-30:

| Was | Row | Choice | Why | Undo |
|---|---|---|---|---|
| Q3 | A push to `main` and the hosting side | **Nothing to change, as last seen in November.** Open until visit 6.2 confirms it | The hosting account uploads a version at each push and moves no traffic: `docs/development.md` of the project, read there by the owner on 2026-11-14 and 15. Its check ran on the merge before the last release too. If the page says `wrangler deploy` instead of `wrangler versions upload`: **stop** | none needed |
| Q4 | Secrets at repository level | **None needed.** One look in visit 6.3. If there is one, it stays untouched and you are asked about it | Every secret that a workflow names is read in a job with the environment `production` or `release` | Nothing to undo |
| Q5 | Merge settings | **Allow merge commits.** The rest stays | Epic branches take updates by merge commit. Your `main` still takes only squash. Title from the pull request with empty text, auto-merge, and deleting merged branches are on since 2026-11-14, rebase merging is off | Untick |
| Q6 | #154 and #155 | **Leave both** | #154 is green. #155 is red: one test of the project fails with the new versions, so it needs a small code change, whoever makes it. Gate will write a red check and a comment on each; that is right | Nothing to undo |
| Q7 | The first old issue | **An agent proposes a small one** from what #129 leaves over, and the owner puts it in before the install. If #129 stays open (answer 1C): one of its 21 parts | After #129 only #90 and #103 are left, and neither has code. The test needs an issue that is older than the install and gets a pull request | The text can be restored; the history of the issue stays |
| Q9 | #90 | **Convert around it** | Its only open part, #103, is a checklist by hand and may stay open for long | Nothing to undo |
| new | Size of a pull request | **400 lines and 20 files,** as in groundwork (the owner, 2026-12-30) | 15 of the last 16 changes there, releases not counted, were larger (median 1,421 lines, lock files and pictures left out) | Two numbers in `config.json`, `limits.prChangedLines` and `limits.prFiles` |

## 1. Files that exist on both sides

| | File | Choice | What it means |
|---|---|---|---|
| 1a | `.gitignore`, `CODEOWNERS` | **merge** | Our lines above yours; yours win. With "keep" nobody guards 32 of our files |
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
| 5b | Your `release-tag-creation` | **stays**; ours is not imported | The only change follows from who makes the releases: one App more on its bypass list |
| 5c | Your `release-tag-immutability` | **stays**; ours is not imported | Same rules. You read who may bypass it |
| 5d | New: `groundwork-epic-branches`, `groundwork-issue-branches` | **import** | They touch only branches named `epic/...` and `issue/...` |

## What cannot be undone
- A published release and its deployment. No step here publishes one.
- A deleted secret. None is deleted without your decision on that one. If a workflow uses a secret at repository level, it is moved first, and the old one goes last, after that workflow has run. One that no workflow uses stays.
- A deleted repository: only the copy, and only when its proof is saved.
- Comments, closed pull requests and the edit history of the picked-up issue stay visible.
