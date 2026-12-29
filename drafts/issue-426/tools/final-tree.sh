#!/bin/sh
# Usage: sh final-tree.sh DRAFTS_DIR   in a scratch clone (never a worktree with work in it) whose branch is at origin/epic/334 with #408 merged; until then at origin/issue/408.
# Builds the tree of the landing from the draft that is left: #419, two patches. On 2026-12-29 from issue/408 620f4c6c: 978137ef5b9d after the tests, 5ad3f22bad80 after the change. The saved patches of #408 are older than its branch, and #419 does not apply on them. Stops at the first patch that does not apply.
# #599, #613 and #636 come after the landing.
set -e
D="$1"
while read -r name patch; do
  case "$name" in 408*|599*|613*|636*) continue ;; esac
  git apply --index "$D/$patch"
  git commit -qm "$name"
done < "$D/order.txt"
