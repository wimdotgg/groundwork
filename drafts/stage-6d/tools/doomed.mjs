const g='scripts/groundwork/';
// Files that a task deletes whole.
export const groups={
 '434a':['scripts/admin/request.mjs','scripts/admin/request.test.mjs','.claude/skills/groundwork-setup/SKILL.md','scripts/owner/setup.mjs','scripts/owner/setup.test.mjs','scripts/owner/steps.mjs','scripts/owner/steps.test.mjs'],
 '434b':['.github/workflows/admin-run.yml',...['admin-run','selftest','selftest-probes','script','create-issue-types'].flatMap(n=>[`${g}${n}.mjs`,`${g}${n}.test.mjs`]),'admin-ops/repo-info.mjs'],
 '436':[...['bootstrap','bootstrap-repo','bootstrap-pass2','setup-epic','app-token','apply-settings','check'].flatMap(n=>[`${g}${n}.mjs`,`${g}${n}.test.mjs`]),...['01-stack-and-verify','02-dependabot-ecosystems','03-hotspots-and-readme','04-deploy','05-code-scanning-rule','06-request-pass2','epic'].map(n=>`${g}stubs/setup/${n}.md`),`${g}stubs/setup.test.mjs`],
 '397':['.github/workflows/protected-labels.yml','.github/workflows/pr-metadata.yml','scripts/ci/protected-labels.mjs','scripts/ci/protected-labels.test.mjs','scripts/ci/fixtures/protected-labels.json'],
 '397?':['scripts/ci/check-results.mjs','scripts/ci/check-results.test.mjs','scripts/ci/fixtures/check-results.json'],
};
