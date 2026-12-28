> Saved 2026-12-28 from the worktree of `p416-1`, for #419, #428 and #431. The `gw on` texts are copied from the source, not from a run.

# `gw on`: every line of a run that goes through, in order

From `scripts/groundwork/on.mjs` (`planOn`). `<...>` is filled in; a section without rows prints `  none`. Exit 0, on stdout.

```text
ruleset files:
  <checkout>\.artifacts\on\<owner>\<repo>\<kit>.json
to import them, the owner opens https://github.com/<owner>/<repo>/settings/rules, New ruleset, Import a ruleset, one file at a time; then the drill of docs/adopt.md, with the same --name
way back: set these names to Disabled at https://github.com/<owner>/<repo>/settings/rules, repair, then run Look again
names:
  "groundwork-<kit>"
left out of the names, because these are the project's own and stay on: "<name>"
live rulesets, untouched:
  "<name>" | target: "<target>" | enforcement: "<enforcement>"
merge settings to change by hand:
  <key> | wanted: "<value>" | live: "<value>" or unreadable | https://github.com/<owner>/<repo>/settings
labels the project lacks, --create-labels creates them:
  "<label>"
Look could not read, for the owner to check:
  WHAT <...>
the rulesets, workflows, labels, environments and deploys of the project stay as they are
```

Lines that differ by case:
- No file to write, all names live: `nothing to import; next is the drill of docs/adopt.md, with the same --name`, then the section `live rules of main and the release tags:` with `  they hold for the agent App` or `  not proven: "<reason>"`. Neither stops the run.
- `left out of the names, ...` comes only when a chosen name lacks the prefix `groundwork-`.
- A live ruleset with a chosen name: ` | live, not compared: only the drill proves its rules. If no earlier import made it, pass --name <kit>=NAME`.
- Another live tag ruleset: ` | the keeper App also needs a place in its bypass list, or no release can be tagged: the owner reads that list`.
- With `--create-labels`: the section is `labels created:`, and the last line is `the rulesets, workflows, environments and deploys of the project stay as they are, and its existing labels are unchanged`.

## Refusals: exit 1, on stderr, first line `on refused`, then `<what>; <next>`
```text
the target is not OWNER/REPO; pass its name on GitHub
--name got "<kit>", which is no kit ruleset or came before; use KIT=NAME with each of <kits> at most once
--name cannot use "<name>"; use 1 to 100 letters, digits, spaces, dots, underscores and hyphens, a letter or digit first
two rulesets would have the name "<name>"; pass another --name
GH_TOKEN belongs to <login>, not to <agent>[bot]; unset GH_TOKEN and rerun, because the command then starts itself through the wrapper
could not read the <what> of <target>: <reason>; check the access of the agent App, then rerun
<target> is now "<full name>"; rerun with that name
groundwork is not installed on the default branch of <target>; merge the pull request of gw install first
.github/groundwork/config.json of the project is not valid JSON; repair it on the default branch, then rerun
checks.required in .github/groundwork/config.json of the project names no checks; name the checks that Gate has to wait for there, then rerun
<group>.<key> of the project is "<theirs>", of this checkout "<ours>"; rerun from the checkout that the project was installed from
Look found what stops On:
<rows>; 
repair each as its NEXT says, unset GH_TOKEN, then rerun
Gate has passed none of the newest pull requests of the project (<n> read), so the rules would stop every merge; in this order: the environment with the key of the keeper App, GATE_MODE active, one pull request that Gate passes, then this command and the import
too old or altered checkout: a merge queue, or a main that does not strictly require Gate; rerun from a newer, unchanged groundwork checkout
no live ruleset has the name "<name>", and a new one needs a name that begins with groundwork-; pass a name with the prefix, for example --name <kit>=groundwork-<kit>-2
```
