#!/bin/sh
# ac5.sh <label> <test file>: every Git call of the guard 4 s longer
mkdir -p ../logs/ac5-$1; export SLOW_GIT_LOG="$(cygpath -m "$PWD/../logs/ac5-$1/calls.txt")"; rm -f "$SLOW_GIT_LOG"
P="file:///$(cygpath -m "$PWD/../slow-git.mjs")"
n=0
for p in 'denies tracked' 'branch allowlist' 'ignored files' 'external files' 'new file setup' 'linked worktree' 'denies spaces' 'denies a symlink' 'fail open' 'a slow Git' 'a failed branch'; do
 n=$((n+1)); NODE_OPTIONS="--import=$P" node --test --test-name-pattern="^$p" $2 > ../logs/ac5-$1/$n.log 2>&1 &
done; wait
grep -hE '^(✔|✖) [a-z]' ../logs/ac5-$1/*.log | sort -u > ../logs/ac5-$1.txt
awk '{print $3}' "$SLOW_GIT_LOG" | sort | uniq -c >> ../logs/ac5-$1.txt
