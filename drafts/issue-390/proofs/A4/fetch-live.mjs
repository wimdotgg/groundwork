import { mkdir, writeFile } from 'node:fs/promises';

const repository = 'wimdotgg/groundwork';
const token = process.env.GH_TOKEN;
if (!token) throw new Error('run through scripts/agent/token.mjs exec');
const numbers = [479, 426, 440];
const unique = [...new Set(numbers)];
const output = new URL('./live/', import.meta.url);
await mkdir(output, { recursive: true });
let calls = 0;
async function get(path) {
  calls += 1;
  const response = await fetch(`https://api.github.com/repos/${repository}/${path}`, {
    headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github+json', 'x-github-api-version': '2022-11-28' },
  });
  const text = await response.text();
  if (response.status === 404 && /^pulls\/\d+$/.test(path)) return null;
  if (!response.ok) throw new Error(`GET ${path}: ${response.status} ${text.slice(0, 200)}`);
  return JSON.parse(text);
}
async function one(number) {
  const pull = await get(`pulls/${number}`);
  if (pull === null) return console.log(`#${number}: not a PR`);
  const [reviews, commits, timeline] = await Promise.all([
    get(`pulls/${number}/reviews?per_page=100`), get(`pulls/${number}/commits?per_page=100`),
    get(`issues/${number}/timeline?per_page=100`),
  ]);
  await writeFile(new URL(`pr-${number}.json`, output), JSON.stringify({ pull, reviews, commits, timeline }, null, 2));
  console.log(`#${number}: ${reviews.length} reviews, ${commits.length} commits, head ${pull.head.sha.slice(0, 7)}`);
}
for (let index = 0; index < unique.length; index += 4) {
  await Promise.all(unique.slice(index, index + 4).map(one));
}
console.log(`GET calls: ${calls}`);
