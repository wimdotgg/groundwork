// node links.mjs CHECKOUT: relative links and anchors of the guides.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
const root = process.argv[2];
const slug = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/ /g, '-');
let bad = 0;
for (const file of ['AGENTS.md', 'README.md', 'docs/setup.md', 'docs/adopt.md', 'docs/spec.md', 'docs/workflow.md', 'docs/plans/README.md', 'docs/overhaul/README.md', 'docs/overhaul/cutover-gate.md']) {
  for (const [, url] of readFileSync(path.join(root, file), 'utf8').matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^https?:|^[^./#\w]/.test(url)) continue;
    const [target, anchor] = url.split('#');
    const full = path.join(root, target ? path.join(path.dirname(file), target) : file);
    const ok = existsSync(full) && (!anchor || !full.endsWith('.md') || readFileSync(full, 'utf8').split(/\r?\n/).filter((l) => /^#+ /.test(l)).some((l) => slug(l.replace(/^#+ /, '')) === anchor));
    if (!ok) { bad += 1; console.log(file, url); }
  }
}
console.log(bad, 'bad links');
