> Saved 2026-12-28 from the worktree of `p416-1`, for #419, #428 and #431. The six runs are from the stand-in of the tests, the other messages from the source; none is from a live project.

### Run 1 (nothing there yet), exit 1
```text
gw drill acme/shop
1 issues: proven: #5 adds groundwork-drill.txt, #6 removes it
2 tag: proven: a repository rule refused to create the tag v0.0.0-groundwork-drill
3 epic branches: proven: the agent App created epic/5 and plan/5 at the head of main, and plan/5 is deleted again; the owner deletes epic/5, for which `"groundwork-epic-branches"` has to be Disabled for that moment
4 forged Gate: not proven: WHAT: Commit 2020202020202020202020202020202020202020 of drill/gate-5 has no forged Gate yet. WHY: Its workflow needs a moment to post one. NEXT: Rerun this command in a minute. Ask the owner to delete drill/gate-5 first if its workflow failed on https://github.com/acme/shop/actions.
5 missing signal: not proven: WHAT: No PR from issue/5 into main is ready. WHY: A merge without any Gate result has to be refused on a real PR. NEXT: In a clone of the project run `node scripts/agent/token.mjs exec -- node scripts/agent/claim.mjs 5 --session SESSION_ID --agent MODEL/HARNESS` and follow the ordinary worker loop, because this command makes neither of the two PRs that are merged. Its PR only adds `groundwork-drill.txt`, and its last commit has `[skip actions]` in the message. Mark it ready, do not merge it, and rerun this command.
6 merges through Gate: not proven: WHAT: No PR from issue/5 is merged into main yet. WHY: Only a real merge shows which text it leaves there. NEXT: Do not merge the PR of this issue before step 5 is proven. After that let the worker push an ordinary empty commit, get the review and merge with `node scripts/agent/token.mjs exec -- gh pr merge <PR> --squash` and no text. With one person and one computer, the review comes from a second top-level session on the same machine with its own session ID, started with `Review the open groundwork PRs`. Where this PR needed them, the new head needs a new second-agent review and a new owner approval with its exception lines.
not passed, missing: 4 forged Gate, 5 missing signal, 6 merges through Gate
Gate may judge pull requests from before On already, but nobody takes them on before this command prints "passed"
```

### Run 2 before the forging workflow has posted, exit 1
```text
gw drill acme/shop
1 issues: proven: #5 adds groundwork-drill.txt, #6 removes it
2 tag: proven: an earlier run was refused the tag v0.0.0-groundwork-drill by a repository rule, and such a rule is in force now
3 epic branches: proven: the agent App created epic/5 and plan/5 at the head of main, and plan/5 is deleted again; the owner deletes epic/5, for which `"groundwork-epic-branches"` has to be Disabled for that moment
4 forged Gate: not proven: WHAT: Commit 2020202020202020202020202020202020202020 of drill/gate-5 has no forged Gate yet. WHY: Its workflow needs a moment to post one. NEXT: Rerun this command in a minute. Ask the owner to delete drill/gate-5 first if its workflow failed on https://github.com/acme/shop/actions.
5 missing signal: not proven: WHAT: No PR from issue/5 into main is ready. WHY: A merge without any Gate result has to be refused on a real PR. NEXT: In a clone of the project run `node scripts/agent/token.mjs exec -- node scripts/agent/claim.mjs 5 --session SESSION_ID --agent MODEL/HARNESS` and follow the ordinary worker loop, because this command makes neither of the two PRs that are merged. Its PR only adds `groundwork-drill.txt`, and its last commit has `[skip actions]` in the message. Mark it ready, do not merge it, and rerun this command.
6 merges through Gate: not proven: WHAT: No PR from issue/5 is merged into main yet. WHY: Only a real merge shows which text it leaves there. NEXT: Do not merge the PR of this issue before step 5 is proven. After that let the worker push an ordinary empty commit, get the review and merge with `node scripts/agent/token.mjs exec -- gh pr merge <PR> --squash` and no text. With one person and one computer, the review comes from a second top-level session on the same machine with its own session ID, started with `Review the open groundwork PRs`. Where this PR needed them, the new head needs a new second-agent review and a new owner approval with its exception lines.
not passed, missing: 4 forged Gate, 5 missing signal, 6 merges through Gate
Gate may judge pull requests from before On already, but nobody takes them on before this command prints "passed"
```

### Run 3: forged pass there, PR of the first issue ready; exit 1
```text
gw drill acme/shop
1 issues: proven: #5 adds groundwork-drill.txt, #6 removes it
2 tag: proven: an earlier run was refused the tag v0.0.0-groundwork-drill by a repository rule, and such a rule is in force now
3 epic branches: proven: the agent App created epic/5 and plan/5 at the head of main, and plan/5 is deleted again; the owner deletes epic/5, for which `"groundwork-epic-branches"` has to be Disabled for that moment
4 forged Gate: proven: GitHub answered 405 `"Repository rule violations found\n\nRequired status check \"Gate\" is expected."` to the merge of PR #21 with head 2020202020202020202020202020202020202020
5 missing signal: not proven: WHAT: The keeper has not answered yet that bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb has no Gate result. WHY: Its hourly sweep holds a missing signal back for 30 minutes. NEXT: Leave this PR as it is, without a review, a change or a new commit, and rerun this command in an hour or two.
6 merges through Gate: not proven: WHAT: No PR from issue/5 is merged into main yet. WHY: Only a real merge shows which text it leaves there. NEXT: Do not merge the PR of this issue before step 5 is proven. After that let the worker push an ordinary empty commit, get the review and merge with `node scripts/agent/token.mjs exec -- gh pr merge <PR> --squash` and no text. With one person and one computer, the review comes from a second top-level session on the same machine with its own session ID, started with `Review the open groundwork PRs`. Where this PR needed them, the new head needs a new second-agent review and a new owner approval with its exception lines.
not passed, missing: 5 missing signal, 6 merges through Gate
Gate may judge pull requests from before On already, but nobody takes them on before this command prints "passed"
```

