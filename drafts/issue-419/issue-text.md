# Changed words of #419, for rec-1

> On GitHub since 2026-12-28: the texts below stand in the live issues, which win.

Read against the live issue of 2026-12-28, 10:21Z. Each old text is one whole line and occurs exactly once. Replace it with the new line. Touches stay as they are: `docs/spec.md` and `AGENTS.md` are in the list already. The text of 2026-12-26 that stood in this file has been in the issue since then (D-142).

## 1. AC3: the project has rules of its own

Old:
````markdown
- [ ] AC3 The owner creates a public repository with only a README on the personal account; the agent adds a small project with files that collide with ours. The repository gives two byte-identical read-only Look reports without an unexplained blocker (the best verdict is `NOT PROVEN`; the owner check named for each unreadable field is done and recorded), takes `gw install` with at least one `keep`, `merge` and `add-beside`, and passes owner-guided On import, forbidden merge/tag, missing-signal, forged-Gate, squash-format, and cleanup drills without any admin App/admin environment call. Its real test command and compatible checked release path are named. The old job `Check` of the installed `ci.yml` runs but is not required; `PR metadata` and `pr-size` are not installed. Two more Look runs on `wimdotgg/groundwork-drill`, which holds groundwork's own control files, are byte-identical, and each blocker there is explained.
````
New:
````markdown
- [ ] AC3 The owner creates a public repository with only a README on the personal account; the agent adds a small project with files that collide with ours. Its `main` has a ruleset of the project's own that requires its check `test`. The repository gives two byte-identical read-only Look reports without an unexplained blocker (the best verdict is `NOT PROVEN`; the owner check named for each unreadable field is done and recorded), takes `gw install` with at least one `keep`, `merge` and `add-beside`, and passes owner-guided On import, forbidden merge/tag, missing-signal, forged-Gate, squash-format, and cleanup drills without any admin App/admin environment call. The drill says "passed" although GitHub names no check when both `Gate` and `test` are missing, neither `gw on` nor the drill names the project's ruleset in its way back, and that ruleset still holds while groundwork's `main` ruleset is Disabled. Its real test command and compatible checked release path are named. The old job `Check` of the installed `ci.yml` runs but is not required; `PR metadata` and `pr-size` are not installed. Two more Look runs on `wimdotgg/groundwork-drill`, which holds groundwork's own control files, are byte-identical, and each blocker there is explained.
````

## 2. AC5: the three sentences

Old:
````markdown
- [ ] AC5 `docs/adopt.md`, `docs/setup.md`, and `docs/spec.md` describe the implemented Look/On commands, additive baseline and per-file choices, two-App credentials, unreadable-field owner verification, drill failure disable/repair/rerun route, and which projects still use the prior admin route. Documentation does not claim the admin runner is retired globally.
````
New:
````markdown
- [ ] AC5 `docs/adopt.md`, `docs/setup.md`, and `docs/spec.md` describe the implemented Look/On commands, additive baseline and per-file choices, two-App credentials, unreadable-field owner verification, drill failure disable/repair/rerun route, what a project changes for its own checks before the install merges (files they cover, `epic/*`, texts of pull requests), and which projects still use the prior admin route. Documentation does not claim the admin runner is retired globally.
````

## 3. AC9: the pull request that `claim` opens

Old:
````markdown
- [ ] AC9 In the fresh repository, whose `config.json` has no `legacyEpics`, the first task can start. An installed project gets no "Project setup" Epic, so the session writes an ordinary one from `scripts/groundwork/stubs/setup/epic.md`. Before the owner has approved its plan, `next` names the step that is missing; after that exact step it offers one of its tasks, and `claim` accepts it. `docs/setup.md` names the step.
````
New:
````markdown
- [ ] AC9 In the fresh repository, whose `config.json` has no `legacyEpics`, the first task can start. An installed project gets no "Project setup" Epic, so the session writes an ordinary one from `scripts/groundwork/stubs/setup/epic.md`. Before the owner has approved its plan, `next` names the step that is missing; after that exact step it offers one of its tasks, and `claim` accepts it. The project keeps its own pull request template, and the pull request that `claim` opens still has `Closes #N`, `## State` and the footer with the session, and no text of that template. `docs/setup.md` names the step.
````

## 4. Verification plan, AC3

