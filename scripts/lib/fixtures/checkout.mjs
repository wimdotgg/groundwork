import { existsSync, readFileSync } from 'node:fs';
import { cp, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { after } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

const REPO_ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const FIXTURE_ROOT = fileURLToPath(new URL('./config-root/', import.meta.url));
const [CONFIG, TEMPLATES] = ['.github/groundwork/config.json', '.github/groundwork/templates'];
const [KIT_VERSION, KEPT_FILES] = ['kit-version.txt', 'kept-files.json'].map((name) => path.join(REPO_ROOT, '.github/groundwork', name));
const CONTROL_ONLY = ['.github/workflows/admin-run.yml'];
// Gate's own settings of groundwork, which config-root leaves out like a config from before them.
const GATE_SETTINGS = { legacyEpics: [334], checks: { required: ['verify / verify', 'scripts', 'settings-plan', 'security / actionlint',
  'security / dependency-review', 'security / gitleaks', 'security / osv-scanner', 'security / zizmor'] } };

/** A checkout with the settings and code owners of config-root and the shipped templates: nothing in it comes from the project that runs the tests. */
export async function fixtureCheckout() {
  const root = await mkdtemp(path.join(os.tmpdir(), 'gw-checkout-'));
  after(() => rm(root, { recursive: true, force: true }));
  await cp(FIXTURE_ROOT, root, { recursive: true });
  await cp(path.join(REPO_ROOT, TEMPLATES), path.join(root, TEMPLATES), { recursive: true });
  const config = JSON.parse(await readFile(path.join(root, CONFIG), 'utf8'));
  await writeFile(path.join(root, CONFIG), JSON.stringify({ ...config, ...GATE_SETTINGS }));
  return root;
}

/** A module from a copy of scripts/ in `root`, for a command that finds its checkout by its own place. */
export async function importFrom(root, file) {
  await cp(path.join(REPO_ROOT, 'scripts'), path.join(root, 'scripts'), { recursive: true });
  return import(pathToFileURL(path.join(root, file)).href);
}

/** Whether the tests run in a project, where a check of groundwork's own files asserts nothing. Says so: a silent pass reads as a proof. */
export function isProject(t) {
  if (!existsSync(KIT_VERSION)) return false;
  t.diagnostic("not checked here: this test is about groundwork's own files");
  return true;
}

/** Whether a check of these files asserts nothing, because the project has one of its own there or none. Says so. */
export function isNotOurs(t, ...files) {
  const others = files.filter((file) => !isKitFile(file));
  if (others.length === 0) return false;
  t.diagnostic(`not checked here: not the kit's: ${others.join(', ')}`);
  return true;
}

/** Whether the file at this path is the one of the kit. A project can hold one of its own there; the install lists that in kept-files.json. */
export function isKitFile(file) {
  if (!existsSync(KIT_VERSION)) return true;
  if (CONTROL_ONLY.includes(file)) return false;
  // A project that was made from the kit has no such list, because it had no files of its own.
  return !existsSync(KEPT_FILES) || !JSON.parse(readFileSync(KEPT_FILES, 'utf8')).kept.includes(file);
}
