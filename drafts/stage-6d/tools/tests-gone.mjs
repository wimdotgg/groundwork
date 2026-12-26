// tests-gone.mjs TREE: for every doomed test file: its count, survivors it imports and tests that read repository files that stay
import fs from 'node:fs'; import path from 'node:path'; import {groups} from './doomed.mjs';
const root=process.argv[2]; const doomed=new Set(Object.values(groups).flat());
for (const [t,l] of Object.entries(groups)) for (const f of l.filter(f=>f.endsWith('.test.mjs'))) {
  if (!fs.existsSync(path.join(root,f))) { console.log(`\n## ${t} ${f} ABSENT`); continue; }
  const src=fs.readFileSync(path.join(root,f),'utf8');
  const imps=[...src.matchAll(/import\s*\{([^}]*)\}\s*from\s*'(\.[^']+)'/g)].map(m=>[path.posix.normalize(path.posix.join(path.posix.dirname(f),m[2])),m[1].replace(/\s+/g,' ').trim()]);
  const names=[...src.matchAll(/^\s*(?:await )?test\(\s*(['"`])((?:\\.|(?!\1).)*)\1/gm)];
  console.log(`\n## ${t} ${f}: ${names.length} declarations`);
  for (const [p,n] of imps.filter(([p])=>!doomed.has(p))) console.log(`  uses survivor ${p}: ${n}`);
  const urls=[...src.matchAll(/new URL\('([^']+)'|REAL_ROOT[^;\n]*|repoRoot\([^)]*\)/g)].map(m=>m[0].slice(0,110)); if (urls.length) console.log('  reads: '+[...new Set(urls)].join(' | '));
  if (process.argv[3]) names.forEach((m,i)=>{const end=names[i+1]?.index??src.length; const body=src.slice(m.index,end); console.log(`  - L${src.slice(0,m.index).split('\n').length} ${m[2]}${/REAL_ROOT|new URL\('\.\.\/\.\.|realRoot/.test(body)?'   <<< reads the real repository':''}`)});
}
