// node 397-guides.mjs CHECKOUT: #397, the guides without the old checks, the label automation and `no-issue`. Its last commit.
// The guides ship to projects: each sentence holds in groundwork and in a project before and after its own switch to Gate.
// Written on #427. A place that no longer fits is named, nothing is written then.
import { Tree } from './lib.mjs';

const tree = new Tree(process.argv[2], '397 guides');
const SPEC = 'docs/spec.md';
const AGENTS = 'AGENTS.md';
const WORKFLOW = 'docs/workflow.md';
const SKILLS = '.claude/skills/groundwork-';
const OWN_FILES_TEST = 'scripts/groundwork/own-files.test.mjs';
const DONE = 'The checks the live rulesets require (Gate, after the switch) green';
const PLAN_LINK = '[#397](https://github.com/wimdotgg/groundwork/issues/397)';
const edit = (file) => (before, after) => tree.replace(file, before, after);
/** Replaces the whole line that starts with `start`; null takes it out. */
const line = (file, start, after) => {
  const hits = tree.text(file).split('\n').filter((text) => text.startsWith(start));
  if (hits.length !== 1) tree.problems.push(`${file}: ${hits.length} lines start with ${JSON.stringify(start.slice(0, 100))}`);
  else tree.replace(file, `${hits[0]}\n`, after === null ? '' : `${after}\n`);
};

const agents = edit(AGENTS);
agents('The guard does not replace the `issue-format` or `PR metadata` checks.', 'The guard does not replace `issue-format` or the required checks.');
agents('`PR metadata`, and Gate with the same rule, fails a standalone', 'Where the live rulesets require it, Gate fails a standalone');
line(AGENTS, '| Delete or skip tests, lower thresholds', "| Delete or skip tests, lower thresholds or add suppressions without the owner's integrity exception | Where the live rulesets require it, Gate runs the rule in `scripts/ci/test-integrity.mjs` and passes a file it refuses only with the owner's line for that file (7.2). Elsewhere: none, text only. Patterns and globs: `testIntegrity` in `.github/groundwork/config.json`. |");
line(AGENTS, '| Apply labels reserved for the owner', '| Apply labels reserved for the owner | Nothing takes such a label off. `validLabels` in `scripts/lib/trust.mjs` makes `next`, the rules Gate runs, `inbox` and `deriveStatus` (`scripts/lib/issue-model.mjs`) ignore one that anyone but its actor in `labelActors` (`.github/groundwork/config.json`) applied. The two exception labels count for nothing in Gate (7.2). |');
agents('required checks green, tests added', `${DONE}, and the project checks green, tests added`);
agents('`size-exception`, `no-issue`, `integrity-exception`. Never apply them; `protected-labels` strips them and the gates ignore them.',
  '`size-exception`, `integrity-exception`. Never apply them. Nothing takes one off; the scripts and Gate ignore one that anyone else applied.');
agents('(`PR metadata` fails on them)', '(Gate fails on them)');
agents('; where `PR metadata` is still a required check, it asks for it on every Epic as well.', '.');
agents('(#389); `Check`, `PR metadata` and `pr-size` still run there, may be red, and decide nothing.', '(#389). #397 removed the old jobs `Check`, `PR metadata` and `pr-size`. The project checks in `checks.required` count inside Gate.');
agents('starts with Gate off and those three checks required, until its own switch;', 'starts with Gate off and is judged by the checks its own rulesets require until its own switch;');
agents('The labels count only for the three old checks.', 'The labels of the same names count for nothing.');

const workflow = edit(WORKFLOW);
workflow('`pr-size` treats Epic pair branches differently once `PR metadata` accepts their contract:', 'The size rule of Gate treats Epic pair branches differently once their contract holds:');
workflow('your size exception can turn overages into warnings: where Gate decides a line in your approving review ([7.2](spec.md#72-gate)), elsewhere the label `size-exception`',
  'where Gate decides, a size line in your approving review lets a larger PR pass ([7.2](spec.md#72-gate))');
workflow(' While `PR metadata` is a required check (in a project until its own switch to Gate; no longer in `groundwork`), also apply the `accepted` label to the Epic, because that check asks for it.', '');
workflow("merge on a green Gate where required, on the three old checks in a project made by `bootstrap` before its switch, and under an adopted repository's own rules until On.",
  'merge on a green Gate where the live rulesets require it. Before its switch a project made by `bootstrap` is judged by the checks its own rulesets require, and an adopted repository by its own rules until On.');
workflow(`; the three old jobs still run there and decide nothing until ${PLAN_LINK} removes them with the protected-label automation.`,
  `. ${PLAN_LINK} removed the three old jobs and the automation that took labels off.`);

