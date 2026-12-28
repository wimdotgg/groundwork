#!/bin/sh
# Usage: sh final-tree.sh DRAFTS_DIR   in a scratch clone (never a worktree with work in it) whose branch is at origin/epic/334 (0ee94c7a or later, #620 included).
# Builds the tree of the landing from the drafts: the row, #419 and #408. Stops at the first patch that does not apply.
set -e
D="$1"
while read -r name patch; do git apply --index "$D/$patch"; git commit -qm "$name"; done < "$D/order.txt"
git apply --index "$D/issue-419/419.patch" && git commit -qm 419
git apply --index -3 "$D/issue-408/408-tests.diff" && git commit -qm 408-tests
git apply --index -3 --exclude=docs/spec.md --exclude=docs/overhaul/log.md "$D/issue-408/408-change.diff" ||
  echo "scripts/human/inbox.mjs: keep our three import lines, without isStale. Then: node $D/issue-408/tools/apply-edits.mjs . edits-spec.txt without the block '394 13 review-queue', git add -A, git commit"
