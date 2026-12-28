> On GitHub since 2026-12-28, joined with the text that #419 had for D-176: AC11 keeps the conditions of both. The live issue wins.

# Changed words of #419, for rec-1

Read against the live issue of 2026-12-28, 16:49Z, which has all texts of the earlier version of this file and AC10. Each old text is one whole line and occurs exactly once. Replace it with the new text. After it: `plan-lint` once, because Touches changes.

## 1. Scope, Out: the one change of code

Old:
````markdown
- Building or repairing the implementation: the preceding Stage 6A tasks or a linked fix.
````
New:
````markdown
- Building or repairing the implementation, except AC11, AC12 and the hint of `gw` that names this task as open: the preceding Stage 6A tasks or a linked fix.
````

## 2. Touches

Old:
````markdown
- `AGENTS.md`
````
New:
````markdown
- `AGENTS.md`
- `scripts/groundwork/live-rules.mjs`
- `scripts/groundwork/live-rules.test.mjs`
- `scripts/groundwork/on.mjs`
- `scripts/groundwork/on.test.mjs`
- `scripts/groundwork/drill.mjs`
- `scripts/groundwork/drill.test.mjs`
- `scripts/groundwork/drill-merges.test.mjs`
- `scripts/gw.mjs`
- `scripts/gate/main.mjs`
- `scripts/gate/main.test.mjs`
````

## 3. AC11 and AC12, new, after AC10

Old:
````markdown
- [ ] AC10 Before ready, the log links the proof that `#342` is closed as completed and that the stage 5 entry of `docs/overhaul/log.md` answers all seven invariants with evidence, without a `no`, an `unknown` or a missing link. If `#408` merged without closing `#342`, this session closes it as completed first.
````
New:
````markdown
- [ ] AC10 Before ready, the log links the proof that `#342` is closed as completed and that the stage 5 entry of `docs/overhaul/log.md` answers all seven invariants with evidence, without a `no`, an `unknown` or a missing link. If `#408` merged without closing `#342`, this session closes it as completed first.
- [ ] AC11 Every run of `gw drill` reads `current_user_can_bypass` of the branch rulesets of On, each by its id. Anything but `never`, a missing field, a ruleset that is missing or not active included, ends the run before its first write, so the drill cannot say "passed" while the agent App may bypass one of them. The sitting runs on a commit that holds this.
- [ ] AC12 When Gate lists only part of its refusals, those that ask the owner for an exception line or an approval (size, integrity, missing owner exceptions, plans, approvals) stand first, one of each kind before the others; the check run and the comment go on saying how many are not listed. The limits and what Gate decides are unchanged.
````

## 4. Verification of AC3: the commit that is installed

Old:
````markdown
AC3: Run `node scripts/agent/token.mjs exec -- node scripts/look.mjs OWNER/REPO` twice against the fresh repository and twice against `wimdotgg/groundwork-drill`, and compare each pair; run `node scripts/agent/token.mjs exec -- gh pr view DRILL_PR --repo OWNER/REPO --json headRefOid,reviews,statusCheckRollup,mergedAt` for each drill. Inspect the install pull request with its decisions and the forbidden-tag and missing/forged-Gate records, confirm that `ci.yml` pins the commit that was installed (the head of `epic/334`, or the recorded commit with separate Apps), read GitHub's answer to the refused merge in the output of the drill, read the rules of `main` once while `groundwork-main` is Disabled, and verify that `Check` is not required and that `pr-metadata.yml` does not exist there.
````
New:
````markdown
AC3: Run `node scripts/agent/token.mjs exec -- node scripts/look.mjs OWNER/REPO` twice against the fresh repository and twice against `wimdotgg/groundwork-drill`, and compare each pair; run `node scripts/agent/token.mjs exec -- gh pr view DRILL_PR --repo OWNER/REPO --json headRefOid,reviews,statusCheckRollup,mergedAt` for each drill. Inspect the install pull request with its decisions and the forbidden-tag and missing/forged-Gate records, confirm that `ci.yml` pins the commit that was installed (the recorded commit of `issue/419` that holds AC11, and with separate Apps their names), read GitHub's answer to the refused merge in the output of the drill, read the rules of `main` once while `groundwork-main` is Disabled, and verify that `Check` is not required and that `pr-metadata.yml` does not exist there.
````

## 5. Verification of AC11 and AC12, new, after AC10

