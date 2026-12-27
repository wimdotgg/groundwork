# #408: at the claim

Draft of thread p408-1, 2026-12-26, base `epic/334` db512a5. No claim, no GitHub write.

## Decided by the coordinating session, 2026-12-26 about 20:42Z

1. **Environment `release` in the drill:** comes with the visits of #401, on the branch `main` only, with the same key file, and with `GROUNDWORK_READY`. `GATE_MODE` as a repository variable is set in V3 here, just before the release lane, and removed in V8.
2. **D-98 covers `groundwork` only.** In the drill the keeper may merge a Dependabot PR through Gate, in lane 6 of the runbook and nowhere else.
3. **AC1 without a second import:** a fresh read-back, compared field by field with the landed files, is enough when nothing differs. The owner confirms the bypass lists in the same visit. One field differs: the import happens. Note below.
4. **The runbook is not part of the PR.** At the claim the session posts `lane-drills.md` as comments on #408, and the log links those (GAP 408-25). No link to `drafts/334`: that branch goes away.

After the FINAL of p408-1, about 21:10Z:

5. **Fourth review round:** at the claim, together with the comparison of the runbook with the merged lanes. It reads F7 and the row `approved-landing` in `lane-drills.md` again. The owner gets no page before it has passed.
6. **AC7:** `active` before the apply is confirmed (D-92). The correction stands in the note below.
7. **Fewer visits:** 95 to 115 clicks in 8 visits is much. At the claim join visits where no agent work of more than a few minutes lies between them, without dropping a proof. Do it before round four, so that the review reads the joined page.

Note for #408, to post at the claim:

