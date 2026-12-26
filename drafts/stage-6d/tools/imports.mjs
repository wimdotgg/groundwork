// imports.mjs TREE: static, dynamic and path-string references from any .mjs/.yml/.json/SKILL to the doomed files, and what each doomed file exports that others use
import fs from 'node:fs'; import path from 'node:path'; import {execFileSync} from 'node:child_process'; import {groups} from './doomed.mjs';
const root=path.resolve(process.argv[2]); const files=execFileSync('git',['-C',root,'ls-files'],{encoding:'utf8'}).split('\n').filter(Boolean);
const owner=new Map(); for (const [t,l] of Object.entries(groups)) for (const f of l) owner.set(f,t);
const all=[...owner.keys()];
for (const f of files.filter(f=>/\.(mjs|yml|json|cmd)$/.test(f)||f.endsWith('SKILL.md'))) {
  const t=fs.readFileSync(path.join(root,f),'utf8'); const hits=new Set();
  if (f.endsWith('.mjs')) for (const m of t.matchAll(/(?:from\s+|import\s*\(\s*|import\s+|new URL\(\s*)['"](\.{1,2}\/[^'"]+)['"]/g)) { const p=path.posix.normalize(path.posix.join(path.posix.dirname(f),m[1])); if (owner.has(p)) hits.add('IMPORT '+p); }
  for (const p of all) if (t.includes(p)) hits.add('NAMES '+p);
  for (const h of hits) { const p=h.split(' ')[1]; if (owner.get(f)===owner.get(p)) continue; console.log(`${owner.get(p)}\t${h}\t<- ${f}${owner.has(f)?' ['+owner.get(f)+']':''}`); }
}
