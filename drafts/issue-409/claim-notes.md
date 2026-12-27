> 2026-12-27: #399 got one corrected line. Its patches are in `issue-399/claim/` now; the `399-rebuilt.diff` named below is `issue-609/patches/1-399.diff`. The patches here are unchanged. The trees below are the older ones, on which the suites ran; the new ones are in `trees.md`.

# #409 at the claim

**No claim is granted.** Wait for `CLAIM 409`. Common steps: `../issue-594/claim-notes-common.md`.

Order: #399, #594, #404, #598, #601, #590, #405, #406, #408, then #409. After it: #416, #604, #605, #609, #615.

## Patches
| Step | Tree |
|---|---|
| Base: `epic/334` db512a5, `399-rebuilt.diff`, the five sweep drafts, #405, #406 with part B | `5893f233412de6f5797576af207a8e700c9ade58` |
| `409-tests.diff` | `47241db961ba40a0eb408d2c883e87020533fbfe` |
| `409-change.diff` | `61e22e91a698ee6e1a61a900c6a89634bc1c7782` |

400 changed lines in 17 files: **no line is free.** If the live rebuild needs one, save it in `scripts/look-files.test.mjs` without losing a row: put "the code of another repository" on the line of "the code of another branch" (286 and 287), then "an action by tag" on the line of "another action" (279 and 280). That frees two. The trees hold only on exactly this base. #408 merges in between, so expect another tree and compare the diff.

**If A10 of #401 failed**, #406 has only part A and `release-sweep.yml` does not exist. The same two patches apply; nothing to change. Base tree `3219b3c653b198cafaa7615d711d8089bda2b2a4` (#405, #406 with its fallback), final tree `d89e30b22288dfa8a5472430fc0fe49c621ce8f3`.

**#425 may merge before or after this task.** Both orders apply cleanly and give the same tree, `3ef379ee1f7fd37e9d544cf471644538fc2afe9d` (without `release-sweep.yml`: `be4dfa81a37078f9208b988c2727752cbde3f814`; with the A18 switch of #425: `d340c140a86b3777b4cc4892c6cc7c19d2956e95`). Look already knows its job `drift`; #425 has nothing to add to the list.

## Commands
```sh
git log --oneline db512a5..origin/epic/334 -- <Touches>
git apply --index 409-tests.diff      # on a moved base: git apply --index -3
node --test scripts/look-files.test.mjs scripts/look-lists.test.mjs scripts/look-report.test.mjs scripts/look-tree.test.mjs scripts/lib/adoption.test.mjs scripts/ci/pr-metadata.test.mjs   # red: keep the output
node scripts/agent/token.mjs exec -- git commit -m "test: cover the pre-adoption branch rule and Gate's own workflows in Look"
git apply --index 409-change.diff
git diff --check origin/epic/334 && git diff --cached --shortstat origin/epic/334
node scripts/agent/token.mjs exec -- git commit -m "chore(spec): define Look, On and additive adoption contract"
sh suite.sh <checkout> <label>   # two groups, then edit-guard alone (#599)
```
Never `git am`. Check author and committer of both commits before the push.

## Touches: 14 to add
In the issue: `docs/adopt.md`, `docs/setup.md`, `docs/spec.md`. Add, then run `plan-lint` once:
`AGENTS.md`, `scripts/ci/pr-metadata.mjs`, `scripts/ci/pr-metadata.test.mjs`, `scripts/gate/metadata.mjs`, `scripts/lib/adoption.mjs`, `scripts/lib/adoption.test.mjs`, `scripts/look-files.mjs`, `scripts/look-files.test.mjs`, `scripts/look-lists.mjs`, `scripts/look-lists.test.mjs`, `scripts/look-report.mjs`, `scripts/look-report.test.mjs`, `scripts/look-tree.mjs`, `scripts/look-tree.test.mjs`.

## Read again
| Merged | What | Why |
|---|---|---|
| #408 | `gate-sweep.yml`, `gate-sweep-pr.yml`, `gate.yml` | A new line in a job that names an environment makes Look call it a deploy. The test "#409: Gate's own jobs are no deploy" turns red. Extend `GATE_RUN` or `GATE_LINE` with the exact line, never with a pattern that takes any value of `steps:` or `run:` |
| #408 | `docs/spec.md` 7.2, 8.5, 14.2 and `docs/setup.md` "Gate sweep: owner only" | `docs/setup.md` "Existing repositories" step 3 names steps 2 to 4 of that section |
| #399 | `docs/setup.md` "Gate in a project" | Both sections stay, that of #399 first |
| #396, #401 | `rulesets/main.json` | Spec 14.5 says that On has no queue and asks for an up-to-date branch |
| any | `docs/adopt.md` line 74 | It says "#605 with a second task" on purpose: #615 replaces that line and conflicts if #409 changes it |

## Look and the workflows
- `choose` and `act` of `gate-sweep.yml` are now Gate's own. `plan` and `sweep` stay judged: neither names an environment. The line "deployment by workflow gate-sweep.yml" stays under `unreadable`, because `sweep` hands a secret on.
- The defect is narrower than the note on the issue says: Look reaches `gate-sweep.yml` only from a workflow that a push can start, to the default branch or of a tag, and only when that one calls it, starts it by name, or holds a dispatch without a file name. Without such a path it blocked nothing. With one it blocked On.
- `gate-sweep-pr.yml` was known already and did not change.
- `release-sweep.yml` (#406) ships with the kit. Look takes it for ours only when its whole text equals the copy beside `look-files.mjs`; line ends do not count. A change of the file needs no change here. An older or edited copy in a project stays a blocker when a push reaches it: `kit-update` first, then Look again.
- `permission-issues: write` in `act` (#405) and the job `drift` (#425) are known. This corrects the note of 2026-12-26 on #409, which leaves the lines of #425 to #425.
- `issues: write` and the read rights of the keeper key count as Gate's in any job whose other lines are all Gate's.
- `admin-run.yml` behaves the same way and exists only in `groundwork`.

## Refusals
No new refusal. Every refusal that the #409 test in `pr-metadata.test.mjs` gets from Gate goes through `assertVoice`. The findings of Look are report lines of another shape and do not go through it.

## Still to do at the claim
AC1 (#342 closed as completed) and AC2 (facts of the target) are read again; `log-entry.md` has the blanks. PR text: `pr-draft.md`.

## Proven
- Full suite: 3,336 of 3,336 (1,374 and 1,951 side by side, `edit-guard.test.mjs` 11 alone). With #425 on it (tree 3ef379ee): 3,345 of 3,345. Without `release-sweep.yml`: 3,303 of 3,303 on tree 3c70f8e6, before the lines for #425; on the final tree d89e30b2 only `look-files.test.mjs`, 19 of 19.
- Red run before the change: `logs/red-look.log` (#405 and #406), `logs/red-drift.log` (#425); green: `logs/green-look.log` and `logs/green-look-stateA.log`.
- Read on 2026-12-26: `plan-lint 334` exit 0, 144 tasks, no failures; #342 and #343 open; no `epic/343` or `sync/343`; the target is public, personal, default branch `main`, last push 2026-12-19, last release v0.4.0.
