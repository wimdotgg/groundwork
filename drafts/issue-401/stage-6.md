# Stage 6 probes: A18 keeper reads, A15 pinned action

**Status:** runbook ready, nothing has run. Record of [#420](https://github.com/wimdotgg/groundwork/issues/420). Uses the owner sitting of [#401](stage-5.md) and has no owner step of its own. Times are UTC.

`W` stands for `node scripts/agent/token.mjs exec --`, `D` for `wimdotgg/groundwork-drill` (public, GitHub Free). Keeper: the release App `wimdotgg-release`, App ID 5796650. The stage 6A re-check is skipped: these probes run before that stage exists.

Stop at once when a secret value appears in a log, a request other than GET appears in A18, or a write lands outside the drill.

## Before the sitting: the PR of #420

After the claim, by its own session. The PR text links the merged #396 PR, says that this task has no owner step of its own and links the page of #401, shows the passing `W node scripts/agent/plan-lint.mjs 334 --json`, and holds a `Log entry` that #427 copies. Before ready: `git diff --check && node --test "scripts/**/*.test.mjs"`. #420 keeps `needs-decision` until both probes have a result or a fallback.

## A18: what the keeper can read

Starts after the setup change of #401 is on the drill's `main`. No approval: the environment `main` has no reviewer. If the owner added one, the run waits; they open it, choose **Review deployments**, check that the token step asks only for `read`, and approve.

```sh
W gh api apps/wimdotgg-release --jq '{id,slug,permissions}'
W gh api repos/$D/environments --jq '.environments[].name'
W gh workflow run probe-keeper-reads.yml --repo $D
W gh run list --repo $D --workflow probe-keeper-reads.yml --limit 1 --json databaseId,url,headSha
W gh run watch RUN --repo $D --interval 30 --exit-status
W gh run view RUN --repo $D --log
```

The token asks for every permission the App holds, each as `read`: actions, checks, contents, issues, pull requests, and metadata. The script `.github/probes/keeper-reads.mjs` takes its field list from the drill's `settings.json` and `rulesets/`, sends GET only, and prints one row per field: `readable` with the shape, or `unreadable` with the HTTP status. For secrets and variables it prints a count, no name and no value. The one environment in the drill is `main`. Every desired item has its rows, also when a list is denied. An item that the drill does not have (`issue-branches`, the environments other than `main`) reads `not present`; whether its fields are readable follows from an item of the same kind that exists. A field that GitHub leaves out or sends as `null` is `unreadable`.

**Expected.** A run of the same script with the agent App on 2026-12-26, 11:13Z, against `groundwork` (which has environments) and the drill gave this table. That App also has Actions read and no Administration, Environments or Variables grant, so the keeper should get the same.

| Field | Request | Expected | Observed |
|---|---|---|---|
| repository settings, 14 fields with `is_template` | `/repos/D` | readable | pending |
| `security_and_analysis`: secret scanning, push protection | `/repos/D` | unreadable: absent from a 200 response | pending |
| teamAccess | `/teams` | unreadable, 403 | pending |
| private vulnerability reporting | `/private-vulnerability-reporting` | readable | pending |
| vulnerability alerts | `/vulnerability-alerts` | unreadable, 403. A 404 means off or not allowed and counts as unreadable | pending |
| automated security fixes | `/automated-security-fixes` | unreadable, 403 | pending |
| code scanning default setup | `/code-scanning/default-setup` | unreadable, 403 | pending |
| Actions permissions, 3 fields | `/actions/permissions` | unreadable, 403 | pending |
| Actions workflow defaults, 2 fields | `/actions/permissions/workflow` | unreadable, 403 | pending |
| fork PR approval | `/actions/permissions/fork-pr-contributor-approval` | unreadable, 403 | pending |
| event policy `protected-labels-events`: name, enforcement, conditions, rules | `/actions/policies`, `/actions/policies/ID` | unreadable, 403 | pending |
| variables | `/actions/variables` | unreadable, 403 | pending |
| environments: names, protection rules, admin bypass, branches | `/environments`, `/deployment-branch-policies` | readable through Actions read | pending |
| environments: secret names, variable names | `/environments/main/secrets`, `/variables` | unreadable, 403 | pending |
| labels | `/labels` | readable | pending |
| rulesets: target, enforcement, conditions, rules | `/rulesets`, `/rulesets/ID` | readable | pending |
| rulesets: `bypass_actors` | `/rulesets/ID` | unreadable: absent from a 200 response | pending |

GitHub's permission list agrees: the 403 rows need Administration, Variables or Environments ([permissions for GitHub Apps](https://docs.github.com/en/rest/authentication/permissions-required-for-github-apps)). None of these grants is asked: an unreadable field is a valid result here, and Administration read on the App that merges and releases is a wider step for #416, #419 and #425 to decide.

**Pass:** one row per desired field, only GET in the first line of the output, the reader is `wimdotgg-release`.
**Fallback, per field:** the last line of the output, `owner verification required: FIELDNAMES`, goes on #420 as a comment and into this file. #425 reports each of those fields as `unreadable` with an owner step, never as `match`, `missing` or empty. #425 repeats the read if the App gets other grants later.
**If the run cannot start** (token refused): the grants differ from #401's step 0.1. Record the message, repair the owner's step, run again.

## A15: the pinned reusable workflow on three systems

No owner step, no merge and no keeper: it can run before or beside the sitting. The caller lives on a probe branch and starts on its push.

```sh
W gh cache list --repo $D --json id,key,ref,sizeInBytes          # save: on 2026-12-26 only 5 CodeQL caches, which CodeQL makes again
W gh cache delete --all --repo $D
W gh cache list --repo $D --json id                               # must print []
git -C "$DRILL" switch -c probe/420-pinned origin/main
# commit 1: .github/workflows/probe-pinned-os.yml            -> its SHA is CALLED_SHA
# commit 2: .github/workflows/probe-pinned-caller.yml with CALLED_SHA and KIT_SHA filled in
W git -C "$DRILL" push origin probe/420-pinned
W gh run list --repo $D --workflow probe-pinned-caller.yml --json databaseId,headSha,conclusion,workflowName,createdAt
W gh run view RUN --repo $D --json conclusion,jobs --jq '{conclusion,jobs:[.jobs[]|{name,conclusion,startedAt,completedAt}]}'
W gh api repos/$D/actions/runs/RUN --jq '.referenced_workflows[]|{path,sha}'
W gh run view RUN --repo $D --log > a15.log                       # then search it for "Download action repository"
W gh cache list --repo $D --json id,key                           # still no cache of this run
```

`KIT_SHA` is `ea4553817f56eee70614b9ffd25901169e0cba28`, `main` of `groundwork` on 2026-12-26; read it again before the run. The pins are those of `main`: actions/checkout `3d3c42e5` (v7.0.1), actions/setup-node `949feb24` (v7.1.0), both by full SHA.

<details><summary>probe-pinned-os.yml</summary>

```yaml
name: probe-pinned-os

# Probe A15 of wimdotgg/groundwork#420: the reusable workflow. The caller names it by commit SHA.
on:
  workflow_call:
    inputs:
      os: { type: string, required: true }

permissions:
  contents: read

jobs:
  resolve:
    runs-on: ${{ inputs.os }}
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      - uses: actions/setup-node@949feb2413d6458794dcd2491c4babbbce0c15c1 # v7.1.0
        with:
          node-version: 24
          package-manager-cache: false
      - shell: bash
        run: |
          node -p '[process.platform, process.version, new Date().toISOString()].join(" ")'
```
</details>
<details><summary>probe-pinned-caller.yml</summary>

```yaml
name: probe-pinned-caller

# Probe A15 of wimdotgg/groundwork#420. Lives on a probe branch only; a push to it starts the run.
on:
  push:
    branches: [probe/420-pinned]

permissions:
  contents: read

jobs:
  os:
    strategy:
      fail-fast: false
      matrix:
        os: [ubuntu-latest, windows-latest, macos-latest]
    uses: wimdotgg/groundwork-drill/.github/workflows/probe-pinned-os.yml@CALLED_SHA
    with:
      os: ${{ matrix.os }}

  # The real distribution path: the reusable workflow a project gets, from the control repository.
  kit:
    uses: wimdotgg/groundwork/.github/workflows/reusable-verify.yml@KIT_SHA
```
</details>

| Job | Expected | Observed: conclusion, action SHA, time |
|---|---|---|
| `os (ubuntu-latest)` | success; log downloads both actions by SHA | pending |
| `os (windows-latest)` | the same | pending |
| `os (macos-latest)` | the same | pending |
| `kit` | success: `reusable-verify.yml` of the control repository resolves by SHA from another repository. It runs on Linux only | pending |
| `referenced_workflows` | both paths with exactly `CALLED_SHA` and `KIT_SHA` | pending |

**Pass:** all four jobs succeed with an empty cache list before the run.
**Inconclusive:** the caches could not be cleared. A job that does not start is a failure.
**Fallback:** a protected copy under `.groundwork/**`, with its source SHA recorded; #430 uses it.
**Limit:** GitHub's runner images may bring copies of common actions, which no repository can clear. The log line shows the SHA, not where the bytes came from. The repository's Actions cache is what this probe clears.

**Cleanup:** `W git -C "$DRILL" push origin --delete probe/420-pinned`. Nothing else is left.

## Record fields

| Field | Record |
|---|---|
| Actors | Keeper reads (A18); agent App dispatches and pushes |
| Drill `main` and workflow SHAs | pending |
| Run URLs | pending |
| Unreadable fields | pending |
| Fallbacks taken | pending |
| Cleanup state | pending |
