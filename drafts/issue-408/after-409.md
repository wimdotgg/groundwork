> From `p409-1`, 2026-12-28 (D-174). The files are the ones in this folder; `edits-spec.txt` is in `tools/`, and `texts.md` is `../issue-409/d-174-issue-texts.md`. The points for `claim-notes.md` and `tools/log-entry.md` are done, those for the text inside `408-change.diff` are not.

# #408 when #409 and #620 are in

Ported and tested: `issue-408/408-tests.diff`, `408-change.diff` on `epic/334` 0abd0f29 with #406, #409 and #620. Still 319 changed lines in 12 files. `scripts/human/` 72 of 72.

| Place | What happens | Cause |
|---|---|---|
| `docs/setup.md`, the block "Sweep lanes, one at a time" | the diff refuses, only for its context: the first paragraph of "Part 2" is new. The edits in `edits-guides.txt` apply as they are | #409 |
| `docs/spec.md`, row `agent/review-queue.mjs` | old text changed; `issue-408/edits-spec.txt` has the new one with `--session ID` | #405 |
| `scripts/human/inbox.mjs`, imports | both sides, without `isStale` | #405 |
| everything else | applies; no line of #620 meets one of #408 | |

To change in the papers of #408 (p408-1), not done here:

- `claim-notes.md`, order, step 1: #409 and #620 are merged too. Step 6: "#409 unlocks" becomes "#419 unlocks".
- `claim-notes.md`, "Not here, because #409 and #604 merge later": they merge earlier now; the reason is room (400 lines).
- `tools/log-entry.md`, last paragraph, and the same line in `408-change.diff`: "Next task: #409" becomes "Next task: #419". The ported patch still has the old text.
- `README.md` in the patch, edit `566 gw`: it names `pick-up` and `install`; `on` has merged since (#604). The same in the layout line of `docs/spec.md` 3 and in the rows of section 13, which have no row for `on`.
- Look: the patch changes no workflow, so nothing to add. The rule for a repair that does stands in the new note of #408 (`texts.md`).

For #419 (`419.patch`), whose old texts change with this port: the lines "On is not available yet" and "This is what #416 ..." in `docs/adopt.md`, step 3 of "Existing repositories" in `docs/setup.md`, and the first paragraph and the "On" paragraph of 14.5. Its session rebuilds it anyway. AC10 is new: its runbook needs a step for it.

For #615: `4-new-change.diff` replaces the line under "On (not available yet)" in `docs/adopt.md`. Its old line is now: "`gw on` is built (#416, #604), the drill is not (#605, #609, #615). Do not import the rulesets before it is, because only the drill proves them. The rule in the first row of the table of open pull requests below works already."

For #609: `2-609-change.diff` does not apply on `epic/334` 0abd0f29 in `scripts/gw.mjs` (line 308). Neither #409 nor #620 touches that file.
