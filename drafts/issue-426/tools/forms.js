const { Glob } = Bun; let n = 0;
for (const dir of ['ISSUE_TEMPLATE', 'workflows']) for (const f of new Glob('*.yml').scanSync(process.argv[2] + '/.github/' + dir)) {
  const d = Bun.YAML.parse(await Bun.file(process.argv[2] + '/.github/' + dir + '/' + f).text());
  const ids = (d.body ?? []).map((b) => b.id).filter(Boolean);
  console.log('ok', dir + '/' + f, d.body ? `fields ${d.body.length}, ids unique ${new Set(ids).size === ids.length}, type ${d.type}` : `jobs ${Object.keys(d.jobs ?? {}).length}`); n++;
} console.log(n);
