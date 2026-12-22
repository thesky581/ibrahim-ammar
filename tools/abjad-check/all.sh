#!/bin/sh
# Runs the whole Abjad check in both languages, four parts side by side.   sh all.sh  |  sh all.sh ar  |  sh all.sh en
cd "$(dirname "$0")" || exit 1
code=0
for mode in ${1:-en ar}; do
  pids=""
  for i in 1 2 3 4; do PART=$i/4 node check.js $mode > "part-$mode-$i.log" 2>&1 & pids="$pids $!"; done
  for p in $pids; do wait $p || code=1; done
  echo "== $mode"
  cat part-$mode-*.log | sort -u
done
exit $code
