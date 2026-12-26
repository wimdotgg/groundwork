#!/bin/sh
# Rebuilds 408.patch in the scratch checkout ../work408. Usage: sh tools/rebuild.sh, from issue-408.
set -e
W=../work408
git -C "$W" checkout -q -- docs README.md .claude
node tools/apply-edits.mjs "$W" tools/edits-spec.txt
node tools/apply-edits.mjs "$W" tools/edits-guides.txt
cat tools/log-entry.md >> "$W/docs/overhaul/log.md"
git -C "$W" diff --check
git -C "$W" diff > 408.patch
git -C "$W" diff --shortstat
