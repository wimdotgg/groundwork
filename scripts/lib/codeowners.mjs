import { lstat, readFile } from 'node:fs/promises';
import path from 'node:path';

// GitHub uses the first of these that exists (GitHub Docs, About code owners).
const PLACES = ['.github/CODEOWNERS', 'CODEOWNERS', 'docs/CODEOWNERS'];

// lstat: a broken link is there as well, and must fail to be read instead of handing over to the next place.
async function isThere(file) {
  try {
    await lstat(file);
    return true;
  } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
}

/** The text of the CODEOWNERS file that GitHub uses for the checkout in `root`. Throws when there is none or it cannot be read. */
export async function readCodeowners(root) {
  for (const place of PLACES) {
    const file = path.join(root, place);
    if (await isThere(file)) return readFile(file, 'utf8');
  }
  throw new Error('no CODEOWNERS in .github/, the root or docs/; ask the owner to add .github/CODEOWNERS to the default branch');
}
