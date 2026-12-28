# Lines for the PR text of #405

- Until #613 is merged, the issue of a closed or replaced update stays open; the inbox lists it, and a person may close it.
- Touches: the 15 files that #405 names since its correction of 2026-12-26. The diff touches exactly those.

Known limits:
- A session can still enqueue a reviewed minor update that has no issue, because Gate exempts it; the lane itself merges linked ones only.
- One issue per run: a PR whose issue step keeps failing holds back the issues of younger ones. The run is red each time.
- A body edit by Dependabot between the last read and the link is overwritten; Gate then takes a mismatch as major.
- A repository without issue types may get an untyped issue, which the lane then refuses. Not proven live.
- After the keeper updated a branch, Dependabot does not rebuild it by itself; the owner comments `@dependabot recreate`.
- A PR that changes workflow files is updated and merged like any other (#401, steps 8.8 to 8.10). Not shown with a real Dependabot PR: #408 drills it.
- When a person or an agent edits the link away after the keeper updated the branch, the lane does not link again; somebody adds `Closes #N` by hand.
- The keeper's comment on a conflict names `@dependabot recreate` in backticks. Whether Dependabot takes that mention by an App as a command is not proven; the drill in #408 shows it.
- A conflict that shows up only when GitHub refuses the update still ends in the general stop text, with `say: continue #N`.
