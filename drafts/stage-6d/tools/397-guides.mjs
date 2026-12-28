// node 397-guides.mjs CHECKOUT: #397, the guides without the old checks, the label automation and `no-issue`. Its last commit.
// Written on the end of the row with #419. #389, #408 and #427 change some of these lines before: a place that no longer fits is named, nothing is written then.
import { Tree } from './lib.mjs';

const tree = new Tree(process.argv[2], '397 guides');
const SPEC = 'docs/spec.md';
const AGENTS = 'AGENTS.md';
const WORKFLOW = 'docs/workflow.md';
const edit = (file) => (before, after) => tree.replace(file, before, after);
/** Replaces the whole line that starts with `start`; null takes it out. */
const line = (file, start, after) => {
  const hits = tree.text(file).split('\n').filter((text) => text.startsWith(start));
  if (hits.length !== 1) tree.problems.push(`${file}: ${hits.length} lines start with ${JSON.stringify(start.slice(0, 100))}`);
  else tree.replace(file, `${hits[0]}\n`, after === null ? '' : `${after}\n`);
};

const agents = edit(AGENTS);
agents('The guard does not replace the `issue-format` or `PR metadata` checks.', 'The guard does not replace `issue-format` or Gate.');
agents("without the owner's `integrity-exception` label (8.2)", "without the owner's integrity exception (7.2)");
agents('`PR metadata` fails a standalone or hotfix PR whose base is not `main` and validates the Epic branch pairs in spec 7.1', 'Gate fails a standalone or hotfix PR whose base is not `main` and validates the Epic branch pairs in spec 7.1');
line(AGENTS, '| Delete or skip tests, lower thresholds', "| Delete or skip tests, lower thresholds or add suppressions without an integrity exception | Gate runs the rule in `scripts/ci/test-integrity.mjs` and passes only with the owner's line for each file it refuses (7.2). Patterns and globs: `testIntegrity` in `.github/groundwork/config.json`. |");
line(AGENTS, '| Apply labels reserved for the owner', '| Apply labels reserved for the owner | Nothing takes such a label off. It counts only when its actor in `labelActors` (`.github/groundwork/config.json`) applied it: `validLabels` in `scripts/lib/trust.mjs` makes `next`, Gate, `inbox` and `deriveStatus` (`scripts/lib/issue-model.mjs`) ignore any other. |');
agents('`Check` green, tests added', 'Gate and the project checks green, tests added');
agents('`size-exception`, `no-issue`, `integrity-exception`. Never apply them; `protected-labels` strips them and the gates ignore them.', '`size-exception`, `integrity-exception`. Never apply them; one from anyone else counts for nothing.');
agents('(`PR metadata` fails on them)', '(Gate fails on them)');
agents('on an Epic in `legacyEpics` (#334); until #389 `PR metadata` asks for it on every Epic as well.', 'on an Epic in `legacyEpics` (#334).');
line(AGENTS, '- Being built (#340) and inert', '- Gate is the one required check: `Gate` on `main`, `Gate (epic)` on `epic/*`, posted by the keeper App. The project checks in `checks.required` count inside it. Contract: [spec 7.2](docs/spec.md#72-gate).');
agents("only the owner's `size-exception` lifts it", "only the owner's size exception (7.2) lifts it");

const workflow = edit(WORKFLOW);
workflow('`pr-size` treats Epic pair branches differently once `PR metadata` accepts their contract:', 'The size rule of Gate treats Epic pair branches differently once their contract holds:');
workflow('an owner `size-exception` can turn overages into warnings', "the owner's size exception lets more pass");
workflow('`size-exception` does not lift the cap', 'no exception lifts the cap');
workflow(' While `PR metadata` is a required check (here until #389, in a project until its own switch to Gate), also apply the `accepted` label to the Epic, because that check asks for it.', '');
line(WORKFLOW, 'Gate, one check that will replace', "Gate decides alone: `Gate` on `main` and `Gate (epic)` on `epic/*` are the only required checks. It judges only while the repository variable `GATE_MODE` is `active`; you set that variable, no session does ([runbook](overhaul/cutover-gate.md)). The project's own checks run as before: Gate reads their names from `checks.required` and passes only when each has passed. The old checks and the automation that took labels off are gone since [#397](https://github.com/wimdotgg/groundwork/issues/397).");

