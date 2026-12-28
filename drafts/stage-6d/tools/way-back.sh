#!/bin/sh
# way-back.sh CLONE: takes #397 back on epic/334 after work of stage 6C, in a scratch clone. Prints trees, conflicts and what the old jobs would do.
cd "$1" || exit 2
git reset -q --hard; git checkout -q --detach row
git merge -q --squash s397b >/dev/null 2>&1; git commit -qm "scratch #397, one squash"; SQUASH=$(git rev-parse HEAD)
echo "squash of #397 equals the two commits: $(git diff --quiet $SQUASH s397b && echo yes)"
mkdir -p docs/overhaul/conversion
for n in rehearsal decisions install on; do echo "record of 6C: $n" > docs/overhaul/conversion/$n.md; git add docs/overhaul/conversion/$n.md; git commit -qm "scratch 6C $n"; done
echo "x" >> docs/overhaul/log.md; echo "x" >> docs/adopt.md; git commit -qam "scratch closing record of 6C"; EPIC=$(git rev-parse HEAD)
echo "== jobs of the revert pull request, scripts from its base"
for s in test-integrity pr-metadata pr-size check-results; do env -u GH_TOKEN -u GITHUB_TOKEN NEEDS_JSON='{}' node scripts/ci/$s.mjs >/dev/null 2>$1.err; c=$?; echo "$s.mjs on the base after #397: exit $c $(grep -m1 -oE 'ERR_[A-Z_]+' $1.err)"; done
echo "== revert"; git revert --no-edit $SQUASH >/dev/null 2>&1 && echo "revert exit 0"; REVERT=$(git rev-parse HEAD)
echo "only the 6C records differ from the tree before #397: $(git diff --name-only row $REVERT | tr '\n' ' ')"
echo "== jobs of the next pull request, scripts from the reverted base"
for s in test-integrity pr-metadata pr-size check-results; do env -u GH_TOKEN -u GITHUB_TOKEN NEEDS_JSON='{}' node scripts/ci/$s.mjs >/dev/null 2>$1.err; echo "$s.mjs: exit $? $(head -1 $1.err | cut -c1-110)"; done
git tag -f wb-epic $EPIC >/dev/null; git tag -f wb-revert $REVERT >/dev/null; rm -f $1.err
