#!/bin/sh
# AC5: fails when main or the newest release tag already holds a squash of stage 4B, or when one cannot be read.
bad=0
check() {
  git merge-base --is-ancestor "$1" "$2"
  case $? in
    0) echo "HELD $1 by $2"; bad=1 ;;
    1) ;;
    *) echo "UNREADABLE $1 or $2"; bad=1 ;;
  esac
}
main=$(git rev-parse origin/main)
line=$(git ls-remote --tags --refs --sort=-v:refname origin 'v*' | head -1)
release=${line%%[!0-9a-f]*}
echo "main $main"
echo "release $line"
for sha in 744b9d15 e2b15e54 6d5e3f53 4bf8360b 854c73a8 5dc2efb7 2484b014 4c963b56 e0a73bfd db512a58; do
  check "$sha" "$main"
  check "$sha" "$release"
done
exit $bad
