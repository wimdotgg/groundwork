# Stage 6D: the clean-up

> **2026-12-30: #397 is merged** (PR #664, 0eed1764). Its folder and scripts here are history. Next: #434, after stage 6C.

**Order: #397 after #427 and before stage 6C. Then, after #431: #434 with the gate of the stage as its first commit, #436, #438, #440.** Why: `drafts/order-6d/answer.md`. The issue texts: `drafts/order-6d/issue-texts.md`.

> **2026-12-30 (D-200): the owner's exceptions for #397, #434, #436, #438 and #440 are lines in the approving review of the current head,** `size-exception: LINES/FILES` and one `integrity-exception: PATH` for each file that Gate refuses; `tools/exceptions.mjs` prints exactly these lines, and the reasons apart on stderr, because Gate reads everything after the colon as the path. A label lifts nothing under Gate, so no page asks for one. A new head needs a new review with the lines.
>
> **The way back of a landing is not always one revert.** After #426 later merges on `main` touched the same files, and since then only all squashes together, newest first, revert cleanly. The same can happen to #440: its Risk says so since 2026-12-30. The squashes of releases stay, and behind #426 the owner imports the old rulesets by hand once #436 has deleted `apply-settings` (D-207).
>
> **#658 changed sentences that the drafts of #397 and #438 replace:** `../trees.md`.

| Task | Scripts, in order | Texts | Rehearsed: lines, files |
|---|---|---|---|
| #397 | `tools/build-397.sh`: `397-a`, `397-b`, `397-fixtures`, `397-plan-lint tests` and `change`, `397-accept tests` and `change`, `397-guides` | `397/claim-notes.md`, `397/owner-page.md` | 2,582, 41 (2026-12-30, on 3b7bad74) |
| #434 | first the gate record, then `434 1`, `434 2` | `434/stage-6d.md` | 6,581, 19, and the record |
| #436 | `436 delete`, `436 config` | | 6,571, 37 |
| #438 | `git apply --index --3way 438/438-guides.diff` | `438/claim-notes.md` | 981, 6 |
| #440 | `440`, `440-tests`, `440-guides` | `440/log-entry.md` | 756, 42, and the log and four parts of the overhaul |

## Before the gate of #434: the small project needs a key again

AC16 runs Look, On and the drill once more in `wianvdm/gw-fresh-419`. The key made for #419 and `GATE_MODE` in `gw-fresh-419` are deleted since the merge of #419 on 2026-12-29. The rulesets there are still Active, so nothing merges until both are back: do this first. So before the drill of AC16, with a new yes of the owner (D-155):

1. A new key of the release App, about 9 clicks. The secret `KEEPER_APP_KEY` in the environment `main` there still holds the dead key and is **replaced**, not added. The steps are 2.2 of `../issue-419/sitting.md` without the environment and the variable. The key text is the owner's: the exception for the key of #419 was for that one key.
2. `GATE_MODE` = `active` as a repository variable, 4 clicks (2.3 there). Until both are done Gate posts nothing there, and the imported rules let no pull request through.

**A new proof needs new drill issues.** Its issues 15 and 16 are closed and count as proven, so `gw drill` would say "passed" at once. First the marker, the first line, goes out of the text of both, as the NEXT of the drill says; the next run then makes two new ones. The two PRs need two sessions when the session of #434 holds its own draft.

Left over there: the branch `epic/15`, the open PRs 5, 9 and 19 and the issue "Settings drift" (20). After #434 the repository goes with all of it, and the key made here: `../issue-419/sitting.md`, "Clean up, after #434".

`tools/way-back.sh CLONE` tries the way back of #397 on `epic/*`; it needs the tags `row` and `s397b` (`build.sh`). The texts named as missing before are here now. What still misses is marked `[GAP ...]`; the corrections in `docs/overhaul/` parts 01 and 06 to 09 are named in #440 and not written.

