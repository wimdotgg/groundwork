import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { loadConfig } from '../../../scripts/lib/config.mjs';
import { evaluate } from '../../../scripts/ci/pr-metadata.mjs';
import { BASES, factsFor, merge } from '../../../scripts/ci/pr-metadata.test.mjs';
import { evaluateMetadata } from '../../../scripts/gate/metadata.mjs';
const config = await loadConfig({ root: fileURLToPath(new URL('../../../scripts/lib/fixtures/config-root/', import.meta.url)) });
const cases = JSON.parse(await readFile(new URL('../../../scripts/ci/fixtures/pr-metadata.json', import.meta.url), 'utf8')).filter((c) => !c.expected?.throws);
const n = { fixtures: 0, legacyErrors: 0, listedFailures: 0, unlistedFailures: 0, droppedListed: 0, softened: 0, generic: 0 };
for (const raw of [...cases, ...Object.entries(BASES).map(([k, v]) => ({ description: `BASES.${k}`, ...v }))]) {
  const facts = await factsFor(structuredClone(raw.base ? merge(structuredClone(BASES[raw.base]), { ...raw.overrides, description: raw.description }) : raw));
  const epic = facts.pair?.epic ?? facts.issue?.ancestors.find((a) => a.type === 'Epic')?.number ?? Number(/^epic\/(\d+)$/.exec(facts.pr?.baseRef ?? '')?.[1] ?? 0);
  if (facts.issue && facts.issue.subIssueCount == null) facts.issue.subIssueCount = 0;
  const gate = { prUrl: 'https://x/pull/7', issueUrl: 'https://x/issues/5', epicState: 'open', epicPlan: { epic, approved: true, openPlanPr: null }, openEpicPrs: [99], epicBranchExists: facts.expectedBase?.startsWith('epic/') ?? false, ownerExceptions: [] };
  const old = evaluate(facts, config);
  const [listed, unlisted] = [[epic], []].map((legacyEpics) => evaluateMetadata({ ...facts, gate }, { ...config, legacyEpics }));
  n.fixtures++; n.legacyErrors += old.errors.length; n.listedFailures += listed.failures.length; n.unlistedFailures += unlisted.failures.length;
  const whats = listed.failures.map((f) => f.what);
  n.droppedListed += old.errors.filter((e) => !whats.includes(e)).length;
  n.softened += [...listed.warnings, ...unlisted.warnings].filter((x) => old.errors.includes(x)).length;
  n.generic += [...listed.failures, ...unlisted.failures].filter((f) => f.kind === 'metadata-error').length;
  const lost = old.errors.filter((e) => !unlisted.failures.some((f) => f.what === e));
  if (lost.length) console.log(`UNLISTED drops (${unlisted.conclusion}) ${raw.description}: ${lost.join(' || ')}`);
}
console.log(JSON.stringify(n));
