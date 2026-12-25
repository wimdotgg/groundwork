# Stage 3 Review Findings: V4

**Verdict:** `fail` (Finding 1 blocks closing Stage 3; Findings 2 to 6 do not).

**Reviewed scope at HEAD (`dff2bcf75d3aa51686de7ff4bb3f5c97eda8aead`):**
- PR #471 (`#373`): [test-integrity.mjs](<worktree>/scripts/ci/test-integrity.mjs), [test-integrity.test.mjs](<worktree>/scripts/ci/test-integrity.test.mjs), [test-integrity.json](<worktree>/scripts/ci/fixtures/test-integrity.json)
- PR #474 (`#467`): [next.mjs](<worktree>/scripts/agent/next.mjs), [resolve-thread.mjs](<worktree>/scripts/agent/resolve-thread.mjs), [pr-metadata.mjs](<worktree>/scripts/ci/pr-metadata.mjs), [issue-model.mjs](<worktree>/scripts/lib/issue-model.mjs), [markdown.mjs](<worktree>/scripts/lib/markdown.mjs), [spec.md](<worktree>/docs/spec.md)
- PR #475 (`#464`): [settings.test.mjs](<worktree>/scripts/lib/settings.test.mjs), [setup.test.mjs](<worktree>/scripts/owner/setup.test.mjs), [check.test.mjs](<worktree>/scripts/groundwork/check.test.mjs) (plus production readers in [settings.mjs](<worktree>/scripts/lib/settings.mjs), [check.mjs](<worktree>/scripts/groundwork/check.mjs), [apply-settings.mjs](<worktree>/scripts/groundwork/apply-settings.mjs), [settings-plan.mjs](<worktree>/scripts/ci/settings-plan.mjs), [setup.mjs](<worktree>/scripts/owner/setup.mjs))

---

## Findings