line('docs/plans/README.md', 'The owner approves the current head of the `plan/E` PR', 'The owner approves the current head of the `plan/E` PR, then it merges. The children can start when the file on `epic/E` is that approved version.');
tree.replace('.claude/skills/groundwork-planner/SKILL.md', ' Until #389 the owner also applies `accepted` to the Epic for `PR metadata`.', '');
tree.replace('.claude/skills/groundwork-worker/SKILL.md', '- `Check` green, tests added.', '- Gate and the project checks green, tests added.');

const runbook = edit('docs/overhaul/cutover-gate.md');
runbook('The old jobs run until #397, so the old rules work again at once. No check enforces the second-agent review then: no session enqueues a PR without one.',
  `On \`main\` the old jobs run until #440, so there the old rules work again at once. No check enforces the second-agent review then: no session enqueues a PR without one.

**\`epic/*\` after #397, until #440.** \`epic/334\` has no old jobs any more. Step 1 above still writes the old checks into both rulesets, so every PR into \`epic/334\` waits for checks that nobody posts. When Gate can be repaired, prefer "Broken Gate" below: \`epic/334\` just waits. Otherwise bring the jobs back:
1. Agent: \`W gh issue reopen 397\`, claim it, \`git revert SQUASH_OF_397\` on its branch, PR into \`epic/334\` with the title \`revert(ci): bring the old checks back\`. The project checks have to be green, and another session reviews it. Its old jobs prove nothing: they take their scripts from the base, where three have no command line any more and pass without judging, and \`Check\` fails because \`check-results.mjs\` is gone.
2. Owner: approve that head, then [Rules](https://github.com/wimdotgg/groundwork/settings/rules), \`epic-branches\`, **Enforcement status -> Disabled**, save.
3. Agent: merge that one PR and nothing else.
4. Owner: the same page, **Active**. That changes no check: the old three stand in it since step 1 above. Agent: read them back on \`epic/*\`.
5. Agent: \`W gh pr update-branch N\` for every open PR into \`epic/334\`, and link one run of each old job that judged.

No exception is needed while the ruleset is off. When Gate still answers, leave the ruleset on and merge the revert under Gate instead, before step 1 of the way back: that needs the owner's size exception and one integrity exception, for \`scripts/groundwork/repository-files.test.mjs\`. Afterwards #397 is done again, with its exceptions.`);

