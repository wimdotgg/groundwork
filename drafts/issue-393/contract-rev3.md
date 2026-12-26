# #393, W4 rev 3 (2026-12-26): judge always, write only a difference

Work in the clone w6 beside this file (branch issue/393, HEAD = tag sweep393: your last version on the current base; tag ctx is the base of the whole diff).

Why: the outside review failed rev 2. Whoever has Actions write can delete the project runs behind a green result; no trace of a change is left and the sweep keeps the green one, though a new judgement would refuse `check-missing`. And a completed check without a title counted as valid.

New rule in observe.mjs, replacing "a result exists: keep or judge" of rev 1 and 2:
1. `posted` = the keeper's newest result under the current mode's name.
2. When there is none, and none under the other mode's name either: `observeMissing`, as now.
3. When `posted`, or without it the other mode's result, is itself a refusal for a missing result (its summary has a line that starts `WHAT: Commit <this SHA> has no Gate result`): `observeMissing` again. So a missing signal never turns into a judgement by waiting or by a later label; only a real signal run and its judgement replace it. (This closes the gap you listed as risk 5.)
4. In every other case: judge, always.
5. Write only a difference: when `posted` exists and says the same as the new judgement, the outcome is `{ none: reason }`. The same means: `posted.title` equals `TITLES[result]`, and the refusals are the same ones: every failure's WHAT stands in the summary as post.mjs writes it, and the number of `WHAT: ` lines equals the number of failures that are posted. Anything unclear, a null title included, counts as different and is posted again. This also holds for `pending` (no new check every hour) and for the refusal of step 2 and 3.
What goes away: reading the run behind `detailsUrl`, `created_at`, `cancelled`, the same-run rule, and the change times for the keep decision. The change time stays only for the grace time of a missing result. Remove code, fields and fixture rows that nothing uses any more (`detailsUrl` of readGateResult too, unless something reads it; scripts/human does not).
A read of `posted` that fails: refusal `result-unread` as now.

Tests (failing first, append to ../red-w4.log): deleted project runs after a green result give a refusal; a null title is posted again; the same pass, the same refusal, the same pending result and the same missing refusal write nothing in the next sweep; a changed refusal, pass to refusal and refusal to pass are written; a missing refusal stays after a label or title change and changes its text when the cause changes; the other mode's missing refusal does not lead to a judgement; mode change with a real result still judges. AC3's cases (cancelled judgement, title, body, label, dismissed review, later ci run) stay as rows: each must lead to a judgement, proven by a changed verdict or by the judge being called. The recorded-writes test stays as strong as it is.
Contents check of docs is mine.
Budget: the diff `git diff --cached --shortstat ctx` at most 390, insertions plus deletions.
