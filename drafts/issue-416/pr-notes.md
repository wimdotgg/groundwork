# Notes for the three PRs (#416, #604, #605)

## Every PR
- Built on drafts #588, #393, #559, #395, #564, #578 and the ruleset of #598. At the claim: rebuild on the live epic, read what changed, full suite.
- #416 and #605: say in the PR that nothing calls the module yet. `gw on` comes with #604, `gw drill` with #609.

## Unproven, only a live run or the owner can show it
| Point | Where it is proven |
|---|---|
| GitHub accepts the import files, on an organization and on a personal account | #396 (A19), #419, #428 |
| What an import does with a name that exists (A19) | answered in #396: GitHub refuses it ("Name must be unique") and creates nothing. For a live name this task offers no file, so nothing changes here |
| Which merge settings and which part of a ruleset the agent App can read in a foreign project | #419, #428 |
| A refusal by a rule starts with `Repository rule violations found` | first live drill, #419 |
| `/issue-types` answers with a list on a personal account; denied means the drill refuses before any write | #419, #428 |
| The agent App may set the issue type, and GitHub shows it its own bypass status | #419 |
| `gw on` and the drill end to end in a project with Gate | after #399, #409 and #609 |

## Steps that need the owner's login
1. Install both Apps on the project; on another account only after the decision of #419.
2. Environment `main` with the key of the keeper App, then `GATE_MODE` = `active`.
3. Import each file: `https://github.com/OWNER/REPO/settings/rules`, New ruleset, Import a ruleset.
4. Read the bypass list of every existing `v*` tag ruleset: the keeper App needs a place in it, or no release can be tagged.
5. Change the merge settings that `gw on` lists.
6. After a failed drill: set the named rulesets to Disabled. Delete a tag that went through, and `epic/N` of #609.

## Known limits
- `main` has no bypass actor: when Gate is broken, the owner disables the ruleset. The owner's own PR on a protected path cannot be approved by the owner.
- Whether the agent App could skip the rules of `main` is not visible to it; only the merge attempts of #609 prove that it cannot.
- Two drills started at the same moment can make double issues; the next run names them.
- Look needs the repair in #409, or it blocks every project that has our `gate.yml`.
- `token.mjs` itself follows `GITHUB_API_URL` (known from #415); `gw on` refuses such a value before it starts the wrapper.

## For later tasks
- #409 AC4 and spec 14.5 name `.github/groundwork/on/ruleset.json`: that file does not exist, the rules are derived from `rulesets/`.
- #408: `gw on` in spec 13, the files in section 3.
- #399: neither `scripts/groundwork/` file ships, so nothing to add to `KIT_PATHS` (F15 is settled).
- Settled in #604: `createMissingLabels` moved to `scripts/lib/settings.mjs`, so #436 only deletes.