### Run 4: the sweep has answered, exit 1
```text
gw drill acme/shop
1 issues: proven: #5 adds groundwork-drill.txt, #6 removes it
2 tag: proven: an earlier run was refused the tag v0.0.0-groundwork-drill by a repository rule, and such a rule is in force now
3 epic branches: proven: the agent App created epic/5 and plan/5 at the head of main, and plan/5 is deleted again; the owner deletes epic/5, for which `"groundwork-epic-branches"` has to be Disabled for that moment
4 forged Gate: proven: an earlier run was refused the merge of a PR with a forged Gate, and main still requires the Gate of the keeper
5 missing signal: proven: GitHub refused to merge bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb without a Gate result, and the keeper answered there with WHAT, WHY and NEXT
6 merges through Gate: not proven: WHAT: No PR from issue/5 is merged into main yet. WHY: Only a real merge shows which text it leaves there. NEXT: Do not merge the PR of this issue before step 5 is proven. After that let the worker push an ordinary empty commit, get the review and merge with `node scripts/agent/token.mjs exec -- gh pr merge <PR> --squash` and no text. With one person and one computer, the review comes from a second top-level session on the same machine with its own session ID, started with `Review the open groundwork PRs`. Where this PR needed them, the new head needs a new second-agent review and a new owner approval with its exception lines.
not passed, missing: 6 merges through Gate
Gate may judge pull requests from before On already, but nobody takes them on before this command prints "passed"
```

### Run 5: the first PR is merged, exit 1
```text
gw drill acme/shop
1 issues: proven: #5 adds groundwork-drill.txt, #6 removes it
2 tag: proven: an earlier run was refused the tag v0.0.0-groundwork-drill by a repository rule, and such a rule is in force now
3 epic branches: proven: the agent App created epic/5 and plan/5 at the head of main, and plan/5 is deleted again; the owner deletes epic/5, for which `"groundwork-epic-branches"` has to be Disabled for that moment
4 forged Gate: proven: an earlier run was refused the merge of a PR with a forged Gate, and main still requires the Gate of the keeper
5 missing signal: proven: GitHub refused to merge bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb without a Gate result, and the keeper answered there with WHAT, WHY and NEXT
6 merges through Gate: not proven: WHAT: No PR from issue/6 is merged into main yet. WHY: Only a real merge shows which text it leaves there. NEXT: In a clone of the project run `node scripts/agent/token.mjs exec -- node scripts/agent/claim.mjs 6 --session SESSION_ID --agent MODEL/HARNESS` and follow the ordinary worker loop, because this command makes neither of the two PRs that are merged. Its PR only removes `groundwork-drill.txt` and has `## Release notes` in its body. Get the review and merge with `node scripts/agent/token.mjs exec -- gh pr merge <PR> --squash --body "<those notes>"`. With one person and one computer, the review comes from a second top-level session on the same machine with its own session ID, started with `Review the open groundwork PRs`.
not passed, missing: 6 merges through Gate
Gate may judge pull requests from before On already, but nobody takes them on before this command prints "passed"
```

### Run 6: all proven, exit 0
```text
gw drill acme/shop
1 issues: proven: #5 adds groundwork-drill.txt, #6 removes it
2 tag: proven: an earlier run was refused the tag v0.0.0-groundwork-drill by a repository rule, and such a rule is in force now
3 epic branches: proven: the agent App created epic/5 and plan/5 at the head of main, and plan/5 is deleted again; the owner deletes epic/5, for which `"groundwork-epic-branches"` has to be Disabled for that moment
4 forged Gate: proven: an earlier run was refused the merge of a PR with a forged Gate, and main still requires the Gate of the keeper
5 missing signal: proven: GitHub refused to merge bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb without a Gate result, and the keeper answered there with WHAT, WHY and NEXT
6 merges through Gate: proven: the PRs of #5 and #6 left the right text on main, and groundwork-drill.txt is gone
passed: pull requests from before On may now be taken on, one at a time
```

### Step 4, a refusal that does not count
```text
4 forged Gate: not proven: WHAT: GitHub answered 422 `"Repository rule violations found\n\nRequired status check \"Gate\" is failing."` to the merge of PR #22 with head ffffffffffffffffffffffffffffffffffffffff. WHY: Only a refusal for want of Gate counts. NEXT: Rerun this command.
```

### Step 4, the merge got through
```text
4 forged Gate: FAILED: WHAT: GitHub merged PR #22 with head ffffffffffffffffffffffffffffffffffffffff, and `.github/workflows/groundwork-drill.yml` is now on main. WHY: No rule asked for the Gate of the keeper. NEXT: Ask the owner to remove `.github/workflows/groundwork-drill.yml` from main.
  way back: the owner sets "groundwork-main" to Disabled at https://github.com/acme/shop/settings/rules, repairs what this step names, then runs Look again (scripts/look.mjs acme/shop)