Old:
````markdown
AC3: Run `node scripts/agent/token.mjs exec -- node scripts/look.mjs OWNER/REPO` twice against the fresh repository and twice against `wimdotgg/groundwork-drill`, and compare each pair; run `node scripts/agent/token.mjs exec -- gh pr view DRILL_PR --repo OWNER/REPO --json headRefOid,reviews,statusCheckRollup,mergedAt` for each drill. Inspect the install pull request with its decisions and the forbidden-tag and missing/forged-Gate records, confirm that `ci.yml` pins the commit that was installed (the head of `epic/334`, or the recorded commit with separate Apps), and verify that `Check` is not required and that `pr-metadata.yml` does not exist there.
````
New:
````markdown
AC3: Run `node scripts/agent/token.mjs exec -- node scripts/look.mjs OWNER/REPO` twice against the fresh repository and twice against `wimdotgg/groundwork-drill`, and compare each pair; run `node scripts/agent/token.mjs exec -- gh pr view DRILL_PR --repo OWNER/REPO --json headRefOid,reviews,statusCheckRollup,mergedAt` for each drill. Inspect the install pull request with its decisions and the forbidden-tag and missing/forged-Gate records, confirm that `ci.yml` pins the commit that was installed (the head of `epic/334`, or the recorded commit with separate Apps), read GitHub's answer to the refused merge in the output of the drill, read the rules of `main` once while `groundwork-main` is Disabled, and verify that `Check` is not required and that `pr-metadata.yml` does not exist there.
````

## 5. Verification plan, AC9

Old:
````markdown
AC9: Run `node scripts/agent/token.mjs exec -- node scripts/agent/next.mjs` in the fresh repository before and after the owner's step, then `claim` the offered task; save the three outputs and compare the step with `docs/setup.md`.
````
New:
````markdown
AC9: Run `node scripts/agent/token.mjs exec -- node scripts/agent/next.mjs` in the fresh repository before and after the owner's step, then `claim` the offered task; save the three outputs and the body of the pull request that `claim` opened, and compare the step with `docs/setup.md`.
````

## 6. Context, Owner

Old:
````markdown
- Owner: 1. Make the real agent and release Apps public: each App's settings → **Advanced** → **Make public**. Create a public repository on your personal account with the session-supplied unique name and **Add README** on; do not use **Use this template**. **You see:** a public repository with one file. 2. Install both Apps on this one repository, with the link the session sends. If GitHub does not offer the personal account, use separate personal Apps; the session then sets `apps.agent`, `apps.release` and `accounts.agent` in the groundwork checkout it installs from, because `gw on` refuses when that checkout and the project name different Apps. Never install an admin App. 3. In **Settings → Environments**, restrict the keeper environment to `main` and add the documented keeper key only in GitHub's secret field. 4. Under **Settings → Rules → Rulesets**, import the generated On file and read it back. 5. Read each drill result; on failure set the imported ruleset to **Disabled** and report the named blocker. 6. After evidence is copied, optionally delete the disposable repository through **Settings → General → Danger Zone**.
````
New:
````markdown
- Owner: 1. Make the real agent and release Apps public: each App's settings → **Advanced** → **Make public**. Create a public repository on your personal account with the session-supplied unique name and **Add README** on; do not use **Use this template**. **You see:** a public repository with one file. Import the file for the project's own ruleset that the session puts into Downloads. 2. Install both Apps on this one repository, with the link the session sends. If GitHub does not offer the personal account, use separate personal Apps; the session then sets `apps.agent`, `apps.release` and `accounts.agent` in the groundwork checkout it installs from, because `gw on` refuses when that checkout and the project name different Apps. Never install an admin App. 3. Merge the install pull request. Then, in **Settings → Environments**, restrict the keeper environment to `main` and add the documented keeper key only in GitHub's secret field. 4. Under **Settings → Rules → Rulesets**, import the generated On file and read it back. 5. Set `groundwork-main` to **Disabled** and back once, and approve the plan pull request. If the drill fails, set the rulesets it names to **Disabled**, never the project's own. 6. After evidence is copied, optionally delete the disposable repository through **Settings → General → Danger Zone**.
````

## 7. Size

Old:
````markdown
- Size: about 150 changed lines in 5 files. Link bulky drill logs as evidence and keep exact summaries here; if documentation exceeds the limit, split the guide update into a linked predecessor rather than omitting rollback instructions.
````
New:
````markdown
- Size: about 240 changed lines in 5 files, 200 of them drafted. Link bulky drill logs as evidence and keep exact summaries here; if documentation exceeds the limit, split the guide update into a linked predecessor rather than omitting rollback instructions.
````

## 8. Note from #408: the draft holds the sentences now

