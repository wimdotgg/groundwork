> Since 2026-12-28 #437 is not planned: it moved into #436 with all its criteria (D-163). Where a file here says #437, read "the commits of #436 after the first". `tools/437.mjs` and `437-b.mjs` are gone; `436-config.mjs` and `436-dead-code.mjs` do their work. `397-a.mjs` and the new tests of `gate-rules.mjs` were repaired. On bb712135 with the saved row, #397 and #434, the full suite passed: 2,693 tests, and 2,704 after the first commit of #436 alone.

# Stage 6D, rehearsed (p434-1, 2026-12-26)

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

- Order #397, #434, #436, #438, #440. No cut: #397 is one PR with both exceptions, #438 one with a size exception.
- `tests-gone.md` says "#397 decides" about the fixtures of `pr-metadata`: decided, #397 puts the full list into each failing case.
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

`397-a`, `397-b`, `436-config`, `436-dead-code`, `440` and `440-tests` also change code and tests. They are drafts: at the claim they need the failing test first, a review and the full suite. Not in them: the texts, the gate record, and `plan-lint --close` on `gate/visibility.mjs` (D-59).
