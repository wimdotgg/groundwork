# Stage 2 probe records

**Status:** Recorded are A4 organization half, A5, A14, and A16 desktop and headless. Pending after the owner's sitting are A1, A2 (hard), A3, A11, A16 cloud and A4 personal half.

## Proposed `epic/*` ruleset

```json
{
  "name": "epic-branches",
  "target": "branch",
  "enforcement": "active",
  "conditions": {
    "ref_name": { "include": ["refs/heads/epic/*"], "exclude": [] }
  },
  "bypass_actors": [],
  "rules": [
    { "type": "deletion" },
    { "type": "non_fast_forward" },
    {
      "type": "pull_request",
      "parameters": {
        "required_approving_review_count": 0,
        "require_code_owner_review": false,
        "dismiss_stale_reviews_on_push": true,
        "require_last_push_approval": false,
        "required_review_thread_resolution": true,
        "allowed_merge_methods": ["squash", "merge"]
      }
    },
    {
      "type": "required_status_checks",
      "parameters": {
        "strict_required_status_checks_policy": true,
        "do_not_enforce_on_create": true,
        "required_status_checks": [
          { "context": "Check", "integration_id": 15368 },
          { "context": "PR metadata", "integration_id": 15368 },
          { "context": "pr-size", "integration_id": 15368 }
        ]
      }
    }
  ]
}
```

This JSON matches the file the owner imported into groundwork on 2026-12-23. Live ruleset 30325801 additionally reads back `require_extra_approval_for_unattributed_changes: true`, `required_reviewers: []` and disabled `dismissal_restriction`; the file does not declare them.

## Evidence from earlier work

- **A2:** no evidence. `epic/334` was created at `2026-12-23T12:45:15Z`, before the ruleset at `2026-12-23T13:48:01Z`.
- **A4, organization:** drill issue #4 reads back parent #2, and #2 lists #4 as a sub-issue.
- **A5:** drill Epic #2 stayed open after its only child #4 was marked not planned.
- **A11:** the 14 squash merges from PR #441 and PRs #443 through #455 into `epic/334` carry the PR title and no PR text, but GitHub appends a `Co-authored-by` line. In the drill, whose squash default is commit messages, PR #9's merge `5dce2017` copied the commit messages.
- **A16:** a headless `claude -p` session created drill #8 and its PR #9, both authored by the agent App, as recorded in the stage 1b log entry.

## Approved departures from #360

Approved by the owner on 2026-12-24 with the answer “Yes to all six (Recommended)”.

1. The existing `groundwork-drill` with its real checks replaces a new organization repository with stand-in jobs, so Epic #2 and new issue numbers replace `epic/1` and `issue/1`.
2. No test Apps are created now: the second writer of A2 is GitHub Actions' own token, a different identity without bypass, and the Apps are created with A12 in #380.
3. A16 uses the real agent App, already the drill's identity.
4. Cloud sessions prove only the refusal without setup and are recorded as unable to write until the owner decides otherwise, because setup would put the App's private key in a cloud environment.
5. A11 uses complete PR bodies, one normal and one with **Release notes**, by default and with the text passed explicitly, because an empty body fails PR metadata and merging on a red check is a safety stop; blank means no PR text, since GitHub appends a co-author line.
6. The personal repository is created now, as #360 says, and private Free is not evaluated.

## Prepared fixture state

At 2026-12-24T12:43Z, fixture PRs #27 through #32 were open, ready, authored by the agent App, and green on `Check`, `PR metadata` and `pr-size`. Issues #20 and #22 through #26 remain open. Nothing was merged. The A2 preparation branch `probe/a2-prep` and dry-run branches `probe/a2-dry` and `probe/a2-dry-target` remain.

## A1: Epic freshness

