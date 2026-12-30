// A GitHub that answers from recorded reads of the target plus overlays. It never sends anything but GET, and only with `record`.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const HERE = path.resolve(import.meta.dirname, '..');
export const KIT = path.join(HERE, process.env.TRIAL_KIT ?? 'scratch/kit-012');
export const OUT = path.join(HERE, process.env.TRIAL_OUT ?? 'out-012');
export const INSTALLED = path.join(HERE, process.env.TRIAL_INSTALLED ?? 'scratch/installed-012');
export const TARGET = 'wianvdm/winzelle-projects';
export const KEEPER_ID = 5796650;
export const load = (name) => import(pathToFileURL(path.join(KIT, 'scripts', name)).href);
export const git = (cwd, ...args) => execFileSync('git', ['-c', 'user.name=scratch', '-c', 'user.email=scratch@invalid', '-c', 'core.autocrlf=false', ...args], { cwd, maxBuffer: 1 << 29 });
export const TYPES = { 'type:bug': 'Bug', 'type:epic': 'Epic', 'type:feature': 'Feature', 'type:maintenance': 'Chore', 'type:spike': 'Spike' };
export const treeOf = (dir, ref) => git(dir, 'ls-tree', '-r', '-t', '-z', '--full-tree', ref).toString().split('\0').filter(Boolean)
  .map((l) => /^(?<mode>\d+) (?<type>\w+) (?<sha>\w+)\t(?<path>.*)$/s.exec(l).groups);
const fileFor = (url) => path.join(HERE, 'cache', `${createHash('sha256').update(url).digest('hex').slice(0, 24)}.json`);

async function recorded(url) {
  const file = fileFor(url);
  if (existsSync(file)) return JSON.parse(readFileSync(file, 'utf8'));
  if (!process.env.GH_TOKEN) return { status: 403, body: { message: `not recorded: ${url}` } };
  const response = await fetch(url, { headers: { Authorization: `Bearer ${process.env.GH_TOKEN}`, Accept: 'application/vnd.github+json' } });
  const text = await response.text();
  const entry = { url, status: response.status, link: response.headers.get('link'), body: text ? JSON.parse(text) : null };
  writeFileSync(file, JSON.stringify(entry));
  return entry;
}

/** overlay: { labels, issues, rulesets, dir, ref, gatePulls } ; dir+ref replace the default branch by a local commit. */
export function standin({ labels = [], issues = [], rulesets, dir, ref, gatePulls = false, repoFields = {}, kit = true } = {}) {
  const base = `/repos/${TARGET}`;
  const writes = [];
  const rows = dir ? treeOf(dir, ref) : null;
  const head = dir ? git(dir, 'rev-parse', ref).toString().trim() : null;
  const kitTree = kit ? treeOf(KIT, 'HEAD') : null;
  const answer = (body, status = 200, link) => new Response(status === 204 ? null : JSON.stringify(body), { status, headers: link ? { link } : {} });
  const fetchImpl = async (url, { method = 'GET', body } = {}) => {
    const u = new URL(url); const p = decodeURIComponent(u.pathname); const page = Number(u.searchParams.get('page') ?? 1);
    if (p === '/graphql') {
      const { query } = JSON.parse(body);
      if (/viewer/.test(query)) return answer({ data: { viewer: { login: 'wimdotgg-agent[bot]' } } });
      return answer({ message: 'graphql is not recorded' }, 403);
    }
    if (method !== 'GET') { writes.push({ method, path: p, body: body && JSON.parse(body) }); return answer({}, 201); }
    if (p === '/apps/wimdotgg-release') return answer({ id: KEEPER_ID, slug: 'wimdotgg-release' });
    if (p === '/installation/repositories') return answer({ total_count: 1, repositories: [{ full_name: TARGET, owner: { login: 'wianvdm' } }] });
    if (kitTree && p.startsWith('/repos/wimdotgg/groundwork/git/trees/')) return answer({ truncated: false, tree: kitTree });
    const r = p.startsWith(base) ? p.slice(base.length) : null;
    if (r !== null && rows) {
      if (r === '/branches/main') return answer({ name: 'main', commit: { sha: head }, protected: true });
      if (r.startsWith('/git/trees/')) return answer({ truncated: false, tree: rows });
      if (r.startsWith('/contents/')) {
        const row = rows.find((x) => x.path === r.slice(10) && x.type === 'blob');
        return row ? answer({ type: 'file', encoding: 'base64', content: git(dir, 'cat-file', 'blob', row.sha).toString('base64') }) : answer({ message: 'Not Found' }, 404);
      }
    }
    if (r === '/rulesets' && rulesets) return answer(page > 1 ? [] : rulesets);
    if (gatePulls && /^\/commits\/[^/]+\/check-runs$/.test(r ?? '')) return answer({ total_count: 1, check_runs: [{ id: 1, name: 'Gate', status: 'completed', conclusion: 'success', app: { id: KEEPER_ID, slug: 'wimdotgg-release' }, output: { title: 'passed', summary: 'Gate' } }] });
    const extra = r?.match(/^\/issues\/(\d+)$/) && issues.find((i) => i.number === Number(r.slice(8)));
    if (extra) return answer(extra);
    const entry = await recorded(url);
    let data = entry.body;
    if (entry.status === 200 && page === 1) {
      if (r === '') data = { ...data, ...repoFields };
      if (r === '/labels') data = [...labels.map((name) => ({ name })), ...data];
      if (r === '/issues') data = [...data, ...issues];
    }
    return answer(data, entry.status, entry.link);
  };
  return { fetchImpl, writes, head };
}
export async function clientOf(world) {
  const { createClient } = await load('lib/github.mjs');
  return createClient({ env: {}, token: 'unused', fetchImpl: world.fetchImpl });
}
export const setupIssue = { number: 900, title: 'chore(adopt): install groundwork', state: 'open', body: 'setup', created_at: '2026-12-27T20:30:00Z', updated_at: '2026-12-27T20:30:00Z',
  labels: [{ name: 'type:maintenance' }, { name: 'area:repo' }], user: { login: 'wimdotgg-agent[bot]', type: 'Bot' }, sub_issues_summary: { total: 0, completed: 0 }, repository_url: `https://api.github.com/repos/${TARGET}` };
