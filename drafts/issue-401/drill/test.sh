#!/bin/sh
# Tests branch s401 as rebuild.mjs left it. From the worktree root:
#   sh test.sh CLONE LOGS checks ACTIONLINT ZIZMOR    under a minute
#   sh test.sh CLONE LOGS a   and   sh test.sh CLONE LOGS b    the full suite, side by side, about 10 minutes each
export PATH="$PATH:/c/Program Files/Git/usr/bin"
here=$(cd "$(dirname "$0")" && pwd); mkdir -p "$2"; logs=$(cd "$2" && pwd); part=$3
al=${4:+$(realpath "$4")}; zz=${5:+$(realpath "$5")}
cd "$1" || exit 9
tree=$(git write-tree)
if [ "$part" = checks ]; then
  s=$(git -c user.name=x -c user.email=x@localhost commit-tree "$tree" -p origin/main -m s)
  (node --test scripts/gate/post.test.mjs scripts/gate/workflows.test.mjs scripts/gate/sweep.test.mjs scripts/gate/judge.test.mjs scripts/gate/requirements.test.mjs scripts/groundwork/check.test.mjs > "$logs/touched.txt" 2>&1; echo "touched tests exit $? $(grep -aoE '(tests|pass|fail) [0-9]+$' "$logs/touched.txt" | tr '\n' ' ')") &
  ("$al" -shellcheck= -pyflakes= > "$logs/actionlint.txt" 2>&1; echo "actionlint exit $?") &
  ("$zz" --offline --no-progress .github/workflows > "$logs/zizmor.txt" 2>&1; echo "zizmor exit $? $(tail -1 "$logs/zizmor.txt")") &
  (sh scripts/verify > "$logs/verify.txt" 2>&1; echo "verify exit $?") &
  (node "$here/integrity.mjs" . origin/main "$s" > "$logs/integrity.txt" 2>&1; echo "size and integrity exit $?"; cat "$logs/integrity.txt") &
  wait; echo "tree $tree"; exit
fi
git ls-files 'scripts/*.test.mjs' 'scripts/**/*.test.mjs' | sort -u > "$logs/all.$part.txt"
if [ "$part" = a ]; then { grep '/steps.test.mjs' "$logs/all.a.txt"; grep -v '/steps.test.mjs' "$logs/all.a.txt" | awk 'NR%5<2'; } > "$logs/suite.a.txt"
else grep -v '/steps.test.mjs' "$logs/all.b.txt" | awk 'NR%5>=2' > "$logs/suite.b.txt"; fi
node --test --test-concurrency=3 --test-reporter=tap $(cat "$logs/suite.$part.txt") > "$logs/suite.$part.log" 2>&1
echo "group $part exit $? files $(wc -l < "$logs/suite.$part.txt") of $(wc -l < "$logs/all.$part.txt") tree $tree"
grep -aE '^# (tests|pass|fail)|^not ok' "$logs/suite.$part.log" | cut -c1-200
