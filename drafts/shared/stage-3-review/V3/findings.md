# V3 findings: stage 3 of #334 at dff2bcf

Verdict: fail, on findings 1 and 2. Both are small repairs. Neither touches a deny rule or a merge check.

## 1. Medium: a shipped test pins the project's own `.claude/settings.json` hooks
- Where: `scripts/agent/token.test.mjs:216-224` (#377).
- Input: a project copy (control-only paths left out) whose `.claude/settings.json` is the shipped one plus one extra `Stop` hook, `node scripts/notify.mjs`.
- Actual: `Stop and PreCompact keep the exact automatic checkpoint and write denials` fails; `deepEqual` lists the extra hook. A reworded checkpoint command fails too. The file's other 13 tests pass.
- Expected: green. `kit-update` treats `.claude/settings.json` as a file a project may change (`UNMODIFIED_ONLY_PATHS`, `scripts/kit-update.mjs:46`) and skips it. Same class as #464: a shipped test must not assume this repository's settings.
- Effect: `scripts/agent/` is a kit path, so the update brings the test. `ci.yml:56` runs it, so `Check` goes red. A project edit of the test is overwritten by the next update, and deleting the test trips `test-integrity`. The failure gives no next step.
- Evidence: ran it (`hook-new.txt`). The test did not exist at 6e9d371.
- Smallest repair: move this one test to `scripts/groundwork/deny-rules.test.mjs`, which is not shipped. It already loads the same file.
- Blocks closing the stage: yes, as #464 did for the release. Belongs: repair before #379.

## 2. Medium: takeover no longer heals a broken footer, and the written rule then says stop
- Where: `scripts/agent/claim.mjs:169-175` (`rewriteFooter`) with `scripts/lib/issue-model.mjs:215-237` (#377); `AGENTS.md:114`; `.claude/skills/groundwork-worker/SKILL.md:26`.
- Input: a takeover candidate whose body has one line of text below its footer, or an unclosed line-start comment above it.
- Actual, both bodies: `claim` exits 0 with `mode: takeover` and no warning, but `parseFooter` of the new body is null. `resume --session new1` exits 1 (run for the text-below-footer case), and a `claim` rerun by the winner exits 3, `held by another session`. A second session's takeover also exits 0 and adds a third `Agent:` line.
- Before stage 3, same input: the footer names the new session after each takeover (`probe-base.txt`).
- Expected: spec 6.4, the winner holds the PR and continues from `resume`.
- Why worse than the limit in PR #476: that limit says the new session repairs the body as told. `AGENTS.md:114` and the worker skill say `resume` exit 1 means stop. A session that follows them stops, the lease runs out after 4 hours, and the next takeover adds another footer. By reading: `findHeldDrafts` (`claim.mjs:94`) does not count the PR either, so the winner may claim a second task.
- Evidence: ran it (`probe.mjs`, `probe-base.mjs`, `resume.mjs`).
- Smallest repair: `rewriteFooter` drops every visible footer before it appends the new one; when `parseFooter` of the result is still null, `claim` prints `footerRefusal`. `AGENTS.md:114` and the skill add: exit 1 with a footer repair command means repair, then rerun.
- Blocks closing the stage: yes. Belongs: repair before #379.

## 3. Low: a hidden `Closes #N` is reported as missing
- Where: `scripts/ci/pr-metadata.mjs:546` (#374 with #372).
- Input: a Dependabot major whose release notes hold an unclosed line-start `<!--`, with `Closes #7` appended at the end as the message asks.
- Actual: `...edit the PR body to add Closes #N for a Chore issue` and `No closing reference: the body needs exactly one Closes #N`. The agent has already done that.
- Expected: name the comment line, as 8.3 does for hidden sections. The refusal itself is right.
- Evidence: ran it. I have not seen a real Dependabot body with this shape. An ordinary PR is mostly covered, because its hidden sections name the line.
- Smallest repair: when `unclosedComment(body)` is not null, add its line to that message.
- Blocks: no. Belongs: #384, which already takes the hidden Release notes warning (its AC9, per PR #474).

## 4. Low: the hotspot migration is missing from the kit-update steps
- Where: `docs/setup.md:223-225`; `scripts/lib/config.test.mjs:163`.
- Input: a project with `"paths": ["db/migrations/**"]`.
- Actual: after the update `config.test.mjs` fails, so the kit-update PR is red until `hotspots.json` is fixed in the same PR. The error is good: `write "db/migrations" or list exact paths`.
- Expected: the update steps say so beforehand.
- Evidence: ran it. The rejection is intended (#374).
- Smallest repair: one sentence in `docs/setup.md` beside the kit-update command. #379 AC3 names only `docs/spec.md` and `docs/adopt.md`, and `docs/setup.md` is not in its Touches.
- Blocks: no. Belongs: #379, with `docs/setup.md` added to its Touches.

## 5. Nit: the setup hint names a file projects do not have
- Where: `scripts/agent/token.mjs:208` (#377).
- Actual: `see docs/setup.md`. Bootstrap replaces `docs/` with a stub README (`bootstrap-tree.mjs`, `isReplacedByStub`). `scripts/gw.mjs:15` has the same older pointer.
- Mitigation: the hint names both variables. Read only.
- Smallest repair: say `docs/setup.md in the control repository`. Blocks: no. Belongs: #379 or later.

## 6. Nit: rules in the code that the spec does not state
- `checkpoint` refuses a State field with an unclosed comment or fence (`checkpoint.mjs:52-55`), also for a quoted opener such as `` `<!--` ``. Row at spec 956 is silent. Ran it: refused, nothing pushed, the message gives the step.
- A Dependabot PR with 250 or more commits is refused (`MAX_LISTED_COMMITS`), and an unknown trailer key counts as malformed. Spec 617 is silent on both. Read only.
- `footerRefusal` has no row in 13.1.
- Belongs: #379; included in `from-list.md`. Blocks: no.

## Clean
- Deny rules: `-if` and `-iF` sit in the same three positions as `-f`, `-F`, `-X` and `-iX` for all three words; 172 rules, no duplicates. The wrapped push, retarget, chained child merge and landing commands I replayed match no rule.
- `inbox`: the fork, deleted-fork, name-case, default-branch and landing cases follow the code and the spec row. All 36 tests pass in the project copy.
- `loadHotspots`: follows spec 6.2; brackets and prefixes load. `next` lets only a same-repository landing through, and only for its own base.
- #464: with `actions.eventPolicies` removed, `settings.test.mjs` passes 113 of 113. The guard is in `scripts/groundwork/`, which is not shipped.
- #376 docs: all three JSON calls in README, setup and adopt say Git Bash; README, setup and spec 14.1 agree on about an hour.
- Kit: stage 3 adds no new kit file, so an old `kit-update.mjs` misses nothing from this stage.
- Walkthroughs, by reading plus the probes above: a plain task PR, a Dependabot minor, a Dependabot major and an epic child each reach merge. The refusals I met carry a next step, except as in findings 1 and 3.

## Not covered
- The full suite and timings (other workers).
- `scripts/owner/setup.test.mjs`: read, not run.
- A real `kit-update` run. The project copy imitates its result.
- `plan-lint.yml` with a glob hotspot: read only.
- #384 and #370 are not among the saved issues, so what they hold comes from PR and log text.
- A line-by-line review of `test-integrity.mjs` and `parseTrailer`; I checked them against the spec only.
