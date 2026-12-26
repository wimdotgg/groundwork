# dp-8, run "proposed": the order 388, 392, 570, 571, 393, 559, 395, 564, 578, 399 on ff438840

## Verdict

- **Apply: proven.** All ten apply in this order. Five clean (388, 392, 395, 564, 399), five with hand merges (570, 571, 393, 559, and one line in 578). None needs a redesign.
- **Pass: disproved as drafted.** From #571 on, 10 tests fail (9 at after-571, one more when #393 adds it). A repair of 4 lines of test data (3 in test files, 1 in a fixture) fixes all of them.
- **The order of 395/564/578/399 does not cause the failures.** They exist before any of those four.
- **399 needs one more commit** (inbox and dead-work guard, 12 lines): 381 changed lines, 15 files, inside 400/20.
- **395 and 564 merged without 578 are unsafe for projects:** see the probe.

## Per draft

| # | Draft | Applies | Rejected hunks | By hand | Shortstat (files, +, -) | Changed lines |
|---|---|---|---|---|---|---|
| 1 | 388 | clean | 0 | 0 | 4, 279, 2 | 281 |
| 2 | 392 | clean | 0 | 0 | 10, 398, 2 | 400 |
| 3 | 570 | no (`--3way`: blob missing) | 1 in `docs/spec.md` | 4 diff lines | 15, 278, 71 | 349 |
| 4 | 571 | no | 1 in `docs/spec.md` | 4 diff lines | 14, 321, 42 | 363 (371 with the repair) |
| 5 | 393 | no | 1 in `scripts/ci/fixtures/gate-sweep.json` | 2 lines taken from the patch | 10, 353, 12 | 365 |
| 6 | 559 | no | 2 in `inbox.mjs`, 2 in `inbox.test.mjs` | about 30 diff lines, plus 82 test lines copied from the `.rej` | 7, 257, 65 | 322 |
| 7 | 395 | clean | 0 | 0 | 5, 47, 20 | 67 |
| 8 | 564 | clean | 0 | 0 | 10, 385, 15 | 400 |
| 9 | 578 | no | 1 in `docs/setup.md` | 1 line | 7, 177, 26 | 203 |
| 10 | 399 | clean | 0 | 0 | 13, 328, 41 | 369 |
| 11 | 399 inbox guard | written here | - | 12 lines | 2, 9, 3 | 12 |

399 plus the guard (`git diff --shortstat after-578 after-399-inbox`): 15 files, 337 added, 44 removed = **381**.

Patches: `patches-proposed/01-388.diff` to `11-399-inbox.diff`, and `12-fixture-repair.diff`. Applying 01 to 11 to ff438840 reproduces the tree of tag `after-399-inbox` (checked). Tags `after-N` are in `D8/proposed`.

## Full suites

Every file of `scripts/**/*.test.mjs`, `--test-concurrency=4`. Logs: `logs/proposed-full-<state>.log`.

| State | Tests | Pass | Fail |
|---|---|---|---|
| after-395 + repair | 3137 | 3137 | 0 |
| after-564 + repair | 3151 | 3151 | 0 |
| after-578 + repair | 3159 | 3159 | 0 |
| after-399-inbox + repair | 3174 | 3174 | 0 |
| after-399-inbox, no repair | 3174 | 3164 | 10 |
| after-395, no repair | cut off by my 15-minute limit | 2431 ticks | the same 10 |

`<state> + repair` is the tag `<state>-fix`: the state with commit `fixture-repair` cherry-picked on top.

## The repair of #571 (`patches-proposed/12-fixture-repair.diff`)

Test data only, no assertion and no product code changes:

| File | Change |
|---|---|
| `scripts/gate/read-epic.test.mjs` | plan push dated `2026-12-01T08:00:00Z`, an hour before the approval (was `approval.submitted_at`) |
| `scripts/agent/next.test.mjs` | push `minutesAgo(700)` (was `OLD`, the approval's time) |
| `scripts/human/inbox.test.mjs` | push one hour before `LONG_AGO` (was `LONG_AGO`) |
| `scripts/ci/fixtures/gate-sweep.json` | new answer `activity?ref=refs/heads/plan/3`: one push of the plan head, `2026-01-01T00:00:00Z` |

Two mechanisms, both brought by #571's new `readPlanArrivals` in `scripts/lib/epic-plan.mjs`:

1. **7 tests: #571 against the live #569.** The fixtures date the push at the instant of the approval. `commitsInView` of ff438840 (#582) counts an arrival within a minute as later and returns null, so the plan is unapproved. Direct call: push 0 s or 59 s before the approval gives `null`, 61 s or an hour before gives the commit. Tests: `next.test` 3 (#398 AC3 twice, AC4), `read-epic.test` 3, `inbox.test` 1 (#398 AC5).
2. **3 tests: #571 against the sweep fixture of #392/#393.** The fixture has no activity answer for `plan/3`, because no code read it before #571. Tests: `sweep.test` "a good PR to main and a good child", "a whole shadow sweep", and "a result under the name of the other mode" (this one is added by #393).

Proof that they come from #571 and not from the later order:

| State | The 4 files | Result |
|---|---|---|
| after-570 | read-epic, next, inbox, sweep | 114 pass, 0 fail |
| after-571 | same | 107 pass, 9 fail |
| after-395 (full suite, cut off at the end) | - | the same 10 names |
| after-399-inbox (full suite) | - | the same 10 names, no other failure |
| after-399-inbox + repair | same | 125 pass, 0 fail |

**Trap for the real PRs:** #571 must add the activity answer to `gate-sweep.json`, and #393's "take the whole fixture from the draft" would then drop it. #393 has to keep it.

## Kit probe (`node kit-probe.mjs`, 44 s)

A v0.11.1 project with `rulesets/main.json` on the old three checks (`Check`, `PR metadata`, `pr-size`), updated with the `kit-update.mjs` **of each state** to that state's tree. `main.json` is unchanged in every run.

| State | `epic-branches.json` | Its required checks | `scripts/gate/` files | Gate workflows | Epic requires Gate, main does not |
|---|---|---|---|---|---|
| ff438840 | arrives | Check, PR metadata, pr-size | 34 | none | no |
| after-395 | arrives | **Gate (epic)** | 39 | none | **YES** |
| after-564 | arrives | **Gate (epic)** | 39 | none | **YES** |
| after-578 | held back | - | 39 | none | no |
| after-399 | held back | - | 39 | gate.yml, gate-signal.yml, gate-sweep.yml, gate-sweep-pr.yml | no |

**Plainly: after-395 and after-564 give a project an Epic ruleset that requires `Gate (epic)` while its `main.json` does not require Gate, and no Gate workflow arrives that could post it.** Every merge into `epic/*` would block once that ruleset is applied. 578 closes it; 399 brings the workflows. This matters if a release is cut from a `main` that holds 395 without 578.

## Hand merges that were a choice

**570, `docs/spec.md`:** kept the live "Owner approval" paragraph, added the draft's "**Bot PRs.**" paragraph after it and took the draft's "**Second-agent review.**" paragraph, both verbatim.

**571, `docs/spec.md`:** took the draft's "**Epic plan.**" paragraph. In the live "Owner approval" paragraph (which has #569's margin) inserted after "Size and integrity limits stay as in 7.1 and 8":