| Field | Record |
|---|---|
| Probe ID | A1 |
| UTC time | pending |
| Actor and session kind | pending |
| Repository owner, visibility and plan | pending |
| Base and workflow SHAs | pending |
| Non-secret App IDs | pending |
| Exact action | pending |
| Expected result | Child 2 blocks until updated from `epic/*` and combined checks expose conflict. |
| Observed result | pending |
| Run and PR URLs | Prepared, not run: issue [#20](https://github.com/wimdotgg/groundwork-drill/issues/20), [PR #27](https://github.com/wimdotgg/groundwork-drill/pull/27), head `fbbae774d6a2498dd1c5327be3f1f4394d4cad2c`; issue [#22](https://github.com/wimdotgg/groundwork-drill/issues/22), [PR #28](https://github.com/wimdotgg/groundwork-drill/pull/28), head `c52f459e8cd5fc6aef10903776f503e1e7dbdbdf`. |
| Fallback | pending |
| Cleanup state | pending |

## A2: protected branch creation (hard)

| Field | Record |
|---|---|
| Probe ID | A2 |
| UTC time | pending |
| Actor and session kind | pending |
| Repository owner, visibility and plan | pending |
| Base and workflow SHAs | pending |
| Non-secret App IDs | pending |
| Exact action | pending |
| Expected result | Both agent pushes succeed at the unchanged `main` tree. If the second identity succeeds, record that Stage 2 does not restrict who creates Epic branches. |
| Observed result | pending |
| Run and PR URLs | Prepared, not run: fixture `probe/a2-prep` at `7161df84366e5065101c072455c1007d4ab7fa9c`; [dry-run 51586413527](https://github.com/wimdotgg/groundwork-drill/actions/runs/51586413527). The second writer was rehearsed on `probe/a2-dry-target` before any ruleset existed, which proves only that the identity can create branches. |
| Fallback | pending |
| Cleanup state | pending |

## A3: non-default auto-merge

| Field | Record |
|---|---|
| Probe ID | A3 |
| UTC time | pending |
| Actor and session kind | pending |
| Repository owner, visibility and plan | pending |
| Base and workflow SHAs | pending |
| Non-secret App IDs | pending |
| Exact action | pending |
| Expected result | Armed auto-merge merges `topic -> epic/1` once required check passes. |
| Observed result | pending |
| Run and PR URLs | Prepared, not run: issue [#23](https://github.com/wimdotgg/groundwork-drill/issues/23), [PR #29](https://github.com/wimdotgg/groundwork-drill/pull/29), head `623b094af8697462ffb738d22fe3c1d4940b3760`. |
| Fallback | pending |
| Cleanup state | pending |

## A4: native hierarchy on free accounts

| Field | Record |
|---|---|
| Probe ID | A4 |
| UTC time | 2026-12-24T09:18:35Z to 2026-12-24T09:19:00Z. |
| Actor and session kind | Agent App `wimdotgg-agent[bot]` in a Claude Code desktop agent session, through `token.mjs exec`. |
| Repository owner, visibility and plan | Organization `wimdotgg`; public; plan unreadable with the App token. |
| Base and workflow SHAs | Base `5dce2017c8661d917794d8eac467c0bbc8ca6f73` (`origin/main`); workflow SHAs not recorded. |
| Non-secret App IDs | Agent App `wimdotgg-agent`: `5853598` (public). |
| Exact action | With `node scripts/agent/token.mjs exec --`: `gh issue create --title parent --body test`; `gh issue create --title child --body test --parent 12`; `gh issue view 13 --json number,url,author,parent`; `gh issue view 12 --json number,url,author,subIssues`; read `repos/wimdotgg/groundwork-drill/issues/12/sub_issues`. |
| Expected result | Parent-child link reads back on public org and public personal Free repos. |
| Observed result | PASS for the organization half: #13 names parent #12; #12 lists #13 in `subIssues`, and the `sub_issues` endpoint agrees. The personal-repository half has no result; the owner creates that pair. |
| Run and PR URLs | Issues [#12](https://github.com/wimdotgg/groundwork-drill/issues/12) and [#13](https://github.com/wimdotgg/groundwork-drill/issues/13); no Actions run URL collected; no PR. |
| Fallback | If hierarchy fails, use validated `Parent: #E` in issue bodies; private Free stays unadopted. |
| Cleanup state | Issue states: #12 and #13 `CLOSED`/`NOT_PLANNED`; no branch or PR created. |

## A5: parent auto-close

| Field | Record |
|---|---|
| Probe ID | A5 |
| UTC time | 2026-12-24T09:19:07Z to 2026-12-24T09:23:05Z. |
| Actor and session kind | Agent App `wimdotgg-agent[bot]` in a Claude Code desktop agent session, through `token.mjs exec`. |
| Repository owner, visibility and plan | Organization `wimdotgg`; public; plan unreadable with the App token. |
| Base and workflow SHAs | Base `5dce2017c8661d917794d8eac467c0bbc8ca6f73` (`origin/main`); workflow SHAs not recorded. |
| Non-secret App IDs | Agent App `wimdotgg-agent`: `5853598` (public). |
| Exact action | With `node scripts/agent/token.mjs exec --`: created Epic #14 and child #15 using `gh issue create --type Epic --title 'A5 fixture epic' --body test` and `gh issue create --title 'A5 fixture child' --body test --type Chore --parent 14`; committed one fixture file on `epic/14`, pushed it, and opened draft PR #16; ran `gh issue close 15`, `gh issue close 14`, then `gh issue reopen 14`, reading issue and PR state after each step and again about two minutes after the child state change. |
| Expected result | Actual close/reopen behavior recorded; explicit close/reopen work. |
| Observed result | Child #15 reached `CLOSED`/`COMPLETED` at 09:20:10Z; Epic #14 remained `OPEN` at 09:20:20Z, 09:21:40Z and 09:22:07Z, 117 seconds after the child state change. Epic #14 reached `CLOSED`/`COMPLETED` at 09:22:17Z; draft PR #16 stayed `OPEN`. Epic #14 reached `OPEN`/`REOPENED` at 09:22:41Z; PR #16 stayed open and draft, and child #15 stayed `CLOSED`/`COMPLETED`. No parent auto-close was seen; explicit state changes work. No later task may rely on parent auto-close. The agent's explicit Epic state change was ordered by #360 inside the drill. |
| Run and PR URLs | Issues [#14](https://github.com/wimdotgg/groundwork-drill/issues/14) and [#15](https://github.com/wimdotgg/groundwork-drill/issues/15); draft [PR #16](https://github.com/wimdotgg/groundwork-drill/pull/16); no Actions run URL collected. |
| Fallback | Keep explicit close and reopen; never rely on parent progress. |
| Cleanup state | Issue states: #14 and #15 `CLOSED`/`NOT_PLANNED`; PR #16 `CLOSED`, unmerged; branch `epic/14` remains. The drill had no ruleset, so `epic/14` is not A2 evidence. |

## A11: squash message

| Field | Record |
|---|---|
| Probe ID | A11 |
| UTC time | pending |
| Actor and session kind | pending |
| Repository owner, visibility and plan | pending |
| Base and workflow SHAs | pending |
| Non-secret App IDs | pending |
| Exact action | pending |
| Expected result | Empty PR body produces title plus blank body; deliberate **Release notes** contain no copied evidence. |
| Observed result | pending |
| Run and PR URLs | Prepared, not run: issue [#24](https://github.com/wimdotgg/groundwork-drill/issues/24), [PR #30](https://github.com/wimdotgg/groundwork-drill/pull/30), head `71d50691b806bef35aefed9044b74d68fa4ccf6e`; issue [#25](https://github.com/wimdotgg/groundwork-drill/issues/25), [PR #31](https://github.com/wimdotgg/groundwork-drill/pull/31), head `985b4b03054cbb6d85cca7ee779e577fd5289b0e`; issue [#26](https://github.com/wimdotgg/groundwork-drill/issues/26), [PR #32](https://github.com/wimdotgg/groundwork-drill/pull/32), head `ad6e48de7bf045c6d23b547b22d6a4638e696691`. |
| Fallback | pending |
| Cleanup state | pending |

## A14: competing claims

| Field | Record |
|---|---|
| Probe ID | A14 |
| UTC time | 2026-12-24T09:20:46Z to 2026-12-24T09:22:03Z; race 2b ran 2026-12-24T09:25:21Z to 2026-12-24T09:25:46Z. |
| Actor and session kind | Agent App `wimdotgg-agent[bot]` in a Claude Code desktop agent session, through `token.mjs exec`; both clones used this identity. |
| Repository owner, visibility and plan | Organization `wimdotgg`; public; plan unreadable with the App token. |
| Base and workflow SHAs | Base `5dce2017c8661d917794d8eac467c0bbc8ca6f73` (`origin/main`); workflow SHAs not recorded. |
| Non-secret App IDs | Agent App `wimdotgg-agent`: `5853598` (public). |
| Exact action | With `node scripts/agent/token.mjs exec --`, two clones made distinct empty commits on the base and simultaneously pushed `COMMIT:refs/heads/issue/17` without force, raced later non-forced updates, then raced `gh pr create --head issue/17 --base main --title test --body test`. Race 2b repeated the update race with two commits descended from the same remote head. |
| Expected result | Exactly one wins; the loser gets a readable error and overwrites nothing. |
| Observed result | PASS. Branch creation had one winner, clone b at `57f07855`; loser: ` ! [remote rejected] bf0d521796cffbe0b181f54f4ede981e7e60a8f6 -> issue/17 (cannot lock ref 'refs/heads/issue/17': reference already exists)`. Race 2 had one winner, clone b at `9137abad`, but only clone b's commit descended from the remote head, so it proves only refusal of a non-fast-forward; loser: ` ! [rejected]        096966cd0ca328c6f7c85400087029f41e718646 -> issue/17 (non-fast-forward)`. Race 2b had two valid fast-forwards of `9137abadd9a52438bd0e5f856b1878af7587558f` and one winner, clone b at `3513324a`; loser: ` ! [remote rejected] 7717248e549cc91a5bba88536ab1f7a5dc80bb08 -> issue/17 (cannot lock ref 'refs/heads/issue/17': is at 3513324a9841f84df0749ad5b18edaff4e8c4a2d but expected 9137abadd9a52438bd0e5f856b1878af7587558f)`. PR creation had one winner, clone a with PR #18; loser: `pull request create failed: GraphQL: A pull request already exists for wimdotgg:issue/17. (createPullRequest)`. No loser overwrote anything. |
| Run and PR URLs | Issue [#17](https://github.com/wimdotgg/groundwork-drill/issues/17); [PR #18](https://github.com/wimdotgg/groundwork-drill/pull/18); no Actions run URL collected. |
| Fallback | First linked PR is the lock and the loser closes as duplicate. |
| Cleanup state | Issue #17 is `CLOSED`/`NOT_PLANNED`; PR #18 is `CLOSED`, unmerged; branch `issue/17` remains. |

## A16: identity in desktop, cloud, and headless sessions

| Field | Record |
|---|---|
| Probe ID | A16 |
| UTC time | Desktop and headless: 2026-12-24T12:33:11Z to 2026-12-24T12:34:02Z. Cloud is pending after the owner's sitting. |
| Actor and session kind | Agent App `wimdotgg-agent[bot]`; desktop direct and `npx -y node@24`; headless Claude Code 2.1.358 nested sessions, all through `token.mjs exec`. Cloud is pending. |
| Repository owner, visibility and plan | Organization `wimdotgg`; public; plan unreadable with the App token. |
| Base and workflow SHAs | Drill base `5dce2017c8661d917794d8eac467c0bbc8ca6f73`; desktop PR evidence #27 has head `fbbae774d6a2498dd1c5327be3f1f4394d4cad2c`; workflow SHAs not recorded. |
| Non-secret App IDs | Agent App `wimdotgg-agent`: `5853598` (public). |
| Exact action | With setup present and hidden, ran wrapped `gh issue create` in desktop and one-command headless sessions; desktop also ran the wrapper through `npx -y node@24`. On the same computer, setup was hidden from the child process environment by unsetting `APPDATA`, `GROUNDWORK_AGENT_CLIENT_ID` and `GROUNDWORK_AGENT_KEY_FILE` for desktop and `npx`; headless used an empty `APPDATA` and unset both variables for the whole nested session. Read issue and PR authors. |
| Expected result | Without setup: no write, exit `1`, and exactly `token: set GROUNDWORK_AGENT_CLIENT_ID to the App client ID`; with setup: issue and PR authors are the test agent App. |
| Observed result | Desktop without setup exited 1 with empty stdout and exact stderr `token: set GROUNDWORK_AGENT_CLIENT_ID to the App client ID`; `npx -y node@24` gave the same refusal. The all-states issue list was unchanged after both attempts. Headless without setup returned the same refusal and wrote nothing. Desktop with setup exited 0 and created issue #19; headless with setup exited 0 and created issue #21. Both issues name the agent App as author. Desktop PR evidence #27 and earlier headless PR evidence #9 also name the agent App. Cloud is pending after the owner's sitting and is recorded as unable to write until the owner decides otherwise. |
| Run and PR URLs | Issues [#19](https://github.com/wimdotgg/groundwork-drill/issues/19) and [#21](https://github.com/wimdotgg/groundwork-drill/issues/21); desktop [PR #27](https://github.com/wimdotgg/groundwork-drill/pull/27); earlier headless [PR #9](https://github.com/wimdotgg/groundwork-drill/pull/9). Cloud has no run URL yet. |
| Fallback | Require explicit App setup and stop on the identity refusal without it. Cloud remains unable to write unless the owner approves setup. |
| Cleanup state | Issues #19 and #21 remain open with workflow-applied `needs-format`. No write occurred without setup; no credential or fixture was deleted. |
