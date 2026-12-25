# Look contract (issue #410), fixed by the orchestrator

Read first: `.artifacts/410.json` (.body: AC1 to AC7 are binding), `.artifacts/409.json` (AC3, AC4 only), `docs/overhaul/04-decision-trees-change.md` section T12.
Files: `scripts/look.mjs`, `scripts/look.test.mjs`. HARD LIMIT: 400 lines for the two together (aim: 215 + 180). Lines up to about 160 characters are normal here. No code golf, no cramming several statements on a line. If the criteria do not fit readably, finish the best readable version, say what the overrun is and propose a split; do not drop a criterion silently.
Import only from `./lib/*.mjs` and node: this file ships to projects, `scripts/groundwork/` does not. Node 24, no packages. Do not change any other file.

## Command
`node scripts/agent/token.mjs exec -- node scripts/look.mjs OWNER/REPO [--type-label LABEL=Type]...` (`--help` prints this; malformed target, unknown option, or a Type outside ISSUE_TYPES fails with exit 1 before any request).
Export `look({ client, target, config, desired, typeLabels = {} })` -> report text, and `run(argv, deps)` or similar so tests drive the CLI path without a subprocess. `config` = loadConfig, `desired` = loadDesiredState ({labels, rulesets}).
Exit 0 = the report is complete (blockers may be in it; the verdict line says so). Exit 1 = no report on stdout, one stderr block with WHAT (failed field), WHY, NEXT.

## Read-only transport
`readOnly(client)` returns only `{ get(path, options), list(path, options) }`, frozen, over `client.request('GET', ...)` and `client.paginate`. Nothing else in the file sees the full client. No GraphQL (it is a POST). A test drives `look` with a client whose request/graphql record every non-GET and asserts the log holds GETs only; a second test proves the object has no other method. Test that a whole run asks only for paths in an expected set of GETs.

## Three outcomes per field
- value read;
- `unreadable`: 403 or 404 on a field (404 on `/repos/O/R` itself, right at the start, is a failure instead). Never print it as none, empty, match or missing. It carries the reason (status and API message) and an owner step with the page to open;
- anything else (5xx, 401, network, 403/429 whose message mentions a rate limit, malformed page, list shorter than its `total_count`) fails the whole run. `paginate` hides `total_count`, so for lists that carry it (workflows, secrets) compare the count with a separate `per_page=1` read or an equally simple way.

## Report: plain text, deterministic
No timestamps. Everything sorted (code unit order, numbers numerically). Bounded concurrency (at most 6 requests at once: each spawns a `gh` process); results must not depend on completion order. Lists complete, never "and N more". Text from the target (label, workflow, ruleset, branch, path, author, secret name) goes through JSON.stringify, so it cannot forge a line. Never print issue or PR titles, bodies, or workflow text.
Sections: first line verdict `Look OWNER/REPO: BLOCKED (n blockers, m unreadable)` | `NOT PROVEN (m unreadable)` | `READY`; facts; findings (blocking first); unreadable; issues; pull requests; labels; rulesets; workflows; tags; secrets; collisions; decision rows.
Finding shape, all four always present: `[blocks: yes|no] WHAT ... WHY ... NEXT (owner|agent) ...`. NEXT names the exact page or command. A `[blocks: yes]` never appears under a READY verdict, and any unreadable prevents READY.

## Facts
visibility, account kind (User/Organization), default branch, latest release (from the `/releases` list: newest non-draft non-prerelease; empty list = none), open issue count and open PR count (count the rows; `open_issues_count` mixes both).

