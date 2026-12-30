#!/bin/sh
# build-397.sh CHECKOUT BASE: the commits of #397 on BASE, one tag each (f-a ... f-guides). Scratch clones only. Exit 2 of a script: done, with lines named that may stay.
T=$(cd "$(dirname "$0")" && pwd); cd "$1" || exit 1
git checkout -q -B final "$2" || exit 1
step() { tag=$1; shift; echo "== $tag"; node "$T/$1.mjs" . $2; code=$?; [ $code = 1 ] && exit 1; git commit -qm "scratch: $tag" && git tag -f "$tag" >/dev/null; }
step f-a 397-a; step f-b 397-b; step f-fx 397-fixtures; step f-lt 397-plan-lint tests; step f-lc 397-plan-lint change
step f-at 397-accept tests; step f-ac 397-accept change; step f-guides 397-guides
