#!/bin/sh
# The git half of the rehearsal, twice, on a copy with a local origin: install PR, later work, way back. usage: sh 8-rehearse-git.sh <stage-6c folder>
set -eu
cd "$1/scratch"; rm -rf copy-origin.git copy
git clone -q --bare target copy-origin.git; git clone -q copy-origin.git copy; cd copy
git config user.name scratch; git config user.email scratch@invalid; git config core.autocrlf false
git remote add drafts ../installed-012; git fetch -q drafts
for run in 1 2; do
  before=$(git rev-parse 'HEAD^{tree}'); base=$(git rev-parse HEAD)
  git switch -q -c "issue/90$run"
  git cherry-pick -x drafts/try/final~1 >/dev/null; git cherry-pick drafts/try/final >/dev/null
  git push -q origin "issue/90$run"
  git switch -q main; git merge -q --squash "issue/90$run" >/dev/null; git commit -qm "chore(adopt): install groundwork v0.12.0 (#90$run)"; install=$(git rev-parse HEAD); git push -q origin main
  echo "run $run: install PR changes $(git diff --name-only $base $install | wc -l) paths; not added: $(git diff --name-status $base $install | grep -v '^A' | cut -f2 | tr '\n' ' ')"
  echo "later work $run" > "later-$run.txt"; git add .; git commit -qm "feat: later work $run"; git push -q origin main
  git revert --no-edit "$install" >/dev/null; git push -q origin main
  echo "run $run: left after the way back: $(git diff --name-status $base HEAD | tr '\t\n' '  ')"
  git rm -q "later-$run.txt"; git commit -qm "chore: remove the later work"; git push -q origin main
  test "$(git rev-parse 'HEAD^{tree}')" = "$before" && echo "run $run: tree equal to the one before the install"
done
