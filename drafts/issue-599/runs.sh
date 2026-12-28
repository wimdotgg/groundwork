#!/bin/sh
# runs.sh <label> <count>: runs the file in sequence, one line per run
mkdir -p ../logs/$1
for i in $(seq 1 $2); do
  s=$(date +%s); node --test scripts/agent/edit-guard.test.mjs > ../logs/$1/$i.log 2>&1; c=$?
  echo "$i exit=$c pass=$(grep -c '^✔' ../logs/$1/$i.log) seconds=$(( $(date +%s)-s ))" >> ../logs/$1.txt
done
