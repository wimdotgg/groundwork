> 2026-12-29: history. #408 merged with PR #634 (e94cba8e) and closed stage 5. The merged text and the entry of stage 5 in `docs/overhaul/log.md` win; the patches here are older and are not applied. Numbers of clicks below are estimates; the measured ones are in D-182.

# #408: lane drills and closing texts of stage 5

State 2026-12-28: rebuilt for the lanes that start from an event (D-161, D-167). No claim, nothing written to GitHub or the drill. **Start with `claim-notes.md`.** The claim comes after #409 and #620 (D-174); the patches are carried over to them (`after-409.md`).

| | Before | Now |
|---|---|---|
| Visits of the owner | 8 | **3** |
| Clicks, about | 95 to 115 | **53**; 73 if an import is needed after all |
| Merge or setting done by an agent that was the owner's | | none |

The clicks are read from the pages, not walked.

| Where the clicks went | Saved | Why the proof stands |
|---|---|---|
| Import of two rulesets, bypass lists | 6 to 26 | The live rules equal the files of #598 in every readable field (read 2026-12-28); the bypass lists were seen on the import forms in #401, and `updated_at` has not moved |
| Approval of a plan | 5 | Epic 109 of the drill has an approved plan; the code of `gw status` reads it as approved (2026-12-28) |
| Five visits that each named one lane | about 20 | A named lane without a ready PR writes nothing. S3's review decides which lane has one, so still one lane at a time |
| Second approval of the landing | 5 | The conflict is taken back on `main` and a clean sync follows, which keeps the approval |
| Switching `gate-sweep` off and on | 8 | `sweep-down` is shown on the drill's real runs with the clock ahead; tried on 2026-12-28 |
| A second comment, `GATE_MODE` removed, an Epic closed | about 9 | One comment answers the question and confirms the numbers; the other two are not needed for a proof |

Four clicks are new: a comment of the owner on one line, for the PR that is armed while a rule blocks it. The older plan had a gap there.

**The patches:** 319 changed lines in 12 files, on the end of the row as far as it is final: `epic/334` 2e2e7e17, the eight patches of #404 to #590 (tree `ffd3e3a7ce1f`), the four of #406 (tree `373faef9892e`). #405 is not in this base; at the claim solve the conflicts that `claim-notes.md` names against the merged #405. `408-tests.diff` gives tree `674ba931424b`, `408-change.diff` `0cfd58a357a3`. Apply with `git apply --index`, never `git am`.

| File | For |
|---|---|
| `claim-notes.md` | order at the claim, what can only be filled in later, open points |
| `408-tests.diff`, `408-change.diff` | the failing tests, then the change; they replace `408.patch` |
| `lane-drills.md` | the runbook of the agents; goes as comments on #408 at the claim |
| `sitting.md` | the owner's page: 3 visits |
| `issue-text.md` | exact old and new texts for #408, notes for #389, #397, #406, #419 and #427 |
| `spec-text-sweep.md`, `spec-differences.md` | the spec text of the five sweep tasks and its corrections; `issue-598/spec-text.md` wins for how a sweep starts |
| `live-steps-389.md` | the order of the live steps for #389 |
| `tools/apply-edits.mjs`, `edits-spec.txt`, `edits-guides.txt`, `log-entry.md` | the documents of the patch as old and new texts, for a moved base |
| `tools/edits-for-419.txt` | 19 spec edits moved to #419 for room; they are part of `../issue-419/419.patch` |
| `tools/check-issue-text.mjs`, `tools/sweep-down-proof.mjs` | checks the texts for rec-1; shows `sweep-down` on real runs |

Left out: copies of issues and PRs, test logs, clones, the review briefs.
