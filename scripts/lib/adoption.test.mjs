import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { ADOPTION_FILE, AdoptionError, UNADOPTED, adoptionStateOf, loadAdoption, parseAdoption, readAdoption } from './adoption.mjs';
import { createFixtureClient } from './github.mjs';
import { isProtectedPath, parseProtectedPatterns } from '../human/inbox.mjs';

const TEMP = await mkdtemp(path.join(os.tmpdir(), 'adoption-'));
after(() => rm(TEMP, { recursive: true, force: true }));

const entries = (numbers) => numbers.map((number) => ({ number }));
const ADOPTED_AT = '2026-02-01T00:00:00Z', BEFORE = '2026-01-01T00:00:00Z', AFTER = '2026-03-01T00:00:00Z';
const manifest = (issues = [], pickedUp = [], extra = {}) => JSON.stringify({ schemaVersion: 1, adoptedAt: ADOPTED_AT, issues: entries(issues), pickedUp: entries(pickedUp), ...extra });
const named = (error) => error instanceof AdoptionError && error.name === 'AdoptionError'
  && error.message.startsWith(ADOPTION_FILE) && /rerun$/.test(error.message) && !error.message.includes('\n');

const INVALID = {
  'malformed JSON': '{\n"schemaVersion": }', 'not an object': 'null', 'another schema version': manifest([], [], { schemaVersion: 2 }),
  'an unknown key': manifest([], [], { excluded: [] }), 'a missing list': manifest([], [], { pickedUp: undefined }),
  'a list that is no array': manifest([], [], { issues: {} }), 'a bare number entry': manifest([], [], { issues: [3] }),
  zero: manifest([0]), negative: manifest([-1]), 'a fraction': manifest([1.5]), 'a string': manifest(['3']), 'an unsafe integer': manifest([2 ** 53]),
  'a duplicate': manifest([3, 3]), 'a number in both lists': manifest([3], [3]),
  'an offset instead of Z': manifest([], [], { adoptedAt: '2026-02-01T02:00+02:00' }),
  'no adoptedAt': manifest([], [], { adoptedAt: undefined }), 'a time as a number': manifest([], [], { adoptedAt: 1 }),
  'a day without a time': manifest([], [], { adoptedAt: '2026-02-01' }), 'a time without a zone': manifest([], [], { adoptedAt: '2026-02-01T00:00:00' }),
  'a day that does not exist': manifest([], [], { adoptedAt: '2026-02-30T00:00:00Z' }), 'a thirteenth month': manifest([], [], { adoptedAt: '2026-13-01T00:00:00Z' }),
};

test('#537 AC1, AC3: a valid manifest is read, an invalid one is a named error, and a late issue is never in it', () => {
  const adoption = parseAdoption(manifest([], [7], { issues: [{ number: 12, bodyHash: 'x' }, { number: 15 }] }));
  assert.deepEqual(adoption, { adopted: true, adoptedAt: Date.parse(ADOPTED_AT), baselined: new Set([12, 15]), pickedUp: new Set([7]) });
  for (const [name, text] of Object.entries(INVALID)) assert.throws(() => parseAdoption(text), named, name);
  // An issue opened after adoption is ordinary, and a missing date exempts nothing.
  const listing = parseAdoption(manifest([12], [7]));
  const cases = [
    [BEFORE, 'baselined', 'picked-up'], [ADOPTED_AT, 'baselined', 'picked-up'], [AFTER, null, null],
    [undefined, 'baselined', null], ['soon', 'baselined', null],
  ];
  for (const [created_at, listed, pickedUp] of cases) {
    const states = [12, 7, 1].map((number) => adoptionStateOf(listing, { number, created_at }));
    assert.deepEqual(states, [listed, pickedUp, null], String(created_at));
  }
});

test('#537 AC1: the local read is unadopted only when the file is absent', async () => {
  const target = path.join(TEMP, ADOPTION_FILE);
  assert.equal(await readAdoption({ root: TEMP }), UNADOPTED);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, manifest([4]));
  assert.deepEqual((await readAdoption({ root: TEMP })).baselined, new Set([4]));
  await rm(target);
  await mkdir(target);
  await assert.rejects(readAdoption({ root: TEMP }), named);
});

const REPO = { owner: 'o', repo: 'r' };
const CONTENTS = 'GET /repos/o/r/contents/.github%2Fgroundwork%2Fadoption.json';
const served = (response, onCall) => createFixtureClient({ [CONTENTS]: response }, { onCall });
const file = (data) => ({ status: 200, data: { encoding: 'base64', content: Buffer.from(manifest([4])).toString('base64'), ...data } });

test('#537 AC2: the API read names no ref, so GitHub serves the default branch', async () => {
  const paths = [];
  assert.deepEqual((await loadAdoption(served(file(), (call) => paths.push(call.path)), REPO)).baselined, new Set([4]));
  assert.deepEqual(paths, [CONTENTS.slice('GET '.length)]);
  assert.equal(await loadAdoption(served({ status: 404, data: {} }), REPO), UNADOPTED);
  for (const response of [{ status: 403, data: {} }, { status: 500, data: {} }, file({ encoding: 'none' }), file({ content: null })]) {
    await assert.rejects(loadAdoption(served(response), REPO), named);
  }
});

const repoFile = (name) => readFile(new URL(`../../.github/${name}`, import.meta.url), 'utf8');

test('#537 AC2: the manifest is a protected path, and CI reads it from the base, never from a PR head', async () => {
  assert.ok(isProtectedPath(ADOPTION_FILE, parseProtectedPatterns(await repoFile('CODEOWNERS'))));
  const refs = async (name) => (await repoFile(`workflows/${name}`)).split(/\r?\n/).map((line) => line.trim()).filter((line) => line.startsWith('ref:'));
  const base = 'ref: ${{ github.event.pull_request.base.sha || github.sha }}';
  assert.deepEqual(await refs('pr-metadata.yml'), [base, base]);
  assert.deepEqual([await refs('issue-format.yml'), await refs('plan-lint.yml')], [[], []]);
});