The first tests ran on older trees; the whole chain on `epic/334` b8f2ead1 with the row of 2026-12-28: 2,676 of 2,676.

> Since 2026-12-28 #437 is not planned: it moved into #436 with all its criteria (D-163). Where a file here says #437, read "the commits of #436 after the first". `tools/437.mjs` and `437-b.mjs` are gone; `436-config.mjs` and `436-dead-code.mjs` do their work. `397-a.mjs` and the new tests of `gate-rules.mjs` were repaired. On bb712135 with the saved row, #397 and #434, the full suite passed: 2,693 tests, and 2,704 after the first commit of #436 alone.

## Stage 6D, rehearsed (p434-1, 2026-12-26)

A scratch run of #397, #434, #436, #437 and #440, and the list of texts for #438. No deletion is in the real repository. Saved here 2026-12-26T23:00Z; the issue texts stand on GitHub since 2026-12-26 (D-147).

| File | What |
|---|---|
| `map.md` | who still needs what goes; what must change first; what the removed runners did |
| `sizes.md` | sizes, exceptions, order, cuts; the suite after each step |
| `tests-gone.md`, `tests-gone.txt` | tests that go and where the proof stands afterwards; every name |
| `texts.md` | sentences that become wrong, by task |
| `issue-edits.txt` | old and new texts for the six issues, posted. #397, #434, #437 and #438 differ a little on GitHub, and #397 already named #431; the issues win |
| `tools/` | the scripts |

## Decided (D-147)

- Order #397, #434, #436, #438, #440; since D-171 stage 6C lies between the first two. No cut: #397 is one PR with both exceptions, #438 one with a size exception.
- `tests-gone.md` says "#397 decides" about the fixtures of `pr-metadata`: decided, #397 puts the full list into each failing case (`397-fixtures.mjs`).
- #409 extends `GATE_LINE`, so that its red test in `sizes.md` goes. Done in its rebuilt draft (`issue-409/`).
- Not read by a reviewer after their last change: the tests in `tools/440-tests.mjs` and the check for #416. The first are read at the claim of #440; the check for #416 is in `tools/436-dead-code.mjs` now, which Kimi has read.

## Run it again

On a scratch clone, never in the real worktree before the claim:

```sh
git clone --shared . /path/to/scratch && git -C /path/to/scratch config core.autocrlf false
sh tools/build.sh /path/to/scratch origin/epic/334      # every step, one commit and one tag each
node tools/436.mjs CHECKOUT delete                      # the first commit of #436; the steps before it have to be there
node tools/436.mjs CHECKOUT config                      # its later commits
node tools/exceptions.mjs CHECKOUT FROM TO JUDGE        # what Gate refuses; JUDGE is a checkout from before the change
node tools/dead-exports.mjs BEFORE AFTER                # functions left without a caller
node tools/texts.mjs CHECKOUT 260                       # the lines in the guides
node tools/check-issue-edits.mjs issue-edits.txt DIR    # DIR/N.json from `gh issue view N --json body`
```

A step writes nothing when one place no longer fits, and names each place (exit 1). Exit 2: it is done, and the lines it lists still name what is gone. "Left out, because #409 is not merged here" is no error.

`397-a`, `397-b`, `436-config`, `436-dead-code`, `440` and `440-tests` also change code and tests. They are drafts: at the claim they need the failing test first, a review and the full suite. Written since then: the texts, the gate record, and `plan-lint --close` on `gate/visibility.mjs` (D-59).

## Before the owner is asked for the last landing (#440)

Added 2026-12-29, from #426. Before the owner is asked, compare GitHub's list of files with `git diff --numstat` and run `test-integrity` on the complete text locally; a green check does not cover the files that GitHub sends without text. Gate refuses such files unless a comparison of the content proves no change, so plan the exceptions, one line per file. In #642 46 of 222 files came without text, 44 of them with 0 changed lines. What else to take over: the note of that day in #440, and `../issue-426/426/result.md`.
