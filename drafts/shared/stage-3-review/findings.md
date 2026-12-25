# Stage 3 review of epic #334

Diff `6e9d371d..dff2bcf7`, 35 files. PR #466 (#370) is not in it. All times UTC.

**Verdict: fail.** Findings 1, 2 and 3 block closing the stage. All three are small and fit in one repair task before #379, with findings 4 to 9.

Reviewers: V1 to V3 `claude-opus-5-6` (validators; agent scripts; the rest plus the whole diff against the spec), V4 `gemini-4-carbon` (PRs #471, #474, #475). "Ran" means a reviewer or runner reproduced it with the real modules. I also read the source for findings 1 to 5 and 9, except the `review-queue` part of 5. Longer texts and probes: `V1/` to `V4/`, `T1/`, `T2/`, `X1/`, `X2/` beside this file.

## A. Findings for the repair task, by severity

### 1. Medium, blocks: a shipped test pins the project's own hooks
- Where: `scripts/agent/token.test.mjs:216-224` (#377).
- Input (ran): a project copy whose `.claude/settings.json` has one more `Stop` hook. Actual: `Stop and PreCompact keep the exact automatic checkpoint and write denials` fails. Removing the deny rule `Bash(gh)` fails it too.
- Expected: green. `scripts/agent/` is a kit path, but `kit-update` leaves a changed `.claude/settings.json` alone (`UNMODIFIED_ONLY_PATHS`, `scripts/kit-update.mjs:46`). The next update overwrites a repair made in the project, and the failure names no next step. Same class as #464.
- Repair: assert this repository's hooks and deny rules in `scripts/groundwork/deny-rules.test.mjs`, which is not shipped.
- **Do not simply move the test.** `test-integrity` counts declarations per file. Ran on the real module: a plain move gives `scripts/agent/token.test.mjs: test declarations dropped (1 removed, 0 added)`. Replacing it in place passes. The replacement checks something the project cannot change, the wrapper's own command:

  ```js
  const HOOK_COMMAND = 'node scripts/agent/token.mjs exec -- node scripts/agent/checkpoint.mjs --auto';
  test('the hook command is the exact command the wrapper skips', () => {
    assert.deepEqual(HOOK_COMMAND.split(' '), ['node', 'scripts/agent/token.mjs', 'exec', '--', ...AUTO]);
  });
  ```

  The test in `deny-rules.test.mjs` compares the settings with the same literal. No `integrity-exception` is needed.
- Other shipped tests of this kind: see section D. There is no sixth file beyond this one.

### 2. Medium, blocks: a takeover can leave a PR that names no session
- Where: `scripts/agent/claim.mjs:169-175` (`rewriteFooter`), with #377's `parseFooter` in `scripts/lib/issue-model.mjs`.
- Input (ran): a takeover candidate with a line of text below its footer, or an unclosed line-start comment above it.
- Actual: `claim` exits 0 with `mode: takeover` and no warning, but `parseFooter` of the new body is null. In the text-below case `resume` exits 1 and a rerun of `claim` by the winner exits 3, `held by another session`. A further takeover adds a third footer.
- Expected: the winner holds the PR and continues from `resume` (spec 6.4). At 6e9d371 both bodies came out right.
- Worse than the limit in PR #476, which counts on the new session being told to repair: `AGENTS.md:114` and `.claude/skills/groundwork-worker/SKILL.md:26` say that `resume` exit 1 means stop.
- Repair: `rewriteFooter` drops every visible footer before it adds the new one. If `parseFooter` of the result is still null, `claim` prints `footerRefusal`. Both texts add: exit 1 with a footer repair command means repair, then rerun.

### 3. Medium, blocks: a quote in a project's test pattern makes honest renames fail
- Where: `scripts/ci/test-integrity.mjs:131` (#373). Masking keeps the quotes of a one-word string and blanks those of every other string.
- Input (ran): pattern `^\s*(?:it|test)\s+["']`, `-  it "works" do`, `+  it "works well" do`. Actual: `test declarations dropped (1 removed, 0 added)`. Both renames tried passed at 6e9d371.
- The reverse gap (ran): with such a pattern, `-test('works well', run);` against `+const d = "test('a b'";` passes and should fail.
- `kit-update` keeps a project's patterns. groundwork's own are not affected, and no project with such a pattern is known. Only an owner exception clears the refusal.
- Repair: keep the outer quotes of a masked string. Exact line in `V1/findings.md`, finding 1; three test cases.

### 4. Medium: mentioning the released marker gives a live claim away
- Where: `scripts/lib/issue-model.mjs:539`, `scripts/agent/claim.mjs:102`, `:136`, `:187`, `scripts/agent/release.mjs:86`. `hasMarker` searches raw text.
- Input (ran): a State field that holds `<!-- groundwork:released -->` in backticks, on a PR with a fresh lease. Actual: another session's `claim` takes it over with exit 0, the holder may claim a second task, and `release --decision` reports nothing to do.
- Expected: spec 6.4, a takeover needs an expired lease or the marker that `release` places. The search is older than stage 3; #377 declared the triggering field valid.
- Repair: count `released` only as a whole line outside fences, in one helper used by all five places. Leave `hasMarker` as it is for its other callers.

### 5. Medium: `claim`, `review-queue` and `release` do not follow the new footer rule
- Where: `scripts/agent/claim.mjs:102-104`, `:136`, `:232`; `scripts/agent/review-queue.mjs:63-68`; `scripts/agent/release.mjs:76`.
- Input (ran): a draft PR with two visible footers, s0 then s1. `claim` by s1 on that issue exits 3, `held by another session`, with no next step. `claim` by s1 on another issue succeeds, past the one-task limit. In `review-queue`, s1's own review clears its own PR. `release --decision` exits 3 where `checkpoint` and `resolve-thread` exit 1.
- Repair: `claim` returns `footerRefusal` when the footer does not parse and the PR is no takeover candidate, and counts an unreleased draft whose unreadable footer names this session as held. `review-queue` keeps such a PR listed with that text. `release` exits 1.

### 6. Low: the growth tests are unsound
See section C. They made the full suite red in this review, and every project gets them.

### 7. Low: R4.1 and R4.2 are quadratic
See section B.

### 8. Low: R4.3, a removed test after an unmatched slash passes unseen
See section B.

### 9. Low: `<!-->` hides text up to the next real comment
- Where: `scripts/lib/markdown.mjs`, `scanDead`. #374 taught the parser that `<!-->` and `<!--->` are complete comments, but only when no `-->` follows. The PR template holds two.
- Input (ran): `Closes #5`, `<!-->`, `Closes #999`, then any closed comment. Actual: only #5 is found, and `PR metadata` passes. Expected: both, then a refusal; CommonMark ends the comment at `>`. GitHub itself was not asked.
- V4 counts this as blocking. I do not: the result was the same at 6e9d371, and nobody writes `<!-->` by accident.
- Repair, before `commentEnd` is computed:

  ```js
  const short = SHORT_COMMENT.exec(text.slice(index, index + 6));
  if (short) {
    dead.fill(1, index, index + short[0].length);
    index += short[0].length;
    continue;
  }
  ```

  Ran on a scratch copy: both references are found; the `markdown` (44), `issue-model` (87) and `templates` (35) tests pass; 21 saved issue and PR bodies of this epic read the same as before.
- Leave out V4's second half (an unclosed `<!--` in the middle of a Release notes bullet passes). It belongs to #384 AC9.

### Size

| Part | Files | Changed lines, tests included |
|---|---|---|
| 1 | `token.test.mjs`, `deny-rules.test.mjs` | 30, estimate |
| 2 | `claim.mjs`, `claim.test.mjs`, `AGENTS.md`, worker `SKILL.md` | 70, estimate |
| 3, 6, 7, 8 | `test-integrity.mjs`, `test-integrity.test.mjs` | 86, counted by V1 |
| 4 | `issue-model.mjs`, `claim.mjs`, `release.mjs` and their tests | 45, estimate |
| 5 | `claim.mjs`, `review-queue.mjs`, `release.mjs` and their tests | 65, estimate |
| 9 | `markdown.mjs`, `markdown.test.mjs` | 20, estimate |
| Total | 16 files | about 315 |

Limits: 400 lines, 20 files. If it grows, drop part 5 first, then 8: neither blocks. Finding 10 fits only if the total stays under about 370.

`AGENTS.md` and the worker skill are also in #370's Touches, and PR #466 is open. The second of the two to merge has to merge `epic/334` first.

## B. #373's three points

| Point | Verdict | Smallest accepted repair |
|---|---|---|
| R4.1, escaped quotes before a last backslash | Repair | A backslash may match at the end of the text, in `QUOTED` and `TEMPLATE` |
| R4.2, leading spaces before many `a skip:` | Repair | Compare the index of the previous significant character with the line start; drop the slice |
| R4.3, removed test after an unmatched slash | Repair, because the file is open anyway; leaving it is defensible | A slash with no later slash on its line is not a regular expression: mask only the text after it. Needs R4.1 |

Exact code: `V1/findings.md`, question A. As one diff with finding 3 and the first form of the growth tests: `V1/final/5/`. Ran on that copy: 120 of 120 tests. Against today's module, 239 patches from the history and 2,586 single edits give equal verdicts; 32 of 60,000 random patches differ, and those that were printed were malformed text.

## C. The timing test

**What is wrong.** Linear work gives a ratio of 4 between the long and the short input, and the test allows 10. The three long samples run back to back, so one busy moment covers them all while the short sample escapes it.

**What was measured** (8 CPUs, Node 24.22.1):

| Situation | Runs of today's tests | Runs that failed |
|---|---|---|
| Alone, idle | 30 | 0 |
| 8 busy processes | 20 | 0 |
| 16 busy processes | 10 | 0 |
| This review's full suite, 3 groups side by side | 1 | 1 (`=/[`: 2.3 ms, 34.3 ms) |
| Shipped suite in project copies, 3 side by side | 12 | 2 (both `=/[`) |

Steady load slows both samples alike and does no harm. Load that changes between the samples does, and the suite makes such load itself. So yes, it will fail again now and then, in CI and in every project. How often on a GitHub runner is not measured.

**A second fault.** Today's `unclosed quote` and `unclosed template` cases can never catch what they were written for: one quote followed by plain letters is not quadratic under any version of the pattern (V1, ran).

**Repair: no comparison of clock readings.** Each case runs one large input in a child process that is ended at a fixed limit. File: `X2/growth-b2.test.mjs` (V1's candidate B with twice the input and a limit of 60 s instead of 10 s). Measured on the real module:

| | Per case | Room to the limit |
|---|---|---|
| Idle, 3 runs | 0.2 to 0.35 s | over 170 times |
| 16 busy processes on 8 CPUs, 2 runs | 3.8 to 5.8 s | over 10 times |
| Quadratic (R4.1 backticks on today's module), 1 run | ended at 60 s, case named, no process left | |

Quadratic versions of the seven cases would need an estimated 220 to 840 s (V1's estimates for half the input, times four). V1 showed all seven being stopped with its smaller form.

I raised the limit because V1's 10 s left only about three times of room under the heavier load. With 60 s it also holds on a CI runner several times slower than this machine under load. It is not proven on Linux; `spawnSync` with a timeout and SIGKILL is documented there. A counted number of steps is not possible without restructuring: the repeated work happens inside the regex engine.

When it moves into the repository: drop the two environment variables, keep the three R4 inputs as normal cases, and correct the import paths and the comment on the sizes.

## D. Other shipped tests that pin a file the project may change

Ran: the 31 shipped test files in a project copy, once unchanged (0 failures) and once per change to a project's own file. Twelve changes: config, settings, labels, main ruleset, tag ruleset, `.claude/settings.json` (two), agent texts and README, `CODEOWNERS`, workflows, Dependabot and release files, `docs/` and `scripts/verify`.

- Beyond the five files in #424's note, only `scripts/agent/token.test.mjs:216` fails (finding 1).
- Of the five, `settings`, `release`, `inbox` and `deploy-record` failed again. `config.test.mjs` fails with a glob in `hotspots.json` (V3, ran). Extra prefix hotspots were not run, because this repository has no `hotspots.json`; by reading, that test accepts any valid list.
- `token.test.mjs:177`, `ci.test.mjs:20` and `kit-update.test.mjs:15` also read the project's `config.json`, but passed with another organization, other accounts, Apps and limits.
- Not covered: changes other than these twelve.

## E. Findings for elsewhere

| No. | Severity | Finding | Where it goes |
|---|---|---|---|
| 10 | Low | `resolve-thread.mjs:49` and `pr-metadata.mjs:592`, `:815` print bare `gh pr edit`, which the deny rules refuse. On `plan/E`, `sync/E` and landing PRs the footer advice points to a claim comment they never get (ran for `resolve-thread`) | The repair task if it fits, about 20 lines; the `pr-metadata` lines to #384 |
| 11 | Low | Another session cannot adopt a `plan/E`, `sync/E` or landing PR: exit 3 without a next step (ran) | A decision, then a later task. Decisions of 2026-12-25 give a landing a 4-hour lease, but by reading, no script carries that out |
| 12 | Medium, older than stage 3 | `<!--` quoted in backticks hides live text up to the next `-->`. A visible AC row is reported missing; a second closing reference is not counted (ran) | A later task. #384 is closest, but `markdown.mjs` is not in its Touches. Needs a replay on real bodies |
| 13 | Low | `No closing reference` does not name the unclosed comment that hides `Closes #N`; a Dependabot major is told to add a line it has. The same for an unclosed code fence that hides a section (ran) | #384 |
| 14 | Low | A Dependabot PR for an Epic child Chore may target any base, `dev` included (`pr-metadata.mjs:886`, ran). Differs from spec 8.3 | #384 |
| 15 | Low | `release.mjs:45`, `:52` and `checkpoint.mjs:89` do not filter fork heads as #467 AC9 did elsewhere (ran) | A later task on those files; V4 names S6A-7, which I did not check |
| 16 | Low | A project with a glob hotspot gets a red kit-update PR. The error is clear, but `docs/setup.md:223` does not warn (ran) | #379, with `docs/setup.md` added to its Touches |
| 17 | Low | A draft landing PR that holds a hotspot keeps a p0 hotfix out of `next`, without naming the way out, `claim N` (ran) | Accepted limit; spec 6.2 wants the hold |
| 18 | Low | `test-integrity` counts two more decoys: `// */` under a comment opened above the hunk, and `flag ? "description" : "name"` (ran) | Accepted limit; name it in spec 8.2 with #379 |
| 19 | Low | Moving an honest test between hunks, to below a multiline template or docstring closer, is refused (ran) | Accepted limit; name it in spec 8.2 with #379 |
| 20 | Nit | The setup hint at `token.mjs:208` names `docs/setup.md`, which projects do not have; `resolve-thread.mjs:65` compares repository names case-sensitively (read only) | #379 or later |

None of 10 to 20 blocks closing the stage.

## F. For #379: wording in `docs/spec.md`

Line numbers at dff2bcf. PR #466 also changes this file and will move them.

**Stage 3 passages that must become present rules:** 372 (#374), 595 (#373), 617 (#372), 618 (#372), 953 (#377), 956 (#377), 961 (#372), 1131 (#374), 1156 (#374), 1157 (#374), 1158 (#374), 1168 (#374), 1282 (#372), 1284 (#373), 1412 (#377). The present rule for each: `V3/from-list.md`.

**Also needed:**
- 1204: the `parseFooter` row, as #379 says. Add `resolve-thread` and `review-queue` to its callers, and a row for `footerRefusal`.
- 595: the limits of `test-integrity`. R4.1 to R4.3 drop out if the repair task takes them; 18 and 19 come in, and so do the shorthand `{ skip }` and `options.skip = true`, which are not detected.
- 617: an unknown trailer key counts as malformed, and 250 or more commits are refused (read only).
- 956: `checkpoint` refuses a State field with an unclosed comment or fence.

**Must stay, they wait for open tasks:** 531 from "Landing tasks" (#426, #440, #384), 536 last sentence (#370), 795 (#389, #426), 857 (#426, #427), 858 (#370).

**Stale since stage 2, check PR #466 first:** 358 (#367), 525 and 526 (#364), 527, 529 (#442), 531 "From #363" (#363), 1430 (#364); in `AGENTS.md` 60, 121, 177 and following, 183.

## G. Checks
- Full suite once on dff2bcf, 3 groups side by side, 48 files, equal to `git ls-files`: 2016 tests, 2015 pass, 1 fail (`=/[ masking growth stays below quadratic`). That file rerun alone: 111 of 111.
- No accepted limit is worse than described, except the takeover limit of PR #476 (finding 2).
- Clean: the exact-command skip in `token.mjs`, the deny rules, `inbox`, the landing exception in `next`, `release --merged`, the Dependabot classification, projects without `eventPolicies` (#475), and the Git Bash and setup-time wording.
- Not covered: hooks inside a live Claude Code session, macOS and Linux, a real `kit-update` run (a copy imitated its result), GitHub's own rendering, live landing, plan and sync PRs, and `scripts/owner/setup.test.mjs` beyond running it in the suite.
