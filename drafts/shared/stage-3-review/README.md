# Stage 3 review of epic #334

## What this is
The end-of-stage review of diff `6e9d371d..dff2bcf7` (35 files, PR #466 not included), with what became of its findings.

## State in one line
Verdict `fail` on findings 1 to 3; 1 to 4 and 6 to 9 repaired in #477, finding 5 and part of 10 to 20 in #480.

## Base and how to apply
Nothing to apply: the repairs are merged into `epic/334` (#480 is `badcc58`). Line numbers in the findings are at `dff2bcf`.

## Files here
- `findings.md`: findings 1 to 9 (section A), elsewhere 10 to 20 (section E), wording for #379 (section F).
- `V1/`: validators; findings and probes.
- `V2/`: agent scripts; findings and probe.
- `V3/`: the rest and the whole diff against the spec; findings.
- `V4/`: PRs #471, #474, #475; findings and probes.
- `T2/measure.mjs`, `X2/growth-b2.test.mjs`: timing measurements behind the growth findings; a record, not a step. `measure.mjs` loads every processor for minutes and expects its inputs under `.artifacts/s3-stage-review/`.
- `V1/final/5/`: the reviewer's trial version of `test-integrity`. `V3/from-list.md`: the "From #N" wording list for #379.
- `findings.md` also names `T1/` and `X1/`: raw test output, not published.

## Reviewed
V1 to V3 `claude-opus-5-6`, V4 `gemini-4-carbon`. All failed it.

Repairs:
- #477 (S3-10, PR #478, `f0bdd61d`): findings 1 to 4 and 6 to 9. Writer Kimi; Claude pass in round 3 after two fails on blocking defects. Finding 5 left out at the size limit.
- #480 (PR #482, `badcc58`): finding 5, the standalone released marker, 12, 10 (its part), 15, 11. 20 dropped at the line limit. Claude pass in round 3 after two Claude fails; writers included Claude and Kimi, so most code was reviewed within one vendor.
- #467 is part of the reviewed diff, not a repair of it.

Findings 10 to 20 (`D-31` in `../decisions-for-the-owner.md`): 10 (part), 11, 12, 15 to #480; 10's `pr-metadata` lines, 13, 14 to #384; 16 to #379; 17, 18, 19 accepted limits; 20 dropped from #480: its setup-hint half came with #418, its `resolve-thread` half is in #390. The `AGENTS.md` and worker-skill lines for finding 2 went to #370 (`D-23`).

## Tests run
- Review, on `dff2bcf`: 48 files, 2016 tests, 2015 pass, 1 fail (`=/[` growth test; its file passes alone, 111 of 111).
- #477: 2030 of 2030 on Windows and Linux CI at `fa091f7`.
- #480: 2052 of 2052 on `75e6b4a`.

## Known faults
- A footer without an exact `---` line above counts as none, so its session can hold a second task and clear its own review (for #390).
- A lone carriage return in a State field can damage the footer (for #390).
- An unclosed fence after a list marker or quote sign can hide a later closing reference.
- Not run live: takeover, `release --decision`, fork PRs, macOS.

## What is left
1. #379: section F wording, finding 16, `docs/setup.md` in its Touches.
2. #384: 10 (`pr-metadata` lines), 13, 14.
3. #390: the `resolve-thread` half of 20.

## Do not do again
- Do not move the hook test of `token.test.mjs` to another file: `test-integrity` counts declarations per file. It was replaced in place.
- Do not compare clock readings in growth tests; run one large input in a child process with a limit.
- `<!-->` handling: V4 called it blocking; the review did not, since `6e9d371` behaved the same.
