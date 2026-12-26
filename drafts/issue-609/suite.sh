#!/bin/sh
# usage: suite.sh <checkout> <label>; two groups side by side that together hold every test file
export PATH="/c/Program Files/Git/usr/bin:$PATH"
out="$(cd "$(dirname "$0")/logs" && pwd)"; cd "$1" || exit 2
echo "$(git rev-parse HEAD) $(git status --porcelain | wc -l) uncommitted" > "$out/$2-head.txt"
git ls-files -co --exclude-standard 'scripts/*.test.mjs' 'scripts/**/*.test.mjs' | sort -u > "$out/$2-all.txt"
grep -E '^scripts/(owner|lib|human|ci)/' "$out/$2-all.txt" > "$out/$2-g1.txt"
grep -vE '^scripts/(owner|lib|human|ci)/' "$out/$2-all.txt" > "$out/$2-g2.txt"
(node --test --test-concurrency=3 $(sort -r "$out/$2-g1.txt") > "$out/$2-g1.log" 2>&1; echo "exit $?" >> "$out/$2-g1.log") &
(node --test --test-concurrency=3 $(cat "$out/$2-g2.txt") > "$out/$2-g2.log" 2>&1; echo "exit $?" >> "$out/$2-g2.log") &
wait
cat "$out/$2-head.txt"
wc -l "$out/$2-all.txt" "$out/$2-g1.txt" "$out/$2-g2.txt"
grep -hE '^(ℹ|#) (tests|pass|fail|skipped|duration)|^exit' "$out/$2-g1.log" "$out/$2-g2.log"
grep -hE '^ *✖|^not ok' "$out/$2-g1.log" "$out/$2-g2.log" | sort -u | head -20
