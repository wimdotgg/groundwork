# Texts for the issues, 2026-12-30

For the coordinating session. Nothing of this is on GitHub. Each "Old" stands exactly once in the live text (`tools/check-corrections.mjs`, read on 2026-12-30). `DATE` and `LINK` come from the owner's answer.

## Now, whatever the owner answers

### #428, note at the end
```markdown
**Checked 2026-12-30, 13:40Z** (from the papers for stage 6C)
- `#397` closed as completed at 13:14:12Z. Of all entry conditions only `wianvdm/winzelle-projects#129` is open: 21 of its 21 parts are open, last change 2026-11-30, no branch and no pull request for it.
- The project itself has not moved since 2026-11-18: `main` at e1606ee7, 81 issues, 24 of them open, three rulesets, the open Dependabot pull requests 154 and 155.
- AC3: the choice for `wianvdm/winzelle-projects#90` is recorded under D-5: convert around it.
```

### #429, note at the end
```markdown
**Checked 2026-12-30** (from the papers for stage 6C)
- AC5: the hosting account builds at each push to the project's `main`. As last seen by the owner on 2026-11-14 and 15 it only uploads a version (`npx wrangler versions upload`), which leaves the site as it is (`docs/development.md` there). AC5 stays open until visit 6.2 confirms it. The upload is no stop; `wrangler deploy` would be one.
- AC6: 154 is green. 155 is red on one test of the project itself and needs a code change there. The project's own `PR metadata` lets Dependabot through.
- One row more in the table: the size limit of a pull request, `limits` in the project's `config.json`.
- Item 6 of the list of 2026-12-26 and the answers on who merges and on the size: `drafts/stage-6c/questions-for-the-owner.md`.
```

### #430, note at the end
```markdown
**Checked 2026-12-30** (from the papers for stage 6C)
- Of the merge settings only **Allow merge commits** has to change; the others are right already, if visit 6.4 shows what `drafts/stage-6c/visits.md` expects.
- AC4: no workflow of the project reads a secret at repository level, so one that exists has no environment to move to. AC4 changes for that: old text "has moved each one that exists to the environment of the workflow that uses it before On".
```
AC4 itself.
Old:
```text
and has moved each one that exists to the environment of the workflow that uses it before On; a new environment is limited to `main`.
```
New:
```text
and has moved each one that a workflow uses to the environment of that workflow before On; a new environment is limited to `main`. One that no workflow uses stays untouched until the owner has decided on it by itself; `install.md` records only the number.
```

### #334, Open question 5
Old:
```text
Who merges there from now on: **agents merge what Gate passes**, the owner approves protected files, plans, landings and releases. Who makes the releases there: **groundwork's release App** (D-160). Does a push to its `main` deploy from the hosting side: the owner looks in the dashboard; yes means stop. Are there secrets at repository level: none expected. Which old issue is picked up first: **the owner writes one small issue before the install**, because after `wianvdm/winzelle-projects#129` only two issues without code are left. When will #129 be closed, roughly: the end of this epic waits for it; or convert first and pick its parts up one by one. Nothing before stage 6C waits for these answers.
```
New:
```text
Four are left, in `drafts/stage-6c/questions-for-the-owner.md`. What happens until `wianvdm/winzelle-projects#129` is done: **rehearse on the copy now, convert after it**; or wait with everything; or convert now and pick its parts up one by one. Who merges there from now on: **agents merge what Gate passes**, the owner approves protected files, plans, landings and releases. Who makes the releases there: **groundwork's release App** (D-160). How large may a pull request be there: **400 lines and 20 files**, as here. No questions any more, but one look of the owner each in visit 6, before the install: a push to its `main` was last seen to move no traffic (November), and no workflow needs a secret at repository level. Nothing before stage 6C waits for these answers.
```

### #430, Outcome
Old:
```text
moved each repository-level Actions secret that exists into the environment of the workflow that uses it, and merged
```
New:
```text
moved each repository-level Actions secret that a workflow uses into the environment of that workflow, and merged
```

### #430, Owner
Old:
```text
Move other repository secrets only as privately instructed, read back their names, then remove the old repository-level copies only after their workflows are approved.
```
New:
```text
If there is a repository-level secret, leave it and tell the session how many there are, without names. One that a workflow uses is moved as privately instructed, and the old copy goes only after that workflow has run. One that no workflow uses stays until you have decided on it.
```

### #334, the number of clicks
Three places say "about 278 clicks": the row "#428 to #431", "Later, in this order", and row 11 of the table of the stages. New in the first: "; the way is one rehearsal, about 233 clicks (D-208)" instead of "; a shorter way than about 278 clicks". New in the other two: "eight visits, about 233 clicks". Row 11 loses "by a first estimate".

## Now, one rehearsal instead of two (D-208)

AC5 to AC7 of #428 are judged on the last run; the new AC8 says so and says what an earlier run has to leave behind.

### #428, AC8
Old:
```text
- [ ] AC8 `rehearsal.md` records both run SHAs, commands, exports, drill and rollback evidence, owner answers, and the pass or exact failed step.
```
New:
```text
- [ ] AC8 `rehearsal.md` records for each run that took place its SHA, commands, exports, drill and rollback evidence, and the pass or exact failed step, and once the owner answers. AC5 to AC7 are judged on the last run. An earlier run stays on record with the step that failed, the repair, and the proof that its way back left everything as before.
```

### #428, Outcome
Old:
```text
and two complete rehearsals on a disposable personal-account copy prove
```
New:
```text
and one complete rehearsal on a disposable personal-account copy, with its way back, prove
```

### #428, Scope
Old:
```text
- Rehearse twice on an owner-created disposable copy, including a baselined child with a non-Epic parent and two rollbacks.
```
New:
```text
- Rehearse once on an owner-created disposable copy, including a baselined child with a non-Epic parent and the rollback. Rehearse a second time only if the first run needed a repair: a change to the kit, the project commit, the decision file or a step, without which a step would not have shown its proof.
```

### #428, AC5
Old:
```text
two independent runs each give two byte-identical Look reports
```
New:
```text
the rehearsal gives two byte-identical Look reports
```
Old:
```text
, and pass the additive install PR, On import, and the On drill.
```
New:
```text
, and passes the additive install PR, On import, and the On drill.
```

### #428, verification of AC5
Old:
```text
attach both runs' install PRs and green drill links.
```
New:
```text
attach the install PR and the green drill links of the last run, and for an earlier run the links up to the step that failed.
```

### #428, verification of AC7
Old:
```text
both rehearsal rows must pass.
```
New:
```text
the row of the last run must pass; the row of an earlier run names the failed step, the repair and the result of its way back.
```

### #428, Owner
Old:
```text
After the second run, delete the copy's keeper secret. After both runs, review the evidence comment and remove `needs-decision`
```
New:
```text
After the last run, review the evidence comment, delete the copy (its keeper secret goes with it), and remove `needs-decision`
```

### #429, AC7
Old:
```text
It cites the two passing `S6C-1` rollbacks
```
New:
```text
It cites the passing `S6C-1` rollback
```

### #429, verification of AC7
Old:
```text
AC7: Open both `S6C-1` rollback evidence links and walk
```
New:
```text
AC7: Open the `S6C-1` rollback evidence link and walk
```

### #431, AC9
Old:
```text
both copy rehearsals and rollbacks passed,
```
New:
```text
the copy rehearsal and its rollback passed (one run, or two after a repair: D-208),
```

### #431, verification of AC9
Old:
```text
verify the record includes both rehearsal passes
```
New:
```text
verify the record includes every rehearsal run and the pass of the last one
```

### #428, note at the end
```markdown
**Amended 2026-12-30, one rehearsal** (coordinating session, under the owner's delegation, D-208)
- One run with its way back; a second one only if the first needed a repair. Why: install, import, the drill and a merge are proven live in `wianvdm/gw-fresh-419` since 2026-12-29. The price: the way back and the pick-up are shown live once.
- Visits: 1, 2 and 5 of `drafts/stage-6c/visits.md`, about 142 clicks. Visits 3 and 4 only for a second run.
- Where a note above speaks of two rehearsals or of run 2, it holds for a second run, if there is one.
```

## Only if the owner answers 1A, "practise now, convert later"

### #428, title
Old:
```text
chore(conversion): run gate, verify `wianvdm/winzelle-projects#129` closed and rehearse on copy (S6C-1)
```
New:
```text
chore(conversion): run gate and rehearse the conversion on a copy (S6C-1)
```

### #428, Outcome
Old:
```text
Stage 6C starts only after issue `wianvdm/winzelle-projects#129` is closed. A fresh read-only Look
```
New:
```text
The rehearsal runs while issue `wianvdm/winzelle-projects#129` is still open, on the owner's word of DATE (LINK); the real project waits for it in #429. A fresh read-only Look
```

### #428, Scope
Old:
```text
- Check `wianvdm/winzelle-projects#129` before any conversion write; ask about
```
New:
```text
- Record the state of `wianvdm/winzelle-projects#129`; ask about
```

### #428, AC1
Old:
```text
- [ ] AC1 Before this task is claimed, a public read shows `wianvdm/winzelle-projects#129` closed. If it is open, no Stage 6C task is claimed and no target-repository write occurs. The gate also shows
```
New:
```text
- [ ] AC1 `rehearsal.md` links the owner's word of DATE that the rehearsal may run while `wianvdm/winzelle-projects#129` is open, and names the state of that issue and the commit of the project that was copied. This task writes nothing to `wianvdm/winzelle-projects`. The gate also shows
```

### #428, verification of AC1
Old:
```text
--json state,stateReason`; require `CLOSED`, and `completed` for the stage.
```
New:
```text
--json state,stateReason`; record the first, and require `completed` for the stage.
```

### #428, Context
Old:
```text
If `wianvdm/winzelle-projects#129` is open or a rehearsal fails, stop rather than adapting the live target.
```
New:
```text
If a rehearsal fails, stop rather than adapting the live target.
```
Old:
```text
Open `https://github.com/wianvdm/winzelle-projects/issues/129` and read the state; **You see:** `Closed`, otherwise tell the session to wait. If
```
New:
```text
If
```

### #429, a new criterion after AC8
Old:
```text
- [ ] AC8 Every decision-table row has an owner answer or an explicit `not present` observation, the session has read the final document back, and `S6C-3` remains blocked until that complete approval is recorded.
```
New:
```text
- [ ] AC8 Every decision-table row has an owner answer or an explicit `not present` observation, the session has read the final document back, and `S6C-3` remains blocked until that complete approval is recorded.
- [ ] AC9 Before this task is claimed, a public read shows `wianvdm/winzelle-projects#129` closed. `decisions.md` compares the project with the commit that `S6C-1` copied: workflows, rulesets, required checks, the files that `gw install` lists as collisions, and the files that the install changes. The local trials of `drafts/stage-6c/tools/` run again on the new commit. A difference that changes a step or a decision is rehearsed again before `S6C-3`.
```

### #429, verification, a new line after AC8
Old:
```text
AC8: Read the final owner comment and `decisions.md` together, then run
```
New:
```text
AC9: Run `node scripts/agent/token.mjs exec -- gh issue view 129 --repo wianvdm/winzelle-projects --json state,closedAt` and require `CLOSED`; run `git diff --stat REHEARSED_SHA TARGET_HEAD` in a clone of the project and name each changed file of the list in the table.
AC8: Read the final owner comment and `decisions.md` together, then run
```

### #431, AC9
Old:
```text
The closing record proves `wianvdm/winzelle-projects#129` was closed first,
```
New:
```text
The closing record proves `wianvdm/winzelle-projects#129` was closed before the first change to the project,
```

### #334, table "In progress", row "#428 to #431"
Old:
```text
| `wianvdm/winzelle-projects#129`, where 21 of 21 parts were open on 2026-12-27 | `p428-1` |
```
New:
```text
| #428: nothing, on the owner's word of DATE (rehearsal on the copy only). #429 to #431 and every change to the project: `wianvdm/winzelle-projects#129`, where 21 of 21 parts were open on 2026-12-30 | `p428-1` |
```

### #334, table of the stages, row 11
Old:
```text
both closed + `wianvdm/winzelle-projects#129` closed |
```
New:
```text
both closed; `wianvdm/winzelle-projects#129` closed before `S6C-2` (owner, DATE) |
```

### #334, "Resume here", step 4
Old:
```text
- Before claiming `S6C-1`, read `wianvdm/winzelle-projects#129`. If open, apply `needs-decision` to `S6C-1` and add a dated Decisions line (step 11), without claiming. Tell the owner to say `continue #428` after it closes;
```
New:
```text
- `S6C-1` may run while `wianvdm/winzelle-projects#129` is open (owner, DATE). Before claiming `S6C-2`, read that issue. If open, apply `needs-decision` to `S6C-2` and add a dated Decisions line (step 11), without claiming. Tell the owner to say `continue #429` after it closes;
```

### #334, Decisions, one line
```text
- DATE: **Decided by the owner:** "WORDS". So #428 rehearses on the copy while `wianvdm/winzelle-projects#129` is open, and #429 waits for it. This changes the first half of the line of 2026-12-22; nothing is written to the project before #129 is closed (D-NUMBER).
```
`E8` stays as it is: #129 is still finished before the conversion.
**1C** needs more: `E8`, AC1 of #428 and AC9 of #431 lose the condition, and #431 AC5 picks one of the 21 parts. Those texts are not written; they follow the owner's words.

## After the rehearsal on the copy (2026-12-30)

### #430, note at the end
```markdown
**Added 2026-12-30, the release with the repair of "Settings drift"** (from the rehearsal in #428, D-214)
- This task needs the release that holds the Bug on the issue "Settings drift": in an adopted project the report calls the project's own rulesets and labels drifted and describes how to replace them. Install that version or a newer one, and name it in `install.md`.
- If the issue exists before that release, nobody follows it.
```

**Added 2026-12-30, "deployments" of Gate jobs** (from the rehearsal in #428, D-218), for #430 and #431
- Each job of `gate.yml` and `gate-sweep.yml` uses the environment `main`, and GitHub writes a "deployment" for it: 84 on the copy, no real deploy among them. A proof "no new deployment" counts only deployments of other environments, until the release that stops them is installed.
- #430 installs a release that has this repair and that of "Settings drift" (#673, in `v0.12.2`).
