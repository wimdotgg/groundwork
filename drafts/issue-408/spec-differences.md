# Where `spec-text-sweep.md` (#408) differs from the rebuilt code

Compared 2026-12-26 with the five rebuilt drafts. Everything not listed agrees. Each line goes into the PR of its task, under `Spec text for #408`.

| Task | In the text | In the code | Text to use |
|---|---|---|---|
| #594 | "The same workflow can finish approved work ... `release` (11)" | The lane `release` is read by `release-sweep.yml` (#406), not by `gate-sweep.yml`, and its job has no `choose` | After the list of lanes: "The lane `release` runs in `release-sweep.yml`; the rest of this paragraph holds for the other four." |
| #594 | "prints one line for every open PR" | Only when `main` has fitting rules. Otherwise one line for the run, no line per PR | The last sentences of the paragraph already say it. Put "When the rules of `main` fit," before "prints" |
| #404 | "with one comment on the PR that names the cause and `say: continue #N`" | New in the rebuild: the comment has the lines `WHAT`, `WHY` and `NEXT` like every refusal of Gate; `NEXT` holds `say: continue #N` | "with one comment on the PR in `WHAT`, `WHY` and `NEXT`: the cause, and `say: continue #N` as the step" |
| #404 | "A write that GitHub refuses ... ends the run red" | True at #404. From #598 on a refusal only because `main` moved is a skip | Nothing: the text of #598 says so. #408 copies both |
| #404 | "or merges with a check that is red, pending or missing" | Since D-157 the lane takes the merge states `clean` and `unstable` | "or merges with a check that Gate or the rules of `main` require and that is red, pending or missing". And after "armed or not": "also while a check that does not decide is not green" |
| #598 | Four cases end the wait for an updated PR; the text names three | The fourth: this run merges that PR | "unless this run merges that one, `Gate` refuses it for more than a missing owner approval, ..." |
| #598 | nothing about the read-back | The new head must be the old head plus one commit of `main`, looked for during one minute; otherwise a stop | "The new head is read back for up to a minute; anything but one merge of `main` into the old head is a stop." |
| #590 | "One step in a run: make ...; merge ...; or make it again" | A fourth step: open the PR of a `sync/N` that is already made, after a run that broke off | "make `sync/N` ... and open its PR, or only open it when an earlier run broke off;" |
| #590 | "A conflict gets one comment on the landing" | A sync PR that `Gate (epic)` refuses gets the same comment | "A conflict, or a sync PR that `Gate (epic)` refuses, gets one comment on the landing ..." |
| #590 | "When only `main` has moved, the sync is still merged." | True for moves before the choice. When `main` moves between the choice and the write, also by a merge of the same run, that run writes nothing and the next one plans again | Add: "A run that has just merged a PR leaves the sync to the next run." |

No difference in: the two **(Workflows)** versions, the skip rules, the table of the ruleset (the old texts all still stand in `docs/spec.md` on this base), 6.3 step 7, #601 "Bot PRs", 7.1 item 4, the known limits.

Also seen: `lane-drills.md` rows 1.5, 1.6 and 4.4 look for "the cause and `say: continue #N`" in the comment. That still holds.
