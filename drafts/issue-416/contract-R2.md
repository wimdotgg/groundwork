# Part R, revised 15:24Z after the size report (wins over contract.md)

1. **No `on/ruleset.json`.** The On rulesets are derived from the kit's own `rulesets/*.json` (`loadDesiredState`), so they cannot drift and nothing new could ship. Differences, only for `main`: no `code_scanning` rule, `bypass_actors: []`. App ids: `resolvePlaceholders` for the bypass actors; export `assertKeeper` from `gate-rules.mjs` for the Gate checks, which refuses when the files name another App than the keeper. If any kit ruleset holds a `merge_queue` rule or `main` is not strict, refuse: this checkout is too old for On.
2. **A name that is already live** (compared without case, parents included): no file, no comparison of rules, one line: it exists, so it is not offered; after an earlier import that is right and the drill checks the live rules; otherwise pass `--name KIT=NAME`. Whether an import updates a ruleset of the same name or adds one is unproven (A19). A denied list still refuses. All five live: no file at all, exit 0.
3. Everything else as built: order of the checks, labels with `requireAgent`, merge settings, unread rows, `runForTarget` in `gw.mjs`, `GITHUB_API_URL`, the private-Apps text.
4. Look and `gate.yml`: no exception here. The refusal is right as long as Look says it; the repair belongs to Look (told the overseer).

Tests, `scripts/groundwork/on.test.mjs`, table-driven where cases only differ in one fact:
- the five files: names, numeric ids, equal to the kit apart from the named differences; organization and personal account; a queue or a non-strict `main` refuses;
- every missing condition refuses and writes no file and sends no POST: not installed, a blocker, no `checks.required`, another keeper, agent or owner, no Gate pass, renamed repository, denied rulesets or labels;
- a ruleset blocker of Look does not refuse; unread rows, merge settings (different, missing) and tag rulesets are printed; control characters in a live name come out escaped;
- `--name`: replaced, unknown kit, repeated kit, bad characters, two equal names, a live name in other case; old files are removed;
- `--create-labels`: only the missing ones, after the checks, refused for a foreign token; without it no POST;
- `gw on`: usage, wrapper run with `GITHUB_REPOSITORY`, `GITHUB_API_URL` refuses with and without a token, a token for another repository goes through the wrapper, the private-Apps text only on that failure.
`gw.test.mjs`: refusal in a project.

Limit: 385 changed lines in all, so that a review repair still fits. If honest tests do not fit, stop with the number; do not squeeze lines and do not drop a case above.

Conditions, 15:27Z: one test fixes the whole resulting `main` ruleset as a literal; a live name is printed as "live, not compared", only the drill proves its rules.
