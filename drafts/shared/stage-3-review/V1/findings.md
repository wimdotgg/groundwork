# V1 findings: validators

Verdict: **fail**, on finding 1 only. Everything was run against dff2bcf unless marked "read".

## 1. Medium: projects with a quote in `testDeclarationPatterns` get honest renames refused, and lose the decoy check
- Where: `scripts/ci/test-integrity.mjs:131` (masking), used at `:152` and `:231-234`.
- Mechanism: a one-word string keeps its text and quotes (`/^(['"])\w+\1$/`). Every other string is blanked, quotes included. A pattern that needs the quote therefore matches `'works'` and never `'works well'`.
- Input A: pattern `\btest\(\s*['"`]`, patch `-test('works', run);` / `+test('works well', run);`. Actual: fail, `test declarations dropped (1 removed, 0 added)`. Expected: pass.
- Input B: pattern `^\s*(?:it|test)\s+["']` (Ruby), `-  it "works" do` / `+  it "works well" do`. Actual: the same refusal. Expected: pass.
- Input C (the reverse gap): first kind of pattern, `-test('works well', run);` / `+const d = "test('a b'";`. Actual: pass. Expected: fail, #373 AC2.
- Source: spec 8.2, "a real declaration still offsets a removed one". The patterns are a project setting, and `kit-update` keeps a project's value (spec 13.1, line 1077). A and B passed at 6e9d371, so #373 introduced the refusal. The message gives no next step, and only the owner's exception clears it.
- The default patterns have no such case, so groundwork itself is not affected. I do not know whether an existing project has such a pattern.
- Smallest repair, line 131: keep the outer quote characters of a masked string.
  ```js
  return /^(['"])\w+\1$/.test(token) ? token : token.replace(/[^\n]/g, (character, position) => (/['"`]/.test(token[0]) && character === token[0] && (position === 0 || position === token.length - 1) ? character : ' '));
  ```
  Add A, B and C as tests with their own patterns. Checked on a scratch copy: A and B pass, C fails, 111 of 111 existing tests pass.
- Blocks closing the stage: yes. Belongs: repair before #379.

## 2. Medium: an opener quoted as `<!--` in backticks hides live text up to the next real comment
- Where: `scripts/lib/markdown.mjs`, `scanDead`. It does not skip inline code, and `findClosingRefs` removes code spans only after masking. The PR template itself holds two closed comments, so a later `-->` is normally there.
- Input A: template body, two criteria, AC1 evidence names `` `x <!-- y` ``. Actual: `## Evidence has no evidence for AC2`, although the row is there and visible on GitHub.
- Input B: Summary names `` `<!--` ``, the template's first comment was deleted. Actual: `## Evidence section is missing`, with no cause, because `unclosedComment` sees a closed comment.
- Input C: Summary holds `` names `<!--` here and closes #8 `` plus `Closes #9`. Actual: one reference (#9), and the validator passes. By GitHub's rendering rules #8 is live text, so a merge to `main` would close it too (GitHub side read, not run).
- Same masking at 6e9d371, so stage 3 did not cause it. PR #474's Risks name only a comment "left open by accident"; here there is no comment, and C passes instead of refusing.
- Smallest repair: in `scanDead`, step over a closed inline-code span before testing for `<!--`. This changes a parser every script uses, so it needs a replay on real bodies. I did not try it.
- Blocks: no. Belongs: a later task; #384 already carries hidden text in landing notes (AC9).

## 3. Low: R4.1 and R4.2 are quadratic. See question A. Repair before #379, does not block.

## 4. Low: R4.3, a removed test after an unmatched slash. See question A. Repair with 1 and 3 if that file is opened anyway, else accepted limit.

## 5. Low: the growth tests are unsound. See question B. Repair before #379: they go to every project and a red run there is noise.

## 6. Nit: an unclosed code fence hides required sections without saying so
- Where: `scripts/ci/pr-metadata.mjs:666`, `scripts/lib/issue-model.mjs:108`.
- Input: an unclosed ```` ```js ```` in Summary. Actual: `## Evidence section is missing`, `## State section is missing`. An unclosed comment in the same place names its line, and `footerRefusal` names both kinds.
- #467 AC7 asks only for comments, so this is no contract breach. Repair: return the fence's line the same way. Later task or accepted limit.