```
; the size cap of a landing and the counting of a sync follow Gate's own judgement of the pair, so an Epic with an approved plan needs no `accepted` label for them, while any other error of the pair brings the ordinary limit back
```

**559, `scripts/human/inbox.mjs`:** #573's `adoption` reader stays in `collectInbox`, not in `createSource`:

```js
export async function collectInbox({ now = new Date(), ...input }) {
  const openPulls = memoize(() => listOpen(input, 'pulls'));
  const adoption = memoize(() => loadAdoption(input.client, input.repoRef));
  const context = { ...createSource({ ...input, now }), ...input, openPulls, adoption };
```

Imports: both sides. `inbox.test.mjs`: the client keeps #573's `adoption.json` route and returns `{ ...client, graphql: world.fixture().client.graphql }`; the draft's new tests go after #573's.

**578, `docs/setup.md`:** kept #392's item 3, took only the draft's item 2 line: "2. Environment, before step 4. `apply-settings` creates it; if it is missing: <url>".

**393 fixture:** lines 8 and 9 replaced by the draft's. The live line 9 differed from the draft's preimage, so keys and values of after-392 and after-393 were compared: nothing lost or changed.

**399 inbox guard** (commit `after-399-inbox`, in the shape of `review-queue.mjs`): `inbox.mjs` and `dead-work.mjs` drop their static `../gate/` imports, import `requireGateFolder`, call it, then `await import()`. `status.mjs` needs nothing: it reaches Gate only through those two.

## Touched tests per draft

Changed test files plus the test files beside changed sources, on each tag without the repair. `kit-update.test.mjs` and `bootstrap-tree.test.mjs` are left to the full suites.

| State | Files | Pass | Fail | Note |
|---|---|---|---|---|
| after-388 | 1 | 9 | 0 | |
| after-392 | 4 | 198 | 0 | |
| after-570 | 7 | 789 | 0 | |
| after-571 | 7 | 177 | 7 | the 7 non-sweep failures; with `sweep.test.mjs` it is 9 (table above) |
| after-393 | 3 | 33 | 3 | the 3 sweep failures |
| after-559 | 2 | 52 | 1 | #398 AC5 |
| after-395 | 1 | 29 | 0 | |
| after-564 | 6 | 427 | 0 | |
| after-578 | 1 | - | - | `owner/steps.test.mjs` run alone did not finish within 240 s, nor within 150 s on plain ff438840, so no draft causes it; its 47 named tests pass in the after-578 full suite |
| after-399, after-399-inbox | - | - | - | stopped to free the slot; the full suite of after-399-inbox covers them |

**after-399 without the guard is broken:** `#399 AC8 after an update with the updater of v0.11.1 each script that needs Gate stops with one line` fails on `scripts/human/inbox.mjs` (`logs/proposed-ac8-after-399.log`). With the guard it passes. So the guard belongs in the same PR as whichever of #559 and #399 merges second.

## Open

- No full suite ran for after-388, after-392, after-570, after-571, after-393, after-559 or after-399. Only touched tests (none for after-399).
- after-571, after-393 and after-559 are red as drafted. The repair was run on after-395, after-564, after-578 and after-399-inbox, not placed inside the #571 commit, so no "#571 repaired, then rebase the rest" chain was built.
- The probe runs the updater of each state. The old v0.11.1 updater, which a project's first update runs, was not probed; #399's AC8 test covers only that each command stops with one line.
- No run on GitHub: the Gate workflows, the rulesets and the drill (#396, AC6 of #399) are unproven. `actionlint` and `zizmor` were not run.
- #572 does not exist and #415, #552, #576 are left out, so their effect is unknown.
- No review of the hand merges, the repair or the inbox guard.
- The other merge order (564 and 578 after 399, as GitHub's blocked-by links say) was not tried in this run.
- Why `scripts/owner/steps.test.mjs` does not finish when run on its own from my shell is not known (same on ff438840, closed stdin included: `logs/proposed-steps-base.log`). It passes inside every full suite.
- Line counts "by hand" for 559 are approximate.