tree.replace('docs/plans/README.md', " Where `PR metadata` is still a required check, it also asks for the owner's `accepted` label on the Epic.", '');
tree.replace(`${SKILLS}planner/SKILL.md`, ' Where `PR metadata` is still a required check, the owner also applies `accepted` to the Epic.', '');
tree.replace(`${SKILLS}worker/SKILL.md`, '- Required checks green, tests added.', `- ${DONE}, and the project checks green; tests added.`);

const runbook = edit('docs/overhaul/cutover-gate.md');
runbook('The old jobs run on `epic/*` until #397 and on `main` until #440, so the old rules work again at once. No check enforces the second-agent review then: no session enqueues a PR without one.',
  `On \`main\` the old jobs run until #440, so there the old rules work again at once. No check enforces the second-agent review then: no session enqueues a PR without one.

**\`epic/*\` after #397, until #440.** \`epic/334\` has no old jobs any more. Step 1 above still writes the old checks into both rulesets, so every PR into \`epic/334\` waits for checks that nobody posts. When Gate can be repaired, prefer "Broken Gate" below: \`epic/334\` just waits. Otherwise bring the jobs back:
1. Agent: \`W gh issue reopen 397\`, claim it, \`W git revert SQUASH_OF_397\` on its branch, PR into \`epic/334\` with the title \`revert(ci): bring the old checks back\`. The project checks have to be green, and another session reviews it. Its old jobs prove nothing: they take their scripts from the base, where three have no command line any more and pass without judging, and \`Check\` fails because \`check-results.mjs\` is gone.
2. Owner: approve that head, then [Rules](https://github.com/wimdotgg/groundwork/settings/rules), \`epic-branches\`, **Enforcement status -> Disabled**, save.
3. Agent: merge that one PR and nothing else.
4. Owner: the same page, **Active**. That changes no check: the old three stand in it since step 1 above. Agent: read them back on \`epic/*\`.
5. Agent: \`W gh pr update-branch N\` for every open PR into \`epic/334\`, and link one run of each old job that judged.

No exception is needed while the ruleset is off. When Gate still answers, leave the ruleset on and merge the revert under Gate instead, before step 1 of the way back: that needs the owner's size exception and an integrity exception for each file that Gate names: \`docs/spec.md\`, \`scripts/agent/plan-lint.test.mjs\` and \`scripts/groundwork/repository-files.test.mjs\`. Afterwards #397 is done again, with its exceptions.`);

const spec = edit(SPEC);
// Layout and issue model (3 to 6).
spec('caller: verify, security, test-integrity, scripts, settings-plan; aggregate `Check`', 'caller: verify, security, scripts, settings-plan');
line(SPEC, '    pr-metadata.yml               `PR metadata`', null);
line(SPEC, '    protected-labels.yml', null);
spec('test-integrity.mjs check-results.mjs\n          protected-labels.mjs settings-plan.mjs', 'test-integrity.mjs\n          settings-plan.mjs');
spec('- Required checks green (8.1); tests added;', `- ${DONE} (8.1), and the project checks green; tests added;`);
spec('`next` ranks it first, `PR metadata` accepts it without an accepted epic', '`next` ranks it first, Gate accepts it without an approved plan');
spec('Readiness of an Epic in `legacyEpics`. While `PR metadata` is a required check (in a project until its own switch to Gate), it asks for the label on every Epic as well |', 'Readiness of an Epic in `legacyEpics` |');
line(SPEC, '| `size-exception` | you only |', '| `size-exception` | you only | Counts for nothing: the size exception is a line in your approving review (7.2) |');
line(SPEC, '| `no-issue` | you only |', null);
line(SPEC, '| `integrity-exception` | you only |', '| `integrity-exception` | you only | Counts for nothing: the integrity exception is a line in your approving review (7.2) |');
spec('`accepted`, `priority:*`, `size-exception`, `no-issue`, `integrity-exception` map to you', '`accepted`, `priority:*`, `size-exception`, `integrity-exception` map to you');
spec(" `protected-labels` removes any of these when applied by another actor, and comments why. Logins compare case-insensitively.", ' Logins compare case-insensitively.');
line(SPEC, 'That removal is hygiene, not the gate', "Nothing removes a label that another actor applied. Every consumer of a protected label (`issue-model`, the rules Gate runs, `inbox`) treats it as valid only when the latest `labeled` event for it in the issue or PR timeline has the label's required actor.");
{
  const text = tree.text(SPEC);
  const start = text.indexOf('`no-issue` is honored only by the stateless freshness rule');
  if (start === -1) tree.problems.push('docs/spec.md: the paragraph on no-issue is gone');
  else tree.texts.set(SPEC, text.slice(0, start) + text.slice(text.indexOf('\n\n', start) + 2));
}
spec('PRs cannot satisfy `PR metadata` (no accepted issue)', 'PRs cannot satisfy Gate (no approved issue)');

