## Log entry

#409 (S6A-1), PR #<PR>, squash `<SHA>`. Spec 14.5 is the contract of Look, install, baseline, pick-up and On; `docs/adopt.md` is its guide, with the older conversion unchanged at the end until Stage 6D. A trusted author's PR that GitHub created no later than `adoptedAt` keeps its branch name; every other rule holds. Look knows the jobs of Gate's own workflows, the lanes of `gate-sweep.yml` included, by their lines and not by the file name, and asks the owner to check `scripts/gate/` once. It knows `release-sweep.yml` only as an exact copy of the kit's file. A real deploy is still a blocker, also inside a changed copy of our files. On is not built: #416, #604, #605, #609, #615.
- Entry check: #342 <state, date, evidence>; Stage 6A re-read against `epic/334` <SHA>; `plan-lint 334` exit <code>, <n> tasks, <n> failures; bridge B21: worktree on `epic/334`, no stage branch.
- Owner steps: none here; #419 has the next sitting.
- Dated line for `## Decisions` after the merge: "<date>: The contract of Look, install, baseline, pick-up and On stands in spec 14.5; the old conversion stays documented until Stage 6D (#409)."
