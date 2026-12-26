# #571 fix(gate): tie children and landings to the approved Epic

Copied from the live issue on 2026-12-26 about 10:00Z. The live issue wins.

## Outcome

Gate ties a child and a landing to the Epic that the owner approved: a pull request that only carries the right branch name does not count as the landing, and a task of the approved plan cannot disappear from the landing.

## Touches

- `scripts/gate/read-epic.mjs`
- `scripts/gate/read-epic.test.mjs`
- `scripts/gate/limits.mjs`
- `scripts/gate/limits.test.mjs`
- `scripts/gate/requirements.mjs`
- `scripts/gate/requirements.test.mjs`
- `scripts/lib/epic-plan.mjs`
- `scripts/lib/epic-plan.test.mjs`
- `scripts/gate/landing.mjs`
- `scripts/gate/landing.test.mjs`
- `scripts/gate/judge.mjs`
- `scripts/gate/judge.test.mjs`
- `docs/spec.md`

## Acceptance criteria

- [ ] AC1 A child into `epic/3` is refused with `open-epic-prs` when the only open PR from `epic/3` targets a branch other than `main`, or the only one from `plan/3` a branch other than `epic/3`. A PR without a readable base makes the fact unread.
- [ ] AC2 A landing is refused when the approved plan names a task that is not below the Epic, also when its PR merged before it was moved. WHAT names the task; NEXT says to put it back under the Epic, or to take it out of the plan through a new `plan/E` PR.
- [ ] AC3 A task below the Epic that the plan does not name is refused in the same way, with the same two ways out.
- [ ] AC4 A plan whose task list could not be read refuses the landing. A listed Epic is judged as before.
- [ ] AC5 With Epic #3 closed and `epic/3` still there, a child, a `plan/3`, a `sync/3` and a landing PR are each refused, and NEXT names the owner step that reopens the Epic.
- [ ] AC6 A landing with 450 changed lines of an Epic with an approved plan and without `accepted` passes `size`, and a clean `sync/3` is counted by its non-`main` changes. Without the approved plan both are refused. The landing needs no size exception: the owner approves the landing itself.
- [ ] AC7 An `issue/N` PR to `main` that changes `docs/plans/3.md` is refused with `base-plan`, also with the owner's approval.
- [ ] AC8 A plan counts as approved when the plan file at every commit the owner can have had in view is the same as the one on `epic/E`. An approval that GitHub shows on a later commit with another plan text does not count.
- [ ] AC9 `docs/spec.md` 7.1 and 7.2 state these rules.
