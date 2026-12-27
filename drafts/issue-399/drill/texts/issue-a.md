## Outcome
A PR to `main` is refused without a review from another session, and merges on Gate alone after one.

## Serves

## Scope
In: one new practice file. Out: everything else.

## Touches
- `docs/drill-399/note.md`

## Acceptance criteria
- [ ] AC1 Before the review `Gate` refuses the PR and the merge is refused.
- [ ] AC2 After the review `Gate` passes and `docs/drill-399/note.md` reaches `main` through the queue.

## Verification plan
Read the check `Gate`, its App, the reviews and the merge.

## Risk
low: a practice file in a disposable repository. Rollback: revert the squash commit.

## Context
Asked for by https://github.com/wimdotgg/groundwork/issues/399, AC6.
