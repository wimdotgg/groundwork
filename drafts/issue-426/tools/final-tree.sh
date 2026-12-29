#!/bin/sh
# Usage: sh final-tree.sh PAPERS_DIR LANDING_REF MAIN_REF   in a scratch clone, never a worktree with work in it.
# PAPERS_DIR is the folder issue-426. LANDING_REF: the head of issue/419 until #419 has merged, then that of epic/334.
# Prints the landing (one squash on main), its revert, and the trees with 389.patch and 427.patch. Stops at the first patch that does not apply.
# On 2026-12-29 with e6ae535f and ea455381: landing cbb385410876, revert fd16577c2b58, 389 74a234bdb6d0, 427 216a6e44138f.
set -e
P="$1"
REF="$2"
MAIN="$3"
tree() { echo "$1 $(git rev-parse --short=12 'HEAD^{tree}')"; }
git switch -q --detach "$MAIN"
git merge -q --squash "$REF"
git commit -qm landing
tree landing
git diff --shortstat "$MAIN" HEAD
git revert --no-edit HEAD >/dev/null
tree revert
git switch -q --detach "$REF"
for n in 389 427; do
  git apply --index "$P/$n/$n.patch"
  git commit -qm "$n"
  tree "$n"
done