// Epic branches (7.1).
spec('| `PR metadata` recomputes the merge: only', '| Gate recomputes the merge: only');
spec("capped at 400 lines and 20 files; while `PR metadata` is required, needs E's own `accepted`; no closing keyword.", 'capped at 400 lines and 20 files; no closing keyword.');
spec('| Now; `pr-size` counts only the non-`main` delta, and `size-exception` cannot lift its cap |', '| Now; the size rule counts only the non-`main` delta, and no exception lifts its cap |');
spec("one `Epic: #E` line; while `PR metadata` is required, needs E's own `accepted`; no closing keyword;", 'one `Epic: #E` line; no closing keyword;');
spec(' While `PR metadata` is a required check, an Epic with an approved plan needs that label too, or its children, syncs and landing stay red.', '');
spec('stays in the body because `PR metadata` needs it', 'stays in the body because Gate needs it');
spec('while validators come from its base, here `epic/E`. A child can change the checks that judge it or the next child', 'while Gate runs from the default branch. A child can still change the project checks that count for it or for the next child');
spec("Children are judged by the validators at `epic/E`'s head, so a rule changed on `main` reaches them only with the next `sync/E`: after such a change, sync before you merge more children. While `PR metadata` is required, a sync needs `accepted`, so an Epic whose branch is older than the change is accepted first and synced before its first child. Under Gate the approved plan counts instead, and `accepted` only for `legacyEpics` (7.2).",
  'Gate judges children with its rules on the default branch. A project check changed on `main` reaches them only with the next `sync/E`: after such a change, sync before you merge more children. The approved plan counts, and `accepted` only for `legacyEpics` (7.2).');
line(SPEC, '12. **Pair integrity:**', '12. **Pair integrity:** the integrity rule has no Epic pair handling. A sync that carries a test deletion already approved on `main`, or a landing that contains an excepted child, is refused and needs your integrity lines in an approving review of that PR (7.2).');
spec(' While PR metadata is required, you also apply accepted to #50.', '');

// Gate (7.2).
line(SPEC, 'Gate is one check that judges a PR against this contract.', "Gate is one check that judges a PR against this contract. It was drilled in the drill repository (#396). The shipped ruleset files require it and nothing else (#395): `Gate` on `main`, `Gate (epic)` on `epic/*`. In `groundwork` it decides alone since 2026-12-29 (#389), because the live rulesets require it. A new organization or project starts with Gate off and is judged by the checks its own rulesets require until its own switch ([setup.md](setup.md)). #397 removed the old jobs `Check`, `PR metadata` and `pr-size` and the automation that took labels off. Two known faults went with them, without a repair ([C7 and C10](overhaul/08-defects-and-dispositions.md)): a late label event could remove a newer label of yours, and `Check` stayed green after you took `integrity-exception` off. The project's own checks stay, as inputs to Gate.");
spec('Until then a project made by `bootstrap` keeps `Check`, `PR metadata` and `pr-size` required; an adopted repository keeps its own rules until On (14.5).', 'Until then a project is judged by the checks its own rulesets require; an adopted repository keeps its own rules until On (14.5).');
spec('`integrity-exception` do not count in Gate, only in the old checks.', '`integrity-exception` do not count in Gate.');
spec(' The label `no-issue` does not count in Gate.', '');

