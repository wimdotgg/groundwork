> Written to #343, #408, #409, #419 and #620 with the links on 2026-12-28; the live issues win.

# Exact texts for the new order: #409 before #408 (D-174)

Read against the live issues of 2026-12-28, 17:10 SAST. Every "Old" stood exactly once then. `bodies/N.md` is the whole new body; use it only while the live `updatedAt` equals the one in the table, else apply the pieces.

| Issue | `updatedAt` read (UTC, as GitHub prints it) |
|---|---|
| #409 | 2026-12-28T10:53:53Z |
| #408 | 2026-12-28T15:09:29Z |
| #419 | 2026-12-28T11:29:31Z |
| #620 | 2026-12-28T10:13:39Z |

#343 is not in the order: its "Entry gate" gives the check of stage 5 to `S6A-1`, so it would contradict #409. #620 changes one line, for its new link.

## Links

| Issue | Add "blocked by" | Remove "blocked by" | Why |
|---|---|---|---|
| #409 | #406 | #408 | both change `docs/spec.md` |
| #408 | #409, #620 | none; #406 stays | #620 and #408 both change `docs/spec.md` and `AGENTS.md`; today that link comes through #409 |
| #419 | #408 | none | today that link comes through #409 |

#409 first: as long as it is blocked by #408, the new link of #408 makes a cycle.

```sh
node scripts/agent/token.mjs exec -- gh issue edit 409 --remove-blocked-by 408 --add-blocked-by 406
node scripts/agent/token.mjs exec -- gh issue edit 408 --add-blocked-by 409,620
node scripts/agent/token.mjs exec -- gh issue edit 419 --add-blocked-by 408
node scripts/agent/token.mjs exec -- node scripts/agent/plan-lint.mjs 334 --post
```

Tried with the rules of `plan-lint` on the whole plan as read on 2026-12-28, with these texts and links: 0 failures; the live plan has 0 too. Without #408 → #620 there is 1 overlap (`docs/spec.md`); without #419 → #408 there are 9 failures. #609, #615 and #425 need no new link.

## #343

### "Entry gate"

Old:
````markdown
`S6A-1` first verifies `S5` closed (closing it `--reason completed` if its closing task merged but left it open), re-reads `winzelle-projects` facts
````
New:
````markdown
`S6A-1` re-reads `winzelle-projects` facts
````

### At the end, new

