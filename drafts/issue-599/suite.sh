#!/bin/sh
# suite.sh <group 1|2>: half of the test files, 2 files at a time
export PATH="$PATH:/usr/bin"
mkdir -p ../logs
find scripts -name '*.test.mjs' | sort | awk -v g="$1" 'NR%2==g%2' > ../logs/suite-$1.files
s=$(date +%s)
node --test --test-concurrency=2 --test-reporter=tap $(cat ../logs/suite-$1.files) > ../logs/suite-$1.log 2>&1; c=$?
echo "group $1 exit=$c files=$(wc -l < ../logs/suite-$1.files) seconds=$(( $(date +%s)-s )) $(grep -E '^# (tests|pass|fail|skipped|cancelled)' ../logs/suite-$1.log | tr '\n' ' ')" >> ../logs/suite.txt
