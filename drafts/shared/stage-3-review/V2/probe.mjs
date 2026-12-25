import { reviewQueue } from '../../../scripts/agent/review-queue.mjs';
import { runClaim } from '../../../scripts/agent/claim.mjs';
import { release } from '../../../scripts/agent/release.mjs';
import { resume } from '../../../scripts/agent/resume.mjs';
import { runCheckpoint } from '../../../scripts/agent/checkpoint.mjs';
import { listThreads } from '../../../scripts/agent/resolve-thread.mjs';
import { createFixtureClient } from '../../../scripts/lib/github.mjs';
import { parseFooter, footerRefusal, leaseState } from '../../../scripts/lib/issue-model.mjs';
import { hasMarker, removeMarker, replaceSection } from '../../../scripts/lib/markdown.mjs';
import { credentialSourcesConfigured } from '../../../scripts/agent/token.mjs';
import { readFileSync } from 'node:fs';
const f = (s) => `---\nAgent: a/b · session ${s}`;
const ok = (data, status = 200) => ({ status, data, headers: {} });
const R = '/repos/o/r';
const BODY = `Closes #87\n\n## State  (checkpoint 2 · t · a/b · session s1)\nDone: x\nOpen: none\n\n`;
const two = `${BODY}${f('s0')}\n\n${f('s1')}\n`;
const trailer = `${BODY}${f('s1')}\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n`;
const say = (n, v) => console.log(`\n# ${n}\n`, v);
const cfg = { accounts: { owner: 'own', agent: 'bot' }, limits: { tasksPerWorker: 1, draftLeaseMinutes: 240, claimWithoutPrMinutes: 15, resumeLines: 300 }, trustedAuthors: [{ actor: 'agent', scope: 'any' }], apps: {} };
const pull = (body, x = {}) => ({ number: 5, title: 't', draft: true, state: 'open', created_at: new Date().toISOString(), node_id: 'n', head: { ref: 'issue/87', sha: 'h', repo: { full_name: 'o/r' } }, base: { ref: 'main', repo: { default_branch: 'main' } }, user: { login: 'bot' }, body, labels: [], ...x });
say('old/new footers', [parseFooter(two), footerRefusal(two, 5), footerRefusal(trailer, 5)]);
// 1 review-queue self review
for (const [n, body] of [['two', two], ['one', BODY + f('s1')], ['trailer', trailer]]) {
  const q = await reviewQueue(createFixtureClient({ [`GET ${R}/pulls?per_page=100&state=open`]: ok([pull(body, { draft: false })]), [`GET ${R}/pulls/5/reviews?per_page=100`]: ok([{ state: 'COMMENTED', user: { login: 'bot' }, commit_id: 'h', body: 'Reviewer: a/b · session s1\nok' }]) }), { owner: 'o', repo: 'r' }, { config: cfg });
  say('review-queue self-reviewed ' + n, JSON.stringify(q));
}
// 2 claim
const templates = { claimComment: readFileSync('.github/groundwork/templates/claim-comment.md', 'utf8'), pullRequest: readFileSync('.github/pull_request_template.md', 'utf8') };
const claim = async (body, number, openList) => {
  const writes = [];
  const c = createFixtureClient({
    [`GET ${R}/pulls?per_page=100&state=open`]: ok(openList), [`GET ${R}/issues/${number}`]: ok({ number, title: 'T', state: 'open', type: { name: 'Feature' }, labels: [], parent_issue_url: null }),
    [`GET ${R}/git/ref/heads/issue/87`]: ok({ object: { sha: 'h' } }), [`GET ${R}/git/ref/heads/issue/88`]: ok({}, 404), [`GET ${R}/git/ref/heads/main`]: ok({ object: { sha: 'm' } }),
    [`GET ${R}/pulls?head=o%3Aissue%2F87&per_page=100&state=open`]: ok([pull(body)]),
    [`GET ${R}/issues/88/parent`]: ok({}, 404), [`GET ${R}/issues/87/comments?per_page=100`]: ok([]), [`GET ${R}/issues/5/comments?per_page=100`]: ok([{ user: { login: 'bot' }, created_at: new Date().toISOString(), body: 'claim' }]),
    [`GET ${R}/git/commits/h`]: ok({ tree: { sha: 't' }, message: 'feat: x' }), [`GET ${R}/git/commits/m`]: ok({ tree: { sha: 't' }, message: 'x' }),
    [`POST ${R}/git/commits`]: ok({ sha: 'n' }, 201), [`POST ${R}/git/refs`]: ok({}, 201), [`POST ${R}/pulls`]: ok({ number: 6 }, 201),
    [`PATCH ${R}/git/refs/heads/issue/87`]: ok({}), [`PATCH ${R}/pulls/5`]: ok({}),
    [`POST ${R}/issues/5/comments`]: ok({}, 201), [`POST ${R}/issues/6/comments`]: ok({}, 201), [`POST ${R}/issues/88/comments`]: ok({}, 201), [`POST ${R}/issues/87/comments`]: ok({}, 201),
  }, { onCall: (x) => x.method !== 'GET' && writes.push(`${x.method} ${x.path}`) });
  const o = await runClaim({ client: c, repo: { owner: 'o', repo: 'r' }, config: cfg, number, session: 's1', agent: 'a/b', templates, now: new Date(), findUnmetReadiness: async () => null });
  return JSON.stringify({ o, writes });
};
say('claim 87 rerun by holder, good footer', await claim(BODY + f('s1'), 87, []).catch(String));
say('claim 87 rerun by holder, two footers', await claim(two, 87, []).catch(String));
say('claim 88 while holding 5, good footer', await claim('', 88, [pull(BODY + f('s1'))]).catch(String));
say('claim 88 while holding 5, two footers', await claim('', 88, [pull(two)]).catch(String));
// 3 released marker mentioned
const mention = BODY.replace('Open: none', 'Open: none\nGotchas: `<!-- groundwork:released -->` marks a released PR') + f('s0');
say('mention: hasMarker / session s1 claims fresh PR of s0', [hasMarker(mention, 'released'), parseFooter(mention), await claim(mention, 87, []).catch(String)]);
const mine = mention.replace('s0', 's1');
say('mention in own PR: claims second task', await claim('', 88, [pull(mine)]).catch(String));
const rel = async (body) => { const w = []; const r = await release({ client: createFixtureClient({ [`GET ${R}/pulls?head=o%3Aissue%2F87&per_page=100&state=all`]: ok([pull(body)]), [`GET ${R}/issues/87`]: ok({ number: 87, labels: [{ name: 'needs-decision' }] }), [`PATCH ${R}/pulls/5`]: ok({}) }, { onCall: (x) => x.method !== 'GET' && w.push(x.path) }), repo: { owner: 'o', repo: 'r' }, config: cfg, handoverTemplate: '' }, { number: 87, mode: 'decision', session: 's1' }).catch((e) => ({ exit: e.exitCode, m: e.message })); return JSON.stringify({ r, w }); };
say('release two footers', await rel(two)); say('release mention', await rel(mine));
// checkpoint accepts mention field
const cp = await runCheckpoint({ options: { session: 's1', input: 'x', auto: true }, root: '.', repo: { owner: 'o', repo: 'r' }, client: createFixtureClient({ [`GET ${R}/pulls?head=o%3Aissue%2F87&state=open`]: ok([pull(two)]) }), git: async () => ({ code: 0, stdout: 'issue/87\n', stderr: '' }) }).catch((e) => [e.exitCode, e.message]);
say('checkpoint two footers', cp);
// 5 resolve-thread
const g = (p) => ({ graphql: async () => ({ repository: { pullRequest: { state: 'OPEN', isCrossRepository: false, headRepository: { nameWithOwner: 'O/r' }, reviewThreads: { nodes: [], pageInfo: {} }, ...p } } }) });
const T = { owner: 'O', repo: 'r', number: 7, session: 's1' };
say('plan two footers', await listThreads(g({ headRefName: 'plan/50', baseRefName: 'epic/50', body: two }), T, { config: cfg }));
say('sync other session', await listThreads(g({ headRefName: 'sync/50', baseRefName: 'epic/50', body: f('s0') }), T, { config: cfg }));
say('repo case', await listThreads(g({ headRefName: 'sync/50', baseRefName: 'epic/50', body: f('s1') }), { ...T, owner: 'o' }, { config: cfg }));
say('wrong base', await listThreads(g({ headRefName: 'sync/50', baseRefName: 'main', body: f('s1') }), T, { config: cfg }));
// 6 credentials
const cs = (env, platform, missing = true) => credentialSourcesConfigured({ env, platform, slug: 'x' }, () => { if (missing) throw Object.assign(new Error(), { code: 'ENOENT' }); });
say('creds: client only; key only; empty; ENOTDIR', [cs({ GROUNDWORK_AGENT_CLIENT_ID: 'a' }, 'linux'), cs({ GROUNDWORK_AGENT_KEY_FILE: 'a' }, 'linux'), cs({}, 'win32')]);
import { chooseNext } from '../../../scripts/agent/next.mjs';
import { loadIssueFacts } from '../../../scripts/lib/issue-model.mjs';
say('p0 hotfix vs draft landing', JSON.stringify(chooseNext([{ pick: { kind: 'fresh', number: 9, pr: null }, touches: 'src/core', base: 'main' }], [], [{ hotspot: { name: 'core', paths: ['src/core'] }, pr: 55, landing: 'epic/50' }])));
say('lease released', leaseState({ draft: true, released: hasMarker(mention, 'released'), createdAt: new Date().toISOString(), lastAgentCommentAt: new Date().toISOString() }, { config: cfg, now: new Date() }));
// checkpoint writes the mention
import { writeFileSync } from 'node:fs';
const fields = Object.fromEntries(['Done', 'In progress', 'Next', 'Proven', 'Unproven', 'Rejected', 'Gotchas', 'Open'].map((k) => [k, 'none']));
fields.Gotchas = 'takeover looks for `<!-- groundwork:released -->` in the body';
writeFileSync('.artifacts/s3-stage-review/V2/in.json', JSON.stringify({ fields, journal: 'j' }));
let sent; const inner = createFixtureClient({ [`GET ${R}/pulls?head=o%3Aissue%2F87&state=open`]: ok([pull(BODY + f('s1'))]), [`PATCH ${R}/pulls/5`]: ok({}), [`POST ${R}/issues/5/comments`]: ok({}, 201) });
const cp2 = await runCheckpoint({ options: { session: 's1', input: '.artifacts/s3-stage-review/V2/in.json', auto: false }, root: '.', repo: { owner: 'o', repo: 'r' }, client: { ...inner, request: (m, p, o) => { if (m === 'PATCH') sent = o.body.body; return inner.request(m, p, o); } }, git: async () => ({ code: 0, stdout: 'issue/87\n', stderr: '' }) });
say('checkpoint accepts mention; body then released?', [cp2, hasMarker(sent, 'released')]);
