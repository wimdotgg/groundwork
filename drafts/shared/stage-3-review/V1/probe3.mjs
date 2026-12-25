import * as old from './old/markdown.mjs'; import * as now from '../../../scripts/lib/markdown.mjs';
const b='## Summary\nnames `<!--` here and closes #8\n\n## Evidence\nx\n\n<!-- c -->\n## State\ny\n';
for (const m of [old,now]) console.log(m.findClosingRefs(b).length, Object.keys(m.parseSections(b).byName));
