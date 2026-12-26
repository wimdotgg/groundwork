# Corrections on GitHub for the cut of #609 and the move of #432

Read live on 2026-12-26 at 20:28Z. `#615` stands for the number of the new task: replace it in all files here. Every quoted old text occurs exactly once in its issue today.

## Order
1. #432 closes as not planned with a comment (below). That frees the place in #345.
2. Create the new task: `new.md`, title `feat(adopt): drill a merge without Gate and with a forged one (S6A-6e)`, type Feature, `size:M`, parent #345, blocked by #609.
3. #609: `609.md`, title `feat(adopt): add gw drill with the Epic branches and squash texts (S6A-6d)`, `size:M` as now.
4. #431: `431.md`, title `chore(conversion): enable On, run the drill, pick up one issue and close stage 6C (S6C-4)`, `size:M` as now.
5. The links and texts below, then `plan-lint 334` once.

## Links
| Issue | Remove blocked-by | Add blocked-by |
|---|---|---|
| new task | | #609 |
| #419 | #609 | #615 |
| #428 | #609 | #615 |
| #431 | | #615 |
| #397 | #432 | #431 |
| #433 (closed, not planned) | #432, if you want the graph clean | |

#609 keeps #605, #399 and #409. #431 keeps #430. #615 reaches #428 directly and #431 also through #430; the direct link on #431 follows your decision and does no harm.

## Texts
| Issue | Old | New |
|---|---|---|
| #428, Context | "Put this task's entry in the PR description under `Log entry`; #432 copies it." | "... ; #431 copies it." |
| #397, AC8 | "verifies `#345` closed as completed after `#432`" | "after `#431`" |
| #397, Context | "depends on #432 and #564" | "depends on #431 and #564" |
| #345, In scope | "pick up first issue), and `S6C-C` (closing evidence)." | "pick up first issue, then the closing evidence, the former `S6C-C`), and, only because there was room, #615, which belongs to Stage 6A." |
| #345, Exit check | "`S6C-C` closes `S6C`" | "`S6C-4` (#431) closes `S6C`" |
| #345, AC1 | "(`S6C-1` to `S6C-4`, `S6C-C`)" | "(`S6C-1` to `S6C-4`)" |
| #345, AC2 | "The closing PR (`S6C-C`)" | "The closing PR (`S6C-4`, #431)" |
| #345, rules | "All five tasks are strictly sequential (`S6C-1` -> `S6C-2` -> `S6C-3` -> `S6C-4` -> `S6C-C`)." | "All four tasks are strictly sequential (`S6C-1` -> `S6C-2` -> `S6C-3` -> `S6C-4`)." |
| #605, Outcome | "the subcommand `gw drill` comes with #609, and until then its result is always "not passed" with what is missing." | "the subcommand `gw drill` comes with #609, and until #615 after it the result is always ..." |
| #605, Scope, Out | "The merge proofs, the Epic branches and the subcommand: #609." | "The subcommand, the Epic branches and the squash texts: #609. The merge attempts: #615." |
| #604, Scope, Out | "Its second part and its subcommand: #609." | "Its second part and its subcommand: #609, its third part: #615." |
| #416, Scope, Out | "The drill: #605 and #609." | "The drill: #605, #609 and #615." |
| #416, Context | "#605 (first part of the drill), #609 (second part of the drill)" | "..., #609 (second part of the drill), #615 (third part)" |
| #416, Context, old AC5 | "the subcommand `gw drill` and the word "passed" to #609" | add after it: "; the word "passed" went on to #615" |

#419 names neither number in its text; its AC3 (missing signal, forged Gate) needs the new task, so only the link changes.

#334, the epic:
- Row "#609 second drill of On": "Waits for" stays. Add a row "#615 third drill of On | written and reviewed with #609 | claim | #609 | `drafts/issue-609/`".
- Row "#419": "#409, #416, #609" becomes "#409, #416, #615".
- Order, point 4: after "#609 after #605, #399 and #409" add ", then #615".
- "Stage 6A: #419 closes it, after #409, #416, #604, #605 and #609": add "and #615".
- "Stage 6C: #428 to #432 convert" becomes "#428 to #431".
- "A task sits where there was room": add "#615 (S6C) to stage 6A".
- Stage table, row 11: "`S6C-C`" as the closer becomes "`S6C-4`"; count the tasks again. Row 12: "`S6C-C` + clean target run" becomes "`S6C-4` + clean target run".
- `## Decisions`, new line: "2026-12-26: `gw drill` has two parts: #609 brings the command, the Epic branches and the squash texts, #615 the two forbidden merges and with them the word "passed". #615 takes the place of #432, whose record and criteria moved unchanged into #431, now the closer of Stage 6C."

Comment for #432: "Not planned. All seven criteria, the Touches and the verification moved into #431 as AC8 to AC14, so nothing of the record is dropped; #431 is now the closer of Stage 6C, and the release hold ends when it merges. The place goes to #615, the second half of #609."

Not changed: #429, #430 and #438 name only `S6C-4`, which stays right. #434 to #440 name neither number.
