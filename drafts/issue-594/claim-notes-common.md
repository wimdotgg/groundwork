> 2026-12-27: #399 got one corrected line. Its patches are in `issue-399/claim/` now; the `399-rebuilt.diff` named below is `issue-609/patches/1-399.diff`. The patches here are unchanged. The trees below are the older ones, on which the suites ran; the new ones are in `trees.md`.

# For each of the five claims

**No claim is granted.** Wait for `CLAIM N`. Order: #594, #404, #598, #601, #590, then #405. One at a time, because they change the same files.

1. **Still true?** Blockers closed as completed. `git fetch origin`, read the issue live, `git log --oneline db512a5..origin/epic/334 -- <Touches>`. Nothing but the merged tasks before this one and #399: go to 3.
2. Otherwise read what changed. Look first at `judge.mjs`, `post.mjs`, `gate-result.mjs`, `read-pr.mjs`, `requirements.mjs`, `gate-sweep.yml`.
3. Claim, then in the worktree on `issue/N`:
   ```sh
   git apply --index N-tests.diff       # on a moved base: git apply --index -3
   node --test <tests of the Touches>   # red: keep the output for the PR
   node scripts/agent/token.mjs exec -- git commit -m "test(gate): ..."
   git apply --index N-change.diff
   git write-tree                       # equal to the tree in the table: this exact code passed the suite and the review
   node scripts/agent/token.mjs exec -- git commit -m "feat(gate): ..."
   ```
   Never `git am`. Check author and committer of both commits before the push.
4. Tree equal: the suite result in the note holds for this code, but the order of the epic asks for a suite on the final code, so run it: two groups that together cover every `scripts/**/*.test.mjs`, `edit-guard.test.mjs` alone (#599). Tree different: also a Kimi review of what differs.
5. `git diff --shortstat origin/epic/334` under 400 lines and 20 files.
6. PR text: evidence per AC, the failing run, `Spec text for #408` (from `issue-408/spec-text-sweep.md` on `drafts/334`, with the corrections in `issue-408/spec-differences.md`), and `log-entry.md`. No closing words beside other issue numbers.
7. Checkpoint, ready, checks green, chained merge command (`AGENTS.md`, "Commands").

The tree of a step holds only when `epic/334` is db512a5, then exactly `399-rebuilt.diff`, then these patches. As soon as anything else merges, compare the diff and not the tree.
