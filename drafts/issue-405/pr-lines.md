# Lines for the PR text of #405

- Until the separate Chore (drafts/7-issue.md) is merged, the issue of a closed or replaced update stays open; the inbox lists it, and a person may close it.
- Touches at the claim: `scripts/gate/dependency-lane.mjs` (new), `lanes.mjs`, `lanes.test.mjs`, `judge.mjs`, `judge.test.mjs`, `scripts/ci/pr-metadata.mjs`, `scripts/agent/review-queue.mjs` and its test, `scripts/human/inbox.mjs` and its test, `scripts/groundwork/check.test.mjs`, `.github/workflows/gate-sweep.yml`, `docs/spec.md`, `AGENTS.md`, `.claude/skills/groundwork-worker/SKILL.md`; `main.mjs` and its test fall away.

Known limits:
- A session can still enqueue a reviewed minor update that has no issue, because Gate exempts it; the lane itself merges linked ones only.
- One issue per run: a PR whose issue step keeps failing holds back the issues of younger ones. The run is red each time.
- A body edit by Dependabot between the last read and the link is overwritten; Gate then takes a mismatch as major.
- A repository without issue types may get an untyped issue, which the lane then refuses. Not proven live.
- After the keeper updated a branch, Dependabot does not rebuild it by itself; the owner comments `@dependabot recreate`.
- Unproven until #401: whether the keeper may update or merge a PR with workflow files. Every GitHub Actions update waits for that.
- When a person or an agent edits the link away after the keeper updated the branch, the lane does not link again; somebody adds `Closes #N` by hand.
