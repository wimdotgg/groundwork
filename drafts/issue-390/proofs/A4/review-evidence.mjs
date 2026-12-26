import { readdir, readFile } from 'node:fs/promises';

const folder = new URL('./live/', import.meta.url);
const files = (await readdir(folder)).filter((name) => /^pr-\d+\.json$/.test(name));
const rows = [];
for (const name of files) {
  const { pull, reviews, commits } = JSON.parse(await readFile(new URL(name, folder), 'utf8'));
  if (reviews.length === 0) continue;
  for (const review of reviews) {
    const declared = /(?:^|\n)Head: ([0-9a-f]{40})(?:\n|$)/.exec(review.body ?? '')?.[1] ?? null;
    rows.push({ pr: pull.number, review: review.id, state: review.state, author: review.user?.login ?? null,
      commitId: review.commit_id, submittedAt: review.submitted_at, declaredHead: declared,
      agrees: declared === null ? null : declared === review.commit_id,
      inPrCommits: commits.some((commit) => commit.sha === review.commit_id),
      extraFields: Object.keys(review).filter((key) => ['original_commit_id', 'lastEditedAt', 'onBehalfOf'].includes(key)) });
  }
}
console.log(JSON.stringify(rows, null, 2));
console.log(`Reviewed PRs: ${[...new Set(rows.map((row) => row.pr))].join(', ')}`);
console.log(`COMMENTED reviews with a Head line: ${rows.filter((row) => row.state === 'COMMENTED' && row.declaredHead).length}; all agree: ${rows.filter((row) => row.state === 'COMMENTED' && row.declaredHead).every((row) => row.agrees)}`);
