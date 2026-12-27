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

- Order #397, #434, #436, #437, #438, #440. No cut: #397 is one PR with both exceptions, #438 one with a size exception.
- `tests-gone.md` says "#397 decides" about the fixtures of `pr-metadata`: decided, #397 puts the full list into each failing case.
- #409 extends `GATE_LINE`, so that its red test in `sizes.md` goes. Done in its rebuilt draft (`issue-409/`).
- Not read by a reviewer after their last change: the tests in `tools/440-tests.mjs` and the check for #416 in `tools/437-b.mjs`. They are read at the claims of #440 and #437.

## Run it again

On a scratch clone, never in the real worktree before the claim:

```sh
git clone --shared . /path/to/scratch && git -C /path/to/scratch config core.autocrlf false
sh tools/build.sh /path/to/scratch origin/epic/334      # every step, one commit and one tag each
node tools/436.mjs CHECKOUT                             # one step; the ones before it have to be there
node tools/exceptions.mjs CHECKOUT FROM TO JUDGE        # what Gate refuses; JUDGE is a checkout from before the change
node tools/dead-exports.mjs BEFORE AFTER                # functions left without a caller
node tools/texts.mjs CHECKOUT 260                       # the lines in the guides
node tools/check-issue-edits.mjs issue-edits.txt DIR    # DIR/N.json from `gh issue view N --json body`
```

A step writes nothing when one place no longer fits, and names each place (exit 1). Exit 2: it is done, and the lines it lists still name what is gone. "Left out, because #409 is not merged here" is no error.

`397-a`, `397-b`, `437-b`, `440` and `440-tests` also change code and tests. They are drafts: at the claim they need the failing test first, a review and the full suite. Not in them: the texts, the gate record, and `plan-lint --close` on `gate/visibility.mjs` (D-59).