const spec = edit(SPEC);
spec('caller: verify, security, test-integrity, scripts, settings-plan; aggregate `Check`', 'caller: verify, security, scripts, settings-plan');
line(SPEC, '    pr-metadata.yml               `PR metadata`', null);
line(SPEC, '    protected-labels.yml', null);
spec('test-integrity.mjs check-results.mjs\n          protected-labels.mjs settings-plan.mjs', 'test-integrity.mjs\n          settings-plan.mjs');
spec('second-agent review, and the required `Check`, `PR metadata` and `pr-size` checks.', 'second-agent review, and Gate.');
spec('**Definition of Done** (checked by `PR metadata` and the reviewer)', '**Definition of Done** (checked by Gate and the reviewer)');
spec('- `Check` green; tests added;', '- Gate and the project checks green; tests added;');
spec('`next` ranks it first, `PR metadata` accepts it without an accepted epic', '`next` ranks it first, Gate accepts it without an approved plan');
spec('Readiness of an Epic in `legacyEpics`. While `PR metadata` is a required check (here until #389), it asks for the label on every Epic as well |', 'Readiness of an Epic in `legacyEpics` |');
line(SPEC, '| `no-issue` | you only |', null);
spec('| PR may exceed size limits |', "| Counts for nothing by itself: the exception is a line in your approving review (7.2) |");
spec('| PR may trip `test-integrity` (8.2) |', '| The same |');
spec('`accepted`, `priority:*`, `size-exception`, `no-issue`, `integrity-exception` map to you', '`accepted`, `priority:*`, `size-exception`, `integrity-exception` map to you');
spec(" `protected-labels` removes any of these when applied by another actor, and comments why. Logins compare case-insensitively.", ' Logins compare case-insensitively.');
line(SPEC, 'That removal is hygiene, not the gate', 'Nothing removes a label that another actor applied. Every consumer of a protected label (`issue-model`, Gate) treats it as valid only when the latest `labeled` event for it in the issue or PR timeline has the required actor.');
{
  const text = tree.text(SPEC);
  const start = text.indexOf('`no-issue` is honored only by the stateless freshness rule');
  if (start === -1) tree.problems.push('docs/spec.md: the paragraph on no-issue is gone');
  else tree.texts.set(SPEC, text.slice(0, start) + text.slice(text.indexOf('\n\n', start) + 2));
}
spec("PRs cannot satisfy `PR metadata` (no accepted issue)", 'PRs cannot satisfy Gate (no approved issue)');
spec("| `PR metadata` recomputes the merge: only", '| Gate recomputes the merge: only');
spec("capped at 400 lines and 20 files; while `PR metadata` is required, needs E's own `accepted`; no closing keyword.", 'capped at 400 lines and 20 files; no closing keyword.');
spec("| Now; `pr-size` counts only the non-`main` delta, and `size-exception` cannot lift its cap |", '| Now; the size rule counts only the non-`main` delta, and no exception lifts its cap |');
spec("one `Epic: #E` line; while `PR metadata` is required, needs E's own `accepted`; no closing keyword;", 'one `Epic: #E` line; no closing keyword;');
spec(' While `PR metadata` is a required check, an Epic with an approved plan needs that label too, or its children, syncs and landing stay red.', '');
spec('stays in the body because `PR metadata` needs it', 'stays in the body because Gate needs it');
spec("a PR's workflow YAML comes from the PR, while validators come from its base, here `epic/E`. A child can change the checks that judge it", "a PR's workflow YAML comes from the PR, while Gate comes from `main`. A child can change the project checks that count for it");
spec("Children are judged by the validators at `epic/E`'s head, so a rule changed on `main` reaches them only with the next `sync/E`: after such a change, sync before you merge more children. While `PR metadata` is required, a sync needs `accepted`, so an Epic whose branch is older than the change is accepted first and synced before its first child. Under Gate the approved plan counts instead, and `accepted` only for `legacyEpics` (7.2).", 'Gate judges children with the rules on `main`; a project check changed on `main` reaches them only with the next `sync/E`. The approved plan counts, and `accepted` only for `legacyEpics` (7.2).');
line(SPEC, '12. **Pair integrity:**', '12. **Pair integrity:** the integrity rule has no Epic pair handling. A sync that carries a test deletion already approved on `main`, or a landing that contains an excepted child, is refused and needs your integrity lines on that PR.');
spec(' While PR metadata is required, you also apply accepted to #50.', '');
line(SPEC, 'Gate is one check that judges a PR against this contract.', "Gate is one check that judges a PR against this contract, and the only required one: `Gate` on `main`, `Gate (epic)` on `epic/*`. #389 switched it on here; #397 removed the old jobs `Check`, `PR metadata` and `pr-size` and the automation that took labels off. Two known faults went with them, not repaired but without a subject: a late label event that removed a newer label of yours (C7), and `Check` staying green after you took `integrity-exception` off (C10). The project's own checks stay, as inputs to Gate.");
spec("Gate is inert unless `GATE_MODE` is `shadow` or `active`, and only you set it, here in #389.", 'Gate is inert unless `GATE_MODE` is `shadow` or `active`, and only you set it.');
spec(' `active` is the cutover value. Until then `Check`, `PR metadata` and `pr-size` still decide.', ' `active` is the value that decides.');
spec('has the way back to the old checks and, under "Broken Gate", the repair with one ruleset off.', 'has, under "Broken Gate", the repair with one ruleset off.');
spec('Gate replaces them, and `Check` would block a PR whose integrity exception Gate accepts.', 'Gate replaced them.');
spec(' The label `no-issue` does not count in Gate.', '');
line(SPEC, 'Only `protected-labels` uses `pull_request_target`', 'No workflow uses `pull_request_target`. Every PR job is read-only and uses `pull_request`.');
tree.cut(SPEC, 'Until #389 applies the files, the live rulesets require the three jobs below', 'Code scanning results are required through the ruleset');
line(SPEC, '| `test-integrity` | local script | PR only', null);
line(SPEC, '| `Check` | `scripts/ci/check-results.mjs` |', null);
spec('`test-integrity` scans each hunk lexically', 'The integrity rule (`scripts/ci/test-integrity.mjs`, run by Gate) fails a diff that deletes or skips tests, lowers a coverage or lint threshold, or adds a suppression (patterns in `config.json`), unless your approving review names the file (7.2). It scans each hunk lexically');
line(SPEC, '`test-integrity`, `settings-plan` and `Check` check out', '`settings-plan` checks out its script, `scripts/lib/` and `.github/groundwork/config.json` from the **base** commit (`github.event.pull_request.base.sha`), so a PR cannot change the rules it is judged by; on `merge_group` and `push` it uses the event\'s own commit. The workflow YAML comes from the PR. Changes to it need your CODEOWNERS approval on a PR to `main`; a child to `epic/E` instead receives that review at the Epic landing (7.1).');
line(SPEC, '`PR metadata` reads the voiding events', null);
spec('### 8.3 `pr-metadata.yml`', '### 8.3 Metadata and size rules');
{
  const cut = tree.cut(SPEC, '### 8.3 Metadata and size rules\n', '`PR metadata` fails unless:');
  if (cut !== '') spec('`PR metadata` fails unless:', `### 8.3 Metadata and size rules

Gate runs both rules (\`scripts/ci/pr-metadata.mjs\`, \`scripts/ci/pr-size.mjs\`) from \`main\`, with the policy in \`scripts/gate/metadata.mjs\`. No workflow runs them by themselves.

The metadata rule fails unless:`);
}
spec('under an epic with a valid `accepted`, a hotfix, or a standalone task', 'under an Epic with an approved plan (or a valid `accepted` when it is in `legacyEpics`), a hotfix, or a standalone task');
{
  const cut = tree.cut(SPEC, "; a valid `no-issue` whose latest `labeled` event is later than the head's arrival in this PR", ' The Dependabot update type comes from the `updated-dependencies` trailer');
  if (cut !== '') spec(' The Dependabot update type comes from the `updated-dependencies` trailer', '. The Dependabot update type comes from the `updated-dependencies` trailer');
}
spec('only commits that count as its own (7.2, here without clean base updates)', 'only commits that count as its own (7.2)');
spec('`pr-size` fails when changed lines', 'The size rule fails when changed lines');
spec('unless a valid `size-exception` is present. A contract-valid', 'unless your approving review has the size line (7.2). A contract-valid');
spec('with no exclusion globs; `size-exception` never lifts this cap', 'with no exclusion globs; no exception lifts this cap');
spec('Exempt by the same rule as `PR metadata` (section 5)', 'Exempt by the same rule as the metadata rule (section 5)');
spec('so `plan-lint`, `next` and `PR metadata` check parent and depth instead', 'so `plan-lint`, `next` and Gate check parent and depth instead');
line(SPEC, '| `protected-labels.yml` | `issues`: labeled;', null);
spec("so they are part of groundwork's own `Check` without a cross-workflow dependency", 'so `scripts` covers them without a cross-workflow dependency');
spec(' Optional `eventPolicies` holds at most the exact `active` `protected-labels-events` policy:', ' groundwork declares no `eventPolicies` since #397; a project may still hold the old one, so the loader keeps accepting it: at most the exact `active` `protected-labels-events` policy,');
spec(' `PR metadata` checks only `## State` for leftover placeholders', ' Gate checks only `## State` for leftover placeholders');
spec(' The label rules stay until their own tasks: `protected-labels` strips labels until #397, and `accepted`, `labelActors` and `validLabels` hold until #440.', ' The rows `pr-metadata.yml` and `protected-labels.yml` stay in `KIT_PATHS` for good: they are what removes the files from a project. `accepted` holds until #440.');
spec("(default `true`; `check-results` exports `false` because its job has no `GITHUB_TOKEN`, 8.2), and ends with", '(default `true`). `pr-metadata`, `pr-size` and `test-integrity` have no command line: Gate imports them. Every other one ends with');
spec('The three actor scripts (`issue-format`, `protected-labels`, `failure-alert`)', 'The two actor scripts (`issue-format`, `failure-alert`)');
spec('*   issue: IssueFacts|null, noIssueLabeledAt: string|null, headArrivedAt: string|null, files:', '*   issue: IssueFacts|null, files:');
{
  const cut = tree.cut(SPEC, '; headArrivedAt: the newest arrival on the PR branch (repository activity timestamp', '; action: the payload action, `synchronize` and `reopened` void no-issue */');
  if (cut !== '') spec('; action: the payload action, `synchronize` and `reopened` void no-issue */', ' */');
}
line(SPEC, '/** @typedef {{ eventName: string, needs: Record<string', null);
{
  const cut = tree.cut(SPEC, '/** @typedef {{ eventName: string, action: string|null, number: number|null, label: string|null, sender', '/** @typedef {{ eventName: string, workflowPath: string');
  if (cut.trim().split('\n').length !== 1) tree.problems.push('docs/spec.md: the typedef of ProtectedLabelsFacts is no longer one line');
}
{
  const cut = tree.cut(SPEC, 'repository activity for the PR branch (`/activity?ref=refs/heads/<branch>`, paginated) when `no-issue`', 'PR files for Spikes and plans; nearest-Epic');
  if (cut === '') tree.problems.push('docs/spec.md: the row pr-metadata has changed');
}
{
  const cut = tree.cut(SPEC, ' `no-issue` never exempts a `synchronize` or `reopened` run', ' Dependabot update type comes from the commit trailers (8.3)');
  if (cut === '') tree.problems.push('docs/spec.md: the row pr-metadata has changed');
}
spec('labels read live from the issue; `PR metadata` pair facts', 'pair facts of the metadata rule');
line(SPEC, '| `check-results` | any |', null);
line(SPEC, '| `protected-labels` | `issues`: labeled;', null);
spec('The guard does not replace `issue-format` or `PR metadata`.', 'The guard does not replace `issue-format` or Gate.');
spec('without a `size-exception` escape, and a valid `epic/E` landing has no cap (7.1) | `pr-size` |', 'and no exception lifts that, and a valid `epic/E` landing has no cap (7.1) | Gate |');
spec('| Hierarchy depth | 2 (3 via intermediate Feature) | `plan-lint`, `next`, `PR metadata` |', '| Hierarchy depth | 2 (3 via intermediate Feature) | `plan-lint`, `next`, Gate |');
spec('(7.1) | `PR metadata`, claim ref |', '(7.1) | Gate, claim ref |');

tree.finish({ pattern: /protected-labels(?!-events)|`?PR metadata`?|`pr-size`|`Check`|no-issue|check-results/,
  known: [[/^docs\/(?:runs|overhaul|decisions|plans\/\d)|^CHANGELOG/, 'history'], [/^docs\/setup|^docs\/adopt/, '#438 writes them new'], [/^(?!docs\/|AGENTS|README|\.claude)/, 'code and test data'],
    [/^docs\/spec\.md: (?:- 20\d\d|\| [VD]\d|\d+[.:] |Status: )/, 'history'], [/#397 removed the old jobs|eventPolicies|have no command line/, 'says what is gone, or names a rule file'], [/KIT_PATHS|gate-rules|requiredChecks|Never|never holds/, 'names what a project may still have']] });
