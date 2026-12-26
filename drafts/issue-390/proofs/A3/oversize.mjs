import * as w from './world.mjs';
const { ok, one, list, AGENT, BASE, OPENED, LATER } = w;
const KEEPER = 'wimdotgg-release[bot]', DEP = 'dependabot[bot]';
const labeled = (name, login) => ({ event: 'labeled', label: { name }, actor: { login }, created_at: OPENED });
const files = Array.from({ length: 60 }, (_, i) => w.file({ filename: i ? `scripts/m${i}.mjs` : '.github/workflows/ci.yml', additions: 900 }));
const world = (p, label, actor, commit) => ({ ...w.mainRoutes(p), [one('issues/7')]: ok({ labels: label ? [{ name: label }] : [], title: p.title, body: p.body }),
  [list('issues/7/timeline')]: ok(label ? [labeled(label, actor)] : []), [w.FILES]: ok(files), [list('pulls/7/commits')]: ok([commit]),
  [list('issues/7/events')]: ok([{ event: 'base_ref_changed', actor: { login: AGENT }, created_at: '2026-01-02T12:00:00Z' }]) });
const mine = { author: { login: AGENT }, commit: { message: 'x' } };
const rel = w.livePull({ user: { login: KEEPER }, head: w.headOf('release-please--branches--main'), base: { ref: 'epic/3', sha: BASE }, title: 'chore(main): release 1.2.3', body: 'x', changed_files: 60 });
w.show('R1 keeper PR, retarget event before the run, 60 files and 54,000 lines incl. .github/workflows/ci.yml, no review, no issue', await w.judged({ ...world(rel, 'automated', KEEPER, mine), [w.REVIEWS]: ok([]) }));
const trailer = '---\nupdated-dependencies:\n- dependency-name: x\n  update-type: version-update:semver-patch\n...';
// GitHub itself resolves author.login from the e-mail in the commit; nothing reads verification or committer.
const forged = { author: { login: DEP }, committer: { login: AGENT }, commit: { message: trailer, verification: { verified: false, reason: 'unsigned' } } };
const dep = w.livePull({ user: { login: DEP }, head: w.headOf('dependabot/npm/x'), title: 'chore(deps): bump the all group with 2 updates', body: 'x', changed_files: 59 });
const depWorld = world(dep, 'dependencies', DEP, forged);
w.show('R2 dependabot PR into main, unsigned forged commit, 59 files and 53,100 lines of code, no issue', await w.judged({ ...depWorld, [w.FILES]: ok(files.slice(1)) }));
w.show('control: same without the counted review', await w.judged({ ...depWorld, [w.FILES]: ok(files.slice(1)), [w.REVIEWS]: ok([]) }));
