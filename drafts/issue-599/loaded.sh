#!/bin/sh
# 20 runs beside a load of 4 processes: first the two halves of the full suite (2 files at a time each), then 4 busy loops until the runs end
rm -f ../logs/loaded-done
sh ../suite.sh 1 & a=$!
sh ../suite.sh 2 & b=$!
( wait_done() { :; }; while ! grep -q 'group 1' ../logs/suite.txt 2>/dev/null || ! grep -q 'group 2' ../logs/suite.txt; do [ -f ../logs/loaded-done ] && exit; sleep 2; done
  echo "suite done after run $(wc -l < ../logs/loaded.txt)" >> ../logs/load.txt
  for i in 1 2 3 4; do node -e "const f=require('fs');while(!f.existsSync('../logs/loaded-done')){const e=Date.now()+500;while(Date.now()<e);}" & done; wait ) & c=$!
sh ../runs.sh loaded 20
touch ../logs/loaded-done
wait $a $b $c
