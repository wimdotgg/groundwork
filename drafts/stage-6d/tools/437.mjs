// #437, part A: the admin App, its environment, and every list that still names the removed paths.
import { treeOf } from './lib.mjs';

const tree = treeOf('437');
const CONFIG = '.github/groundwork/config.json';
const TREE = 'scripts/groundwork/bootstrap-tree.mjs';
const TREE_TEST = 'scripts/groundwork/bootstrap-tree.test.mjs';
const INBOX = 'scripts/human/inbox.mjs';
const INBOX_TEST = 'scripts/human/inbox.test.mjs';

tree.replace(CONFIG, '    "admin": "wimdotgg-admin",\n', '');
tree.replace(CONFIG, '    { "actor": "app:admin", "scope": "issues" },\n', '');
tree.cut('.github/groundwork/settings.json', '    "admin": {\n      "repos": "control"', '    "main": {\n');
tree.replace('.github/CODEOWNERS', '# Gates protected paths behind owner review; admin-run executes scripts/groundwork/ with the admin token.\n', '# Gates protected paths behind owner review.\n');
tree.replace('.github/CODEOWNERS', '/scripts/owner/                 @wianvdm\n/admin-ops/                     @wianvdm\n', '');
for (const row of ['"Bash(*node*scripts/owner/setup.mjs*)"', String.raw`"Bash(*node*scripts\\\\owner\\\\setup.mjs*)"`]) tree.replace('.claude/settings.json', `      ${row},\n`, '');

for (const row of ["  'admin-ops/',\n", "  'scripts/owner/',\n", "  '.github/workflows/admin-run.yml',\n"]) tree.replace(TREE, row, '');
for (const row of ["    blob('.github/workflows/admin-run.yml', 'admin'),\n", "    blob('admin-ops/op.json', '{}'),\n", "    blob('scripts/owner/setup.mjs', 'owner wizard'),\n"]) tree.replace(TREE_TEST, row, '');
tree.cutBlock(TREE_TEST, "test('#268 AC4: CONTROL_PATHS lists scripts/owner/");

tree.replace('scripts/look-tree.mjs', '(?:admin-ops|scripts\\/groundwork|scripts\\/owner|', '(?:scripts\\/groundwork|');
tree.replace('scripts/look-tree.mjs', '(?:reusable-[^/]+\\.yml|admin-run\\.yml)$/', 'reusable-[^/]+\\.yml$/');
tree.replace('scripts/look-tree.test.mjs', "'scripts/owner/a', 'scripts/groundwork/a', 'admin-ops/a',", "'scripts/groundwork/a',");
tree.replace('scripts/look-tree.test.mjs', "'.github/workflows/reusable-x.yml', '.github/workflows/admin-run.yml',", "'.github/workflows/reusable-x.yml',");

tree.replace('scripts/groundwork/stubs/README.md', 'The "Project setup" epic lists what is left to do. Replace this README once the stack is chosen (setup task 03).', 'Replace this README once the stack is chosen.');
tree.replace('.github/workflows/release-please.yml', '# Skipped until bootstrap sets GROUNDWORK_READY, so', '# Skipped until the owner sets GROUNDWORK_READY, so');
tree.replace(INBOX, "const APPROVAL_ENVIRONMENTS = ['production', 'admin'];\n", "const APPROVAL_ENVIRONMENT = 'production';\n");
tree.replace(INBOX, '.filter((name) => APPROVAL_ENVIRONMENTS.includes(name))', '.filter((name) => name === APPROVAL_ENVIRONMENT)');
tree.replace(INBOX, 'Pending production and admin approvals', 'Pending production approvals');
tree.replace(INBOX_TEST, 'waiting on a production or admin approval', 'waiting on a production approval');
tree.replace(INBOX_TEST, "environment: { name: 'admin' }", "environment: { name: 'production' }");
tree.replace(INBOX_TEST, "detail: 'admin' }", "detail: 'production' }");
tree.replace(INBOX_TEST, 'Pending production and admin approvals', 'Pending production approvals');

// This test took its environment from the shipped settings; it keeps the same case with its own data.
tree.replace('scripts/lib/settings.test.mjs', "from desired false', async () => {\n  const desired = await resolvedDesiredState();\n",
  "from desired false', async () => {\n  const desired = await resolvedDesiredState();\n  desired.settings.environments.admin = { ...desired.settings.environments.production, repos: 'control' };\n");

tree.finish({
  pattern: /admin-run|admin-ops|scripts\/(?:owner|admin)\b|app:admin|apps\.admin|ADMIN_APP|wimdotgg-admin|production and admin|groundwork-setup/,
  known: [[/^docs\/(?:runs|overhaul|decisions)\/|^CHANGELOG/, 'history'], [/^docs\/|^AGENTS|^README/, 'texts, see texts.md'],
    [/^scripts\/kit-update|KIT_EXCLUDED|groundwork-setup/, 'removes old copies from projects (#437 AC2, #290)'],
    [/^scripts\/.*(?:\.test\.mjs|fixtures\/config-root\/.*): /, 'test data with a project of its own names'],
    [/^scripts\/groundwork\/gate-rules/, 'part B']],
});
