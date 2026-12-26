# #613: at the claim

Two patches: `drafts/issue-405/7a-405-leftover-tests.diff`, then `7b-405-leftover-change.diff` on `drafts/334` (at 93688d6), written on top of the older draft of #405. On the rebuilt one three files conflict, once each, and the test helper has to check only comments with the marker `gate-lanes` (D-149): `drafts/issue-405/changes-for-613.md`.

## Read again
- #405 as merged: both patches rest on its draft. If they do not apply, port them by hand and have them reviewed again.
- `main` after #426 holds `scripts/gate/dependency-lane.mjs`. Without it, stop.
- `needs-format`: edit the issue once after the landing; the new check accepts the empty `## Serves` of a standalone task (tried: old script 1 error, new script 0). Not tried: that the run removes the label.
- Base of the claim: `main`, because the issue has no Epic above it. `W node scripts/agent/next.mjs` must name it.

## Proofs
The four criteria name `lanes.test.mjs`; failing run first. A review by another session and the owner's approval (`shared/owner-steps/389-switch-on.md`, step 1.2, in one visit with `shadow`): `/scripts/gate/` is in CODEOWNERS. The old three checks still decide, also while `GATE_MODE` is `shadow`. Send the owner the link only when the review is done and everything but the approval is green.

## After the merge
1. `release --merged`, then a sync into `epic/334` with a merge commit, before the claim of #389.
2. `release-please` runs again and renews its PR. It stays unmerged.

## Gaps
- **[GAP]** Whether the patches still apply: #405 is open.
- **[GAP]** Size after a port: 149 lines in the draft.
