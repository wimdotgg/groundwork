// #436 with the former #437: the runners go with their tests and setup stubs, then the admin App, the lists that name them and the code only they called.
// node 436.mjs CHECKOUT [delete|config|config-without-416]: without a word both at once; `delete` and `config` are the commits of the PR.
// `without-416` and `config-without-416` leave the dead code in place, for a base where #416 is not merged.
import { treeOf } from './lib.mjs';
import { groups } from './doomed.mjs';
import { dropAdminApp } from './436-config.mjs';
import { dropDeadCode } from './436-dead-code.mjs';

const CHECK_TEST = 'scripts/groundwork/check.test.mjs';
const STEPS = { delete: [removeRunners], config: [dropAdminApp, dropDeadCode], 'config-without-416': [dropAdminApp], 'without-416': [removeRunners, dropAdminApp] };
const word = process.argv[3];
const steps = word ? STEPS[word] : [...STEPS.delete, ...STEPS.config];
if (!steps) throw new Error(`unknown step ${word}: ${Object.keys(STEPS).join(', ')}`);

function removeRunners(tree) {
  // The proofs of repository files have to be in repository-files.test.mjs first (#397, part A).
  for (const match of tree.exists(CHECK_TEST) ? tree.text(CHECK_TEST).matchAll(/^test\((['"`])(.*?)\1.*$/gm) : []) {
    const rest = tree.text(CHECK_TEST).slice(match.index);
    const body = rest.slice(0, rest.indexOf('\n});\n'));
    if (/REAL_ROOT|\.\.\/\.\.\/\.github/.test(body)) tree.problems.push(`${CHECK_TEST}: tests a file that stays; move it first: ${match[2]}`);
  }
  tree.texts.clear();
  tree.remove(groups['436']);
}

const tree = treeOf('436');
for (const run of steps) run(tree);

const RUNNERS = /groundwork\/bootstrap\.mjs|'\.\/bootstrap\.mjs|bootstrap-(?:repo|pass2)|setup-epic|stubs\/setup|(?<!-github-)(?<!id: )(?<!steps\.)app-token(?!@)|apply-settings|groundwork\/check\.mjs|'\.\/check\.mjs|admin-run/;
const ADMIN = /admin-ops|scripts\/(?:owner|admin)\b|app:admin|apps\.admin|ADMIN_APP|wimdotgg-admin|production and admin|groundwork-setup/;
const DEAD = /adoptTreeEntries|settingsFiles\(|ADOPT_|rulesetsFor|oldRulesets|asksForOldChecks|wayBackNotice/;
const patterns = [RUNNERS, ...(steps.includes(dropAdminApp) ? [ADMIN] : []), ...(steps.includes(dropDeadCode) ? [DEAD] : [])];
const LATER = [/^\.github\/|^\.claude\/|^scripts\/groundwork\/(?:bootstrap-tree|gate-rules)|^scripts\/look-tree/, 'left for the next step'];
tree.finish({
  pattern: new RegExp(patterns.map(({ source }) => source).join('|')),
  known: [[/^docs\/(?:runs|overhaul|decisions)\/|^CHANGELOG/, 'history'], [/^docs\/|^AGENTS|^README/, 'texts, see texts.md'],
    [/^scripts\/kit-update|KIT_EXCLUDED|groundwork-setup/, 'kit-update: rows that delete the files in a project have to stay, with their tests'],
    [/^scripts\/.*(?:\.test\.mjs|fixtures\/config-root\/.*): /, 'test data with a project of its own names'],
    ...(steps.includes(dropDeadCode) ? [] : [LATER])],
});
