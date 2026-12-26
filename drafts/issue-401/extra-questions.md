# Open decision 4: the four extra questions for #401

**Decided 2026-12-26 by the coordinating session, as recommended:** 1 yes, 2 yes as a reading, 3 no, 4 yes inside A8. A grant of Workflows write is the owner's choice at #389.

Each question is written as a probe; the steps stand in `stage-5.md`. Checked against GitHub's documentation and this repository's history on 2026-12-26.

| # | Question | Settled by documentation? | Extra cost in the sitting | Recommendation |
|---|---|---|---|---|
| 1 | Workflows write for the keeper | **No** | 0 owner clicks (F5 is needed as the dependency-shaped PR anyway), about 10 minutes of agent time | **Yes** |
| 2 | Empty squash message through the API | **Half.** Our setting is Blank, so both readings of `""` give no PR text. What GitHub adds itself is not documented there | 0 clicks, one read | **Yes, as a reading; no probe of its own** |
| 3 | `require_extra_approval_for_unattributed_changes` and a keeper update | **Yes: no effect** | 0 | **No** |
| 4 | Approval after a keeper update | **Mostly**, by our own probe A7 | 0 clicks: A8 needs this step anyway | **Yes, inside A8** |

## 1. Workflows write

- Documentation: the list of [permissions for GitHub Apps](https://docs.github.com/en/rest/authentication/permissions-required-for-github-apps) names Workflows write for writing contents, for creating or moving a ref, and for creating or changing a release. It does not name it for `PUT /pulls/N/update-branch` or `PUT /pulls/N/merge`, which is silence, not a no: Git pushes by an App without it are refused when they change a workflow.
- Probe, three cases, because an update can bring a workflow change from either side:
  - 1a: update F5, whose own diff changes `issue-format.yml` (step 8.8).
  - 1b: merge F5 (8.9).
  - 1c: update F3, which changes no workflow while `main` brings one (8.10). This is the frequent case: after any merged workflow change, every open PR is in it.
- Commands: `probe-keeper.yml` with `action=update` or `merge`. Its token leaves out `permission-workflows`, and the App does not have the grant.
- Expected: open. Control after a refusal: the agent App, which has Workflows write, sends the same request once. So the need is proven without granting anything.
- Fallback: the sweep skips such PRs and says so (#404).
- **What a refusal means:** 1a or 1b refused: the dependency lane (#405) cannot finish any GitHub Actions update, and those are the only updates this repository gets. 1c refused: the update lane stops for every open PR after each merged workflow change. Then the grant is worth a decision. It would let an App that merges without a person also write workflow files, so it belongs to the owner's switch-on list (#389), not to this sitting.
- Release: `POST /releases` stands in the same list. The release App published v0.10.1 without the grant although two commits since v0.10.0 change workflows (#244, #248), so no problem is expected; step 10.4 repeats it.

## 2. Empty squash message

- Documentation: without a message GitHub builds one from the repository's setting ([changelog, 2022-08-23](https://github.blog/changelog/2022-08-23-new-options-for-controlling-the-default-commit-message-when-merging-a-pull-request/)). Whether `""` counts as given or as missing is not said. In the drill and in `groundwork` the setting is **Blank**, so either way no PR text comes in.
- History: squash commits on `main` of `groundwork` have an "empty" body and still carry `Co-authored-by: wimdotgg-agent[bot] ...` (b25f467, a27a593 and others). GitHub adds these lines itself. A keeper update adds a second commit author to the branch, so the line is likely there too.
- Reading: step 8.7 prints the whole message of a keeper merge with `commit_message=""`.
- Pass: the title, then nothing or only `Co-authored-by` lines. Fallback: send the title and one fixed line.
- **For #404 whatever comes out:** its read-back must not demand an empty body. It must allow trailing `Co-authored-by` lines, or every merge would stop the lane.

## 3. The extra approval

- Documentation: "When Copilot opens a pull request without a human collaborator, require one more approving review if a non-zero approval count is required" ([REST: rules](https://docs.github.com/en/rest/repos/rules)). The [rulesets page](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets) adds that it has no effect when zero approvals are required.
- Ours: `main` and `epic-branches` require 0 approvals, read live in both repositories today, and no Copilot opens PRs. Both conditions fail.
- Probe, if it were wanted: a ruleset with one required approval, a keeper update, then a merge. About 10 owner clicks and a rule we do not use. Not worth it.
- Free evidence: every A8 merge runs with the setting on. Look again only if a ruleset ever asks for one approval or more. GitHub calls the feature a preview.

## 4. The approval after a keeper update

- Known from A7 (`docs/overhaul/probes/stage-4-approvals.md`): with stale dismissal on, an approval survives a clean update that was pushed, one made with **Update branch**, and a merged sync PR. The keeper's `update-branch` makes the same kind of merge commit.
- Not known: the same with this App as the actor, and whether **Gate** accepts it. Those are two things. GitHub keeps the review; Gate recomputes the merge and checks what the owner had in view.
- Probe: steps 8.5 and 8.6 on F1. Pass: the review is still `APPROVED`, Gate passes on the new head, no second click. Fallback: the owner approves again after an update, and the sweep handles one PR at a time (#404 AC3).
- **Two limits found while preparing:**
  1. Gate treats every head of the 15 minutes before an approval as seen. If the head changed in that time by anything but a clean update, the approval does not count. Release PRs and synced landings are such cases, so the agent waits 15 minutes before visit 2 (landings) and visit 3 (second release).
  2. An approval given before `sync/E` did not count for Gate afterwards (open decision 2). Repaired by #588, merged on 2026-12-26. The owner approves the landings in visit 2; step 8.12 shows it live.

## Also found: a possible fifth grant

GitHub's rulesets page says an App can be picked as the source of a required check when it is installed with `statuses:write`. The keeper has no such grant, neither here nor in the list for #389. The sitting therefore imports the rules as files that name App 5796650, and records whether GitHub takes them. If it refuses, Commit statuses (read and write) is the next candidate, for #389 as well.
