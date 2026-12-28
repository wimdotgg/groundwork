> History since 2026-12-28: every point below is done in the row of `../trees.md`; `409-look-files-fix.diff` is folded into #409 and is not on this branch.

# What the rebuilt #404 to #590 change for later tasks (D-161, D-167)

Tried on 2026-12-28 on top of #590: every patch of `order.txt` from #405 on, with `git apply --index`. Only #405 does not apply. The others apply, but two of them need a change of content.

## #405 (p405-1): conflicts, `405-tests` and `405-change`
Its rule for workflow files (D-135) goes too; the helpers it used are gone.
- `scripts/gate/lanes.test.mjs`, the table `reads` in `gitHub()`: keep the one line of #590 (without `files`), and add its three routes (`issues?creator=`, `issues/N`, `pulls/N/commits` with `activity`) before the last `[/./, () => []]`.
- The same file, the table `writes`: keep `}], [/^pulls\/(\d+)\/update-branch/` and the joined last line, and add its route for `issues` and `pulls/N`.
- The same file, its own row `[{}, [], /#401/, {}, { 'GET pulls/3/files': files(WORKFLOW) }]`: `files` and `WORKFLOW` no longer exist. The case is now a PR that is taken like any other.
- `scripts/gate/lanes.mjs`, `prepare`: `const plan = await PLANS[lane]?.(context, live);` then `if (plan?.reason) return { reason: plan.reason };`. `workflowProblem` is gone.

## #406 (p406-1): applies, own change
The start by event for `release-sweep.yml`: `on: workflow_run: workflows: [gate, release-please], types: [completed]`, with the `zizmor: ignore[dangerous-triggers]` comment. Reasons: the answer to D-161.
With that trigger Look (#409) reaches `release-sweep.yml` from a push as well: run `scripts/look-files.test.mjs` on the row after it.

## #409 (p409-1): applies, but one test of `scripts/look-files.test.mjs` is red
Look follows push, `ci`, `gate`, `gate-sweep`. It does not know the three lines of the group on `act`, so it would tell every project that adopts groundwork that `gate-sweep.yml` is a deploy workflow. `409-look-files-fix.diff` beside this file (applies on the row after #409) changes one line of `look-files.mjs` (`GATE_LINE`), one expected list and one comment. All three lines are new in #409 anyway, so its size stays 400. Tried: 19 of 19 in that file.

## #425 (p425-1): applies, own change
Without it the job `drift` runs after every `gate`. In `.github/workflows/gate-sweep.yml`, job `drift`:
```yaml
    if: needs.plan.outputs.mode != '' && github.event_name != 'workflow_run'
```
Its test '#425 AC1: the drift job mints a keeper token ...' in `scripts/groundwork/check.test.mjs` quotes the old line: `''\n` becomes `'' && github\.event_name != 'workflow_run'\n`. Both lines are its own, so its size stays 400.

## #416, #604, #605, #609, #615
Apply. #609 and #615 start sweeps by hand in the drill of On; that keeps working, and a light sweep can now run beside theirs. Whoever repairs #604 and #615 (p416-1) should check that no step expects that only its own sweep merges.