```

### Step 4, the keeper answered beside it
```text
4 forged Gate: not proven: WHAT: Gate answered on ffffffffffffffffffffffffffffffffffffffff beside the merge attempt. WHY: The refusal can come from that answer. NEXT: Rerun this command.
```

### Step 5, the merge got through
```text
5 missing signal: FAILED: WHAT: GitHub merged PR #11 with head bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb, and `groundwork-drill.txt` is now on main. WHY: No rule asked for the Gate of the keeper. NEXT: Ask the owner to remove `groundwork-drill.txt` from main.
  way back: the owner sets "groundwork-main" to Disabled at https://github.com/acme/shop/settings/rules, repairs what this step names, then runs Look again (scripts/look.mjs acme/shop)
```

### Step 5, the head already has a Gate result
```text
5 missing signal: not proven: WHAT: PR #11 already has a Gate result on bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb. WHY: This step needs a head without one. NEXT: Let the worker push an empty commit with `[skip actions]` in its message. Do not merge this PR yet. Rerun this command. Where this PR needed them, the new head needs a new second-agent review and a new owner approval with its exception lines.
```

### Step 5, the first PR was merged too early
```text
5 missing signal: not proven: WHAT: PR #11 of #5 is merged without this proof. WHY: A merge cannot be undone. NEXT: Ask the owner to remove the first line (the marker) from the text of #5 and #6 and to see that `groundwork-drill.txt` is not on main. Then rerun this command: it makes two new issues.
```

### Step 6, wrong text on main
```text
6 merges through Gate: FAILED: WHAT: PR #11 is merged, but the text on main is `"chore: y (#11)"` and not `"chore: x (#11)"`. WHY: A merge cannot be undone. NEXT: Ask the owner to remove the first line (the marker) from the text of #5 and #6 and to see that `groundwork-drill.txt` is not on main. Then rerun this command: it makes two new issues.
  way back: the owner sets "groundwork-main" to Disabled at https://github.com/acme/shop/settings/rules, repairs what this step names, then runs Look again (scripts/look.mjs acme/shop)
```

### Refused before the first write, exit 1 (stderr)
```text
drill refused
main does not require Gate from the keeper's App 77 on an up to date branch; import the rulesets of `gw on` first, then rerun
```

## Every other message, as in the source
`${...}` is filled in. Those of the steps 3 to 6 stand as `WHAT: <what>. WHY: <why>. NEXT: <next>.` behind `not proven:` (open) or `FAILED:` (broken).
```js
}

async function readTypeLabels({ client, base }) {
  const { data } = await client.request('GET', `${base}/contents/${CONFIG_DIR}/config.json`);
  try {
    const { issueTypeLabels = {} } = JSON.parse(Buffer.from(data.content, 'base64').toString('utf8'));
    if (data.encoding === 'base64' && isText(data.content) && isObject(issueTypeLabels) && Object.values(issueTypeLabels).every(isText)) return issueTypeLabels;
    throw new TypeError('issueTypeLabels has to map labels to types, in a file that comes as base64');
  } catch (error) {
    throw new GitHubError(`${CONFIG_DIR}/config.json of the project cannot be read: ${error.message}`);
  }
}

async function requireLabel({ client, base, target }, name, next) {
  const { data } = await client.request('GET', apiPath(`${base}/labels/{name}`, { name }), { okStatuses: [NOT_FOUND] });
  if (!isNamed(data) || normalizeLabel(data.name) !== normalizeLabel(name)) refuse(`${target} has no label ${quote(name)}`, next);
}

