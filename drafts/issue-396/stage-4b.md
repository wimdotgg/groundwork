# Stage 4B gate record

Task [#391](https://github.com/wimdotgg/groundwork/issues/391), written FILL date and time in UTC against `epic/334` FILL commit; `main` is FILL commit. Stage 4B switches this repository and its kit from the old three checks to Gate. This record opens the stage and changes nothing: no setting, ruleset, App, key or environment was written.

## Entry evidence

| Condition | Evidence |
|---|---|
| [#390](https://github.com/wimdotgg/groundwork/issues/390) closed as completed | FILL time, [PR FILL](FILL) |
| [#340](https://github.com/wimdotgg/groundwork/issues/340) closed as completed | FILL time |
| Seven invariant answers for stage 4A | [FILL link to the closing entry in `log.md`](../log.md) |
| Stage 4A tasks re-read against `main` and `epic/334` | Table below |
| Repairs of the stage 4A review | [#569](https://github.com/wimdotgg/groundwork/issues/569) merged; [#570](https://github.com/wimdotgg/groundwork/issues/570) FILL, [#571](https://github.com/wimdotgg/groundwork/issues/571) FILL. [#572](https://github.com/wimdotgg/groundwork/issues/572) has to merge before [#393](https://github.com/wimdotgg/groundwork/issues/393), [#575](https://github.com/wimdotgg/groundwork/issues/575) before [#389](https://github.com/wimdotgg/groundwork/issues/389) |
| `plan-lint 334` | exit FILL, FILL failures, FILL tasks, FILL time |
| Next task offered | FILL (`next --json`) |

**Stage 4A tasks**, first read on 2026-12-26 at 11:50Z, open ones again at FILL. "Touches" counts the paths named in the issue and says whether `epic/334` holds them. `main` holds none of these changes: every path is missing there or older. #386 is closed as not planned. #484, #485 and #496 sit under stage 4B, #569 to #572 under stage 1A.

| Task | State | Open blockers | Criteria | Merged PR | Touches |
|---|---|---|---|---|---|
| [#380](https://github.com/wimdotgg/groundwork/issues/380) | Completed | none | 6 | [#479](https://github.com/wimdotgg/groundwork/pull/479) `1f3b1e30` | 1, all present |
| [#381](https://github.com/wimdotgg/groundwork/issues/381) | Completed | none | 7 | [#579](https://github.com/wimdotgg/groundwork/pull/579) `30daca60` | 1, all present |
| [#382](https://github.com/wimdotgg/groundwork/issues/382) | Completed | none | 8 | [#512](https://github.com/wimdotgg/groundwork/pull/512) `edfb7dbf` | 14, all present |
| [#383](https://github.com/wimdotgg/groundwork/issues/383) | Completed | none | 5 | [#515](https://github.com/wimdotgg/groundwork/pull/515) `17387272` | 4, all present |
| [#384](https://github.com/wimdotgg/groundwork/issues/384) | Completed | none | 7 | [#525](https://github.com/wimdotgg/groundwork/pull/525) `f3c40421` | 3, all present |
| [#385](https://github.com/wimdotgg/groundwork/issues/385) | Completed | none | 7 | [#519](https://github.com/wimdotgg/groundwork/pull/519) `06d84f21` | 5, all present |
| [#387](https://github.com/wimdotgg/groundwork/issues/387) | Completed | none | 5 | [#535](https://github.com/wimdotgg/groundwork/pull/535) `82633149` | 2, all present |
| [#480](https://github.com/wimdotgg/groundwork/issues/480) | Completed | none | 9 | [#482](https://github.com/wimdotgg/groundwork/pull/482) `badcc582` | 14, all present |
| [#481](https://github.com/wimdotgg/groundwork/issues/481) | Completed | none | 3 | [#530](https://github.com/wimdotgg/groundwork/pull/530) `930cb4f5` | 2, all present |
| [#388](https://github.com/wimdotgg/groundwork/issues/388) | FILL | FILL | 5 | FILL | 4, FILL |
| [#390](https://github.com/wimdotgg/groundwork/issues/390) | FILL | FILL | 7 | FILL | 2, FILL |
| [#569](https://github.com/wimdotgg/groundwork/issues/569) | Completed | none | 6 | [#582](https://github.com/wimdotgg/groundwork/pull/582) `ff438840` | 14, all present |
| [#484](https://github.com/wimdotgg/groundwork/issues/484) | Completed | none | 5 | [#527](https://github.com/wimdotgg/groundwork/pull/527) `f8ae09c3` | 4, all present |
| [#485](https://github.com/wimdotgg/groundwork/issues/485) | Completed | none | 3 | [#523](https://github.com/wimdotgg/groundwork/pull/523) `9425ee5c` | 3, all present |
| [#496](https://github.com/wimdotgg/groundwork/issues/496) | Completed | none | 11 | [#544](https://github.com/wimdotgg/groundwork/pull/544) `5c35d5a2` | 4, all present |

Criteria compared with the merged code: FILL differences, or none beyond #570, #571, #572 and #575.

**Stage 4B tasks**, re-read on FILL date. Every bridge is still a criterion of the task named with it.

| Task | State | Waits for | Bridges kept as criteria |
|---|---|---|---|
| [#392](https://github.com/wimdotgg/groundwork/issues/392) keeper setup, shadow sweep | FILL | this gate | AC6: the old checks and rulesets stay as they are |
| [#393](https://github.com/wimdotgg/groundwork/issues/393) missing results | FILL | #392, #572 | AC6: shadow still changes nothing |
| [#559](https://github.com/wimdotgg/groundwork/issues/559) inbox shows Gate | FILL | #393 | none |
| [#394](https://github.com/wimdotgg/groundwork/issues/394) reviewer queue, [#398](https://github.com/wimdotgg/groundwork/issues/398) plan-based readiness | Closed as completed on 2026-12-26 | none | none |
| [#395](https://github.com/wimdotgg/groundwork/issues/395) rulesets require Gate | FILL | #393, #559 | AC5 and AC6 (B20, B10): `GATE_MODE` unset here, old jobs intact |
| [#396](https://github.com/wimdotgg/groundwork/issues/396) drill of the switch | FILL | #395, #570, #571, #572 | AC2 (B10), AC4 (B14), AC6 (B15, B16), AC7 (B11) |
| [#399](https://github.com/wimdotgg/groundwork/issues/399), [#564](https://github.com/wimdotgg/groundwork/issues/564), [#578](https://github.com/wimdotgg/groundwork/issues/578) Gate in the kit | FILL | #395, #396, #415 | rules require Gate only where it has passed a PR |
| [#400](https://github.com/wimdotgg/groundwork/issues/400) closes the stage | FILL | the tasks above | links this record |
| Later stages: [#389](https://github.com/wimdotgg/groundwork/issues/389) switches Gate on here | FILL | #426, #570, #571, #572, #575 | AC4 (K2, B10), AC7: way back without Gate |
| Later stages: [#397](https://github.com/wimdotgg/groundwork/issues/397) deletes the old jobs | FILL | #433, #564 | the old jobs stay until then (B10) |

## Stand-in evidence and present grants

The judge of the drill repository is a stand-in: a workflow on its default branch that posts `Gate` with `GITHUB_TOKEN` and `checks: write`. No test App was made. [The event-path record](../probes/stage-4-apps.md) shows it on a PR to `main`, a PR into `epic/*`, a review and a merge group, each posted by GitHub Actions (App ID 15368).

`wimdotgg-release` (App ID 5796650) becomes the keeper. Its grants today, from [spec 2.3](../../spec.md#23-wimdotgg-release-app):

| Permission | Today | After [#401](https://github.com/wimdotgg/groundwork/issues/401) |
|---|---|---|
| Contents | Read and write | Read and write |
| Issues | Read and write | Read and write |
| Pull requests | Read and write | Read and write |
| Checks | None | Read and write |
| Actions | None | Read |
| Metadata | Read | Read |
| Administration, Secrets, Variables, Environments | None | None |

#401 widens the App and reads the installation back. It also shows whether GitHub accepts the App as the source of a required check.

## Keys and environments

The drill repository has no keeper key and no keeper environment at this gate; the repository lists no environment at all (read FILL time). The key in a `main`-only environment of the drill belongs to #401. The environment `main` of this repository belongs to #426 and does not exist yet.

## Order of the switch

1. #392 merges; the drill repository is refreshed and runs one clean shadow sweep, which is read back.
2. #393 repairs missing results. #394 is done.
3. #395 records the clean shadow run of the drill, then changes the two ruleset files by PR. Nothing is applied.
4. #396 applies them in the drill repository and reads them back: shadow, active, a real pass while the old checks decide, then the rules.
5. #426 lands `epic/334` on `main`. The live rules stay as they are.
6. #389 switches Gate on here, in the order drilled in #396. This is the first live apply.
7. #397 deletes the old jobs `Check`, `PR metadata` and `pr-size`.

Until step 6 the old three checks decide here.

## Owner steps ahead

| When | Step |
|---|---|
| after #392 | One drill PR: the label `size-exception` and an approval |
| #396 | The rehearsal in the drill repository: approvals, two ruleset exports and five imports |
| #401 with #420 | Widen the release App; the drill's key and environment |
| #426 | Environment `main` with the keeper key; approve the landing |
| #389 | `GATE_MODE`, one `apply-settings` approval, PR #333, the sweep lanes |

This task itself needs no owner step.

## Way back

Nothing to undo: only this file is new. If an entry condition fails later, stage 4B stops at the task that needs it and the old checks go on deciding.