> **Amended (coordinating session, under the owner's delegation), AC1:** #401 already imports `main` and `epic-branches` into the drill. When a fresh read-back shows that every field equals the landed files, it satisfies AC1 without another import. The owner confirms on the page what the agent cannot read, the bypass lists. When one field differs, the owner imports. Old text: "After the owner imports the landed settings by hand, read-back there shows".
> **AC7**, order of the live steps: shadow run, `GATE_MODE` = `active`, exports and check, apply, read-back, proof PRs, then the lanes. Since D-92 (#389) `active` comes before the apply, because rules that require Gate are applied only where Gate has passed a PR. Old text: "shadow run, exports/check/apply/read-back, active Gate, proof PRs".
> **D-98** covers `groundwork` only: in the drill of AC4 the keeper may merge Dependabot PRs through Gate.
> The runbook of the drills stands in the comments below.

## Issue text to change (dated note), then `plan-lint 334` once

- Touches: add `.claude/skills/groundwork-reviewer/SKILL.md`, `scripts/human/inbox.mjs`, `scripts/human/inbox.test.mjs` (the note from #604, #405 and #600 asks for it). Everything else is listed already.
- "AC5 ... all four dead-work kinds": five since D-61.
- "Owner: ... The owner refreshes the drill repository's `main`": the agent opens the refresh PR, the owner approves it.
- Size line "about 220 changed lines in 5 files": now about 300 in 9 files.
- `docs/spec.md` 2.2 (line 62 at db512a5) already names `GET /repos/{owner}/{repo}/installation`: nothing to do for the hint from #379.

## Files

| File | What |
|---|---|
| `408.patch` | the six files of Touches, 222 changed lines, with marks GAP 408-1 to 408-25 (408-10 is filled) |
| `tools/` | `apply-edits.mjs`, `edits-spec.txt`, `edits-guides.txt`, `log-entry.md`: the same as old and new texts. When the patch no longer applies, run these: an old text that is gone is named, and nothing is written |
| `spec-text-sweep.md` | text for GAP 408-1 to 408-3 and 408-6, for the workers of the five sweep tasks |
| `lane-drills.md`, `sitting.md` | runbook of the agents, page of the owner |
| `live-steps-389.md` | hand-over to #389 |

```sh
git apply --index .artifacts/issue-408/408.patch            # or, on a moved base:
node .artifacts/issue-408/tools/apply-edits.mjs . .artifacts/issue-408/tools/edits-spec.txt
node .artifacts/issue-408/tools/apply-edits.mjs . .artifacts/issue-408/tools/edits-guides.txt
cat .artifacts/issue-408/tools/log-entry.md >> docs/overhaul/log.md
git grep -n "GAP 408"                                       # must be empty before ready
```

## Order

1. All of #404, #598, #601, #590, #405, #406, #400 merged; #401 has results. Merge `epic/334`.
2. Apply the patch. Expected to fail then, and why:
   - row `agent/review-queue.mjs` (13): #405 adds `--session ID` to it. Take the new description and keep that flag; "It does not exclude the caller's own session" becomes "`--session` leaves out the PRs whose footer names that session".
   - anything #400 changed (list below).
3. Sentences whose condition was open on 2026-12-26: read each source again.
   - **#604 merged:** 13.1, `bootstrap-repo.mjs`: `createMissingLabels` moves to `lib/settings.mjs`.
   - **#409 merged:** 13.1 rows `isFromBeforeAdoption` and `keepsBranch`. If it has not merged, its patch brings 14.4 and 14.5, so those stay out here in both cases.
   - **#405 merged:** `groundwork-reviewer/SKILL.md`, "Dependabot": "(steps 2 to 4; it has no linked issue, so check the version change and its release notes)" becomes "(steps 2 to 4; its linked Chore issue names only the PR and its class, so check the version change and its release notes)". 10.2 comes with #405: the note from #394 about it is out of date.
   - **#425 merged:** two sentences, see `spec-text-sweep.md`.
   - **#397 merged:** `no-issue` leaves sections 5 and 8.3. It runs after #389, so not here.
4. `inbox.mjs`, three notices in the voice of Gate, with their tests: `NO_RESULT` = "No result. Wait for the next hourly gate-sweep run, which posts the cause and the repair step."; the sweep notice starts with "Inspect"; the outage notice = "Check the network and https://www.githubstatus.com, then rerun `node scripts/gw.mjs status`." Failing tests first. `README.md` shows the sweep notice: change it too.
5. Drills by `lane-drills.md`, then fill the marks from the runs, never from a draft.
6. AC8: compare 6.9 and the lane text word for word with the PRs of #402, #594, #404, #598, #601 and #590. 6.9, 6.4, 6.6, 13.1 and 16 are already word for word from PR #516.
7. After the merge: `gh issue close 342 --reason completed`; #409 unlocks.

## Sections 1 to 7 of the spec: this patch comes on top of #400

Taken out for #400 (note "from #398"): D5, 4.1 and 4.2 order, 4.4, 4.5, 5, 6.3 order, 6.8, 7.1. The patch keeps from that note only sections 13 and 13.1. These changes of other tasks in sections 1 to 7 stay here:

| Section | Change | From |
|---|---|---|
| 2.5 | no `teamAccess` | #423 |
| 3 | files of agent, human, gate, lib, Look, install | #403, #537, #550, #558, #552, #576, #409 |
| 4.1 | a picked-up issue without an Epic is standalone (one sentence) | #537 |
| 4.3 | baselined issues are not checked | #537 |
| 6.1 | when `review-queue` clears a PR | #394 |
| 6.3 step 1 | baselined issues are left out (one sentence before the order) | #537 |
| 6.4, 6.6, 6.9 | dead work, `failureAttempts`, new section | #402 |
| 6.5 | what `checkpoint` refuses | #600 |
| 7.2 | guidance, project checks, landing size, review, key `issueTypeLabels`, A7, GAP 408-1 | #600, #575, #571, #394, #412 |

`docs/setup.md` and `docs/workflow.md` are in the Touches of #400 too. Two sentences in `docs/workflow.md` are wrong today and left to #400: the paragraph on Gate that names #588 as next, and "Until #389, also apply the `accepted` label".

## Size

222 changed lines now. With the marks filled, the lane text, the ruleset table and points 3 and 4 about 300: under 400, 9 files. If it grows: the six rows on the additive install in 13.1 (12 lines with their layout lines) go to #409, which describes the same thing in 14.5 and has room only if its own patch stays under 330; else they wait for #419. The log entry stays here: only the closing task writes it.

## Proofs

- Review by Kimi: 3 rounds, last verdict fail on one point of the runbook, repaired and not read again (`lane-drills.md`, F7 and the row `approved-landing`). `408.patch` had no open finding after round 1. At the claim the review of the rebuilt diff reads both places too.
- Doc and skill tests on the patched tree: 1,546 of 1,546, `logs/tests-A2.log` and `logs/tests-B2.log`.
- `git diff --check` clean; every edit replaced exactly one place.
- `gw status` in an outage: run on 2026-12-26 with the API pointed at a closed local port: `github-unreachable`, exit 1.
- Read live on 2026-12-26: merge options of the drill already match `settings.json` (auto-merge, merge commit, squash, update branch, delete branch on); its rulesets 30509851 and 30426354 are active; no release.

## Not proven

- Every log line and order of the lanes: from drafts.
- Gate reading its mode and client ID from variables: the drill has them in its files, except the mode for the release lane. `groundwork` uses both for the first time in #389.
- Dependabot's first check after a change of `dependabot.yml`: GitHub's page does not say when it runs.
- Push protection may refuse the synthetic secret of the C12 drill (section 8, step 4).
- The click numbers are estimates.
- `sync/N` made again after the Epic moved, a lane during a real outage, and `majorApproval: off` are not drilled: fixtures only.

**Added 2026-12-27, from #396 (D-151, D-153)**
- The sweep and the release lane merge an armed PR like any other. `spec-text-sweep.md` and `lane-drills.md` 3.1 say so now; row 5.6 there is new and has a gap for the owner's clicks.
- An import: rename the live ruleset, import, read back, delete the renamed one. `sitting.md`, visit 1, has this one way. Fill `<MAIN>` and `<EPIC>` with the links of the rulesets that are live then.
- A head that stays blocked although Gate passed: only a new commit is proven to free it; the cause is in `../shared/blocked-prs.md` (D-156), and that an unfinished check blocks is unproven. After a sweep had closed that check, GitHub still called the PR blocked 2 minutes and 20 seconds later. Promise no more in a runbook or a comment.
- The queue added `Co-authored-by` lines to the squash of a landing although `--body ""` was given. A step that expects an empty text allows them.

**Added 2026-12-27, from D-156, D-157 and the review of stage 4B** (all of it stands in the issue too)
- Spec 7.2, one sentence, only when phase 2 (steps 8.17 and 8.18 of #401) is clean: "`Gate` is posted only by the release App, never with `GITHUB_TOKEN`: GitHub puts a check made with that token into the run of another workflow, and once that workflow runs again on the commit the check no longer counts, although it still reads green."
- Row 5.7 in `lane-drills.md` is new: an `unstable` PR is merged.
- `inbox.mjs` and `status.mjs`, tests first: agent steps of a plan do not belong under the owner waits; an Epic with an approved plan but without `accepted` must be shown while `PR metadata` still asks for the label.
- `408.patch` had one conflict on f8227739, in the table of scripts in `docs/spec.md` 13. Since #400 (bb712135) it conflicts in `docs/spec.md`, `docs/workflow.md` and `docs/overhaul/log.md`.
