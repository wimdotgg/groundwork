# dp-8, scratch run "present": #399 before #564 and #578

Base ff438840 + #388, #392, #393 (fixture `scripts/ci/fixtures/gate-sweep.json` taken whole from the draft), #395. #559, #570, #571 left out: they do not touch the question. Clone `D8/present`, tags `after-388` … `after-399`.

**Result: the order GitHub's links demand works, and it is cheap. The final tree is byte-identical to the draft order (564, 578, 399): tree `365a465831decdd79a9c418da7bdb6e92bf2bfe3` both ways.**

## 1. Base

Shortstat: 388 281 lines/4 files, 392 400/10, 393 365/10, 395 67/5. Only 393 conflicted (that one fixture). Touched tests on after-395 (`scripts/gate/*`, apply-settings, check, lib/settings): **816 of 816** (`logs/present-395.log`).

## 2. 399.diff directly on after-395

10 hunks rejected in 4 files. None needs code of #564: no hunk names `gate-rules.mjs` or `requiredChecks`. All other hunks applied, 9 of 13 files cleanly; no applied hunk is silently wrong (touched tests green).

| File | applied / rejected | Why rejected |
|---|---|---|
| `.claude/skills/groundwork-setup/SKILL.md` | 0 / 1 | Content needs #578 **text**: it replaces #578's "first run ends red on two rows" lines. Without #578 nothing to replace; drop. |
| `docs/setup.md` | 0 / 3 | 1 and 2 need #578 text (its numbered order; its "(red on the two rows…)"): drop. 3 (CODEOWNERS paragraph, "Gate in a project") only lost its context, #578's hold-back paragraph. |
| `docs/spec.md` | 2 / 1 | Moved context, plus the replaced line carries #578's "(held back while…)": leave that parenthetical out. |
| `scripts/kit-update.mjs` | 6 / 5 | 4 are context only (#578's constants, `heldNotices`, `explained`). The `notices` line merges with #578's `heldNotices`: drop that term. |
| `scripts/kit-update.test.mjs` and the other 8 files | all / 0 | |

## 3. Rebuilt #399 (`patches-present/399-standalone.diff`)

- **324 added + 37 removed = 361 lines, 12 files.** Draft: 328 + 41 = 369, 13 files.
- Against the draft: 15 draft lines gone or altered, 7 new (SKILL.md 4/0, setup.md 7/3, spec.md 2/2, kit-update.mjs 2/2). A reviewer reads **7 lines** again. No test changed against the draft.
- Hand work: `patches-present/rebuild-399.mjs`. Three of the 7 lines are wording needed only without the others: "An updated project" (not "A new project and an updated one"), step 1 tells the agent to undo an incoming `epic-branches.json` that requires `Gate (epic)`, step 6 takes that file too.
- Criteria AC1–AC8 of #399 name nothing from #564 or #578.

## 4. #564, then #578, on top

- **#564: applies cleanly, 0 rejects, 385 + 15 = 400 lines, 10 files.** At the limit, not over. No hand work.
- **#578: 179 + 28 = 207 lines, 7 files** (draft 177 + 26 = 203). Under the limit.
  - `kit-update.mjs`: 3 conflict blocks (keep both constants; `notices` gets `heldNotices` back; report keeps `explained` and `deletedLines`).
  - `docs/setup.md`: 1 conflict (both paragraphs stay).
  - `docs/spec.md`: 1 rejected hunk (3way lacks the blob): add the "(held back…)" parenthetical to #399's line.
  - Follow-up it now owns: #399's two-rows-`deferred` sentences (SKILL.md 2 lines, setup.md 2) and undoing the 3 standalone sentences of section 3.
  - `patches-present/merge-578.mjs`, result `578-on-399.diff`. Against the draft: 9 lines gone or altered, 13 new.
- **Size of the order: about 20 lines of review (7 in #399, 13 in #578), plus two small scripted merges.**

## 5. Tests

| State | Run | Result |
|---|---|---|
| after-395 | touched | 816/816 |
| after-399 | touched (kit-update, gate, apply-settings, lib/settings, review-queue) | 899/899 |
| after-399 | full | **3126/3126**, 0 fail, 999 s (`logs/present-full399.log`) |
| after-564 | not run on its own | open |
| after-578 (final) | part of the touched files: gate-rules, check, apply-settings, admin-run, sweep, lib/settings | 325 pass, 0 test failures; `steps.test.mjs` cut off by my 55 s limit (`logs/present-final.log`) |
| after-578 (final) | full, kit-update, bootstrap | **not run** (time limit) |
| after-395 + #564 + #578, no #399, `checks` removed from config.json | `sweep.test.mjs` | **11 pass, 4 fail** (`logs/present-sweep-no399.log`) |

## 6. State after-399, without #564 and #578 (`D8/present-probe.mjs`, 33 s)

- Project on the old three checks, updated with this kit: 53 files changed, none skipped. **`rulesets/epic-branches.json` arrives requiring `Gate (epic)@5796650`.** `main.json` stays on `Check`, `PR metadata`, `pr-size`.
- Gate files that arrive: the 4 workflows `gate`, `gate-signal`, `gate-sweep`, `gate-sweep-pr`; all of `scripts/gate/` with tests; `scripts/lib/gate-folder.mjs`; `scripts/ci/fixtures/gate-sweep.json`.
- `apply-settings` on that project writes `main` with the old three and `epic-branches` with `Gate (epic)`. With the kit's own files (control repo or a new project), where Gate never passed a PR, it writes **`main: Gate@5796650`**: nothing can merge. It reads no Gate result at all.
- Both hazards come from #395 (already true at after-395, `epic-branches.json` is a kit path there), not from #399. They matter only if this intermediate state is released or applied. On `epic/334` it reaches no project before the landing.

## 7. Does an acceptance criterion of #564 or #578 need something only #399 delivers?

**No criterion does. One Outcome sentence of each does (see below).** Lines refer to the final tree.

| Criterion | Code | Needs #399? |
|---|---|---|
| #564 AC1 | `apply-settings.mjs:360` → `gate-rules.mjs:70-75`; imports `gate-result.mjs` (from #393), `post.mjs` (merged), `lookupAppId` (#564), lines 3-6 | No |
| #564 AC2 | `gate-rules.mjs:37,48,75` | No. In a *project* the keeper can post only with the Gate workflows: `bootstrap` already copies them (`bootstrap-tree.mjs:8-16` excludes only control paths); an updated project gets them from #399, so until then it simply keeps the old checks, as the criterion says. |
| #564 AC3 | `gate-rules.mjs:26,73` | No |
| #564 AC4 | `check.mjs:159` | No. Projects declare no `main` environment before #399, so nothing there is red. |
| #564 AC7 | `apply-settings.mjs:457`, `gate-rules.mjs:86` | No |
| #578 AC1 | `kit-update.mjs` `holdEpicRuleset` (394), no import from `scripts/gate/` | No. The notice's next step ("when Gate has passed a PR here") is unreachable for an updated project until #399. |
| #578 AC2 | `steps.test.mjs:598` compares setup.md, skill, wizard | No |
| #578 AC3 | text and `steps.mjs` only | No |

The "yes" found, in the Outcomes ("no pull request could merge in a new or updated project" / "its first release PR can merge"): a new project and a `repo-copy`'d organization have no `checks.required` (`config.mjs:41`, `GROUNDWORK_ONLY_KEYS`) but do get `scripts/gate/sweep.test.mjs` (#392), which reads `config.checks.required` (lines 34, 218) and expects passing verdicts; Gate refuses an empty list (`evaluate.mjs:89-90`). `Check` runs those tests (`ci.yml:56,89`). Only #399 makes the test fall back to `['scripts']`. **Run: without #399, 4 of 15 sweep tests fail in that state**, so `Check` is red on every PR there and the old-checks fallback of #564 does not let anything merge. The fault is #392's; #399 carries the fix (`sweep.test.mjs` plus the `config` argument in `main.mjs:145,154`, about 20 changed lines).

## Open

- Final state never fully tested in this run. It is the same tree as the draft order, whose last full run (3113/3113) was on an older base.
- Whoever merges #564/#578 first should move #399's sweep-test fix into #392 (or #578), or a new project and the new-organization order stay blocked until #399. Not proven on a real new project: the failure was reproduced only by removing `checks` in a copy of this repository.
- Between #399 and #578 a project's `apply-settings` would apply `Gate (epic)`; no release may be cut there.
- The rewritten #399 sentences have no outside review.
- #559, #570, #571 left out; #572 is unwritten.
