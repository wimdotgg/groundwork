# Contract for #424: `scripts/kit-update.mjs`

`kit-update` runs in other people's repositories. Losing one byte of a project's own file is the worst outcome.
"Old tree" and "new tree" are the trees of the current and the target release tag. "Local" is the project's copy.

## C1 Local state of a planned path
`lstat` every segment below the root. Result: missing, regular file, or other. "Other" is a directory at a file path, a symlink or junction at the path or at any parent segment, or a parent that is a file.
Never write, delete or read through "other".

## C2 Attribution
Local content matches a tag's blob when its git blob SHA equals the entry's, or does so after CRLF is turned into LF.
`UNMODIFIED_ONLY_PATHS` use this comparison too, so an unchanged CRLF checkout is no longer reported as skipped. The existing "already equal, do not write" check stays byte-exact.

## C3 Is the content safe in Git?
Ask Git once for the plan's paths: `git ls-files -v -z -- <paths>`. Tag `H` means tracked and safe. No entry means untracked (ignored included). Any other tag on a file that exists (`S` skip-worktree, lower case assume-unchanged) hides local edits: refuse, naming the file and `git update-index --no-skip-worktree --no-assume-unchanged <path>`.
Do not list the whole index: `execFile` has a 1 MiB output limit. An empty path list must not become "all files".

## C4 Writes: refuse before any write (`KitUpdateRefusal`), listing every such file and what to do, when a planned write hits
- "other" (C1): move it away, then rerun;
- an untracked existing file whose content matches neither tag: commit it or move it away, then rerun;
- a tracked file at an `isKitPath` path that the old tree does not have, whose content is not the new tag's: it is the project's own file under a name the kit now uses; rename it, commit, then rerun.
Exceptions that keep today's behaviour: "other" at an `UNMODIFIED_ONLY_PATHS` path is `skipped`; at a `CREATE_ONLY_PATHS` path it means the project has one, so no copy.
A refusal, not a partial update: a kit with one file missing under the new version number would be broken.

## C5 Removals
WHICH paths are candidates stays exactly as today (stale kit paths, and paths of either tag under `KIT_EXCLUDED_PATHS`). Per candidate that exists:
- tracked: remove from disk and stage, as today;
- untracked and matching a blob of the old or the new tree at that path: delete from disk, never pass it to `git add`. Delete it only AFTER the commit succeeded, so no failure can lose it. If that delete fails, do not throw: add a notice telling the user to delete it by hand;
- untracked with other content, or "other": leave it and add a notice saying why and what to do.
`changed` contains the tracked removals and the untracked files really deleted.

## C6 Rollback
Before writing, keep bytes and mode of each planned write target that exists and is untracked (`git add --force` followed by `reset --hard` deletes such a file).
On failure of any write, add or commit: `reset --hard HEAD`, clean only paths this run created, then put those bytes and modes back. Try every step even if an earlier one failed. If a step fails throw an `AggregateError` whose single-line message has the original failure and every restore failure (test R10 needs both on one line).
If all succeed, throw an Error with the original message (it holds the failed command), plus that the tree was restored and to fix the cause and rerun; `cause` is the original.
A failed push stays as today: the commit is kept and a rerun pushes it.

## C7 Notices
A completed update returns one more key: `notices: string[]`, sorted, each `<path>: <what happened and why>; <what to do>`. The equal-tag return keeps exactly `{ ok, tag, changed: [], skipped: [] }` (existing tests compare it). Text output prints each as its own line; `--json` carries the array. Notices for:
- C5 cases;
- a tracked kit file (or `ci.yml`) that the project had changed against the old tag and this update replaced or removed: the project's version is in the parent commit. For `ci.yml` compare with the old tag's file after the same pinning with the old tag and SHA; no notice if the old tree has no `ci.yml`;
- C8.
The existing `skipped <file>` text line also says the project changed the file and to compare it with the new tag.

## C8 groundwork's own config keys (amendment 1)
`const GROUNDWORK_ONLY_KEYS = ['legacyEpics', 'checks'];`, commented that #382 exports the shared one from `scripts/lib/config.mjs`. A kit update never adds them to a project's `config.json` and never changes or removes a project's own values for them, whether or not they equal the old tag's. Strip both keys from `base` AND `theirs` before `mergeConfig`; `mergeConfig` itself does not change. When the new tag has a key and the project does not: a notice that it was left out because it holds groundwork's own values.

## C9 Errors
`main` prints failure reasons with credentials in URLs removed (`https://user:secret@host` to `https://***@host`). The command stays in the message.

## C10 `KIT_PATHS` gets `scripts/kit-update.test.mjs`.

## Not in this task
Any new kit path but C10, the guard of #399, `docs/`, `scripts/lib/`, the five shipped tests listed in #424 under "From #464".

## Addition to C4 (2026-12-25, coordinating session)
The refusal message says that nothing was changed, and lists every conflict of all three kinds at once, one line each with what to do. A test has at least two different conflicts in one run and finds both.

## Additions after the first draft
- A config.json or kit-version.txt that is "other" (C1) is a refusal in the C4 form, never a TypeError.
- A push that fails after the commit: the error keeps its message and adds that the update is committed locally and a rerun pushes it, then the notices, because the rerun reports none. The existing test on a failed push stays unchanged.
- Comments in tracked files never cite this contract or its numbers (it is an ignored file).
