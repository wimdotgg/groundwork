# Owner steps for the one sitting in #389 (from #392)

In this order. No agent can do any of them: the agent App has no Administration, Secrets, Variables or Environments permission.

1. Keeper App, new permission
   - Page: https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release/permissions
   - Repository permissions -> Checks: `Read and write`. Leave Contents, Pull requests, Issues and Metadata as they are. Save changes.
   - Then https://github.com/organizations/wimdotgg/settings/installations -> `wimdotgg-release` -> Configure -> accept the new permission.
2. Environment, before step 4 (GitHub creates a missing environment without protection once a job names it)
   - Page: https://github.com/wimdotgg/groundwork/settings/environments/new
   - Name: `main`. No required reviewers. Deployment branches and tags: `Selected branches and tags`, one rule: branch `main`.
3. Keeper entries, on the page of environment `main`
   - Environment secret `KEEPER_APP_KEY`: the full `.pem` of `wimdotgg-release`, BEGIN and END lines included. Delete the file afterwards.
   - Environment variable `KEEPER_APP_CLIENT_ID`: the client ID of `wimdotgg-release`.
   - You see: one branch rule, one secret, one variable.
4. Only when #426 has landed and #389 asks for it: https://github.com/wimdotgg/groundwork/settings/variables/actions -> New repository variable `GATE_MODE`, value `shadow`. A repository variable, not one of the environment.

Way back: delete `GATE_MODE`, or Actions -> gate-sweep -> Disable workflow.