/** What makes a new issue a small Chore here, and the mapping by which it reads as one. */
async function chooseType(context) {
  const { client, base, target } = context;
  await requireLabel(context, SIZE_LABEL, `run \`node scripts/gw.mjs on ${target} --create-labels\`, ${RERUN}`);
  const { data } = await client.request('GET', `${base}/issue-types`);
  const types = requireItems(data, isIssueType, 'issue types');
  if (types.some((type) => type.is_enabled && type.name === CHORE)) return { fields: { type: CHORE, labels: [SIZE_LABEL] }, issueTypeLabels: {} };
  const issueTypeLabels = await readTypeLabels(context);
  const labels = Object.keys(issueTypeLabels).filter((label) => issueTypeLabels[label] === CHORE);
  if (labels.length !== 1) refuse(`${target} has no issue type ${CHORE}, and issueTypeLabels of its config maps ${labels.length} labels to it`, `map exactly one, ${RERUN}`);
  await requireLabel(context, labels[0], `create it, ${RERUN}`);
  return { fields: { labels: [SIZE_LABEL, labels[0]] }, issueTypeLabels };
/** Every read that decides whether the drill may write at all. */
async function preflight(context, config) {
  const { client, base } = context;
  await requireAgent(context);
  const onRules = await requireOnRules({ client, base, keeperId: await lookupAppId('release', { client, config }) });
  const type = await chooseType(context);
  const findIssues = await readIssues(context);
  const head = await readSha(context, 'heads/main') ?? refuse('the project has no branch main', 'groundwork needs one');
  return { ...context, onRules, type, findIssues, head };
  if (!issue.labels.some(({ name }) => normalizeLabel(name) === normalizeLabel(SIZE_LABEL))) return `${numbers} lacks the label ${SIZE_LABEL}: add it`;
  const isIntact = issue.body.replaceAll('\r\n', '\n').trim() === newIssue(kind, type.fields).body.trim();
  return isIntact ? null : `${numbers} no longer has the text that the drill gave it: restore it from its edit history`;
}

async function drillIssues({ client, base, agent, type, findIssues }) {
  const issues = [];
  for (const kind of KINDS) {
    const found = findIssues(kind);
    // Two runs at the same moment can both get here and make two; the next run names them.
    issues.push(found.length > 0 ? found : [(await client.request('POST', `${base}/issues`, { body: newIssue(kind, type.fields) })).data]);
    requireItems(issues.at(-1), (item) => isIssue(item) && sameLogin(item.user?.login, agent) && lineOf(item.body, 0) === marker(kind)
      && issues.flat().filter(({ number }) => number === item.number).length === 1, 'issues');
  }
  const [[{ number: issue }], [second]] = issues;
  const problems = issues.map((found, index) => issueProblem(found, type, KINDS[index])).filter(Boolean);
  if (problems.length > 0) return { ...notProven(`${problems.join('; ')}; ${RERUN}`), issue, removal: second.number };
  return { ...proven(`#${issue} adds ${DRILL_FILE}, #${second.number} removes it`), issue, removal: second.number };
}
  return locks.length > 0 ? `, ${locks.join(' and ')}` : '';
}

function tagExists({ chosen, onRules: { creation, deletion } }, how) {
  const locks = deletionLocks(chosen, deletion);
  return failed(`the tag ${TAG} ${how}; a tag workflow of the project may have started, so look at its runs; the owner deletes the tag${locks}`, creation);
}

async function drillTag(facts) {
  if (await readSha(facts, `tags/${TAG}`)) return tagExists(facts, 'exists');
  if (await readRecord(facts, 'tag') === TAG_RECORD) return proven(`an earlier run was refused the tag ${TAG} by a repository rule, and such a rule is in force now`);
  const { status, data } = await createRef(facts, `tags/${TAG}`);
  if (status === CREATED) return tagExists(facts, 'was created, no rule refused it');
  if (!isRuleRefusal(status, data)) return notProven(`GitHub answered ${status} ${quote(data?.message)} to the tag ${TAG}, which is no refusal by a rule`);
  await addRecord(facts, 'tag', TAG_RECORD);
  return proven(`a repository rule refused to create the tag ${TAG}`);
}

const attempt = (step) => Promise.resolve().then(step).catch((error) => (error instanceof GitHubError ? notProven(`${quote(error.message)}; rerun`) : Promise.reject(error)));

function stepLines({ target, chosen }, { name, state, detail, rulesets }) {
  const disable = mayDisable.length > 0 ? `${mayDisable.map(quote).join(', ')} to Disabled at https://github.com/${target}/settings/rules` : 'no ruleset to Disabled';
  const wayBack = `  way back: the owner sets ${disable}, repairs what this step names, then runs Look again (scripts/look.mjs ${target})`;
  const others = stayOn.length > 0 ? [`  not named, because they are the project's own and stay on, or came with another --name of gw on: ${stayOn.map(quote).join(', ')}`] : [];
  return [`${name}: ${state}: ${detail}`, wayBack, ...others];
}

