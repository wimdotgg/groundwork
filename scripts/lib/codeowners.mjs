import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

// GitHub uses the first of these that holds the file (GitHub Docs, About code owners), and takes folder and file in any letter case.
const FOLDERS = ['.github', '', 'docs'];

// Listed, not probed: the system decides whether a probe minds the case, and it hides a broken link, which must fail to be read.
async function spellings(folder, name) {
  return (await readdir(folder, { withFileTypes: true })).filter((entry) => entry.name.toLowerCase() === name);
}

/** The places of the CODEOWNERS file in this folder of the checkout, relative to `root`. */
async function findIn(root, folder) {
  const folders = folder === '' ? [''] : (await spellings(root, folder)).filter((entry) => !entry.isFile()).map((entry) => entry.name);
  const found = await Promise.all(folders.map(async (name) => (await spellings(path.join(root, name), 'codeowners')).map((entry) => path.posix.join(name, entry.name))));
  return found.flat().sort();
}

/** The text of the CODEOWNERS file that GitHub uses for the checkout in `root`. Throws when there is none or it cannot be read. */
export async function readCodeowners(root) {
  for (const folder of FOLDERS) {
    const places = await findIn(root, folder);
    if (places.length > 1) throw new Error(`GitHub reads only one of ${places.join(' and ')}, and which one is not known; ask the owner to keep one`);
    if (places.length === 1) return readFile(path.join(root, places[0]), 'utf8');
  }
  throw new Error('no CODEOWNERS in .github/, the root or docs/; ask the owner to add .github/CODEOWNERS to the default branch');
}
