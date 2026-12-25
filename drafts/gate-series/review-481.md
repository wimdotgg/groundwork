# Review of the #481 draft, round 1

Full text of the review by Gemini, 2026-12-25, recovered from the drafting session's record. Links to local files were reduced to their names. It judges the version before the repairs; line numbers belong to that version. Nobody has reviewed the repairs.

Verdict: `fail`

R1 (blocker) — `landing.mjs:9`, `landing.mjs:124-125`: `RAW_HEADING` misses closed comments or PIs before `## Release notes` on the same line, so `heading === -1` skips AC9 checks and returns `pass`. Inputs `<!-- secret -->## Release notes\n- Added secret.`, `<!---->## Release notes\n- Added secret.`, `[//]: # (hidden)\n<!-- x -->## Release notes\n- Added secret.`, and `<?pi?>## Release notes\n- Added secret.` all return `pass`, while `parseSections` extracts `"- Added secret."` for the first three into the squash body. Fix: match closed comments/PIs in `RAW_HEADING` (`/^[ \t>*+-]*(?:(?:<!--.*?-->|<\?.*?\?>|<!--|<\?)[ \t]*)*##[ \t]+Release notes\b/i`, keeping existing prefix chars) and only return `[]` when both `heading === -1` and `parseSections(pr.body).byName[RELEASE_NOTES] === undefined`.

R2 (should-fix) — `landing.mjs:17`: `LINK_DEFINITION` rejects `\` at end-of-line (`\\.` requires a char and `[^[\]\\]` excludes `\`), so a multi-line link definition ending its first line with `\` passes AC9 while CommonMark hides it. Input `[foo\\\nbar]: https://example.com "secret"\n## Release notes\n- Added x.\n` returns `pass`. Fix: allow trailing backslash with `\[(?:\\.|\\$|[^[\]\\])*(?:\]:|$)`.

R3 (should-fix) — `landing.mjs:38-41`: `hasReason` checks `!isHidden(line)` per line after `parseSections`, whose `stripCommentsAndFences` leaves unclosed `<!--` inside list items unstripped. Input `epicBody = "## Decisions\n- <!--\n#5 dropped\n"` with closed `not_planned` `#5` returns `pass` even though GFM hides `#5 dropped` inside the list item's unclosed HTML comment. Fix: track unclosed `<!--` across `decisions.split('\n')` and stop matching once open without a closing `-->`.

R4 (nit) — `landing.mjs:72`, `landing.mjs:135`: `facts.landing === undefined` throws `TypeError` instead of returning a `landing-unreadable` `GateResult` (and empty `task.url` or `prUrl` throws inside `createFailure`). Fix: guard `!facts.landing || !Number.isInteger(facts.landing.epic)` with `unreadable`.

Checks run:
- `node --test scripts/gate/landing.test.mjs` in `co-384b`: exit `0` (17/17 pass; `git diff --numstat 2949b74..76af64d`: 151 `landing.mjs`, 216 `landing.test.mjs`, 367 total).
- Hostile probes `probe.mjs` and `probe2.mjs`: exit `0`.