// CI (8).
line(SPEC, 'Only `protected-labels` uses `pull_request_target`', 'No workflow of the kit uses `pull_request_target`. Every PR job is read-only and uses `pull_request`.');
spec('Each branch class requires one check, posted by the keeper App', 'In the shipped ruleset files each branch class requires one check, posted by the keeper App');
tree.cut(SPEC, 'A project made by `bootstrap` requires the three jobs below', 'Code scanning results are required through the ruleset');
spec('Code scanning results are required through the ruleset', `A project before its switch is judged by the checks its own rulesets require, and an adopted repository keeps its own rules until On (14.5). #397 removed the jobs \`Check\`, \`PR metadata\` and \`pr-size\`; the kit no longer ships them.

Code scanning results are required through the ruleset`);
line(SPEC, '| `test-integrity` | local script | PR only', null);
line(SPEC, '| `Check` | `scripts/ci/check-results.mjs` |', null);
spec('`test-integrity` scans each hunk lexically', 'The integrity rule (`scripts/ci/test-integrity.mjs`, run by Gate) fails a diff that deletes or skips tests, lowers a coverage or lint threshold, or adds a suppression (patterns in `config.json`), unless your approving review names the file (7.2). It scans each hunk lexically');
line(SPEC, '`test-integrity`, `settings-plan` and `Check` check out', "`settings-plan` checks out its script, `scripts/lib/` and `.github/groundwork/config.json` from the **base** commit (`github.event.pull_request.base.sha`), so a PR cannot change the rules it is judged by; on `merge_group` and `push` it uses the event's own commit. The workflow YAML comes from the PR. Changes to it need your CODEOWNERS approval on a PR to `main`; a child to `epic/E` instead receives that review at the Epic landing (7.1).");
line(SPEC, '`PR metadata` reads the voiding events', null);
tree.cut(SPEC, '### 8.3 `pr-metadata.yml`\n', '`PR metadata` fails unless:');
spec('`PR metadata` fails unless:', `### 8.3 Metadata and size rules

Gate imports both rules (\`scripts/ci/pr-metadata.mjs\`, \`scripts/ci/pr-size.mjs\`) and runs them from the default branch. No workflow runs them on their own.

The metadata rule fails unless:`);
spec('under an epic with a valid `accepted`, a hotfix, or a standalone task', 'under an Epic with an approved plan (or a valid `accepted` when it is in `legacyEpics`), a hotfix, or a standalone task');
{
  const rest = ' The Dependabot update type comes from the `updated-dependencies` trailer';
  if (tree.cut(SPEC, "; a valid `no-issue` whose latest `labeled` event is later than the head's arrival in this PR", rest) !== '') spec(rest, `.${rest}`);
}
spec('only commits that count as its own (7.2, here without clean base updates)', 'only commits that count as its own (7.2)');
spec('`pr-size` fails when changed lines', 'The size rule fails when changed lines');
spec('unless a valid `size-exception` is present. A contract-valid', 'unless your approving review has the size line (7.2). A contract-valid');
spec('with no exclusion globs; `size-exception` never lifts this cap', 'with no exclusion globs; no exception lifts this cap');
spec('Exempt by the same rule as `PR metadata` (section 5)', 'Exempt by the same rule as the metadata rule (section 5)');
spec('so `plan-lint`, `next` and `PR metadata` check parent and depth instead', 'so `plan-lint`, `next` and Gate check parent and depth instead');
line(SPEC, '| `protected-labels.yml` | `issues`: labeled;', null);
spec("so they are part of groundwork's own `Check` without a cross-workflow dependency", 'so they need no cross-workflow dependency');

// Settings and scripts (10 to 14).
spec(' Optional `eventPolicies` holds at most the exact `active` `protected-labels-events` policy:', ' `groundwork` declares no `eventPolicies` since #397. A project may still declare the old one, so the optional key holds at most the exact `active` `protected-labels-events` policy:');
spec(' The label rules stay until their own tasks: `protected-labels` strips labels until #397, and `accepted`, `labelActors` and `validLabels` hold until #440.', ' The rows `pr-metadata.yml` and `protected-labels.yml` stay in `KIT_PATHS`: they are what removes those files from a project. `accepted`, `labelActors` and `validLabels` hold until #440.');
spec('Every validator module exports `name`', 'Every command-line validator exports `name`');
spec('(default `true`; `check-results` exports `false` because its job has no `GITHUB_TOKEN`, 8.2), and ends with', '(default `true`). `pr-metadata`, `pr-size` and `test-integrity` are no command-line validators: Gate imports their `collect` and `evaluate` (`evaluateWithPolicy` in `pr-metadata`), and takes the labels `size-exception` and `integrity-exception` out of the facts of the two limit rules (7.2). Every other one ends with');
spec('The three actor scripts (`issue-format`, `protected-labels`, `failure-alert`)', 'The two actor scripts (`issue-format`, `failure-alert`)');
spec('*   issue: IssueFacts|null, noIssueLabeledAt: string|null, headArrivedAt: string|null, files:', '*   issue: IssueFacts|null, files:');
if (tree.cut(SPEC, '; headArrivedAt: the newest arrival on the PR branch (repository activity timestamp', '; action: the payload action, `synchronize` and `reopened` void no-issue */') !== '') {
  spec('; action: the payload action, `synchronize` and `reopened` void no-issue */', ' */');
}
line(SPEC, '/** @typedef {{ eventName: string, needs: Record<string', null);
{
  const cut = tree.cut(SPEC, '/** @typedef {{ eventName: string, action: string|null, number: number|null, label: string|null, sender', '/** @typedef {{ eventName: string, workflowPath: string');
  if (cut.trim().split('\n').length !== 1) tree.problems.push('docs/spec.md: the typedef of ProtectedLabelsFacts is no longer one line');
}
tree.cut(SPEC, 'repository activity for the PR branch (`/activity?ref=refs/heads/<branch>`, paginated) when `no-issue`', 'PR files for Spikes and plans; nearest-Epic');
tree.cut(SPEC, ' `no-issue` never exempts a `synchronize` or `reopened` run', ' Dependabot update type comes from the commit trailers (8.3)');
spec('labels read live from the issue; `PR metadata` pair facts', 'labels read live from the issue; pair facts of the metadata rule');
line(SPEC, '| `check-results` | any |', null);
line(SPEC, '| `protected-labels` | `issues`: labeled;', null);
spec(' While `PR metadata` is a required check in the project, it also asks for `accepted`.', '');
spec('The guard does not replace `issue-format` or `PR metadata`.', 'The guard does not replace `issue-format` or the required checks.');

