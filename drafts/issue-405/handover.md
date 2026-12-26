> Saved 2026-12-26T18:05Z from the worktree of the thread. On this branch the files of `drafts/` lie here in `issue-405/` itself, beside `contract.md`, `question-2.md` and `pr-lines.md`. The Chore of `7-issue.md` is #613. Every other path (`work2`, `work4`, `logs/`) exists only in that worktree.
>
> **Changed 2026-12-26T23:09Z:** `5c-590-fixture.diff` is used: it is inside `issue-590/590-tests.diff`, so do not apply it again. #405 is being rebuilt on the five new sweep drafts; 6a, 6b, 7a and 7b here still rest on the older ones (commit e7a51ad of this branch). On the new ones 6a applies, and 6b conflicts in `review-queue.mjs`, in `inbox.mjs` and in one place of `gate-sweep.yml`.

# Handover p405-1: #405, the lane `dependency` (2026-12-26, 19:54 SAST). Finished draft, waits for its claim.

No claim, no GitHub write, no Dependabot PR touched (D-98). Paths are under `.artifacts/issue-405/`.

## State
- contract.md is binding. question-2.md: accepted (D-135).
- Apply with `git apply --index`, in this order: sweep drafts 1a to 5b (folder of s5-3), then `drafts/5c-590-fixture.diff` (belongs to #590), `6a-405-tests.diff`, `6b-405-change.diff`. SHA256SUMS beside them.
- #405: 393 lines (335 + 58), 15 files; 7 lines are free. pr-lines.md: Touches, known limits and the line about leftover issues for the PR text.
- Leftover issues (standalone Chore, starts from `main` after #426, merges before #389): `drafts/7-issue.md`, `7a`, `7b`, 149 lines in 4 files, base = #405 on top of the sweep.
- Tested code: `work2`, tags base405b (babdb36 + #395 + sweep + 5c), p405-3, p405L-3.
- Checked with `--3way` on epic 4c963b5 (#608 merged): everything up to 6b applies. Clone `work4`; no tests run there.

## Evidence
- Kimi: round 1 three findings, round 2 one, all fixed; round 3 PASS for both parts, no findings. No round is left without the overseer.
- Full suite p405-3: 3,257 of 3,258. The one failure is a Git timeout in `edit-guard.test.mjs` (#599, "ignored files are allowed but tracked wins"); the file alone 11 of 11. Logs `logs/suite-p405-3-{1,2}.log`, `logs/p405-3-alone.log`.
- p405L-3: `lanes.test.mjs` 32 of 32; the full suite ran on its first version only.
- actionlint 1.7.12 and zizmor 1.31.1: no finding (workflow file unchanged since).
- Failing runs before the change: `logs/red.log`, `r2-red-A.log`, `r2-red-B.log`, `r3-red.log`.

## At the claim
- Touches of the issue as in pr-lines.md, then plan-lint. Rebuild on the live epic; Kimi reads what changed; full suite in two halves.
- Unproven until #401: writes on PRs with workflow files. Unproven live: `type` on a repository without issue types.

## For others
- #590: its AC4 fixture lacks workflow run fields that #596 reads; red without 5c.
- #408: `groundwork-reviewer/SKILL.md` still says a Dependabot PR has no linked issue.
