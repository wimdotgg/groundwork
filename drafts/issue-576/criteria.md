# #576 feat(adopt): commit a previewed install in the clone (S6A-5f)

Copied from the live issue on 2026-12-26 about 10:00Z. The live issue wins.

## Outcome

A previewed install stands as one exact commit on `issue/N` in the local clone of the project, or the clone is as it was before. Nothing has left the computer yet.

## Touches

- `scripts/groundwork/install-write.mjs`
- `scripts/groundwork/install-write.test.mjs`
- `scripts/groundwork/install-preview.mjs`

## Acceptance criteria

- [ ] AC1 It creates one commit on `issue/N` with the pinned head as its only parent, by the agent App. Its tree is exactly the planned one: modes, line endings and every file outside the plan are byte-identical, whatever filters, attributes, hooks or templates the clone names, and none of these run.
- [ ] AC2 The files, the index and the branch that a person has checked out in the clone do not change.
- [ ] AC3 A failure while writing, or a commit that differs from the plan, puts the clone back with the rollback of `kit-update`, which exists once.
- [ ] AC4 A rerun accepts a local `issue/N` that holds exactly this commit, or stands at the pinned head. Anything else on it refuses and names the branch and the next step. It never forces or deletes a branch.
- [ ] AC5 A file of the project is replaced only where the decision is `merge`.