Old:
````markdown
AC10: Run `node scripts/agent/token.mjs exec -- gh issue view 342 --json state,stateReason`, require `CLOSED` and `COMPLETED`, and read the seven answers in the stage 5 entry of `docs/overhaul/log.md`.
````
New:
````markdown
AC10: Run `node scripts/agent/token.mjs exec -- gh issue view 342 --json state,stateReason`, require `CLOSED` and `COMPLETED`, and read the seven answers in the stage 5 entry of `docs/overhaul/log.md`.
AC11: Run `node --test scripts/groundwork/live-rules.test.mjs scripts/groundwork/drill-merges.test.mjs`; both tests named "#419" fail on the first commit of the PR and pass on its head. Save the field of all five imported rulesets of the fresh repository, read by their ids before the drill.
AC12: Run `node --test scripts/gate/main.test.mjs scripts/gate/post.test.mjs`; the test "#419 the refusals that ask the owner ..." with 76 refusals fails on the first commit of the PR and passes on its head.
````

## 6. Size

Old:
````markdown
- Size: about 240 changed lines in 5 files, 200 of them drafted. Link bulky drill logs as evidence and keep exact summaries here; if documentation exceeds the limit, split the guide update into a linked predecessor rather than omitting rollback instructions.
````
New:
````markdown
- Size: about 335 changed lines in 15 files, 323 of them drafted: documents 212, the two repairs of code and the hint 111 with their tests. Link bulky drill logs as evidence and keep exact summaries here; if it exceeds the limit, split the guide update into a linked predecessor rather than omitting rollback instructions.
````

## 7. State of the draft

Old:
````markdown
- Drafted and reviewed, 200 changed lines in 5 files (2026-12-28), with the 19 edits of the spec that come from `#408` (D-168); its marked gaps wait for the sitting, a merge or the day of the claim. Start with `drafts/issue-419/claim-notes.md` on the branch `drafts/334`; the owner's page is `sitting.md` there (2 visits, about 84 clicks, and a clean-up of 9 that the proof does not need).
````
New:
````markdown
- Drafted and reviewed again on 2026-12-28 on the merged On, 323 changed lines in 15 files, with the 19 edits of the spec that come from `#408` (D-168) and the repairs of D-176 and D-177; 36 marked gaps wait for the sitting, the merge of `#408` or the day of the claim. Start with `drafts/issue-419/claim-notes.md` on the branch `drafts/334`; the owner's page is `sitting.md` there (2 visits, about 84 clicks, and a clean-up of 9 that the proof does not need).
````

## 8. What it waits for

Old:
````markdown
- Waits for `#409`, `#620`, `#416`, `#615` and `#408`; `claim-notes.md` names everything that has to be merged first.
````
New:
````markdown
- Waits for `#408` only; everything else that `claim-notes.md` names has merged.
````

## 9. The base of the patch

Old:
````markdown
- `419.patch` rests on the row of drafts of 2026-12-28 up to `#615` and `#425`, with `#620`: compare it with the merged code at the claim.
````
New:
````markdown
- `419-tests.patch` and `419.patch` rest on `epic/334` 0eb997bf with the draft of `#408`: compare them with the merged `#408` at the claim.
````

## 10. AC4: the owner chooses (D-127)

Old:
````markdown
- [ ] AC4 At the start of S5 the owner makes the real agent and keeper Apps public; the fresh proof then shows installation resolved through `OWNER/REPO`, no organization-only endpoint or owner login, a `main`-restricted keeper environment, and failed off-`main` access. If the public organization Apps cannot install on the personal account, use the recorded separate-personal-Apps fallback. No external deploy is triggered, and existing `winzelle-projects` issues, labels, rulesets, workflows, PRs, and deploys remain unchanged.
````
New:
````markdown
- [ ] AC4 Before the first visit the owner chooses: the real agent and keeper Apps become public (recommended), or the personal account gets a pair of its own; the fresh proof then shows installation resolved through `OWNER/REPO`, no organization-only endpoint or owner login, a `main`-restricted keeper environment, and failed off-`main` access. If the public organization Apps cannot install on the personal account, the pair of its own is the fallback. No external deploy is triggered, and existing `winzelle-projects` issues, labels, rulesets, workflows, PRs, and deploys remain unchanged.
````

## 11. AC7: the repository stays for #434

Old:
````markdown
- [ ] AC7 Immediately after merge and `release N --merged`, the session closes `#343` with `--reason completed`. The fresh repository is either retained for inspection or deleted by the owner after evidence is saved.
````
New:
````markdown
- [ ] AC7 Immediately after merge and `release N --merged`, the session closes `#343` with `--reason completed`. The fresh repository stays for `#434`, whose AC16 uses it; the owner deletes it, and the key made for it, only after that.
````

## 12. Context, Owner

