#!/bin/sh
# usage: suite-final.sh; group 1 holds the four test files that read docs/setup.md, edit-guard runs alone afterwards (#599)
export PATH="/c/Program Files/Git/usr/bin:$PATH"
A="$(cd "$(dirname "$0")" && pwd)"; cd "$A/suite-co" || exit 2
echo "commit $(git rev-parse HEAD) tree $(git rev-parse HEAD^{tree}) dirty $(git status --porcelain | wc -l)" > "$A/final-head.txt"
git ls-files 'scripts/*.test.mjs' | sort > "$A/final-all.txt"
guard=scripts/agent/edit-guard.test.mjs
docs="scripts/agent/token.test.mjs scripts/groundwork/gate-rules.test.mjs scripts/owner/setup.test.mjs scripts/owner/steps.test.mjs"
rest=$(grep -vx "$guard" "$A/final-all.txt" | grep -vxF "$(echo $docs | tr ' ' '\n')")
(echo $docs | tr ' ' '\n'; echo "$rest" | awk 'NR%4==1') > "$A/final-g1.txt"
echo "$rest" | awk 'NR%4!=1' > "$A/final-g2.txt"
run() { node --test --test-concurrency=4 $(cat "$A/final-$1.txt") > "$A/final-$1.log" 2>&1; echo "exit $?" >> "$A/final-$1.log"; }
run g1 & run g2 & wait
echo $guard > "$A/final-g3.txt"; run g3
cat "$A/final-head.txt"; wc -l "$A"/final-all.txt "$A"/final-g[123].txt
for g in g1 g2 g3; do echo "$g: $(grep -hE '^(ℹ|#) (tests|pass|fail|cancelled|skipped|duration_ms)|^exit' "$A/final-$g.log" | tr '\n' ' ')"; done
grep -hE '^ *✖|^not ok' "$A"/final-g[123].log | sort -u | head -20
