#!/bin/sh
# build.sh CHECKOUT FIRST_REF: runs every step on a clean checkout, one commit and one tag per step. Stops at the first step that no longer fits.
# Exit 2 of a step means lines are left that name what is gone; they are in the log. For a scratch clone only.
T=$(cd "$(dirname "$0")" && pwd); W=$1; L=$T/../logs; mkdir -p "$L"
git -C "$W" checkout -q --detach "$2" || exit 1
step() { tag=$1; shift; node "$T/$1.mjs" "$W" $2 > "$L/tool-$tag.txt" 2>&1; code=$?; echo "$tag exit $code: $(grep -m1 'changed lines\|no longer fit' "$L/tool-$tag.txt")"; [ $code = 1 ] && { cat "$L/tool-$tag.txt"; exit 1; }
  git -C "$W" commit -qm "scratch $tag" && git -C "$W" tag -f "$tag" > /dev/null; }
P=$3
step s397a$P 397-a; step s397b$P 397-b; step s434a$P 434 1; step s434b$P 434 2; step s436$P 436; step s437$P 437; step s437b$P 437-b
node "$T/440.mjs" "$W" > "$L/tool-s440code$P.txt" 2>&1; [ $? = 1 ] && { cat "$L/tool-s440code$P.txt"; exit 1; }
git -C "$W" commit -qm "scratch 440 code"; step s440$P 440-tests