````markdown
**Amended 2026-12-28, the check of stage 5** (coordinating session, under the owner's delegation, D-174)
- `S6A-1` (`#409`) now merges before `#408`, which closes stage 5. `S6A-C` (`#419`, AC10) checks that `#342` is closed as completed with its seven-invariant evidence.
- Entry gate, old text: "`S6A-1` first verifies `S5` closed (closing it `--reason completed` if its closing task merged but left it open), re-reads".
````

## #408

### Scope, Out

Old:
````markdown
- Stage 6A adoption work: `#409` after this closes.
````
New:
````markdown
- Stage 6A adoption work. `#409` merges before this task; `#419` closes that stage after it.
````

### AC7

Old:
````markdown
the session closes `#342` with `--reason completed` and `#409` unlocks.
````
New:
````markdown
the session closes `#342` with `--reason completed` and `#419` unlocks.
````

### Context, "Depends on"

Old:
````markdown
- Depends on / unlocks: depends on `#403` and `#406`; closes `#342` and unlocks `#409`.
````
New:
````markdown
- Depends on / unlocks: depends on `#403`, `#406`, `#409` and `#620`; closes `#342` and unlocks `#419`.
````

### State on 2026-12-28

Old:
````markdown
- Not claimed. Waits for `#406`; `#401` has merged.
````
New:
````markdown
- Not claimed. Waits for `#406`, `#409` and `#620`; `#401` has merged.
````

### At the end, new

````markdown
**Amended 2026-12-28, after `#409` and `#620`** (coordinating session, under the owner's delegation, D-174)
- `#409` and `#620` merge before this task. All three change `docs/spec.md` and `AGENTS.md`; merge `epic/334` in before the claim. `#419` AC10 checks that this task closed `#342` with its seven-invariant evidence.
- **Lines for Look:** `GATE_RUN` and `GATE_LINE` in `scripts/look-files.mjs` list every line of a Gate job that names an environment. The draft of this task changes no workflow. If a drill makes it change a job in `gate.yml`, `gate-sweep.yml` or `gate-sweep-pr.yml`, run the test "#409: Gate's own jobs are no deploy" in `scripts/look-files.test.mjs`. When it is red, put the new line into the list in the same PR, word for word and never as a pattern that takes any value of `steps:` or `run:`. Add `scripts/look-files.mjs` to Touches first, and the test file if it changes, then run `plan-lint` once. `release-sweep.yml` needs nothing: Look compares it with the copy of the kit.
- **`docs/setup.md` after `#409`:** in "Gate sweep: owner only" the "Verify" of step 4 is new; the first paragraph of "Part 2: each project" is new; the section "Existing repositories" is new. Its step 3 sends the owner to steps 2 to 4 of "Gate sweep: owner only", so keep their numbers and order.
- **`docs/spec.md` after `#409` and `#620`:** in 7.2 the last row of the table of branches names a trusted author's PR from before the adoption; the first paragraph of 14.4 has new sentences at its end; 14.5 is new. From `#620`: sections 3, 7 (body) and 13 and item 8 of 7.1 name `.github/groundwork/templates/pull-request.md`, the template that `claim` fills.
- The notes "from `#409`" and on `createMissingLabels` stay in `#419`. Their sources have merged before this task now, but its 400 lines have no room for them.
- Old texts. Scope: "`#409` after this closes". AC7: "and `#409` unlocks". Depends on: "depends on `#403` and `#406`; closes `#342` and unlocks `#409`". State: "Waits for `#406`".
````

## #409

### Scope, first bullet

Old:
````markdown
- Verify Stage 5 closure and re-check every Stage 6A task
````
New:
````markdown
- Re-check every Stage 6A task
````

### AC1

Old:
````markdown
AC1 The PR description verifies `#342` closed completed with seven-invariant evidence, re-reads every Stage 6A task against current `epic/334`, records Touches, estimates, blockers, bridges and owner steps, runs `plan-lint`, and adds the required dated decision after merge. This is the current-worktree rule in bridge B21; if the Stage 5 closer merged without closing its stage, close it completed first.
- [ ] AC2
````
New:
````markdown
AC1 The PR description re-reads every Stage 6A task against current `epic/334`, records Touches, estimates, blockers, bridges and owner steps, runs `plan-lint`, and adds the required dated decision after merge. This is the current-worktree rule in bridge B21.
- [ ] AC2
````

### Verification of AC1

Old:
````markdown
AC1: `node scripts/agent/token.mjs exec -- gh issue view 342 --json state,stateReason` and `node scripts/agent/token.mjs exec -- node scripts/agent/plan-lint.mjs 334 --json`; inspect
````
New:
````markdown
AC1: `node scripts/agent/token.mjs exec -- node scripts/agent/plan-lint.mjs 334 --json`; inspect
````

### Context, "Re-check first"

Old:
````markdown
 Resolve any Stage 5 stop first.
````
New:
````markdown
 Stage 5 itself closes later, with `#408`.
````

### Context, "Depends on"

Old:
````markdown
- Depends on / unlocks: depends on `#408`; unlocks `#410`.
````
New:
````markdown
- Depends on / unlocks: depends on `#406` (both change `docs/spec.md`); unlocks `#620` and `#408`.
````

### Note on the lines of `gate-sweep.yml`

Old:
````markdown
a new line there, from `#408` for example, goes into the list word for word.
````
New:
````markdown
a new line there goes into the list word for word. A task that merges after this one and adds such a line, `#408` for example, puts it into the list itself.
````

### At the end, new

````markdown
**Amended 2026-12-28, before `#408`** (coordinating session, under the owner's delegation, D-174)
- This task waits for `#406` and no longer for `#408`. Nothing in it needs code, documents or a proven lane of `#408`: Look reads the lines of the merged workflows, and AC3 to AC6 and AC8 describe code that has merged.
- AC10 of `#419` now checks that `#342` is closed as completed with its seven-invariant evidence. `#419` closes stage 6A and stays behind `#408`.
- Scope, old text: "Verify Stage 5 closure and re-check every Stage 6A task". AC1, old text: "The PR description verifies `#342` closed completed with seven-invariant evidence, re-reads" and, at its end, "; if the Stage 5 closer merged without closing its stage, close it completed first". Its verification also ran `gh issue view 342`.
- Context, old texts: "Resolve any Stage 5 stop first."; "depends on `#408`; unlocks `#410`."; "a new line there, from `#408` for example, goes into the list word for word."
- `#416` and `#604` merged first, so the documents of this task say that `gw on` is built and only its drill (`#605`, `#609`, `#615`) is missing.
````

## #419

### AC10, new, after AC9

Old:
````markdown
and no text of that template. `docs/setup.md` names the step.

## Verification plan
````
New:
````markdown
and no text of that template. `docs/setup.md` names the step.
- [ ] AC10 Before ready, the log links the proof that `#342` is closed as completed and that the stage 5 entry of `docs/overhaul/log.md` answers all seven invariants with evidence, without a `no`, an `unknown` or a missing link. If `#408` merged without closing `#342`, this session closes it as completed first.

## Verification plan
````

### Verification of AC10, new, after AC9

Old:
````markdown
and compare the step with `docs/setup.md`.

## Risk
````
New:
````markdown
and compare the step with `docs/setup.md`.
AC10: Run `node scripts/agent/token.mjs exec -- gh issue view 342 --json state,stateReason`, require `CLOSED` and `COMPLETED`, and read the seven answers in the stage 5 entry of `docs/overhaul/log.md`.

## Risk
````

### Note "spec sentences passed on by #408"

Old:
````markdown
`#408` runs before `#409` and `#604`, so they are copied here, after both have merged.
````
New:
````markdown
The draft of `#408` has no room for them, so they are copied here, after `#409` and `#604` have merged.
````

### At the end, new

````markdown
**Amended 2026-12-28, the check of stage 5** (coordinating session, under the owner's delegation, D-174)
- AC10 is new. It was the first half of AC1 of `#409`, which now merges before `#408`; this task stays behind both and closes stage 6A.
- It is blocked by `#408` directly now. Before, that link came through `#409`.
- Old text in the note on the spec sentences: "`#408` runs before `#409` and `#604`, so they are copied here, after both have merged."
````

## #620

### Context, "Depends on"

Old:
````markdown
blocked by #409; unlocks #609, #419 and #427.
````
New:
````markdown
blocked by #409; unlocks #408, #609, #419 and #427.
````
