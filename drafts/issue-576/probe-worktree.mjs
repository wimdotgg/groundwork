import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { commitInstall } from '../../co-final/scripts/groundwork/install-write.mjs';
import { runGit, safeSettings } from '../../co-final/scripts/groundwork/install-preview.mjs';

const probe = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const repo = path.join(probe, 'worktree-repo');
rmSync(repo, { recursive: true, force: true });
mkdirSync(repo, { recursive: true });
const git = (...args) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...args], { cwd: repo, encoding: 'utf8' }).trim();
git('init', '-q', '-b', 'main');
writeFileSync(path.join(repo, 'tracked'), 'base\n');
git('add', 'tracked');
git('commit', '-qm', 'base');
const head = git('rev-parse', 'HEAD');
const own = path.join(repo, '.git', 'groundwork-install');
git('worktree', 'add', '-q', '-b', 'other', own, 'main');
writeFileSync(path.join(own, 'person-work'), 'do not lose this\n');
const settings = await safeSettings(repo);
const project = {
  git: async (args, input) => (await runGit(args, { cwd: repo, input, settings })).toString().trimEnd(),
  gitIn: (cwd) => async (args, input) => (await runGit(args, { cwd, input, settings })).toString().trimEnd(),
  publish: async () => { throw new Error('stop after worktree reuse'); },
};
await commitInstall({ project, writes: new Map(), planned: { head }, sha: null, branch: 'issue/9', isNew: true }).catch(() => {});
console.log(JSON.stringify({ personFileSurvives: existsSync(path.join(own, 'person-work')), worktrees: git('worktree', 'list') }));
rmSync(repo, { recursive: true, force: true });