Old:
````markdown
**Added 2026-12-26, spec sentences passed on by `#408`** (coordinating session, under the owner's delegation). `#408` runs before `#409` and `#604`, so they are copied here, after both have merged. The draft `419.patch` does not hold them yet.
````
New:
````markdown
**Added 2026-12-26, spec sentences passed on by `#408`** (coordinating session, under the owner's delegation). `#408` runs before `#409` and `#604`, so they are copied here, after both have merged. The draft `419.patch` holds them since 2026-12-28, but for the names in section 3, which the draft of `#408` adds.
````

## 9. State of the draft

Old:
````markdown
- Drafted and reviewed, 131 changed lines in 4 files, with marked gaps that only the sitting can fill. Start with `drafts/issue-419/claim-notes.md` on the branch `drafts/334`; the owner's page is `sitting.md` there (4 visits, about 91 clicks).
````
New:
````markdown
- Drafted and reviewed, 200 changed lines in 5 files (2026-12-28), with the 19 edits of the spec that come from `#408` (D-168); its marked gaps wait for the sitting, a merge or the day of the claim. Start with `drafts/issue-419/claim-notes.md` on the branch `drafts/334`; the owner's page is `sitting.md` there (2 visits, about 84 clicks, and a clean-up of 9 that the proof does not need).
````

## 10. State of the draft, what it waits for

Old:
````markdown
- Waits for `#409`, `#416` and `#615`; `claim-notes.md` names everything that has to be merged first.
````
New:
````markdown
- Waits for `#409`, `#620`, `#416`, `#615` and `#408`; `claim-notes.md` names everything that has to be merged first.
````

## 11. The line in `AGENTS.md` is in the patch

Old:
````markdown
- `419.patch` corrects the lines in `docs/setup.md` and `docs/adopt.md`, not the one in `AGENTS.md`. That file is in Touches since D-147; add the line to the patch at the claim, unless an earlier task has changed it. It is a protected path; into `epic/334` it needs no approval.
````
New:
````markdown
- `419.patch` corrects all of them since 2026-12-28, the line in `AGENTS.md` included. That file is in Touches since D-147. It is a protected path; into `epic/334` it needs no approval.
````

## 12. The base of the patch

Old:
````markdown
- `419.patch` rests on `#409` as drafted: rebuild it on the merged `#409`. One line of it for `docs/overhaul/log.md` still names `#433`, which is not planned; it is `#397` now.
````
New:
````markdown
- `419.patch` rests on the row of drafts of 2026-12-28 up to `#615` and `#425`, with `#620`: compare it with the merged code at the claim.
````

## 13. The three things of the small project

Old:
````markdown
- The small project gets three things that `winzelle-projects` has, so that faults show before the release. Change them in `drafts/issue-419/` before visit 1: `runbook.md` 1.3 (the files that collide, and the trigger of `test.yml`) and 6.4, and `sitting.md` 3.2 (a sixth import, first in the list, its bypass list empty; six rulesets at the end, five of them `groundwork-`; about 5 clicks more): a ruleset of its own that requires `test`, imported in visit 3; a PR template of its own among the files that collide; and `test` running only for pull requests into `main`.
````
New:
````markdown
- The small project has what trips a real project, so that faults show before the release: a ruleset of its own on `main` that requires `test`, imported in visit 1, before the project's first pull request; a PR template of its own; a format test and a test command over all files; a rule for the text of pull requests; and `test` running only for pull requests into `main` until the second commit of the install pull request adds `epic/*`. The files are in `drafts/issue-419/tools/`.
````

## 14. The papers have them

Old:
````markdown
- Decided (D-160): the ruleset and the PR template of its own come in. The papers in `drafts/issue-419/` have the PR template since 2026-12-28, but not yet the ruleset and the trigger of `test.yml`; the session of this task adds both before visit 1.
````
New:
````markdown
- Decided (D-160): the ruleset and the PR template of its own come in. The papers in `drafts/issue-419/` have both since 2026-12-28, and were rehearsed without GitHub on the end of the row (`rehearsal.md` there).
````

## 15. Note to add at the end

````markdown
**Amended 2026-12-28, D-160 in the papers** (coordinating session, under the owner's delegation)
- AC3, AC5 and AC9 name what D-160 asks for: the project's own ruleset and template, and what it changes for its own checks. The visits went from 4 to 2: the key and `GATE_MODE` come after the install pull request has merged, as section 14.5 of the spec orders it, and the import follows in the same visit.
- AC3, old text: the same without "Its `main` has a ruleset of the project's own that requires its check `test`." and without the sentence that begins "The drill says "passed" although".
- AC5, old text: the same without "what a project changes for its own checks before the install merges (files they cover, `epic/*`, texts of pull requests),".
- AC9, old text: the same without the sentence that begins "The project keeps its own pull request template".
- The scheduled sweep can take hours (D-161), so the session starts it by hand 30 minutes after the drill has tried the missing signal.
- From `#408` (D-168): 19 edits of `docs/spec.md` that only record earlier tasks. They are in `419.patch`; as old and new texts they stand in `drafts/issue-408/tools/edits-for-419.txt`. That file is in Touches already. The sentence of section 14.5 on names (D-165: the prefix `groundwork-`, `gw drill --name`, which rulesets the way back names) is in the patch too. This takes the place of the note that the papers of `#408` hold for this task.
````
