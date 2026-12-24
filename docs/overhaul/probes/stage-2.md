# Stage 2 probe records

**Status:** A4 organization half, A5 and A14 recorded. A1, A2 (the hard probe), A3, A11 and A16 are pending; the A4 personal-repository half awaits owner creation.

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
| Run and PR URLs | pending |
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
| Run and PR URLs | pending |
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
| Run and PR URLs | pending |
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
| Non-secret App IDs | Not read; no numeric App ID was collected. |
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
| Non-secret App IDs | Not read; no numeric App ID was collected. |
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
| Run and PR URLs | pending |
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
| Non-secret App IDs | Not read; no numeric App ID was collected. |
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
| UTC time | pending |
| Actor and session kind | pending |
| Repository owner, visibility and plan | pending |
| Base and workflow SHAs | pending |
| Non-secret App IDs | pending |
| Exact action | pending |
| Expected result | Without setup: no write, exit `1`, and exactly `token: set GROUNDWORK_AGENT_CLIENT_ID to the App client ID`; with setup: issue and PR authors are the test agent App. |
| Observed result | pending |
| Run and PR URLs | pending |
| Fallback | pending |
| Cleanup state | pending |
