> 2026-12-28: "Text for #389" below is history. The owner's page has no step for the issue "Settings drift" any more: an agent closes it with the link of the green `check` (`../issue-426/389/claim-notes.md`, step 9).

> 2026-12-28: rebuilt on the sweep that starts from an event (D-167). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

> 2026-12-26T23:48Z: the texts for #408 and #389 below are posted. They stand in the note on #408, in `issue-408/live-steps-389.md`, `issue-408/spec-text-sweep.md`, `shared/owner-steps/389-switch-on.md` and `issue-426/389/claim-notes.md`.

# Texts of #425 for its PR, #408 and #389

## Decisions to name in the PR (coordinating session)
- The issue is written with the job's built-in token, so the keeper token can only read. The author is `github-actions[bot]`: `issue-format` skips it, and `gw status` lists it under "Alert issues".
- The report goes to the job summary and the one issue, not to PRs ("PR or status output", AC5). It blocks nothing; the live rules and Gate do.
- Only a full sweep compares, by schedule or by hand; a light one, which a finished `gate` starts, leaves `drift` out (D-167).
- `shadow`: summary only. `active`: also the issue. `GATE_MODE` unset: the job does not start.
- The issue has no timestamps. The owner closes it after checking the unreadable rows; only a row that was not there before opens it again.
- Nothing about expected-unreadable fields is hardcoded.
- `ci.yml` needs no change (AC6): the job `settings-plan` already writes its details to the job summary and has no keeper secret.
- Voice: `assertVoice` checks the WHAT, WHY and NEXT of the report. The patch adds no other refusal or stop comment.
- The comment above `act` in `gate-sweep.yml` changes, because that job is no longer the only one with the key.

## Known limits
- The report tells the owner to wait for a passed `Gate`; it does not check that itself. A ruleset held back for that reason stays listed as drift.
- At most 200 rows under "Nothing to do"; a line says how many more there are.
- A failed job `plan` also skips the drift report. A failed `drift` holds back no other job, but the run is red, and `gw status` then prints `sweep-down`.
- Undeclared Actions event policies are not listed. Values of undeclared variables are not shown.
- If somebody edits the issue text, the next sweep writes it again.
- With `GATE_MODE` deleted the issue is no longer updated; the owner closes it by hand.

## Text for #408 (dated note; the spec is not in Touches)
Spec 7.2, after "Sweep": "**Settings drift.** Each full sweep also compares the settings files on `main` with the live repository, with a keeper token that can only read. It writes the result to the job summary and, in `active`, to one issue by `github-actions[bot]` that changes only when the state changes. A field the keeper may not read is `unreadable` and the owner checks it; a name groundwork does not declare is `not ours`. The report changes no setting and blocks no merge."
Spec 8.2, `settings-plan`: "Labels, rulesets, environments, variables and teams that groundwork does not declare read `not ours`, by name alone. A second name that differs only in case is `differ`."
Order: #408 may merge before #425. Then this goes into whichever PR changes the spec next.
`live-steps-389.md`, two additions: step 4, last column: "The issue \"Settings drift\" appears with the next sweep; nobody acts on it before step 6." Step 8, third column: "Read every bypass list; close \"Settings drift\" when only `unreadable` rows are left".

## Text for #389: `shared/owner-steps/389-switch-on.md`
The import steps of the issue and visit 3.1 repair the same rulesets. Importing by hand before 3.1 would rename and replace the live rulesets while the switch is being prepared, so the page has to say which one counts.

**2.1**, after the first line, new:
> You see, after the next hourly run: an issue **Settings drift**. Leave it open and follow none of its steps. The switch in visit 3 repairs what it lists.

**After 3.3**, new:
> **3.4** `<LINK ISSUE "Settings drift">`, when the agent writes that the sweep has read the new rules. → **Close issue**.
> You see: closed. You need not compare its rows marked `unreadable`: the check at the end of 3.1 read those settings, and you read the bypass lists in 3.3. It opens again only for something new. If the agent names a row that is still `differ`, `missing` or `extra`, leave it open.
> Undo: **Reopen issue**.

**"If something goes wrong"**, new last point:
> - The issue **Settings drift** opens again after a way back: that is right, because the old checks are not what the files say. Do not follow its import steps. After you have deleted `GATE_MODE`, close it.

For the agent, `issue-426/389/claim-notes.md`:
- `shadow`: the first sweep of visit 1 runs `drift` for the first time with the real key. Red at the token step: the App lacks one of the three read permissions, which A18 showed it has; ask the overseer.
- Send the link of 3.4 only when (a) the check at the end of the 3.1 run shows no difference in any row that the issue calls `unreadable`, and (b) the issue lists no `differ`, `missing` or `extra`. If (a) cannot be read from the log, the owner compares those rows on the linked pages.
- `main` and `epic-branches` are listed as drift from visit 1 (in the summary) until 3.1. With #598 merged that includes the merge queue and strict updates.
