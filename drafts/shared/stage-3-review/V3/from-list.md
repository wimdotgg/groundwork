# For #379: staged wording in `docs/spec.md` at dff2bcf

## Stage 3 passages that must become present rules
| Line | Task | Present rule |
|---|---|---|
| 372 | #374 | `loadHotspots` throws `ConfigError` naming the file and entry for `*`, `?`, `{`, `}`, empty or blank paths. Drop "From #374". |
| 595 | #373 | `test-integrity` scans each hunk lexically; any added `skip:` or `todo:` key on a `testGlobs` path fails. Drop "from #373"; "today's `suppressionPatterns`" becomes "`suppressionPatterns`". |
| 617 | #372 | The Dependabot update type comes from the `updated-dependencies` commit trailer. Add: an unknown trailer key counts as malformed; 250 or more commits are refused. |
| 618 | #372 | Every commit is by `dependabot[bot]`, and a rename by someone else refuses the exemption. Drop "as today". |
| 953 | #377 | Delete "Today the Stop and PreCompact hook commands exit 1...". The exact `--auto` command exits 0 with a setup hint when no client ID or key source is configured. |
| 956 | #377 | The wrapper skips the exact `--auto` command without credentials. Add: a State field with an unclosed comment or fence is refused before any push. |
| 961 | #372 | Dependabot entries use the commit-trailer classification. Drop "as today". |
| 1131 | #374 | Throws `ConfigError` for a glob or empty path. |
| 1156 | #374 | Delete "Today an unclosed `<!--` is live text". A line-start opener hides the rest; a mid-line one is literal. Add: `<!-->` and `<!--->` are complete comments and hide nothing after them. |
| 1157 | #374 | Text hidden by an unclosed line-start comment is masked. |
| 1158 | #374 | Same. |
| 1168 | #374 | Same. Add: a missing section is inserted before the hidden tail. |
| 1282 | #372 | Delete "Dependabot update type is the largest semver jump over every `from <a> to <b>` pair in title and body". It comes from the commit trailers; title and table pairs only cross-check it (8.3). |
| 1284 | #373 | Each hunk is scanned lexically, totals are per file, and any added `skip:` or `todo:` key on a `testGlobs` path fails (8.2). |
| 1412 | #377 | Delete "Today both hook commands exit 1...". The wrapper skips them with exit 0 and a hint; explicit commands fail. |

#375, #376, #464 and #467 left no "From #N" wording.

## The two passages named in the brief
- `parseFooter`, line 1204: needs the change `issues/379.md` asks for. Rule: the footer is read from visible text only, must be the single one and stand at the end; a second footer, visible or in an unclosed comment or fence, gives no session. Its caller list also misses `resolve-thread` and `review-queue`. Add a row for `footerRefusal(body, number)`: a one-line diagnosis and repair, null when the footer is valid.
- 8.2, line 595: needs a change. It names only empty replacements and unreachable declarations. Add the three limits accepted in PR #471: two slow inputs that can stall the author's own job, and a removed test that passes unseen after an unmatched slash. Also state that `{ skip }` shorthand and `options.skip = true` are not detected (ran both: pass), and that data keys such as `findMany({ skip: 10 })` or `"todo": 1` in a fixture do fail (ran both).

## Outside stage 3: still open, must stay
| Line | Waits for |
|---|---|
| 531, from "Landing tasks #426 and #440" | #426, #440, #384 |
| 536, last sentence | #370 |
| 795 | #389 and #426 |
| 857 | #426 and #427 |
| 858 | #370 |

## Outside stage 3: tasks already merged, wording stale
Stage 2 tasks, all done per `issues/334.md`. Check first whether PR #466 (#370) already changes them.
| Line | Task | Present rule |
|---|---|---|
| 358 | #367 | The planner creates `epic/E`, the `plan/E` PR and the draft landing PR. |
| 525 | #364 | `pr-size` counts only the non-`main` delta. |
| 526 | #364 | Drop the task number after "exempt from the size cap". |
| 527 | none | "As today" in the approval column: name the rule. |
| 529 | #442 | Drop "True since #442". |
| 531, "From #363 ... before #363" | #363 | `main` reaches `epic/334` through the validated `sync/334` PR. |
| 1430 | #364 | Drop "from #364". |

`AGENTS.md` has the same stale wording at 60 (#367), 121 (#365), 177 and following (#367, #363) and 183 (#364). It is not in the Touches of #379.

"Today's three constants" at line 940 describes the admin grants seam and belongs to no stage 3 task. The dated change log from line 1515 on is history and stays.
