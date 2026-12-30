# The drafts that are left, tried on the synced tree

State 2026-12-30T21:24Z. `main` is `72caea81`, the commit of the newest release, `v0.12.3`, out since 2026-12-30, 21:05:14Z. `epic/334` is `89598fbd`, synced at 18:07:50Z (PR #675), with #397 and #428, without #676, #678 and 0.12.3: that sync waits for #429 (D-223). The drafts were not tried again on it. Paths are from `drafts/`. Tried by applying only, no tests.

| Draft | What is known |
|---|---|
| #434, #436, #440, `stage-6d/tools/` | Their scripts ran on 2026-12-28 on the tree after #397 as it was then. #397 was rebuilt before its merge, so each claim runs its script again on `epic/334` as it is then; a place that no longer fits is named |
| #438, `stage-6d/438/438-guides.diff` | On c2eb066b 34 hunks did not fit. Since #397 the hunks in spec 7.1, 7.2, 8, 13.1 and 16 are written again, not applied (`stage-6d/438/claim-notes.md`). It rests on the tree after #434 and #436, so it is ported at its claim |

**The sync after #397** (PR #670, 13:57:58Z, 2bc68b80) had no conflict, and no file that #397 deleted came back.

**The way back of the landing:** `git revert` of the landing 9fde843e alone conflicts in 25 files at da239175 and in 41 at bba6a6db. All nine squashes up to bba6a6db, newest first, give the tree fd16577c2b58, the old `main`: 238 files, 38,253 changed lines. Order and rules: `issue-426/426/runbook.md`. The squash of a release stays: its version is published, its three version files stay, and the next version carries the change (D-207). Measured again at 6bbedf0a: all twelve squashes without the two of the releases revert without a conflict, and the tree is that from before the landing but for `version.txt`, `.release-please-manifest.json` and `CHANGELOG.md`. At 2021b727 there were ten squashes with that of the release: all ten gave the same tree; without that of the release the tree differed from it only in `version.txt`, `.release-please-manifest.json` and `CHANGELOG.md`.

**Patch ids of the complete changes, as merged** (`git diff origin/main...HEAD | git patch-id --stable`): #638 `2111f1117f4c3c71731d2507c0d17e475ef0a955`; #639 `11285290d690d89d3c126bd6130fa787d744dde9`; #658 `1662ab7f0360f1740c2d3098fb23b29fa6aa0bfa`; #662 `2f7214c360848c8f123c6c6e55c1c648de1ee0f4`; #665 `e1d17cda959d5d9da211efaddba859f75bb380f2`; #667 `6218ea8aa60e26a096fb4863fd2142755955be30`.

- The row of #638 and #639 with their trees is in commit 18c98c8f of this branch; the trees on `main` ec2cfdb8 are in 3af22a42, those on the landed tree 924562f8 in 01ba68d9, and those before the landing, on 61f544e7, in 3e688a8f.
- The texts of stage 6D rest on the end of an older row: `stage-6d/README.md`.
