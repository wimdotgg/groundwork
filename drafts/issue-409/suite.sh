#!/bin/sh
# usage: suite.sh <checkout> <label>; two groups side by side cover every test file but edit-guard, which runs alone afterwards (#599)
export PATH="/c/Program Files/Git/usr/bin:$PATH"
out="$(cd "$(dirname "$0")" && pwd)"; cd "$1" || exit 2
echo "tree $(git rev-parse HEAD^{tree}), $(git status --porcelain | wc -l) uncommitted" > "$out/$2-head.txt"
git ls-files -co --exclude-standard 'scripts/*.test.mjs' 'scripts/**/*.test.mjs' | sort -u > "$out/$2-all.txt"
guard=scripts/agent/edit-guard.test.mjs
grep -E '^scripts/(owner|lib|human|ci)/' "$out/$2-all.txt" > "$out/$2-g1.txt"
grep -vE '^scripts/(owner|lib|human|ci)/' "$out/$2-all.txt" | grep -vx "$guard" > "$out/$2-g2.txt"
(node --test --test-concurrency=3 $(sort -r "$out/$2-g1.txt") > "$out/$2-g1.log" 2>&1; echo "exit $?" >> "$out/$2-g1.log") &
(node --test --test-concurrency=3 $(cat "$out/$2-g2.txt") > "$out/$2-g2.log" 2>&1; echo "exit $?" >> "$out/$2-g2.log") &
wait
node --test "$guard" > "$out/$2-g3.log" 2>&1; echo "exit $?" >> "$out/$2-g3.log"
cat "$out/$2-head.txt"; wc -l "$out/$2-all.txt" "$out/$2-g1.txt" "$out/$2-g2.txt"
for g in g1 g2 g3; do echo "$g: $(grep -hE '^(ℹ|#) (tests|pass|fail|cancelled|skipped)|^exit' "$out/$2-$g.log" | tr '\n' ' ')"; done
grep -hE '^ *✖|^not ok' "$out/$2"-g[123].log | sort -u | head -20