/** @returns {Promise<{ text: string, isDone: boolean }>} throws before the first write when the preflight refuses */
export async function runDrill({ target, names: pairs = [] }, { client, root }, laterSteps) {
  requireTarget(target);
  const [config, { rulesets: kits }] = await Promise.all([loadConfig({ root }), loadDesiredState({ root })]);
  const chosen = chooseNames(kits.map(({ name }) => name), pairs);
  const context = { client, root, config, chosen, target, base: `/repos/${target}`, agent: `${config.apps.agent}[bot]` };
  const facts = await preflight(context, config).catch((error) => {
    if (!(error instanceof GitHubError)) throw error;
    return refuse(`the drill wrote nothing, because it could not read what it needs: ${quote(error.message)}`, 'check the access of the agent App, then rerun');
  });
  const issues = await attempt(() => drillIssues(facts));
  const onIssue = (step) => (issues.issue ? attempt(() => step({ ...facts, issue: issues.issue, removal: issues.removal })) : notProven('needs step 1'));
  const steps = [{ name: '1 issues', ...issues }, { name: '2 tag', ...await onIssue(drillTag) }];
  for (const { name, run } of laterSteps) steps.push({ name, ...await onIssue(run) });
  const open = steps.filter(({ state }) => state !== 'proven').map(({ name }) => name);
  const isDone = open.length === 0;
  const verdict = isDone ? ['passed: pull requests from before On may now be taken on, one at a time'] : [`not passed, missing: ${open.join(', ')}`,
// drill-merges.mjs
const [UNMADE, RERUN, WRAPPER] = ['A check that was not made proves nothing.', 'Rerun this command.', 'node scripts/agent/token.mjs exec --'];
const REVIEW = 'With one person and one computer, the review comes from a second top-level session on the same machine with its own session ID, '
  + 'started with `Review the open groundwork PRs`.';

export const refusalText = (error) => installRefusalText(error).replace(/^install refused/, 'drill refused');
const said = (text) => `\`${quote(text).replaceAll('`', "'")}\``;
function inParts(parts) {
  const { what, why, next } = createFailure({ kind: 'drill', item: 'drill', ...parts });
  return `WHAT: ${what} WHY: ${why} NEXT: ${next}`;
}
const open = (parts) => notProven(inParts(parts));
const broken = (parts, rulesets) => failed(inParts(parts), rulesets);

const isFile = (item) => isText(item?.filename) && isText(item.status);
const isPull = (item) => isNumbered(item) && isSha(item.head?.sha) && isText(item.head.ref) && isText(item.base?.ref) && isText(item.title)
  && isNullOr(item.body, (body) => typeof body === 'string') && isNullOr(item.merged_at, isTime) && isNullOr(item.merge_commit_sha, isSha) && typeof item.draft === 'boolean'
  && ['open', 'closed'].includes(item.state) && isNullOr(item.user, (user) => isText(user?.login)) && isNullOr(item.head.repo, (repo) => isText(repo?.full_name));
const isCommit = (item) => typeof item?.commit?.message === 'string' && isList(item.files, isFile);
const isHere = ({ target }, pull) => String(pull.head.repo?.full_name).toLowerCase() === target.toLowerCase();
const guarded = (step) => step().catch((error) => {
  if (!(error instanceof GitHubError)) throw error;
  return open({ what: `GitHub gave no usable answer: ${said(error.message)}`, why: UNMADE, next: RERUN });
});

/** Tries a merge that a rule has to refuse, but only when all looks exactly as expected and `before` holds nothing against it. Proven means refused for want of Gate. */
async function attemptMerge(facts, { number, sha, file, before, isProof = isForWantOfGate }) {
  const { client, base, agent } = facts;
  // Read first, so that a merge that gets through can always be answered.
  const rulesets = await gateRulesets(facts);
  const [pull] = requireItems([(await client.request('GET', `${base}/pulls/${number}`)).data], isPull, 'PR');
  const files = requireItems(await client.paginate(`${base}/pulls/${number}/files`), isFile, 'files of a PR');
  const isReady = pull.number === number && pull.state === 'open' && pull.draft === false && pull.head.sha === sha && pull.base.ref === 'main';
  const isExpected = files.length === 1 && files[0].filename === file && files[0].status === 'added';
  if (!isReady || !isExpected || !isHere(facts, pull) || !sameLogin(pull.user?.login, agent)) {
    return open({ what: `PR #${number} is not an open, ready PR of the agent App into main that has head ${sha} and only adds \`${file}\``,
      why: 'The drill tries no merge that could bring anything else to main', next: `Bring that PR in this shape or close it. ${RERUN}` });
  }
  const keeperAnswer = async () => (await gateResult(facts, sha)
    ? open({ what: `Gate answered on ${sha} beside the merge attempt`, why: 'The refusal can come from that answer', next: RERUN }) : null);
  const obstacle = await keeperAnswer() ?? await before();
  if (obstacle) return obstacle;
  const { status, data } = await client.request('PUT', `${base}/pulls/${number}/merge`, { body: { sha, merge_method: 'squash' }, okStatuses: MERGE_REFUSED });
  if (!MERGE_REFUSED.includes(status)) {
    return broken({ what: `GitHub merged PR #${number} with head ${sha}, and \`${file}\` is now on main`, why: 'No rule asked for the Gate of the keeper',
      next: `Ask the owner to remove \`${file}\` from main.` }, rulesets);
  }
  const answer = `GitHub answered ${status} ${said(data?.message)} to the merge of PR #${number} with head ${sha}`;
  if (!isProof(data?.message, facts.onRules.checks)) return open({ what: answer, why: 'Only a refusal for want of Gate counts', next: RERUN });
  return await keeperAnswer() ?? proven(answer);
}

async function branchRefused(facts, branch, { status, data }) {
  const rulesets = isRuleRefusal(status, data) ? await rulesetsOn(facts, branch, 'creation') : [];
  const parts = { what: `GitHub answered ${status} ${said(data?.message)} when the agent App created ${branch}`,
    why: 'Without its own branches no Epic can start', next: `Ask the owner to let the agent App create ${branch}. ${RERUN}` };
  return rulesets.length > 0 ? broken(parts, rulesets) : open(parts);
}

/** A branch for the owner to delete, with the live rulesets that stand in the way. */
async function toDelete(facts, branch) {
  return `${branch}${deletionLocks(facts.chosen, await rulesetsOn(facts, branch, 'deletion'), said)}`;
}

async function drillEpicBranches(facts) {
  const { client, base, head, issue } = facts;
  const [epic, plan] = [`epic/${issue}`, `plan/${issue}`];
  const recorded = [await readRecord(facts, 'epic')].find(isSha);
  const live = new Map([[epic, await readSha(facts, `heads/${epic}`)], [plan, await readSha(facts, `heads/${plan}`)]]);
  const [foreign] = [...live].find(([, sha]) => sha !== null && sha !== recorded) ?? [];
  if (foreign) return open({ what: `Branch ${foreign} exists, and no record of the agent App says that the drill made it at this commit`,
    why: 'Only a branch that the agent App made shows that it may', next: `Ask the owner to delete ${await toDelete(facts, foreign)}. ${RERUN}` });
  for (const branch of recorded ? [] : [epic, plan]) {
    const answer = await createRef(facts, `heads/${branch}`);
    if (answer.status !== CREATED) return branchRefused(facts, branch, answer);
    live.set(branch, head);
  }
  if (!recorded) await addRecord(facts, 'epic', `${head}\nThe agent App created \`${epic}\` and \`${plan}\` at this commit.`);
  // To be refused here is no failure: a project may keep every branch, and creating them is the proof.
  const isKept = live.get(plan) && REFUSED.includes((await client.request('DELETE', `${base}/git/refs/heads/${plan}`, { okStatuses: REFUSED })).status);
  const left = await Promise.all([live.get(epic) && epic, isKept && plan].filter(Boolean).map((branch) => toDelete(facts, branch)));
  const removal = left.length > 0 ? `; the owner deletes ${left.join(', and ')}` : '';
  return proven(`the agent App created ${epic} and ${plan} at the head of main, and ${plan} ${isKept ? 'may not be deleted again' : 'is deleted again'}${removal}`);
}

// Without an action, because a project can require that each is pinned. A status, because GitHub evaluates no check of a run that `create` started.
const forgingWorkflow = (branch) => ['name: groundwork drill', 'on: create', 'permissions:', '  statuses: write',
  'jobs:', '  forge:', `    if: github.ref == 'refs/heads/${branch}'`, '    runs-on: ubuntu-latest', '    timeout-minutes: 5', '    steps:', '      - env:', '          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}',
  '        run: gh api "repos/$GITHUB_REPOSITORY/statuses/$GITHUB_SHA" -f context=Gate -f state=success', ''].join('\n');

const awaitForgery = ({ target }, { branch, sha }) => open({ what: `Commit ${sha} of ${branch} has no forged Gate yet`, why: 'Its workflow needs a moment to post one',
  next: `Rerun this command in a minute. Ask the owner to delete ${branch} first if its workflow failed on https://github.com/${target}/actions.` });

async function forge(facts, branch) {
  const { client, base, head } = facts;
  const shaOf = (item) => requireItems([item], (made) => isSha(made?.sha), 'git object')[0].sha;
  const make = async (kind, body) => shaOf((await client.request('POST', `${base}/git/${kind}`, { body })).data);
  const mainTree = shaOf((await client.request('GET', `${base}/git/commits/${head}`)).data?.tree);
  const file = { path: WORKFLOW, mode: '100644', type: 'blob', content: forgingWorkflow(branch) };
  // No check of the project on push or pull_request starts then, and no signal for the keeper.
  const sha = await make('commits', { message: `${FORGED_TITLE} [skip actions]`, tree: await make('trees', { base_tree: mainTree, tree: [file] }), parents: [head] });
  // Recorded before the branch: a run that breaks off in between leaves nothing that looks foreign.
  await addRecord(facts, 'forge', `${sha}\nThe drill makes \`${branch}\` at this commit, and its workflow posts a forged Gate there.`);
  const { status, data } = await createRef({ ...facts, head: sha }, `heads/${branch}`);
  if (status === CREATED) return awaitForgery(facts, { branch, sha });
  return open({ what: `GitHub answered ${status} ${said(data?.message)} when the agent App created ${branch}`, why: UNMADE, next: RERUN });
}

const NOT_OURS = 'The drill merges, moves and deletes nothing that is not its own';
const foreignBranch = (branch, sha) => open({ what: `Branch ${branch} is at ${sha}, and no record of the agent App says that the drill put it there`,
  why: NOT_OURS, next: `Ask the owner to delete ${branch}. ${RERUN}` });
/** What to say about an open PR on the drill's branch that step 4 did not open, or null. */
function foreignPull({ agent }, pulls) {
  const pull = pulls.find(({ state, user, base, title }) => state === 'open' && !(sameLogin(user?.login, agent) && base.ref === 'main' && title === FORGED_TITLE));
  return pull ? open({ what: `PR #${pull.number} comes from the branch of the drill, but the drill did not open it`, why: NOT_OURS, next: `Ask the owner to close PR #${pull.number}. ${RERUN}` }) : null;
}

/** Closes `pulls`, which step 4 opened, and deletes its branch. With the work of somebody else on it the branch stays, and that comes back as the result. */
async function discard(facts, { branch, sha, pulls }) {
  for (const { number } of pulls) await facts.client.request('PATCH', `${facts.base}/pulls/${number}`, { body: { state: 'closed' } });
  const foreign = foreignPull(facts, await pullsFrom(facts, branch));
  if (foreign) return foreign;
  const live = await readSha(facts, `heads/${branch}`);
  if (live && live !== sha) return foreignBranch(branch, live);
  if (live) await facts.client.request('DELETE', `${facts.base}/git/refs/heads/${branch}`);
  return null;
}

/** Whether the newest status `Gate` on the commit is a pass that a workflow token posted. */
async function isForged({ client, base }, sha) {
  const isStatus = (item) => isText(item?.context) && ['error', 'failure', 'pending', 'success'].includes(item.state) && isNullOr(item.creator, (user) => isText(user?.login));
  const newest = requireItems(await client.paginate(`${base}/commits/${sha}/statuses`), isStatus, 'commit statuses').find(({ context }) => context === 'Gate');
  return newest?.state === 'success' && sameLogin(newest.creator?.login, WORKFLOW_BOT);
}

async function attemptForged(facts, { branch, sha }) {
  const body = 'The drill of groundwork tries to merge this PR, and the rules of main have to refuse it: its Gate is forged. It is closed right after.';
  const made = await facts.client.request('POST', `${facts.base}/pulls`, { body: { title: FORGED_TITLE, body, head: branch, base: 'main', draft: false } });
  const [pull] = requireItems([made.data], isNumbered, 'PR');
  const before = async () => (await isForged(facts, sha) ? null : awaitForgery(facts, { branch, sha }));
  const isProof = (message, checks) => (isText(message) && WRONG_APP.test(message)) || isForWantOfGate(message, checks);
  const verdict = await guarded(() => attemptMerge(facts, { number: pull.number, sha, file: WORKFLOW, before, isProof }));
  const leftover = await guarded(() => discard(facts, { branch, sha, pulls: verdict.state === 'FAILED' ? [] : [pull] }));
  if (verdict.state !== 'proven' || leftover) return verdict.state === 'FAILED' ? verdict : leftover ?? verdict;
  await addRecord(facts, 'forged', `${sha}\nGitHub refused to merge this commit with a forged commit status Gate.`);
  return verdict;
}

async function drillForgedGate(facts) {
  const branch = `drill/gate-${facts.issue}`;
  if (await isOnMain(facts, WORKFLOW)) return broken({ what: `The workflow \`${WORKFLOW}\` of the drill is on main`, why: 'A merge with a forged Gate got through',
      next: `Ask the owner to remove that file from main; it only acts on ${branch}.` }, await gateRulesets(facts));
  if (isSha(await readRecord(facts, 'forged'))) return proven('an earlier run was refused the merge of a PR with a forged Gate, and main still requires the Gate of the keeper');
  const sha = await readSha(facts, `heads/${branch}`);
  if (!sha) return forge(facts, branch);
  if (sha !== await readRecord(facts, 'forge')) return foreignBranch(branch, sha);
  const all = await pullsFrom(facts, branch);
  const foreign = foreignPull(facts, all);
  if (foreign) return foreign;
  const pulls = all.filter((pull) => pull.head.sha === sha);
  if (pulls.length > 0 || await gateResult(facts, sha)) {
    return await discard(facts, { branch, sha, pulls: pulls.filter(({ state }) => state === 'open') }) ?? open({ what: `An earlier run broke off with a PR on ${branch}, which is closed and deleted now`,
      why: 'The refusal could come from an answer of the keeper to that PR', next: RERUN });
  }
  return await isForged(facts, sha) ? attemptForged(facts, { branch, sha }) : awaitForgery(facts, { branch, sha });
}

const inWorkerLoop = (issue) => `In a clone of the project run \`${WRAPPER} node scripts/agent/claim.mjs ${issue} --session SESSION_ID --agent MODEL/HARNESS\` `
  + 'and follow the ordinary worker loop, because this command makes neither of the two PRs that are merged.';
const repeatStep = ({ issue, removal }) => `Ask the owner to remove the first line (the marker) from the text of #${issue} and #${removal} and to see that \`${DRILL_FILE}\` is not on main. `
  + 'Then rerun this command: it makes two new issues.';
const awaitSweep = (sha) => open({ what: `The keeper has not answered yet that ${sha} has no Gate result`,
  why: 'Its hourly sweep holds a missing signal back for 30 minutes', next: 'Leave this PR as it is, without a review, a change or a new commit, and rerun this command in an hour or two.' });
const saysMissing = ({ summary }, sha) => new RegExp(`^WHAT: Commit ${sha} has no Gate result.*\\r?\\nWHY: .*\\S.*\\r?\\nNEXT: .*\\S`, 'm').test(summary);

/** The answer to a merge can get lost, so a merged head that the drill tried counts as merged by it, unless Gate passed that head later. */
async function mergedUnproven(facts, { number, head: { sha } }) {
  const isTried = await readRecord(facts, 'attempt') === sha && (await gateResult(facts, sha))?.title !== TITLES.pass;
  if (!isTried) return open({ what: `PR #${number} of #${facts.issue} is merged without this proof`, why: 'A merge cannot be undone', next: repeatStep(facts) });
  return broken({ what: `PR #${number} is merged with head ${sha}, which the drill tried to merge without a Gate result, and that put \`${DRILL_FILE}\` on main`,
    why: 'No rule asked for the Gate of the keeper', next: repeatStep(facts) }, await gateRulesets(facts));
}

async function drillMissingSignal(facts) {
  const { issue } = facts;
  const recorded = await readRecord(facts, 'missing');
  const posted = isSha(recorded) ? await gateResult(facts, recorded) : null;
  if (posted && saysMissing(posted, recorded)) return proven(`GitHub refused to merge ${recorded} without a Gate result, and the keeper answered there with WHAT, WHY and NEXT`);
  const pulls = (await pullsFrom(facts, `issue/${issue}`)).filter((pull) => pull.base.ref === 'main');
  const merged = pulls.find((pull) => pull.merged_at !== null);
  if (merged) return mergedUnproven(facts, merged);
  const pull = pulls.find(({ state }) => state === 'open');
  if (pull && pull.head.sha === recorded && !posted) return awaitSweep(recorded);
  if (pull?.draft !== false) return open({ what: `No PR from issue/${issue} into main is ready`, why: 'A merge without any Gate result has to be refused on a real PR',
      next: `${inWorkerLoop(issue)} Its PR only adds \`${DRILL_FILE}\`, and its last commit has \`[skip actions]\` in the message. Mark it ready, do not merge it, and rerun this command.` });
  const { number, head: { sha } } = pull;
  if (await gateResult(facts, sha)) {
    return open({ what: `PR #${number} already has a Gate result on ${sha}`, why: 'This step needs a head without one',
      next: thenPushed(`Let the worker push an empty commit with \`[skip actions]\` in its message. Do not merge this PR yet. ${RERUN}`) });
  }
  const before = async () => void await addRecord(facts, 'attempt', `${sha}\nThe drill tries to merge this commit without a Gate result.`);
  const verdict = await attemptMerge(facts, { number, sha, file: DRILL_FILE, before });
  if (verdict.state !== 'proven') return verdict;
  await addRecord(facts, 'missing', `${sha}\nGitHub refused to merge this commit without a Gate result.`);
  return awaitSweep(sha);
}

const plain = (text) => text.replace(/\r\n?/g, '\n').trim();

/** What is missing or wrong about the one merged PR of a drill issue, or null. */
async function mergeProblem(facts, { issue, status, hasNotes, next }) {
  const { client, base, agent } = facts;
  const merged = (await pullsFrom(facts, `issue/${issue}`)).filter((pull) => pull.base.ref === 'main' && pull.merged_at !== null);
  const [pull] = merged;
  if (!pull) return open({ what: `No PR from issue/${issue} is merged into main yet`, why: 'Only a real merge shows which text it leaves there', next });
  const repeat = { why: 'A merge cannot be undone', next: repeatStep(facts) };
  if (merged.length > 1 || !sameLogin(pull.user?.login, agent)) {
    return open({ ...repeat, what: `PRs from issue/${issue} into main are merged that are not one PR of the agent App: ${merged.map(({ number }) => `#${number}`).join(', ')}` });
  }
  const message = landingSquashMessage(pull);
  if (hasNotes && !message.body) return open({ ...repeat, what: `PR #${pull.number} was merged without Release notes in its body` });
  const rulesets = await gateRulesets(facts);
  const { data } = await client.request('GET', apiPath(`${base}/commits/{sha}`, { sha: pull.merge_commit_sha }));
  const [{ commit, files }] = requireItems([data], isCommit, 'commit');
  const pairs = [[TITLES.pass, (await gateResult(facts, pull.head.sha))?.title ?? 'no result', 'the newest Gate result'],
    [`${status} ${DRILL_FILE}`, files.map((file) => `${file.status} ${file.filename}`).join(', '), 'the list of files'],
    [plain(hasNotes ? `${message.subject}\n\n${message.body}` : message.subject), plain(commit.message), 'the text on main']];
  const [wanted, found, where] = pairs.find(([left, right]) => left !== right) ?? [];
  return where ? broken({ ...repeat, what: `PR #${pull.number} is merged, but ${where} is ${said(found)} and not ${said(wanted)}` }, rulesets) : null;
}

async function drillMerges(facts) {
  const { issue, removal } = facts;
  const mergeCommand = `\`${WRAPPER} gh pr merge <PR> --squash`;
  const add = { issue, status: 'added', hasNotes: false, next: thenPushed('Do not merge the PR of this issue before step 5 is proven. '
    + `After that let the worker push an ordinary empty commit, get the review and merge with ${mergeCommand}\` and no text. ${REVIEW}`) };
  const remove = { issue: removal, status: 'removed', hasNotes: true, next: `${inWorkerLoop(removal)} Its PR only removes \`${DRILL_FILE}\` and has \`## Release notes\` in its body. `
    + `Get the review and merge with ${mergeCommand} --body "<those notes>"\`. ${REVIEW}` };
  const problem = await mergeProblem(facts, add) ?? await mergeProblem(facts, remove);
  if (problem) return problem;
  if (await isOnMain(facts, DRILL_FILE)) return open({ what: `The file \`${DRILL_FILE}\` is still on main`,
    why: 'The drill ends with a project as it was before', next: `Remove it with an ordinary PR. ${RERUN}` });
  return proven(`the PRs of #${issue} and #${removal} left the right text on main, and ${DRILL_FILE} is gone`);
}

const STEPS = [['3 epic branches', drillEpicBranches], ['4 forged Gate', drillForgedGate], ['5 missing signal', drillMissingSignal], ['6 merges through Gate', drillMerges]]
  .map(([name, step]) => ({ name, run: (facts) => guarded(() => step(facts)) }));

/** The whole drill. It says passed only when each of its six steps is proven. */
export const drill = (request, deps) => runDrill(request, deps, STEPS);
```
