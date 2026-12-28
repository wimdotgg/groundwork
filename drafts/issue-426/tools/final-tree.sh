#!/bin/sh
# Usage: sh final-tree.sh DRAFTS_DIR   in a scratch clone (never a worktree with work in it) whose branch is at origin/epic/334 (0eb997bf or later).
# Builds the tree of the landing from the drafts that are left: #408 (leave it out once it has merged), then #419. Stops at the first patch that does not apply.
# #599 and #613 come after the landing.
set -e
D="$1"
while read -r name patch; do
  case "$name" in 599*|613*) continue ;; esac
  git apply --index "$D/$patch"
  git commit -qm "$name"
done < "$D/order.txt"
