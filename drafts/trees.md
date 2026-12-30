# The drafts that are left, tried on the synced tree

State 2026-12-30T11:17Z. `main` is 2021b727 (the release), `epic/334` is 887fd457 with #427. Since the trials below on bba6a6db and c2eb066b `main` got only `version.txt`, `.release-please-manifest.json` and `CHANGELOG.md`; `epic/334` got #427 (PR #661: `docs/spec.md`, `docs/setup.md`, `docs/adopt.md`, `README.md`, the log and the reviewer skill), so the numbers for the guides count from before it. Paths are from `drafts/`. Tried by applying only, no tests.

| Draft | On c2eb066b |
|---|---|
| #397, `stage-6d/tools/` | `397-guides.mjs`: 21 places no longer fit, so it writes nothing: 8 in `docs/spec.md`, 6 in `AGENTS.md`, 4 in `docs/workflow.md`, 1 each in `docs/overhaul/cutover-gate.md`, the planner and the worker skill. `397-a.mjs`: 1, in `scripts/lib/adoption.test.mjs`. `397-b.mjs` and `397-plan-lint.mjs tests` run. `p434-1` has rebuilt them on the tree with #427; the new scripts come with the next batch |
| #438, `stage-6d/438/438-guides.diff` | 34 hunks do not fit. It rests on the tree after #397, #434 and #436, so it is ported at its claim |

**On `main` bba6a6db:** `bug-installer-codeowners/tests.diff` and then `change.diff` apply, 27 changed lines in 5 files (D-201). Not reviewed. With the tests alone 3 fail there, as they should; with the change no test was run.

**The way back of the landing:** `git revert` of the landing 9fde843e alone conflicts in 25 files at da239175 and in 41 at bba6a6db. All nine squashes up to bba6a6db, newest first, give the tree fd16577c2b58, the old `main`: 238 files, 38,253 changed lines. Order and rules: `issue-426/426/runbook.md`. At 2021b727 there are ten squashes with that of the release: all ten give the same tree; without that of the release the tree differs from it only in `version.txt`, `.release-please-manifest.json` and `CHANGELOG.md`.

**Patch ids of the complete changes, as merged** (`git diff origin/main...HEAD | git patch-id --stable`): #638 `2111f1117f4c3c71731d2507c0d17e475ef0a955`; #639 `11285290d690d89d3c126bd6130fa787d744dde9`; #658 `1662ab7f0360f1740c2d3098fb23b29fa6aa0bfa`.

- The row of #638 and #639 with their trees is in commit 18c98c8f of this branch; the trees on `main` ec2cfdb8 are in 3af22a42, those on the landed tree 924562f8 in 01ba68d9, and those before the landing, on 61f544e7, in 3e688a8f.
- The texts of stage 6D rest on the end of an older row: `stage-6d/README.md`.
