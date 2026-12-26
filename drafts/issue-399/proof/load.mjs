import fs from 'node:fs'; import path from 'node:path'; import { spawnSync } from 'node:child_process';
const root = process.argv[2]; const out = [];
for (const n of fs.readdirSync(path.join(root,'scripts'),{recursive:true})) { const f=path.join(root,'scripts',n); if(!f.endsWith('.mjs')||f.endsWith('.test.mjs')||/fixtures|stubs/.test(f)) continue;
 const r=spawnSync(process.execPath,['--input-type=module','-e',`await import(${JSON.stringify('file:///'+f.replaceAll('\\','/'))})`,'x'],{cwd:root}); if(r.status) out.push(n+': '+r.stderr.toString().split('\n').filter(l=>/ERR_|is missing/.test(l))[0]); }
console.log(out.length?out.join('\n'):'all load');
