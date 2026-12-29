#!/bin/sh
# Usage: sh final-tree.sh DRAFTS_DIR   in a scratch clone (never a worktree with work in it) whose branch is at origin/epic/334.
# Builds the tree of the landing from the draft that is left: #419, two patches. On epic/334 e94cba8e, with #408 merged, 419.patch stops in docs/overhaul/log.md. So take the branch issue/419 while #419 is claimed; once it has merged, epic/334 is that tree and nobody needs this script.
# #599, #613 and #636 come after the landing.
set -e
D="$1"
while read -r name patch; do
  case "$name" in 408*|599*|613*|636*) continue ;; esac
  git apply --index "$D/$patch"
  git commit -qm "$name"
done < "$D/order.txt"