Old:
````markdown
- Owner: 1. Make the real agent and release Apps public: each App's settings → **Advanced** → **Make public**. Create a public repository on your personal account with the session-supplied unique name and **Add README** on; do not use **Use this template**. **You see:** a public repository with one file. Import the file for the project's own ruleset that the session puts into Downloads. 2. Install both Apps on this one repository, with the link the session sends. If GitHub does not offer the personal account, use separate personal Apps; the session then sets `apps.agent`, `apps.release` and `accounts.agent` in the groundwork checkout it installs from, because `gw on` refuses when that checkout and the project name different Apps. Never install an admin App. 3. Merge the install pull request. Then, in **Settings → Environments**, restrict the keeper environment to `main` and add the documented keeper key only in GitHub's secret field. 4. Under **Settings → Rules → Rulesets**, import the generated On file and read it back. 5. Set `groundwork-main` to **Disabled** and back once, and approve the plan pull request. If the drill fails, set the rulesets it names to **Disabled**, never the project's own. 6. After evidence is copied, optionally delete the disposable repository through **Settings → General → Danger Zone**.
````
New:
````markdown
- Owner: 1. Choose whether the real agent and release Apps become public (recommended) or this account gets a pair of its own. If public: each App's settings → **Advanced** → **Make public**. Create a public repository on your personal account with the session-supplied unique name and **Add README** on; do not use **Use this template**. **You see:** a public repository with one file. Import the file for the project's own ruleset that the session puts into Downloads. 2. Install both Apps on this one repository, with the link the session sends. If GitHub does not offer the personal account, use separate personal Apps; the session then sets `apps.agent`, `apps.release` and `accounts.agent` in the groundwork checkout it installs from, because `gw on` refuses when that checkout and the project name different Apps. Never install an admin App. 3. Merge the install pull request. Then, in **Settings → Environments**, restrict the keeper environment to `main` and add the documented keeper key only in GitHub's secret field. 4. Under **Settings → Rules → Rulesets**, import the five generated On files, one at a time, and read each bypass list before **Create**. 5. Set `groundwork-main` to **Disabled** and back once, and approve the plan pull request. If the drill fails, set the rulesets it names to **Disabled**, never the project's own. 6. Only after `#434` has used it, delete the disposable repository through **Settings → General → Danger Zone**.
````

## 13. Risk, back-out

Old:
````markdown
Back-out: On the fresh repository, the owner disables the imported groundwork rulesets, restores exported settings, and deletes the repository after evidence is saved if desired. Revert this documentation on `epic/334` for a record defect; do not alter `winzelle-projects` as a rollback shortcut.
````
New:
````markdown
Back-out: On the fresh repository, the owner disables the imported groundwork rulesets, and restores exported settings. The repository and its key stay until `#434` has used them; only then does the owner delete both. Revert this documentation on `epic/334` for a record defect; do not alter `winzelle-projects` as a rollback shortcut.
````

## 14. Note to add at the end

````markdown
**Amended 2026-12-28, two small repairs of code** (coordinating session, under the owner's delegation, D-176 and D-177)
- AC12 is new, and with it `scripts/gate/main.mjs` and its test in Touches. Why: a PR in the drill repository had 76 refusals, Gate lists at most 50, and the line `size-exception: 7351/107` that the owner had to write was cut. Known limit: with more than 50 refusals about test integrity and long paths, not every path fits.
- AC11 is new, and with it eight scripts in Touches. Why: the drill carries the refusals of earlier runs over, so a bypass that the agent App gets later on `main` would not be seen. GitHub answers `never` for both branch rulesets of `wimdotgg/groundwork-drill` when they are read by their ids; the list of rulesets leaves the field out.
- The code merges only with this task, so the sitting installs and drills from a commit of `issue/419`, recorded in the log. After that commit only documents change; otherwise the drill runs once more.
- Scope, old text: the same without "except AC11, AC12 and the hint of `gw` that names this task as open". Verification of AC3, old text: "(the head of `epic/334`, or the recorded commit with separate Apps)".
- AC4 and Owner step 1 follow D-127: the owner chooses between public Apps and a pair of their own. AC4, old text: "At the start of S5 the owner makes the real agent and keeper Apps public" and "use the recorded separate-personal-Apps fallback".
- AC7 and Owner step 6: the fresh repository stays for `#434`, whose AC16 uses it (D-171). AC7, old text: "The fresh repository is either retained for inspection or deleted by the owner after evidence is saved." Owner step 4 names five files, not one. Risk, old text: "restores exported settings, and deletes the repository after evidence is saved if desired."
- `docs/adopt.md` said that a personal account has no issue types. It has Task, Bug and Feature, read from GitHub on 2026-12-28; Epic, Chore and Spike still need a label.
````
