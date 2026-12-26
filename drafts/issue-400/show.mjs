import {readFileSync} from 'node:fs';
for (const n of process.argv.slice(2)) {
  const r = JSON.parse(readFileSync(`.artifacts/issue-400/live/${n}.json`,'utf8'));
  console.log(`\n######## ${r.number} ${r.title} [${r.labels.map(l=>l.name)}] parent=${r.parent?.number} blockedBy=${JSON.stringify((r.blockedBy?.nodes??r.blockedBy??[]).map?.(b=>`${b.number}:${b.state}`))}`);
  console.log(r.body);
  for (const c of r.comments) if (!/groundwork:issue-format/.test(c.body)) console.log(`--- comment ${c.author.login} ${c.createdAt}\n${c.body.slice(0,2500)}`);
}
