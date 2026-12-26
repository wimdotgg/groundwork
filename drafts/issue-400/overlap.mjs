import {readFileSync} from 'node:fs';
const r=f=>JSON.parse(readFileSync(`.artifacts/issue-400/live/${f}.json`));
const t=n=>[...r(n).body.match(/## Touches([\s\S]*?)\n## /)[1].matchAll(/`([^`]+)`/g)].map(m=>m[1]);
const nw={405:['scripts/gate/dependency-lane.mjs','scripts/gate/lanes.mjs','scripts/gate/lanes.test.mjs','scripts/gate/judge.mjs','scripts/gate/judge.test.mjs','scripts/ci/pr-metadata.mjs','scripts/agent/review-queue.mjs','scripts/agent/review-queue.test.mjs','scripts/human/inbox.mjs','scripts/human/inbox.test.mjs','scripts/groundwork/check.test.mjs','.github/workflows/gate-sweep.yml','docs/spec.md','AGENTS.md','.claude/skills/groundwork-worker/SKILL.md'],
406:['.github/workflows/release-sweep.yml','.github/workflows/reusable-security.yml','scripts/groundwork/bootstrap-tree.test.mjs','docs/spec.md','scripts/kit-update.mjs','scripts/kit-update.test.mjs'],
408:[...t(408),'.claude/skills/groundwork-reviewer/SKILL.md','scripts/human/inbox.mjs','scripts/human/inbox.test.mjs','docs/overhaul/cutover-gate.md'],400:[...t(400),'docs/overhaul/06-stages-and-changeover.md']};
const T=n=>nw[n]||t(n);const all=[396,399,400,401,404,405,406,408,409,416,419,425,426,427,594,598,590,601,604,605,609,389];
const blk={};for(const n of all)blk[n]=(r(n).blockedBy.nodes||[]).map(x=>x.number);
const reach=(a,b,s=new Set)=>{if(s.has(a))return false;s.add(a);return (blk[a]||[]).some(x=>x===b||reach(x,b,s))};
for(const a of all)for(const b of all)if(a<b&&!reach(a,b)&&!reach(b,a)){const o=T(a).filter(x=>T(b).includes(x));if(o.length)console.log(a,b,o.join(' '))}