## Findings, with live API facts verified on 2026-12-25 through the agent token
1. Private or internal: blocks (enforced rules need a public repository on the free plan). Archived: blocks. Empty (409 on the tree): blocks.
2. Default branch not `main`: blocks; owner renames it.
3. Dependency graph: `GET /repos/O/R/dependency-graph/compare/B...B` with B = default branch. 200 `[]` = on. 403 with message exactly `Forbidden` = OFF: blocks, because `dependency-review` then fails and with it `Check` on every PR; owner enables it at `https://github.com/O/R/settings/security_analysis`. Other 403/404 (such as `Resource not accessible by integration`) = unreadable.
4. Agent App: `GET /installation/repositories` (list, itemsKey `repositories`; token.mjs installation token). Target absent = App not installed: blocks, owner installs `config.apps.agent` at `https://github.com/apps/<slug>/installations/new`. That page may refuse an App that is private to another account; say so. The second App (release/keeper, `config.apps.release`) can only be seen with its own key: always unreadable with an owner step.
5. Issue types: `GET /repos/O/R/issue-types` (200 on both accounts; the personal one has only Task, Bug, Feature; entries have `is_enabled`). Every type of ISSUE_TYPES that is missing or disabled and not covered by `--type-label`: blocks. Organization: owner adds it at `https://github.com/organizations/O/settings/issue-types`; User: personal accounts cannot add types, so the owner names a label per type (`--type-label`, later the config). Covered types: non-blocking line saying which label.
6. Merge queue: account kind User has none. Finding blocks when a kit ruleset in `desired.rulesets` contains a `merge_queue` rule (GitHub refuses that ruleset there; agent step: needs a kit whose main ruleset has no merge queue, #415/#416), otherwise blocks: no.
7. Workflows: list `/actions/workflows` (itemsKey `workflows`: name, path, state) united with `.github/workflows/*.yml|yaml` from the default branch tree. Read content from `/contents/<path>?ref=<branch>` (base64) for each path on the default branch. A small comment-aware reader of the `on:` block (forms `on: push`, `on: [push, x]`, `on: {push: ...}`, block map with `branches`, `branches-ignore`, `tags`) decides whether it runs on a push to the default branch; when it cannot tell, it assumes yes. `workflow_run` counts as reachable from a push. Blocks: reachable from a default-branch push AND looks like a deploy (an `environment:` key, or deploy/publish/release-to-host words in name, path, uses or run lines). Owner decides: gate it behind a release or an environment restricted to `main`; never recommend deleting it. A push-reachable workflow that does not look like a deploy still gets a non-blocking line naming it, so a miss is visible. Unreadable content = unreadable, never "no deploy".
8. Release path: tag-only (a workflow running on tag push that publishes) or direct-push tool (semantic-release, standard-version, `.releaserc*`, `release.config.*`, or a workflow whose run lines push commits, create tags or create a GitHub release on default-branch push) blocks: it must become a checked PR flow, then rerun Look. release-please = compatible, named as such. A release-please workflow must not trip rule 7 only because its name contains "release".
9. Test command: evidence is `scripts/verify` without the marker `GROUNDWORK_STUB`; or package.json `scripts.test` that is not npm's `no test specified` default; or a workflow run line that runs a test command. None = blocks (agent step: first issue adds one). Only the stub (marker present) = placeholder finding, blocks: no, replaced by the first issue.
10. Settings needed by the fixed rules: `allow_squash_merge` and `allow_auto_merge` of the repository object. false = blocks (owner, `https://github.com/O/R/settings`); undefined (hidden from this token) = unreadable.
11. Repository-level Actions secrets: `/actions/secrets` (itemsKey `secrets`, live answer today is 403 on every repository). Any name = blocks (branch workflows can read them): owner moves them to an environment restricted to `main`. Take only `.name` from each item. 403 = unreadable, owner opens `https://github.com/O/R/settings/secrets/actions` and compares names.
12. Rulesets: `/rulesets?includes_parents=true`. A name equal (case-insensitive) to a name in `desired.rulesets` = collision row and a finding. Same for labels against `desired.labels`. A ruleset name collision blocks until the owner decides; a label collision does not block. Groundwork's own identical ones still get a row.
13. `v*` tags: count, all names, highest semantic version (numeric compare; prerelease below release). Non-blocking: releases start after it.
14. Open Dependabot PRs named. Outsider PRs named.

## Rows
- Issue (`/issues?state=open`, leave out items with `pull_request`): number, native type or `none`, resolved type (native wins, then `typeLabels`), all raw labels, parent, author, trusted yes/no (isTrustedAuthor kind issue), baseline eligible yes/no (it exists and is open now: yes for every row).
  Parent: `parent_issue_url` when present gives the number (print `owner/repo#n` when it is in another repository). Absent or null: `GET /issues/N/parent`; 404 with message `No parent issue found` = none; any other 403/404 or a 200 without a number = unreadable. Never `none` for those.
- PR (`/pulls?state=open`): number, head branch, author, `outsider handling: yes|no` (yes when not trusted for kind pull-request, or the head repository is not the target; a null author or null head repository counts as outsider).
- Labels, rulesets (name, target, enforcement, source), workflows (name, path, state, triggers seen), tags: every one.

## Collisions
Kit paths come from the control repository: `GET /repos/{config.org}/{config.controlRepo}/git/trees/HEAD?recursive=1`, blobs only, minus the paths that never reach a project (`admin-ops/`, `scripts/groundwork/`, `scripts/owner/`, `.claude/skills/groundwork-setup/`, `.github/workflows/reusable-*.yml`, `.github/workflows/admin-run.yml`, `docs/` except `docs/README.md`). Target tree: `/git/trees/<default branch>?recursive=1`. `truncated: true` on either = collisions unreadable (and file-based findings that needed the tree say so), never "none".
Cover: exact path (same sha = `identical`, else `differs`), case-variant of the path or of one of its folders, directory where a file is needed or a file/symlink (mode 120000) where a folder or file is needed, plus existing assets the kit does not ship by the same path: root and docs/ CODEOWNERS, ISSUE_TEMPLATE and pull request templates in any location or case, release configuration. One decision row per path: `path | state | decision: open (keep, merge or add-beside)`. Look never picks one.
A target equal to the control repository itself is fine; no special case.

## Style (project rules)
Max 2 nesting levels, guard clauses, at most 3 parameters (group in an object), no boolean flag parameters, named constants, comments only for why, plain English, no dead code, no swallowed errors. Reuse `apiPath`, `GitHubError`, `isTrustedAuthor`, `normalizeLabel`, `ISSUE_TYPES`, `loadConfig`, `repoRoot`, `loadDesiredState`. Look at how `scripts/gw.mjs` ends its CLI.
Tests: `node:test` with `createFixtureClient`; one shared builder for the routes of a healthy repository plus overrides, tables for variants. Every AC's fixtures in the issue's Verification plan must exist. A line that quotes the suppression patterns listed under `testIntegrity` in `.github/groundwork/config.json` fails CI: avoid them in both files.
