import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { apiPath } from './github.mjs';

// Safe side per reader: scripts that comment, label or select do nothing, both on a broken manifest and on a baselined
// issue. Gate and PR metadata refuse a broken manifest; Gate also refuses a baselined issue.

/** @typedef {{ adopted: boolean, adoptedAt: number|null, baselined: ReadonlySet<number>, pickedUp: ReadonlySet<number> }} Adoption
 *   baselined issues existed before adoption and are left alone; pickedUp ones are under the ordinary rules again */

export const ADOPTION_FILE = '.github/groundwork/adoption.json';
export const PICK_UP_STEP = `Merge a PR into the default branch that moves the issue's entry from "issues" to "pickedUp" in ${ADOPTION_FILE}, then wrap its text in the required headings.`;
export const baselineRefusal = (number) => `#${number} is in the adoption baseline. ${PICK_UP_STEP}`;
/** @type {Adoption} */
export const UNADOPTED = Object.freeze({ adopted: false, adoptedAt: null, baselined: new Set(), pickedUp: new Set() });

const SCHEMA_VERSION = 1;
const LISTS = ['issues', 'pickedUp'];
const KEYS = ['schemaVersion', 'adoptedAt', ...LISTS];
const NOT_FOUND = 404;

export class AdoptionError extends Error {
  name = 'AdoptionError';

  constructor(problem, options) {
    super(`${ADOPTION_FILE} ${problem}; fix it on the default branch, then rerun`, options);
  }
}

function parseJson(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new AdoptionError('is not valid JSON', { cause: error });
  }
}

function parseAdoptedAt(value) {
  const time = new Date(value);
  // Only the form GitHub writes survives the round trip, so 30 February cannot roll over into March.
  const written = !Number.isNaN(time.getTime()) && time.toISOString().replace(/\.\d{3}Z$/, 'Z') === value;
  if (!written) throw new AdoptionError('needs "adoptedAt": a UTC time as GitHub writes it, such as 2026-02-01T00:00:00Z');
  return time.getTime();
}

function claimNumber(number, list, seen) {
  if (!Number.isSafeInteger(number) || number < 1) throw new AdoptionError(`has an entry in "${list}" without a positive integer "number"`);
  if (seen.has(number)) throw new AdoptionError(`lists #${number} twice`);
  seen.add(number);
  return number;
}

function readList(manifest, list, seen) {
  if (!Array.isArray(manifest[list])) throw new AdoptionError(`needs an "${list}" array`);
  return new Set(manifest[list].map((entry) => claimNumber(entry?.number, list, seen)));
}

/** @returns {Adoption} */
export function parseAdoption(text) {
  const manifest = parseJson(text);
  if (manifest?.schemaVersion !== SCHEMA_VERSION) throw new AdoptionError(`needs "schemaVersion": ${SCHEMA_VERSION}`);
  const unknown = Object.keys(manifest).filter((key) => !KEYS.includes(key));
  if (unknown.length > 0) throw new AdoptionError(`has unknown keys ${JSON.stringify(unknown)}`);
  const adoptedAt = parseAdoptedAt(manifest.adoptedAt);
  const seen = new Set();
  const [baselined, pickedUp] = LISTS.map((list) => readList(manifest, list, seen));
  return { adopted: true, adoptedAt, baselined, pickedUp };
}

/** For CI, whose checkout is the trusted base. */
export async function readAdoption({ root }) {
  let text;
  try {
    text = await readFile(path.join(root, ADOPTION_FILE), 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return UNADOPTED;
    throw new AdoptionError(`could not be read (${error.code})`, { cause: error });
  }
  return parseAdoption(text);
}

/** For agent scripts, whose checkout may be a branch that exempts itself: no `ref`, so GitHub serves the default branch. */
export async function loadAdoption(client, repoRef) {
  const contents = apiPath('/repos/{owner}/{repo}/contents/{path}', { ...repoRef, path: ADOPTION_FILE });
  const { status, data } = await client.request('GET', contents, { okStatuses: [NOT_FOUND] }).catch((error) => {
    throw new AdoptionError(`could not be read from the default branch (${error.message.split('\n')[0]})`, { cause: error });
  });
  if (status === NOT_FOUND) return UNADOPTED;
  if (data?.encoding !== 'base64' || typeof data.content !== 'string') throw new AdoptionError('did not come back as a base64 file');
  return parseAdoption(Buffer.from(data.content, 'base64').toString('utf8'));
}

/**
 * The one membership rule. An issue opened after adoption is under the ordinary rules, whatever the lists say.
 * Without a readable date a listed issue stays baselined, which exempts nothing, and is never picked up, which would.
 * @param {{ number: number, created_at?: string }} issue as GitHub returns it, which stamps created_at
 * @returns {'baselined'|'picked-up'|null}
 */
export function adoptionStateOf({ adoptedAt, baselined, pickedUp }, issue) {
  const createdAt = Date.parse(issue.created_at);
  if (createdAt > adoptedAt) return null;
  if (baselined.has(issue.number)) return 'baselined';
  return pickedUp.has(issue.number) && createdAt <= adoptedAt ? 'picked-up' : null;
}