spec('`PR metadata` checks only `## State` for leftover placeholders', 'Gate checks only `## State` for leftover placeholders');
spec('When it is broken, Gate and `PR metadata` refuse every PR', 'When it is broken, Gate refuses every PR');

// Limits and security (16, 17).
spec('| Hierarchy depth | 2 (3 via intermediate Feature) | `plan-lint`, `next`, `PR metadata` |', '| Hierarchy depth | 2 (3 via intermediate Feature) | `plan-lint`, `next`, Gate |');
spec('(7.1) | `PR metadata`, claim ref |', '(7.1) | Gate, claim ref |');
spec(' without a `size-exception` escape, and a valid `epic/E` landing has no cap (7.1) | `pr-size` |', ', and no exception lifts its cap; a valid `epic/E` landing has no cap (7.1) | Gate |');
spec('validators run from the base commit; workflow changes need', 'Gate runs from the default branch and `settings-plan` from the base commit; workflow changes need');

// The two tests of #658 that read the guides.
const test = edit(OWN_FILES_TEST);
test('/The labels count only for the three old checks\\./', '/The labels of the same names count for nothing\\./');
test("test('no guide or skill waits for the switch to Gate, which is made', async () => {", `// What #397 removed, said as if it were still there. Sections 19 to 21 of the spec are dated history.
const REMOVED = /[Ww](?:hile|here) \`PR metadata\` is (?:still )?(?:a )?required|\`PR metadata\` (?:fails|accepts|recomputes|needs)|\`pr-size\` (?:fails|treats|counts)|\`Check\` green|three old (?:checks|jobs) (?:still run|in a project)|still run there|jobs keep running|\`(?:protected-labels|test-integrity)\` (?:workflow|job|strips|removes)|\`no-issue\`|labels count only|\\| \`pr-size\` \\| \`pr-metadata\\.yml\`/;
const currentText = (text) => text.split('\\n## 19. ')[0];

test('no guide or skill waits for the switch to Gate, or says that what #397 removed still runs', async () => {`);
test("assert.doesNotMatch(await guide(name), /until (?:the owner's apply in )?#389|^- Being built \\(#340\\)|here it is off|is off here/im, name);",
  "const text = currentText(await guide(name));\n    assert.doesNotMatch(text, /until (?:the owner's apply in )?#389|^- Being built \\(#340\\)|here it is off|is off here/im, name);\n    assert.doesNotMatch(text, REMOVED, name);");

tree.finish({ pattern: /protected-labels(?!-events)|`?PR metadata`?|`pr-size`|`Check`|no-issue|check-results/,
  known: [[/^docs\/(?:runs|overhaul|decisions|plans\/\d)|^CHANGELOG/, 'history'], [/^docs\/setup|^docs\/adopt/, '#438 writes them new'], [/^(?!docs\/|AGENTS|README|\.claude)/, 'code and test data'],
    [/^docs\/spec\.md: (?:- 20\d\d|\| [VD]\d|\d+[.:] |Status: )/, 'history'], [/#397 removed|The list never holds|takes the .* off|and `Check` stayed green/, 'says what is gone, or names what a project may not list'],
    [/groundwork` declares no `eventPolicies`|Every validator module exports|\| `pr-size` \| `pull_request`|KIT_PATHS|the workflows `issue-format`|gate-rules|requiredChecks|Until then the same rulesets|still requires the three old checks|in the place of `Check`/, 'names what a project may still have, or what Gate took over']] });
