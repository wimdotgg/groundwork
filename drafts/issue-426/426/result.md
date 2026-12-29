# #426: the landing, 2026-12-29

PR #642, squash 9fde843e at 16:30:32Z, tree 8e0e3800. Sync PR #646, `epic/334` = 924562f8. Release PR #645 (0.12.0) waits for #427. `GATE_MODE` = `shadow` since about 16:34Z.

## For the runbook
- **Step 5:** the drill's `main` descends from groundwork's. A branch with one commit on groundwork's old `main` therefore shows the whole landing there. Files that conflict need a second PR. CodeQL shows no alert in a file whose text GitHub leaves out: run it locally over the complete tree too.
- **Step 12:** a change of base and "ready" start no CodeQL; a push does. Push one empty commit before the review.
- **Step 14:** the agent name in the Reviewer line may hold one slash only. Check with `review-queue`: the PR must no longer be listed.
- **Step 17:** two labels set in one second start two runs of `pr-metadata.yml`. The cancelled one has the higher number and keeps the PR BLOCKED although all checks look green: `W gh run rerun RUN`.
- **PR text:** the line "Generated with" stands above the agent footer.
- **After the merge:** Dependabot rebases its open PR by itself.
- **First sweep in `shadow`:** a PR that changed in the last 30 minutes gets no verdict. Start it half an hour after the landing.

## For #440
GitHub sends files without text and with 0 changed lines above about 20,000 lines (46 and 44 of 222 here). Gate refuses such files unless a comparison of the content proves no change, so the exceptions have to be planned with the owner.
