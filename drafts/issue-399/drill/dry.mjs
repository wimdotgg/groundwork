// usage: node scripts/agent/token.mjs exec -- node .artifacts/issue-399/drill/dry.mjs <plan | PR number...>
// Runs plan or judge of the probe tree against the live drill. Reads only: post is never called.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { run } from './probe/scripts/gate/sweep.mjs';

const REPO = 'wimdotgg/groundwork-drill';
const base = { ...process.env, GITHUB_REPOSITORY: REPO, GATE_MODE: 'active', GITHUB_RUN_ID: '1' };
async function command(name, extra) {
  const output = path.join(mkdtempSync(path.join(tmpdir(), 'dry399-')), 'out');
  const code = await run(name, { env: { ...base, ...extra, GITHUB_OUTPUT: output } });
  console.log(`--- ${name} exit ${code}; output: ${readFileSync(output, 'utf8').slice(0, 300).trim()}`);
}
if (process.argv[2] === 'plan') await command('plan', {});
else {
  for (const number of process.argv.slice(2)) {
    const head = execFileSync('gh', ['pr', 'view', number, '-R', REPO, '--json', 'headRefOid', '--jq', '.headRefOid'], { encoding: 'utf8' }).trim();
    console.log(`=== #${number} ${head}`);
    await command('judge', { HEAD_SHA: head });
  }
}
