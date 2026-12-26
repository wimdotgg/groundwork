import * as w from './world.mjs';
const { ok, one, list, AGENT, HEAD, OTHER, BASE, OPENED, LATER } = w;
const KEEPER = 'wimdotgg-release[bot]', DEP = 'dependabot[bot]';
const labeled = (name, login, at = OPENED) => ({ event: 'labeled', label: { name }, actor: { login }, created_at: at });
const pr = (over, label, actor) => { const p = w.livePull(over); return { p, x: {
  [one('issues/7')]: ok({ labels: [{ name: label }], title: p.title, body: p.body }), [list('issues/7/timeline')]: ok([labeled(label, actor)]) } }; };
// R1: a keeper PR retargeted by the agent to an Epic branch, with a commit the agent pushed.
const rel = (ref, extra = {}, head = 'release-please--branches--main') => {
  const { p, x } = pr({ user: { login: KEEPER }, head: w.headOf(head), base: { ref, sha: BASE }, title: 'chore(main): release 1.2.3', body: 'anything', ...extra }, 'automated', KEEPER);
  return { ...w.childRoutes(p), ...x, [w.OPEN]: ok([p]), [w.REVIEWS]: ok([]) };
};
w.show('control: release PR into main, no owner approval', await w.judged(rel('main')));
w.show('R1a keeper PR retargeted to epic/3, no issue, no review, Epic and plan unread', await w.judged(rel('epic/3')));
w.show('R1b same, epic/999 that names no issue at all', await w.judged(rel('epic/999')));
w.show('R1c same, body `Closes #3, closes #44`, title not conventional', await w.judged(rel('epic/3', { body: 'Closes #3, closes #44', title: 'x' })));
w.show('R1d same into listed epic/334', await w.judged(rel('epic/334')));
w.show('control: the same content by the agent App', await w.judged({ ...rel('epic/3'), ...(() => { const { p, x } = pr({ body: 'anything', head: w.headOf('release-please--branches--main'), base: { ref: 'epic/3', sha: BASE } }, 'automated', KEEPER); return { [w.OPEN]: ok([p]), [w.PULL]: ok(p), ...x }; })() }));
// Dependabot: agent-pushed commit with a forged author e-mail and trailer.
const trailer = (type) => `bump\n\n---\nupdated-dependencies:\n- dependency-name: x\n  dependency-type: direct:production\n  update-type: version-update:semver-${type}\n...`;
const forged = { author: null, commit: { author: { email: '49699333+dependabot[bot]@users.noreply.github.com' }, message: trailer('patch') }, committer: { login: AGENT } };
const dep = (commit, body = 'no issue') => {
  const { p, x } = pr({ user: { login: DEP }, head: w.headOf('dependabot/npm/x'), title: 'chore(deps): bump the all group with 2 updates', body }, 'dependencies', DEP);
  return { ...w.mainRoutes(p), ...x, [list('pulls/7/commits')]: ok([commit]) };
};
w.show('R2a dependabot PR, commit forged by the agent, arbitrary file docs/notes.md, no issue', await w.judged(dep(forged)));
w.show('R2b same, body closes Epic #3 and #44', await w.judged(dep(forged, 'Closes #3, closes #44')));
w.show('control: honest agent author', await w.judged(dep({ ...forged, author: { login: AGENT } })));
