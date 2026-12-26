// node texts.mjs CHECKOUT: sentences in the guides that become wrong, by the task that makes them wrong. A line stands under the first task that makes it wrong, with the later ones behind it. A keyword search: read each line before you change it.
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';

const [root] = process.argv.slice(2);
const FILES = ['README.md', 'AGENTS.md', 'SECURITY.md', 'docs/setup.md', 'docs/adopt.md', 'docs/workflow.md', 'docs/spec.md', 'docs/plans/README.md',
  '.claude/skills/groundwork-planner/SKILL.md', '.claude/skills/groundwork-reviewer/SKILL.md', '.claude/skills/groundwork-triage/SKILL.md', '.claude/skills/groundwork-worker/SKILL.md', '.github/pull_request_template.md'];
const RULES = [
  ['397', /protected-labels|`?PR metadata`?|pr-size`|`pr-size|`Check`|required check .*Check|test-integrity` job|check-results|no-issue|pr-metadata\.yml|legacy (?:jobs|checks)|old checks/],
  ['434', /admin\/request|request\.mjs|scripts\/(?:owner|admin)\/?|owner wizard|the wizard|groundwork-setup|admin-run|admin-ops|selftest|create-issue-types|repo-info|`script`|admin runner/i],
  ['436', /apply-settings|bootstrap|setup-epic|pass 2|pass2|app-token|`check` (?:op|run|reads|lists)|groundwork\/check|setup epic/i],
  ['437', /admin App|`admin`|app:admin|apps\.admin|ADMIN_APP|three Apps|<admin-app>|CONTROL_PATHS/i],
  ['440', /legacyEpics|\baccepted\b/i],
];
const HISTORY = /^## (?:19|20|21)[. ]/;
const totals = {};
for (const file of FILES) {
  if (!existsSync(path.join(root, file))) continue;
  let heading = '', history = false;
  readFileSync(path.join(root, file), 'utf8').split(/\r?\n/).forEach((line, index) => {
    if (/^#{1,4} /.test(line)) { heading = line.replace(/^#+ /, ''); if (/^## /.test(line)) history = file === 'docs/spec.md' && HISTORY.test(line); }
    const tasks = RULES.filter(([, rule]) => rule.test(line)).map(([name]) => name);
    const [task, ...later] = tasks;
    if (!task) return;
    const key = history ? `${task} history` : task;
    ((totals[file] ??= {})[key] ??= []).push({ line: index + 1, heading, later, text: line.trim() });
  });
}
for (const [file, tasks] of Object.entries(totals)) for (const [task, hits] of Object.entries(tasks).sort()) {
  console.log(`\n## ${file}, #${task}: ${hits.length} lines`);
  if (task.endsWith('history')) continue;
  for (const { line, heading, later, text } of hits) console.log(`- ${line} (${heading.slice(0, 50)})${later.length > 0 ? ` [also ${later.map((name) => `#${name}`).join(', ')}]` : ''}: ${text.slice(0, Number(process.argv[3] ?? 170))}`);
}
