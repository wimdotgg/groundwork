// #434: `node 434.mjs CHECKOUT 1|2|all`. Pure deletion, one commit per group.
import { Tree } from './lib.mjs';
import { groups } from './doomed.mjs';

const [root, part = 'all'] = process.argv.slice(2);
if (!root || !['1', '2', 'all'].includes(part)) throw new Error('usage: node 434.mjs CHECKOUT 1|2|all');
const tree = new Tree(root, `434 commit ${part}`);
const files = { 1: groups['434a'], 2: groups['434b'], all: [...groups['434a'], ...groups['434b']] };
const LOOK_TEST = 'scripts/look-files.test.mjs';
if (tree.exists(LOOK_TEST) && /'deploy', 'admin-run'/.test(tree.text(LOOK_TEST))) tree.problems.push(`${LOOK_TEST}: opens admin-run.yml; #397 takes it out first`);
tree.texts.clear();
tree.remove(files[part]);
tree.finish({
  pattern: /admin\/request|owner\/(?:setup|steps)|groundwork-setup|scripts\/(?:owner|admin)\/|admin-run|admin-ops|selftest|groundwork\/script\.mjs|repo-info|create-issue-types/,
  known: [[/^docs\/(?:runs|overhaul|decisions)\/|^CHANGELOG/, 'history'], [/^docs\/|^AGENTS|^README/, 'texts, see texts.md'],
    [/^scripts\/groundwork\/(?:bootstrap(?:-repo|-pass2)?|setup-epic|app-token|apply-settings|check)\.|^scripts\/groundwork\/stubs\/setup/, 'goes with #436'],
    [/^\.github\/CODEOWNERS|^scripts\/groundwork\/bootstrap-tree/, 'CONTROL_PATHS and CODEOWNERS: #437'],
    [/^scripts\/kit-update/, 'kit-update: rows that delete the files in a project have to stay, with their tests'],
    ...(part === '1' ? [[/^\.github\/workflows\/admin-run|^scripts\/groundwork\/(?:admin-run|selftest|selftest-probes|script|create-issue-types)\.|^admin-ops/, 'goes with commit 2']] : [])],
});
