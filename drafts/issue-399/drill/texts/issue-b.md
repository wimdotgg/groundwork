## Outcome
A PR in conflict with `main` gets no signal, and the sweep posts the refusal for the missing result.

## Serves

## Scope
In: the same new practice file as the other PR of this drill, with other text, so that the two conflict. Out: everything else. This PR never merges.

## Touches
- `docs/drill-399/note.md`

## Acceptance criteria
- [ ] AC1 The sweep started on `probe/399` posts `Gate` as refused on the head in conflict, and names the conflict.
- [ ] AC2 The merge of that head is refused.

## Verification plan
Read the sweep run, its job `post`, the check `Gate` and its App.

## Risk
low: a practice PR that is closed without a merge. Rollback: none needed.

## Context
Asked for by https://github.com/wimdotgg/groundwork/issues/399, AC6. The missing link between the two tasks is on purpose: the conflict is the case under test.