## 7. Nit: `No closing reference` does not name an unclosed comment that hides `Closes #N`
- Where: `scripts/ci/pr-metadata.mjs:546`. Input: valid body whose last lines are `<!-- z` and `Closes #9`. Actual: only `No closing reference: the body needs exactly one ...`. The body does hold one, so the author gets no cause. Same family as 6.

## Question A: R4.1, R4.2, R4.3
**R4.1: repair.** After the last escaped quote the lone backslash matches nothing, so the token fails at its start and the scan begins again at every following quote: n starts times n characters. Let the backslash match at the end of the text. In `QUOTED` (line 117), both halves, and `TEMPLATE` (line 118):
```js
const QUOTED = String.raw`'(?:\\(?:[\s\S]|$)|[^'\\\n])*(?:'|(?=\n|$))|"(?:\\(?:[\s\S]|$)|[^"\\\n])*(?:"|(?=\n|$))`;
const TEMPLATE = '`(?:\\\\(?:[\\s\\S]|$)|[^`\\\\])*(?:`|$)';
```
Every string or template token now succeeds from its first character, so no text is scanned from two starts.

**R4.2: repair.** The slice from the line start is re-read for every match. `previousSignificant` already walked to the answer. Return the index and compare it:
```js
function previousSignificantIndex(text, index) {
  let cursor = index - 1;
  while (cursor >= 0 && /\s/.test(text[cursor])) cursor -= 1;
  return cursor;
}
// in addedKeyEntries
const previousIndex = previousSignificantIndex(masked, match.index);
const previous = masked[previousIndex];
if (previous === '?' || !['{', ','].includes(previous) && previousIndex >= lineStart) continue;
```
"Only whitespace since the line start" and "the previous significant index is before the line start" are the same condition. The walked blank runs do not overlap, so the total is linear.

**R4.3: repair is possible, leaving it is defensible.** It needs a line that starts mid-expression, and it lets a deletion through only together with a decoy. The fix also closes the missed key after a division or a JSX closing tag, a second named limit of PR #471. A regular expression must close on its own line, so a slash with no later slash on the line is not one. In `maskText`, before the `return` on line 131:
```js
if (token[0] === '/' && token[1] !== '*' && !token.includes('/', 1)) return `/${maskText(token.slice(1), language)}`;
```
The rest holds no slash, so the recursion is one level deep. It stays linear only together with R4.1. A `/` followed later by any other slash keeps today's behaviour.

Results on scratch copies (`fix/make.mjs`, `fix/diff.mjs`, `fix/r43.mjs`):

| Variant | Existing tests | 239 history patches | 2,586 single edits | 60,000 random patches |
|---|---|---|---|---|
| R4.1 + R4.2 | 111 of 111 | 0 differ | 0 differ | 9 differ |
| plus R4.3 | 111 of 111 | 0 differ | 0 differ | 15 differ |
| R4.1 + R4.2 + finding 1 | 111 of 111 | 0 differ | 0 differ | 26 differ |
| all | 111 of 111 | 0 differ | 0 differ | 32 differ |

I printed at most four differences per variant; those were malformed text such as an open backtick with a lone backslash at the end. Some go from pass to fail and some from fail to pass. With R4.3 repaired, the decoy fails and the honest move onto such a line passes.

## Question B: growth tests (`scripts/ci/test-integrity.test.mjs:205-226`)
**Mechanism (reasoned from the code and the reported numbers).** Linear work gives a ratio of 4, quadratic 16, and the limit is 10, so noise of 2.5 times is enough to fail. The three long samples run back to back, about 10 ms each, so one busy moment covers all three and the minimum does not help. The short sample is brief enough to escape it. 29.1 / 2.4 = 12.1.

**Will it fail again?** Yes, at times: `node --test` runs files in parallel, so the suite makes its own load, in CI and in every project that copies the test. How often, I cannot say.

**Sounder version (superseded by candidate B, see the follow-up):** `growth-candidate.test.mjs`. Length factor 16, so linear is 16 and quadratic 256, with the limit at 64: four times of room on each side. The short input is the minimum of 20 runs, taken first. The long input gets up to five attempts and passes at the first good one, since load only adds time. A control with a known quadratic expression proves that the check can fail.

Runs, one each and not a load test:
- real module: 5 of 5 pass.
- real module with `GROWTH_REPAIRED=1`: the three R4 inputs fail with ratios 210.6, 293.8 and 131.4, so it catches real quadratic code.
- `GROWTH_MODULE=./fix/ti-all.mjs GROWTH_REPAIRED=1`: 8 of 8 pass.

When it moves into the repository, drop the two environment variables and keep the three R4 inputs as normal cases, together with the R4.1 and R4.2 repairs.

## Clean
- Dependabot classification: quoted names, range titles, `4` to `4.1.0`, a two-entry group and an entry without `update-type` give the result spec 8.3 asks for.
- Landing: rank and `!` give one title; a comment in the notes is refused with its line; the template's own comments and a marker between `---` and the footer pass.
- `parseFooter`: the ordinary template footer and a mid-line opener keep the session. The spec row at `docs/spec.md:1204` is outdated, already assigned to #379.
- `replaceSection`: a missing section is inserted before a hidden comment tail (read). After an unclosed fence it is appended inside the fence (run); `checkpoint` refuses such a body earlier through the footer (read).

## Not covered
- `measureSyncMerge` and the `collect` functions against API routes: read only.
- `next`, `resolve-thread` and `checkpoint` beyond their calls into the shared parser.
- The growth candidate under load, and the full suite: another worker does both.

# Follow-up: second growth candidate

`growth-candidate-b.test.mjs` runs each input in a child process that `spawnSync` ends with SIGKILL after 10 seconds. It replaces the recommendation under question B.

**Correction to question B and to the first candidate.** The inputs for `unclosed quote` and `unclosed template` are one quote followed by plain letters. No version of those patterns is quadratic on them: with the end-of-text alternative removed, 100,000 letters still take 5 to 7 ms. Today's two tests, and the same two in `growth-candidate.test.mjs`, therefore cannot catch that regression. Candidate B follows the quote with escaped quotes, which gives a retry many places to start.

Rough sizing, one local run each on Windows, 100,000 repeats. "Quadratic" is measured at 16,000 repeats and multiplied by 39, the square of 6.25. These are not measurements for the record.

| Case | Real or repaired module | Quadratic version, estimate | How the quadratic version is built |
|---|---|---|---|
| `[/]` after `x = /` | 89 ms | 210 s | `(?:/\|[^\n]*)` becomes `/`, as before aae2ca7 |
| `=/[` | 107 ms | 176 s | the same, and `{0,200}` becomes `*`, as before c1fc5c1 |
| unclosed quote | 51 ms | 85 s | the `(?=\n\|$)` alternative removed; never in PR #471's history |
| unclosed template | 55 ms | 70 s | the `$` alternative removed; never in PR #471's history |
| R4.1 quotes | 100 ms (repaired) | 82 s | the real module |
| R4.1 backticks | 156 ms (repaired) | 55 s | the real module |
| R4.2 keys | 97 ms (repaired) | 87 s | the real module |

All seven quadratic versions were run through the candidate and ended at the limit with the case named. The four cases take about 1 second together on the real module, start-up included. After the kills no child process was left. Run on Windows only; `spawnSync` and SIGKILL are documented for Linux too. Imports: Node built-ins and `scripts/lib/config.mjs`.

Side result: with only the 200-character cap removed, both slash inputs stay fast (`=/[`: 137 ms at 100,000), because the later `[^\n]*` alternative already prevents the retries. The cap may be unnecessary, and with it the named limit for long classes. Not examined further.

Changed lines, from `final/make.mjs`, applied in this order with candidate B inlined in the existing test file:

| Repair | Module | Tests | Total |
|---|---|---|---|
| growth tests | 0 | +28 -20 | 48 |
| R4.1 | +2 -2 | +2 | 6 |
| R4.2 | +5 -4 | +1 | 10 |
| R4.3 | +2 | +8 | 10 |
| finding 1 | +1 -1 | +12 | 14 |
| all, as one diff | +10 -7 | +50 -19 | 86 |

The combined copy passes 120 of 120 (`final/run/`). The unmodified text to apply is `final/5/`.

Step count: no function offers one without a change. The character walk in `previousSignificant` could be counted if it were exported; the other repeated work happens inside the regex engine or a slice.
