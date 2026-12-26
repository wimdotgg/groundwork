// #436: pure deletion of the bootstrap, token and settings runners with their tests and setup stubs.
import { treeOf } from './lib.mjs';
import { groups } from './doomed.mjs';

const tree = treeOf('436');
const CHECK_TEST = 'scripts/groundwork/check.test.mjs';
// The proofs of repository files have to be in repository-files.test.mjs first (#397, part A).
for (const match of tree.exists(CHECK_TEST) ? tree.text(CHECK_TEST).matchAll(/^test\((['"`])(.*?)\1.*$/gm) : []) {
  const rest = tree.text(CHECK_TEST).slice(match.index);
  const body = rest.slice(0, rest.indexOf('\n});\n'));
  if (/REAL_ROOT|\.\.\/\.\.\/\.github/.test(body)) tree.problems.push(`${CHECK_TEST}: tests a file that stays; move it first: ${match[2]}`);
}
tree.texts.clear();
tree.remove(groups['436']);
tree.finish({
  pattern: /groundwork\/bootstrap\.mjs|'\.\/bootstrap\.mjs|bootstrap-(?:repo|pass2)|setup-epic|stubs\/setup|(?<!-github-)(?<!id: )(?<!steps\.)app-token(?!@)|apply-settings|groundwork\/check\.mjs|'\.\/check\.mjs|admin-run/,
  known: [[/^docs\/(?:runs|overhaul|decisions)\/|^CHANGELOG/, 'history'], [/^docs\/|^AGENTS|^README/, 'texts, see texts.md'],
    [/^\.github\/CODEOWNERS|^scripts\/groundwork\/bootstrap-tree/, 'CONTROL_PATHS and CODEOWNERS: #437'],
    [/^scripts\/groundwork\/gate-rules/, 'gate-rules: rules of apply-settings that nothing calls any more, #437'],
    [/^scripts\/kit-update/, 'kit-update: rows that delete the files in a project have to stay, with their tests']],
});
