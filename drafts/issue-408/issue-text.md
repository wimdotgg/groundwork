# Exact texts for rec-1: #408 and what it passes on (2026-12-28)

From `p408-1`. `tools/check-issue-text.mjs` compared every "Old" with the live issue: each stands there exactly once. Replace the whole quoted text and nothing around it.

> On GitHub since 2026-12-28: the texts below stand in the live issues, which win. In #408 they were joined with the notes of the same day; the note for #419 was replaced by the one in `../issue-419/issue-text.md`, and `spec-edits-from-408.diff` is folded into `../issue-419/419.patch` and is not on this branch.

**Two texts of others for #408.** Add the note of `shared/late-sweep-issue-texts.md` (s5-3) as it is. Pair 8 below takes the place of the pair for #408 in `issue-406/issue-text.md`; its four places in `lane-drills.md` are worked in.

## #408

**1. Touches.** Old:
```text
- `scripts/human/status.test.mjs`
```
New:
```text
- `scripts/human/status.test.mjs`
- `scripts/human/fixtures/status-world.mjs`
- `AGENTS.md`
```

**2. AC1.** Old:
```text
When a fresh read-back shows every field equal to the landed files, no import is needed; when one field differs, the owner imports them by hand.
```
New:
```text
When a fresh read-back shows every field equal to the landed files, no import is needed; when one field differs, the owner imports them by hand. The bypass lists, which the App cannot read, were seen on the import forms in step 0.4 of `#401`; they count while `updated_at` of the ruleset has not moved since.
```

**3. AC5.** Old:
```text
a GitHub-outage notice, and a down-sweep notice; no active
```
New:
```text
a GitHub-outage notice, and a down-sweep notice (from the real runs of the drill repository, with the clock set ahead if no sweep is down); no active
```

**4. AC8.** Old:
```text
in the merged PRs of #402, #594, #404, #598, #601 and #590; the log confirms
```
New:
```text
in the merged PRs of #402, #594, #404, #598, #601 and #590, except the sentence of #402 on `sweep-down`, which this task changes (D-161); the log confirms
```

**5. Context, how the lanes are drilled.** Old:
```text
Run each lane's write drill there with only that lane named in its own `GATE_SWEEP_LANES`; a lane that is off writes nothing.
```
New:
```text
Drill one lane at a time there: the variable may name more, but only one of them has a PR that is ready (D-168). List the open PRs before each step and turn a stray ready one to draft. Show once that a ready PR of a lane that is not named is left alone. In groundwork itself `#389` names the lanes one by one.
```

**6. Context, the owner's part.** Old:
```text
- Owner: in the drill repository, confirm the bypass lists; only when a field differs (AC1), import the generated rulesets through **Settings → Rules → Rulesets**, set the documented merge options, and read them back with the session. Set the repository variable `GATE_MODE=active` once under **Settings → Secrets and variables → Actions → Variables**. For each lane open **Settings → Environments → main**, set `GATE_SWEEP_LANES` to that one lane, and save before its drill. **You see:** the next `gate-sweep` run names only that lane; otherwise clear the variable and comment `stop: LANENAME`. Approve each drill PR or release only after inspecting its current head. Supply the two before/after timing measurements in the closing issue comment.
```
New:
```text
- Owner: three visits in the drill repository, about 53 clicks, by the page `sitting.md`. **Visit 1:** set `GATE_SWEEP_LANES` = `update,sync,release` under **Settings → Environments → main** and the repository variable `GATE_MODE` = `active`; approve the patch release, the landing and the refresh. **Visit 2:** comment on one line of a test PR, set all five lanes, then approve the major dependency update. **Visit 3:** approve the Epic release, confirm the two before/after measurements in a comment, and delete `GATE_SWEEP_LANES`. Approve each PR only after inspecting its current head. Only when a field differs (AC1), import the generated rulesets in visit 1, about 20 clicks more. To stop at any time, delete `GATE_SWEEP_LANES`.
```

**7. Size.** Old:
```text
- Size: about 300 changed lines in 9 files.
```
New:
```text
- Size: the draft has 319 changed lines in 12 files; about 390 when its marks are filled.
```

**8. The release PR of the drill.** Old:
```text
- Leave the release PR P1 unarmed, so that only the keeper can have merged it. The release lane merges an armed one that is `CLEAN` too.
```
New:
```text
- Leave the release PR P1 unarmed, so that only the keeper can have merged it. The release lane merges an armed one that is `CLEAN` too.
- The release lane starts by itself after each finished run of `gate` or `release-please` (`#406` AC10). The drill shows both without a start by hand: the update of P1 after a merge to `main`, and its merge after the green Gate; the log names for each the run of `release-sweep` with the event `workflow_run` and the run before it. P1 is approved before the refresh of the drill merges, so the refresh itself puts it behind, and the lane cannot merge P1 too early.
```

**9. Note to add at the end:**
```text
**Amended 2026-12-28, three visits instead of eight** (coordinating session, under the owner's delegation, D-161 and D-167)
- **Visits:** before, 8 visits and about 95 to 115 clicks; now 3 visits and about 53. Why it is possible: an event starts each lane, so one visit can prepare several drills; the live rules of the drill already equal the files of `#598` (read on 2026-12-28), so no import; Epic 109 there has an approved plan, so no new plan; the bypass lists were seen in `#401`; one comment answers the question for `gw status` and confirms the numbers of AC6; no workflow is switched off for `sweep-down`.
- **One lane at a time** now means one lane with a ready PR (D-168). Old text of the Context: "with only that lane named in its own `GATE_SWEEP_LANES`". Old owner line: confirm the bypass lists, and one visit per lane.
- **`sweep-down`:** the newest full sweep, by schedule or by hand, must be green and younger than 24 hours. A light one (`workflow_run`) does not count, because it judges no head again.
- **Two faults of the inbox** are repaired in the draft: `gw status` leaves out plan steps of an agent, and an Epic with an approved plan but without `accepted` is shown while `PR metadata` asks for the label. `#397` takes the second one out with that check.
- **A PR armed while a rule blocks it** (row 5.6 of the older runbook): the rule is an open review thread, one comment of the owner in visit 2, and a session resolves it. If GitHub then merges the PR by itself, `#389` shows the case.
- **For room** 19 spec edits that only record `#422`, `#423`, `#424`, `#501`, `#504`, `#537` and `#551` go to `#419`: `drafts/issue-419/spec-edits-from-408.diff` on the branch `drafts/334`. Their notes above stay as the source.
- **A release PR and midnight:** its text holds the date, so the first run of `release-please` after 00:00 UTC pushes a new head and ends the owner's approval. Approval and merge belong on one UTC day with no run of `release-please` between them; a new head needs a new approval.
```

## #419, note to add at the end
```text
**Added 2026-12-28, spec sentences passed on by `#408`** (coordinating session, under the owner's delegation, D-165)
- `drafts/issue-419/spec-edits-from-408.diff` on the branch `drafts/334` changes `docs/spec.md` in 19 places, 48 changed lines, moved here because `#408` has no room. `docs/spec.md` stands in Touches already. If the patch does not apply, `drafts/issue-408/tools/edits-for-419.txt` has the same as old and new texts, and `apply-edits.mjs` beside it applies them and names an old text that is gone.
- Section 14.5, once `#409` and `#416` have merged: where it says that a ruleset is named `groundwork-<name>` unless `--name` says otherwise, add: "A new name has to begin with `groundwork-`; any other name is accepted only when a ruleset with that name is already live. `gw drill` takes the same `--name KIT=NAME` as `gw on`. The way back names a ruleset only when it has the prefix and is among the names of that run."
```

## #389, note to add at the end
```text
**Added 2026-12-28, one armed PR for the switch** (coordinating session, under the owner's delegation, D-151)
- Before the apply, list all armed PRs and disarm them: rules change under them, and GitHub does not start one that was armed while a rule blocked.
- Only if row 4.4 of the drills in `#408` did not show it: arm one harmless docs PR to `main` before the apply, while the old required checks still block it, and leave it armed. The lane `merge` takes it once it is named. Way back: `node scripts/agent/token.mjs exec -- gh pr merge N --disable-auto`; after a merge, a revert PR.
- The lanes go on one by one here, each after a clean run of the last. That the drill names several at once does not change this (D-168).
```

## #397, note to add at the end
```text
**Added 2026-12-28, from `#408`** (coordinating session, under the owner's delegation)
- `scripts/human/inbox.mjs`: `ACCEPT_STEP` lists an Epic with an approved plan that lacks `accepted`, because the check `PR metadata` asks for the label. Remove it, with its case in `status.test.mjs`, together with that check.
```

## #406 and #427, note to add at the end of each
```text
**Added 2026-12-28, a release PR and midnight** (coordinating session, under the owner's delegation)
- `release-please` compares the text of the open release PR, and that text holds the date. Its first run after 00:00 UTC (02:00 SAST) pushes a new head, also when no note changed, and the owner's approval ends. So the approval, the update and the merge of a release PR belong on one UTC day, with no other run of `release-please` between them; a new head needs a new approval. Source: `maybeUpdateExistingPullRequest` in `src/manifest.ts` of googleapis/release-please, read on 2026-12-28; not seen live yet.
```