### Finding 1: Short HTML comments (`<!-->`, `<!--->`) pair across the body with later comments to hide live `Closes #N` references, and bypass `firstHiddenLine` in landing `## Release notes` when alone (along with unclosed mid-line `<!--`)
- **Number:** 1
- **Severity:** `medium`
- **Location:** [markdown.mjs:85-96](<worktree>/scripts/lib/markdown.mjs#L85-L96), [markdown.mjs:345-353](<worktree>/scripts/lib/markdown.mjs#L345-L353), [pr-metadata.mjs:787-799](<worktree>/scripts/ci/pr-metadata.mjs#L787-L799)
- **Concrete input and actual output:**
  1. PR body containing `Closes #5\n<!-->\nCloses #999` followed by a standard `.github/pull_request_template.md` comment (`<!-- Only plan/E and epic/E PRs may fill the next line; other PRs leave it empty. -->`) and valid `## Evidence` and `## State`:
     - `findClosingRefs(body)` returns `[{ keyword: 'closes', owner: null, repo: null, number: 5 }]`.
     - `evaluate(prFacts, config)` in `pr-metadata.mjs` returns `{ conclusion: 'pass', errors: [] }`.
     - `stripCommentsAndFences('before\n<!-->\nLIVE_IN_COMMONMARK_AND_GITHUB\n<!-- real comment -->\nafter')` returns `'before\n\nafter'`.
  2. Landing PR body `'Epic: #50\n\n## Release notes\n- Added the lane board. <!-->\n'` (and `'Epic: #50\n\n## Release notes\n- Added the lane board. <!-- hidden unclosed comment\n- Smuggled bullet\n'`):
     - `firstHiddenLine(body, 'Release notes')` returns `null`.
     - `evaluate(landingFacts, config)` returns `{ conclusion: 'pass', errors: [] }`, and `landingSquashMessage` emits the raw `<!-->` (or `<!-- hidden unclosed comment\n- Smuggled bullet`) into the `main` squash body.
- **Expected output and source:**
  1. In CommonMark 0.31.2 §6.6 and HTML5, `<!-->` and `<!--->` are complete 5- and 6-byte comments that close immediately at `>` (`pr-472.md:8`: *"the two empty comment forms that CommonMark counts as complete ... do not hide the text after them"*). GitHub therefore sees `Closes #999` as a live closing reference and auto-closes `#999` on merge to `main`. `findClosingRefs` must return both refs (`5` and `999`) so `PR metadata` returns `conclusion: 'fail'` with `2 closing references found: exactly one is allowed` ([spec.md:609](<worktree>/docs/spec.md#L609)).
  2. Under `#467` AC3, [spec.md:612](<worktree>/docs/spec.md#L612), and [spec.md:1166](<worktree>/docs/spec.md#L1166) (`firstHiddenLine`), `## Release notes` must refuse `<!-->` and unclosed mid-line `<!--` and quote the offending line. (Note: conversely, `scanDead` does not skip inline code spans, so an honest bullet ``- Strip `<!-- groundwork:released -->` markers on takeover.`` is refused as containing a comment because `scanDead` marks bytes inside backticks `dead = 1`; keeping closed comments inside backticks refused avoids `parseSections` corrupting the squash note, whereas missing `<!-->` and mid-line `<!--` lets HTML comment syntax pass.)
- **Ran or read:** Ran ([probe.mjs](<worktree>/.artifacts/s3-stage-review/V4/probe.mjs), [probe-short-comment.mjs](<worktree>/.artifacts/s3-stage-review/V4/probe-short-comment.mjs)).
- **Smallest repair:** In `scanDead` ([markdown.mjs:85](<worktree>/scripts/lib/markdown.mjs#L85)), check `SHORT_COMMENT` (`/^<!---?>/`) before calling `text.indexOf('-->', index + 4)`, mark only those 5 or 6 bytes `dead = 1`, and advance `index` past `>`; in `firstInvalidLandingNoteLine` ([pr-metadata.mjs:787](<worktree>/scripts/ci/pr-metadata.mjs#L787)) or `firstHiddenLine`, also reject any remaining `<!--` outside inline code spans.
- **Blocks closing the stage:** Yes.
- **Where it belongs:** A repair before `#379` ([markdown.mjs](<worktree>/scripts/lib/markdown.mjs) is in Stage 3 `Touches` under `#339` and is not in `#384`'s `Touches`).

---

### Finding 2: `test-integrity` counts two commented/string decoys as gained declarations (`// */` or `/* */` before an out-of-hunk block-comment closer, and `"description" :` in a JS ternary)
- **Number:** 2
- **Severity:** `low`
- **Location:** [test-integrity.mjs:131](<worktree>/scripts/ci/test-integrity.mjs#L131), [test-integrity.mjs:145](<worktree>/scripts/ci/test-integrity.mjs#L145)
- **Concrete input and actual output:**
  1. On `scripts/a.test.mjs`, `patch = " * inside block comment from above\n+test('decoy', () => {}); // */\n-test('critical', () => {});"` (also tested with `+test('decoy', () => {}); /* */` and an existing closer ` * see https://example.com */`):
     - `evaluate` returns `{ conclusion: 'pass', errors: [], details: '1 files checked.' }`.
     - Why: `readingFor` masks `text` in `'code'` mode first and checks `code.includes('*/')`; `// */`, `/* */`, and `https://example.com */` mask `*/` into spaces, so `startMode === 'block'` sees `evidence === false` even though in JS `/*` above the hunk makes `//` and `/*` inert inside the comment until `*/`.
  2. On `scripts/a.test.mjs`, `patch = '-test(\\'critical\\', () => {});\n+const key = flag ? "description" : "name";'`:
     - `evaluate` returns `{ conclusion: 'pass', errors: [], details: '1 files checked.' }`.
     - Why: `maskText` leaves every `^(['"])\w+\1$` string unmasked across all extensions, so `"description" :` in a JS ternary matches `testDeclarationPatterns` entry `"description"\s*:` and offsets the deleted `test(...)`.
- **Expected output and source:** `conclusion: 'fail'` with `scripts/a.test.mjs: test declarations dropped (1 removed, 0 added)` under `#373` AC2 and [spec.md:595](<worktree>/docs/spec.md#L595) (*"Declaration-shaped text inside a string or block comment is not a gained declaration; a comment or string opened above the hunk is invisible, so a gained declaration whose state is ambiguous is not counted"*).
- **Ran or read:** Ran ([probe.mjs](<worktree>/.artifacts/s3-stage-review/V4/probe.mjs)).
- **Smallest repair:** In `maskText` ([test-integrity.mjs:131](<worktree>/scripts/ci/test-integrity.mjs#L131)), keep only `/^(['"])(?:skip|todo)\1$/` unmasked on code files and keep `'"description"'` only on `.json` paths (or reject `? "description" :`); in `readingFor` ([test-integrity.mjs:145](<worktree>/scripts/ci/test-integrity.mjs#L145)), scan for `*/` without `//[^\n]*` masking so `// */` and URLs before `*/` still trigger `'block'` mode.
- **Blocks closing the stage:** No (narrower than PR #471's already-accepted out-of-hunk comment and empty-replacement limits).
- **Where it belongs:** Accepted limit (record alongside PR #471's named limits in `#379`), unless folded into a pre-`#379` repair batch.

---

### Finding 3: Moving an honest test across two hunks fails `test-integrity` when the destination hunk's 3-line context includes a multiline template or Python docstring closer
- **Number:** 3
- **Severity:** `low`
- **Location:** [test-integrity.mjs:165-177](<worktree>/scripts/ci/test-integrity.mjs#L165-L177)
- **Concrete input and actual output:**
  - Two-hunk patch on `scripts/a.test.mjs`:
    ```diff
    @@ -10,1 +10,0 @@
    -test('moved helper', () => { assert.ok(1); });
    @@ -40,4 +39,8 @@
         line 4 of existing fixture
       `;
       assert.equal(parse(fixture), true);
     });
    +
    +test('moved helper', () => { assert.ok(1); });
    ```
    (And the Python equivalent on `tests/test_app.py` below an existing `"""` docstring closer.)
  - `evaluate` returns `{ conclusion: 'fail', errors: ['scripts/a.test.mjs: test declarations dropped (1 removed, 0 added)'] }` (and the same error on `tests/test_app.py`).
  - Why: In Hunk 2, `startMode = 'code'` misreads the unchanged context closer `` `; `` as an unclosed opener that masks `+test('moved helper', ...)`, giving `{ lost: 0, gained: 0, difference: 0 }`; `hunkCounts` picks `difference: 0` over `'template'` mode's `difference: -1` (`gained: 1`).
- **Expected output and source:** `conclusion: 'pass'` for an honest between-hunk move ([spec.md:595](<worktree>/docs/spec.md#L595), [test-integrity.test.mjs:122](<worktree>/scripts/ci/test-integrity.test.mjs#L122)). PR #471's refusal list (`pr-471.md:20`) only named same-hunk shapes and omitted this common two-hunk case (moving or adding an offsetting test at the end of a file whose last test ends within 3 lines of a >3-line template string or docstring).
- **Ran or read:** Ran ([probe.mjs](<worktree>/.artifacts/s3-stage-review/V4/probe.mjs)).
- **Smallest repair:** Record two-hunk moves below a >3-line template or docstring closer as a known hunk-locality limit in `#379` (an owner `integrity-exception`, or Gate's exception in `#385`, unblocks an affected PR while keeping hunk-local fail-closed accounting).
- **Blocks closing the stage:** No.
- **Where it belongs:** Accepted limit (document in `#379`).

---

### Finding 4: `PR metadata` skips `taskBaseErrors` completely for Dependabot PRs closing an Epic child Chore, passing arbitrary bases (`dev`, `epic/999`) and diverging from `docs/spec.md` 8.3
- **Number:** 4
- **Severity:** `low`
- **Location:** [pr-metadata.mjs:886](<worktree>/scripts/ci/pr-metadata.mjs#L886), [spec.md:611](<worktree>/docs/spec.md#L611), [spec.md:618](<worktree>/docs/spec.md#L618)
- **Concrete input and actual output:**
  - `evaluate` on a Dependabot major PR (`author: 'dependabot[bot]'`, valid `dependencies` label, valid `version-update:semver-major` commit trailer) closing Chore `#5` under accepted Epic `#50` (`expectedBase: 'epic/50'`) with `pr.baseRef: 'dev'`:
  - Actual output: `{ conclusion: 'pass', errors: [], details: 'Closes issue #5 (Chore).' }`.
- **Expected output and source:**
  - [spec.md:611](<worktree>/docs/spec.md#L611) requires a child to target its nearest Epic's `epic/E` (else `main`), and [spec.md:618](<worktree>/docs/spec.md#L618) waives only *"the branch, `## Evidence` and `## State` rules"* for `dependabot[bot]`, not the PR base rule.
  - Even with PR #474's intended allowance for Dependabot default-branch PRs (`baseRef: 'main'`) closing an Epic child Chore ([pr-metadata.test.mjs:179-187](<worktree>/scripts/ci/pr-metadata.test.mjs#L179-L187)), bases outside `'main'` and `expectedBase` (such as `'dev'` or another Epic's `'epic/999'`) must fail with retarget guidance, and [spec.md:618](<worktree>/docs/spec.md#L618) must document the `'main'` waiver.
- **Ran or read:** Ran ([probe.mjs](<worktree>/.artifacts/s3-stage-review/V4/probe.mjs)).
- **Smallest repair:** Run `taskBaseErrors` for Dependabot child Chores too, allowing `pr.baseRef === 'main' || pr.baseRef === expectedBase` when `isDependabot` is true, and add *"and a child Chore may target `main`"* to [spec.md:618](<worktree>/docs/spec.md#L618).
- **Blocks closing the stage:** No.
- **Where it belongs:** Later task `#384` (`S4A-3`, Gate metadata migration, which already touches `scripts/ci/pr-metadata*` and `docs/spec.md`).

---

### Finding 5: `release.mjs` and `checkpoint.mjs` lack the same-repository `head.repo.full_name` filter added to `loadPullFacts` in PR #474 AC9
- **Number:** 5
- **Severity:** `low`
- **Location:** [release.mjs:41-54](<worktree>/scripts/agent/release.mjs#L41-L54), [checkpoint.mjs:85-90](<worktree>/scripts/agent/checkpoint.mjs#L85-L90)
- **Concrete input and actual output:**
  - When `/pulls?head=${owner}:...` returns an open fork PR alongside the repository's own PR (possible on GitHub when a same-owner fork such as a rehearsal copy opens a PR, or when the local `issue/N` ref was deleted on merge so `?head=` falls back):
    1. `release(ctx, { number: 60, mode: 'merged', session: 's1' })` with merged same-repo PR `#100` (`wimdotgg/groundwork:issue/60`) and open fork PR `#101` (`evil-fork/groundwork:issue/60`): throws `ReleaseRefusal: PR #101 is not merged` (exit 1), while `loadIssueFacts` on the identical fixture picks `#100`.
    2. `release(ctx, { number: 50, mode: 'merged', session: 's1' })` with merged landing `#200` (`wimdotgg/groundwork:epic/50`) and open fork `#201` (`evil-fork/groundwork:epic/50`): throws `ReleaseRefusal: PR #201 is open; merge epic/50 to main, then rerun release --merged` (exit 1) before reaching `validateHeadRepository`.
    3. `runCheckpoint` on `issue/60` when `pulls.data[0]` is fork PR `#101` carrying `Agent: evil/bot · session evil-session`: throws `CheckpointError: PR footer names session evil-session` (exit 3).
- **Expected output and source:** Ignore PRs whose `head.repo.full_name` does not match `${owner}/${repo}` case-insensitively, matching [issue-model.mjs:532-533](<worktree>/scripts/lib/issue-model.mjs#L532-L533) ([spec.md:1199](<worktree>/docs/spec.md#L1199)), [claim.mjs:78](<worktree>/scripts/agent/claim.mjs#L78), and [inbox.mjs:146](<worktree>/scripts/human/inbox.mjs#L146).
- **Ran or read:** Ran ([probe.mjs](<worktree>/.artifacts/s3-stage-review/V4/probe.mjs), [probe-475-and-extra.mjs](<worktree>/.artifacts/s3-stage-review/V4/probe-475-and-extra.mjs)).
- **Smallest repair:** Add `&& sameLogin(pull.head?.repo?.full_name, `${repoRef.owner}/${repoRef.repo}`)` in `findPull` and `findEpicPull` ([release.mjs:45,52](<worktree>/scripts/agent/release.mjs#L45)), and filter `pulls.data.find((pull) => pull.head?.ref === branch && sameLogin(pull.head?.repo?.full_name, `${repo.owner}/${repo.repo}`))` in `findPullRequest` ([checkpoint.mjs:89](<worktree>/scripts/agent/checkpoint.mjs#L89)).
- **Blocks closing the stage:** No (no fork PR exists on `groundwork` before `#426`).
- **Where it belongs:** Fold into the pre-`#379` repair child if opened for Finding 1, or into Stage 6A (`S6A-7`, which already touches `scripts/agent/release*`, expanding `Touches` to `checkpoint*`).

---

### Finding 6: `resolve-thread.mjs` compares `headRepository.nameWithOwner` case-sensitively and gives no next step on casing mismatch
- **Number:** 6
- **Severity:** `nit`
- **Location:** [resolve-thread.mjs:65-67](<worktree>/scripts/agent/resolve-thread.mjs#L65-L67)
- **Concrete input and actual output:**
  - Calling `listThreads` or `resolveThread` with `target = { owner: 'WimDotGG', repo: 'Groundwork', ... }` (from mixed-case `GITHUB_REPOSITORY`) against GraphQL `headRepository.nameWithOwner = 'wimdotgg/groundwork'`:
  - Actual output: `{ exitCode: 1, result: { ok: false, reason: 'PR #54 head is not in WimDotGG/Groundwork' } }`.
- **Expected output and source:** Case-insensitive owner/repository comparison matching [next.mjs:211](<worktree>/scripts/agent/next.mjs#L211), [issue-model.mjs:533](<worktree>/scripts/lib/issue-model.mjs#L533) (`#467` AC9), and [pr-metadata.mjs:601](<worktree>/scripts/ci/pr-metadata.mjs#L601) (`sameLogin`).
- **Ran or read:** Read (and verified `sameLogin` contract in [trust.mjs](<worktree>/scripts/lib/trust.mjs)).
- **Smallest repair:** Replace `pull.headRepository?.nameWithOwner !== `${owner}/${repo}`` with `!sameLogin(pull.headRepository?.nameWithOwner, `${owner}/${repo}`)`.
- **Blocks closing the stage:** No.
- **Where it belongs:** Accepted limit or fold into the next touch of [resolve-thread.mjs](<worktree>/scripts/agent/resolve-thread.mjs).

---

## Clean Areas and `#475` (`#464`) Simulation Report

1. **PR #475 (`#464`) project simulations (all ran in [probe.mjs](<worktree>/.artifacts/s3-stage-review/V4/probe.mjs) and [probe-475-and-extra.mjs](<worktree>/.artifacts/s3-stage-review/V4/probe-475-and-extra.mjs)):**
   - **Absent `actions.eventPolicies`, empty `actions.eventPolicies: []`, partial `actions` (`permissions` only), and absent `actions` section:** `loadDesiredState`, `runCheck`, `applySections(['settings'])`, `evaluateSettingsPlan`, and `setup.mjs` `main()` all pass cleanly with zero `/actions/policies` requests and zero `eventPolicies.*` rows.
   - **Partial `actions.eventPolicies` entries** (missing `'pull_request_target'`, missing `conditions.workflow_path.exclude`, `{ name: 'protected-labels-events' }` alone, `enforcement: 'evaluate'`, `[null]`, and a non-array object): `loadDesiredState` rejects every variant with `SettingsError: settings.json: actions.eventPolicies allows only the exact protected-labels-events policy`. (If a bypassed partial policy ever reached `setup.mjs` `printEventPolicy` directly without `loadDesiredState`, `setupMain` exits 1 with `refused: Cannot read properties of undefined (reading 'workflow_path')`; harmless because `setup.mjs` checks `HEAD` equals reviewed `origin/main` first.)
   - **Did assertions about this repository's own policy become weaker?** **No; they became slightly stronger.** [check.test.mjs:123-127](<worktree>/scripts/groundwork/check.test.mjs#L123-L127) runs in `groundwork`'s `scripts` CI job and asserts `assert.deepEqual(settings.actions?.eventPolicies, [EVENT_POLICY])` against `.github/groundwork/settings.json` with an explicit restore message (catching absent keys, `[]`, extra keys, and event-order drift). Meanwhile [settings.test.mjs:566](<worktree>/scripts/lib/settings.test.mjs#L566) now mocks live route `/actions/policies/7` from `PROTECTED_LABELS_EVENT_POLICY` rather than echoing `settings.actions.eventPolicies[0]` back to itself.
   - **Carry-over noted in `pr-475.md`:** [settings.test.mjs:559-641](<worktree>/scripts/lib/settings.test.mjs#L559-L641) ships to projects via `kit-update` and still reads `REAL_ROOT` for non-`eventPolicies` fields (for example `settings.actions.permissions`, `settings.actions.workflow`, `desired.labels[0].name === 'accepted'`). That passes in standard `v0.11.1` projects today and belongs in `#421` (`S6B-1`, `scripts/lib/settings*`) before additive adoption of `winzelle-projects` in Stage 6C.

2. **Other PR #471 and PR #474 rules verified clean by execution:**
   - `#373` AC3/AC4: non-first `skip`/`todo` keys (`false` value, multiline, quoted, computed `["todo"]`, split-line `:`, and synthesized omitted-patch added test files) fail on `testGlobs` with the next-step message, pass outside `testGlobs`, ignore ternaries/comments/strings, and convert to warnings under valid `integrity-exception`.
   - `#467` AC1 (`next.mjs` hotspot exemption for same-repo `epic/E -> main` landings on `base === 'epic/E'`, including takeovers, while fork landings and other PRs still hold), AC2 (`resolve-thread.mjs` on `plan/E` and `sync/E` into `epic/E`, including PR #476 hidden-footer refusals), AC4 (parentless `p0` hotfix base `main`), AC5 (combined rank + `!` title advice), AC7 (unclosed comment diagnostics on all 5 issue types including web-form `###` headings and PR `## Evidence` / `## State`), AC8 (`inbox.mjs` spec row), and AC9 (`loadPullFacts` fork and null-repo filtering) all match their specs.

---

## Not Covered
- Full test suite run and regex/masking timing measurements (excluded by `common.md` so the dedicated timing/suite worker is unaffected).
- Live GitHub rendering and API runs (forbidden by read-only offline review limits).
- Stage 3 PRs outside V4's assigned scope (`#468`, `#469`, `#470`, `#473`, `#476`), except where `#472` (`markdown.mjs`) and `#476` (`parseFooter` / `footerRefusal`) directly interacted with `#474`.
