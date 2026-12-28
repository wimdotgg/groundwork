// The lane `sync` of the sweep (spec 7.1, #590, #601): `main` reaches a landing only through a PR from `sync/N` into `epic/N`.
// lanes.mjs and this module use each other's functions only while they run.
import { sameLogin } from '../lib/trust.mjs';
import { isList, isNullOr, isSha, isText } from './facts.mjs';
import { quote } from './guidance.mjs';
import { CONFLICT, EPIC_HEAD, pathOf, readBehind, readCommit, readPosted } from './lanes.mjs';
import { TITLES, readPull } from './post.mjs';

/** The commit a branch is at, or null. GitHub lists every branch whose name starts like it, so only a list without it shows that it is absent. */
async function readTip(context, folder, epic) {
  const refs = await context.client.paginate(pathOf(context, 'git/matching-refs/heads/{folder}/{epic}', { folder, epic }));
  if (!isList(refs, (each) => isText(each?.ref) && isSha(each.object?.sha))) throw new Error('GitHub returned a malformed branch');
  return refs.find(({ ref }) => ref === `refs/heads/${folder}/${epic}`)?.object.sha ?? null;
}

const isHere = ({ repo }, head) => sameLogin(head.repo?.full_name, `${repo.owner}/${repo.repo}`);

// A branch of the same name in another repository is not `sync/N`. Its PR is dropped here, or a stranger could hold back every sync.
async function readSyncPulls(context, epic) {
  const query = { state: 'open', head: `${context.repo.owner}:sync/${epic}` };
  const listed = await context.client.paginate(pathOf(context, 'pulls'), { query });
  const isRead = isList(listed, (pull) => isText(pull?.head?.ref) && isNullOr(pull.head.repo, (repo) => isText(repo?.full_name)));
  if (!isRead) throw new Error('GitHub returned a malformed PR');
  return Promise.all(listed.filter(({ head }) => isHere(context, head)).map(({ number }) => readPull(context, number)));
}

const isOwnPull = (context, { state, user, head, base, draft }, { epic, syncSha }) => state === 'open' && sameLogin(user?.login, context.keeper)
  && isHere(context, head) && head.ref === `sync/${epic}` && head.sha === syncSha && base.ref === `epic/${epic}` && draft === false;

/** What `sync/N` is to the keeper: nothing yet, its own single merge of `main` into this or an earlier head of `epic/N`, or foreign. */
async function shapeOf(context, { epicSha, syncSha }) {
  if (syncSha === null) return 'absent';
  if (syncSha === epicSha) return 'started';
  const { author, parents: [first, second, ...others] } = await readCommit(context, syncSha);
  const isKeeperMerge = sameLogin(author, context.keeper) && isSha(second) && others.length === 0 && await readBehind(context, second, 'main') === 0;
  if (!isKeeperMerge) return 'foreign';
  if (first === epicSha) return 'current';
  return await readBehind(context, first, epicSha) === 0 ? 'outdated' : 'foreign';
}

async function stepWithPull(context, pull) {
  const { title, hasUnfinished } = await readPosted(context, pull) ?? {};
  if (title === TITLES.pass && hasUnfinished) return { reason: `sync PR #${pull.number} waits: its \`Gate (epic)\` passed, but an older check of it is unfinished` };
  if (title === TITLES.pass) return { step: 'merge' };
  if (title === TITLES.fail) return { cause: `\`Gate (epic)\` refuses sync PR #${pull.number}` };
  return { reason: `sync PR #${pull.number} waits: its \`Gate (epic)\` is ${title ? quote(title) : 'missing'}` };
}

// Merging an outdated sync would cost the landing its approval (#588), so that one is only ever made again.
const unlessConflict = (step) => (_context, { live }) => (live.mergeable ? { step } : { cause: CONFLICT });
const NEXT = {
  absent: unlessConflict('make'),
  started: unlessConflict('make'),
  current: (context, { pull }) => (pull ? stepWithPull(context, pull) : { step: 'open' }),
  outdated: unlessConflict('remake'),
};

/** What a landing behind `main` needs now, with every fact that says so: a `step`, the `cause` of a stop, or the `reason` for neither. */
export async function planSync(context, live) {
  const [epic, epicSha] = [live.head.ref.slice(EPIC_HEAD.length), live.head.sha];
  if (await readTip(context, 'epic', epic) !== epicSha) return { reason: `its head is not the head of ${quote(live.head.ref)} any more` };
  const syncSha = await readTip(context, 'sync', epic);
  const pulls = await readSyncPulls(context, epic);
  const shape = await shapeOf(context, { epicSha, syncSha });
  // An unfinished branch has no PR yet, so one that is there belongs to somebody.
  const isOwn = pulls.length <= (['current', 'outdated'].includes(shape) ? 1 : 0) && pulls.every((pull) => isOwnPull(context, pull, { epic, syncSha }));
  if (!isOwn || shape === 'foreign') {
    return { reason: `${quote(`sync/${epic}`)} or its PR ${pulls.map(({ number }) => `#${number} `).join('')}is not the keeper's, so it is left alone as somebody's work` };
  }
  const [pull = null] = pulls;
  return { epic, epicSha, syncSha, pull, ...await NEXT[shape](context, { live, pull }) };
}

export const describePlan = ({ step, cause, epicSha }) => `lane \`sync\` names ${step ? `step \`${step}\`` : `no step, because ${cause}`} at ${epicSha}`;
