# C1b: E1 refusal and one-voice audit

Scope: parts 1 and 3 only. `OK` means WHAT identifies the failure, WHY states the rule, and NEXT is a complete repository-valid repair. All NEXT `gh` commands use `node scripts/agent/token.mjs exec --`; none uses `gh api`. Referenced scripts, templates and directories exist. No refusal kind is untested.

## Test key

- **G** `guidance.test.mjs:35`, `evaluate.test.mjs:23-85`: every `failureFor` kind and result-shape variant. `node --test scripts/gate/guidance.test.mjs` exit 0; `node --test scripts/gate/evaluate.test.mjs` exit 0.
- **M** `main.test.mjs:42,86,97,159`: mode, subject and command failures. `node --test scripts/gate/main.test.mjs` exit 0.
- **J** `judge.test.mjs:127-199`: unread facts, thrown evaluators, changed PR/base and unread added content. `node --test scripts/gate/judge.test.mjs` exit 0.
- **B** `requirements.test.mjs:62-89`: base refusals. `node --test scripts/gate/requirements.test.mjs` exit 0.
- **C** `checks.test.mjs:17-73` plus `ci/fixtures/gate.json`: every check kind. `node --test scripts/gate/checks.test.mjs` exit 0.
- **A** `approvals.test.mjs:32-126` plus `gate-approvals.json`: every approval reason and needed-item kind. `node --test scripts/gate/approvals.test.mjs` exit 0.
- **R** `review.test.mjs:54-250`: every review problem, including kind overrides to `review-footer`, `review-malformed` and `review-stale`. `node --test scripts/gate/review.test.mjs` exit 0.
- **L** `limits.test.mjs:37-221` and the legacy `pr-size`/`test-integrity` fixtures: all size and integrity variants. `node --test scripts/gate/limits.test.mjs` exit 0.
- **D** `metadata.test.mjs:48-213`: every legacy fixture error has a row; `ERROR_CASES` exercises all 55 patterns and all kinds/NEXT variants. `node --test scripts/gate/metadata.test.mjs` exit 0 (345 tests).
- **E** `landing.test.mjs:39-249`: open/unsettled tasks, every unread subject and hidden-text form. `node --test scripts/gate/landing.test.mjs` exit 0.
- **P** `post.test.mjs:66-104`: missing verdict and second-look refusals. `node --test scripts/gate/post.test.mjs` exit 0.

## Every refusal

### Command, posting, result combination and fact collection

| Kind; WHAT identifies | Test | Assessment of WHAT / WHY / NEXT |
|---|---|---|
| `command-failed`; unknown `GATE_MODE` | M | Complete; voice S2. |
| `command-failed`; command stopped, naming the exception | M | OK: fix named fault, then rerun. |
| `merge-group-name`; queue branch names no PR | M | OK: rerun. |
| `pull-several`; several open PRs share the head | M | **R2:** close-all-but-one repair lacks rerun. |
| `pull-unread`; PR of the commit cannot be read | M, P | OK: rerun. |
| `no-verdict`; judge gave no usable verdict | P | OK: exact wrapped `gh run rerun N`. |
| `pull-changed`; PR changed during judging/posting | J, P | OK: rerun. |
| `merge-group-base`; queued base differs from PR base | J | OK: rerun. |
| `files-unread`, `reviews-unread`, `baseChangedAt-unread`, `runs-unread` | J | OK: names fact/error; rerun. |
| `commitAuthors-unread`, `clean-update-unread` | J | OK: names fact/error; rerun. |
| `epicState-unread`, `epicBody-unread`, `epicPlan-unread`, `openEpicPrs-unread` | J; `read-epic.test.mjs:46` | OK: names fact/error; rerun. `epicBody` has collection plus generic propagation coverage, not a named whole-judge case. |
| `base-unread`, `metadata-unread`, `approvals-unread`, `checks-unread`, `size-unread`, `integrity-unread`, `review-unread`, `landing-unread`; evaluator threw | J | OK: names evaluator/error; rerun. |
| `integrity-unread`; content of an added guarded file is unread | J | OK: split/patch repair comes from other integrity rows; this row says rerun. |
| `empty-required`; no required evaluators | G | OK: report fault in `main.mjs`. |
| `malformed-required`; blank/duplicate evaluator | G | OK: report fault in `main.mjs`. |
| `missing-result`; required evaluator absent | G | OK: rerun. |
| `duplicate-result`; evaluator repeated | G | OK: report fault in `main.mjs`. |
| `malformed-result`; malformed named/unnamed/result array | G | OK: report evaluator fault. |
| `skipped-required`; required evaluator returned skip | G | OK: report fault in `main.mjs`. |

### Base, project checks and approvals

| Kind; WHAT identifies | Test | Assessment of WHAT / WHY / NEXT |
|---|---|---|
| `base-kind`; unsupported PR base | B | Complete; voice S3. |
| `base-dependabot`; Dependabot targets non-main | B | Complete; voice S3. |
| `base-unread`; changed files unread | B | OK: rerun. |
| `base-plan`; non-plan/sync child edits `docs/plans/` | B | OK: restore or use `plan/E`. |
| `checks-unconfigured`; no project checks | C | Complete; voice S6. |
| `checks-unread`; configured evidence unread | C | OK: rerun. |
| `check-missing`; no current-head `pull_request` run | C | OK: enable event and push. |
| `check-unread`; completed run has no start time | C | OK: rerun. |
| `check-stale`; run predates base change | C | OK: close/reopen to start checks. |
| `check-pending`; newest run unfinished | C | OK: wait, with run link. |
| `check-failed`; newest run not success | C | OK: open run, fix, push; never executes PR-supplied step text. |
| `approval-unread`; needed items unknown | A | OK: rerun. |
| `approval-{protected,adoption,major-update}`; facts/review time unread | A | OK: rerun. |
| Same kinds; owner and agent are one login | A | Text names the config repair; repair-chain viability is part 2, not assessed here. Voice S4. |
| Same kinds; PR author is owner | A | OK: agent opens replacement PR. |
| Same kinds; no approval, non-approval newest, old head, clean update or base change | A | OK: exact current-head owner approval clicks. |
| `approval-{size,integrity}` | A | Defensive evaluator API only; `neededApprovals` never emits these in the whole judge. Synthetic coverage is complete. |

### Second-agent review

| Kind; WHAT identifies | Test | Assessment of WHAT / WHY / NEXT |
|---|---|---|
| `review-unread`; facts unread | R | OK: rerun. |
| `review-kind`; kind unknown | R | OK: names internal caller to repair. |
| `review-footer`; footer absent | R | OK: exact footer format. |
| `review-footer`; footer ambiguous/malformed | R | OK: choose claim/takeover session and exact wrapped body edit. |
| `review-missing`; no review | R | OK: independent wrapped comment-review command. |
| `review-wrong-author`; reviewer line on another account | R | OK: post through agent App. |
| `review-pending`; newest agent review pending | R | OK: leave draft and submit comment review. |
| `review-dismissed`; newest review dismissed | R | OK: replacement comment review. |
| `review-verdict`; newest is approval/request-changes | R | OK: comment review required. |
| `review-malformed`; missing/invalid reviewer line | R | OK: exact first/last-line format. |
| `review-malformed`; conflicting edge lines (`conflict` internally) | R | OK: one identity line in replacement review. |
| `review-wrong-session`; author session reviewed | R | OK: independent session required. |
| `review-stale`; old head or broken clean-update chain | R | OK: reason names stop commit; review current head. |
| `review-stale`; review predates base change (`base-changed` internally) | R | OK: fresh review after base change. |

### Size and integrity (including legacy text Gate passes through)

| Kind; WHAT identifies | Test | Assessment of WHAT / WHY / NEXT |
|---|---|---|
| `size`; ordinary PR over lines/files cap | L | OK: exact split targets and current-head `size-exception: LINES/FILES`. |
| `size`; sync non-main delta over cap | L | OK: no exception claimed; split/reduce. |
| `size-unread`; facts/list incomplete | L | OK: rerun. |
| `integrity`; deleted/dropped tests, threshold change, guarded rename/delete | L | OK: restore named guard and push; exact owner exception. |
| `integrity`; suppression or `skip:`/`todo:` added | L | OK: remove exact suppression/key and push; exact owner exception. |
| `integrity`; GitHub omitted a guarded patch | L | OK: split until patch is visible; exact owner exception. |
| `integrity`; no diff and no counted lines | L | OK: push as diffable text; exact owner exception. |
| `integrity`; exception item cannot be rendered | L | OK: explains why no line is printable; restore or rename first. |
| `integrity-unread`; facts/list incomplete | L | OK: rerun. |

### Landing evaluator

| Kind; WHAT identifies | Test | Assessment of WHAT / WHY / NEXT |
|---|---|---|
| `landing-unreadable`; Epic, descendants, counts, body, PR body or template unread | E | Complete; voice S1/S5. |
| `landing-open-task`; task open, closed-not-completed without visible reason | E | **R3:** issue-only repairs lack rerun; voice S1. |
| `landing-hidden-text`; hidden/misplaced Release notes line | E | Complete; voice S1. |

### Metadata adapter (all `ERROR_ROWS`, including `scripts/ci/*` text)

| Kind; WHAT identifies | Test | Assessment of WHAT / WHY / NEXT |
|---|---|---|
| `metadata-error`; unmatched legacy error | D | OK: repair quoted error on PR/issue and rerun. |
| `unreadable-fact`; any metadata fact ending `could not be read` | D | OK: rerun. |
| `missing-pr`; event has no PR | D | Complete; voice S5. |
| `no-issue`; foreign head, stale label or reopened head | D | OK: same-repo replacement or owner re-applies label. |
| `dependabot-exemption`; no/foreign commits, malformed/major update, renamed title | D | OK: add one open Chore `Closes #N`. |
| `closing-ref`; none/multiple/foreign/missing issue | D | OK: exactly one open same-repo issue. |
| `issue-baselined` / `epic-baselined`; adoption baseline entry | D | OK: pick up through baseline PR, wrap headings, rerun. |
| `issue-closed`; linked issue closed | D | OK: reopen/change issue and rerun. |
| `issue-type`; missing/unsupported type | D | OK: exact wrapped `gh issue edit --type`. |
| `issue-format`; `needs-format` | D | OK: repair required headings/criteria and rerun. |
| `issue-body`; body contract error | D | OK: repair exact quoted error and rerun. |
| `issue-author`; untrusted author | D | OK: trusted recreation and new closing reference. |
| `issue-acceptance`; no accepted ancestor | D | OK: Epic/child/parentless/Epic-as-closing-issue variants each have specific repair and rerun. |
| `issue-blocked`; open blockers | D | OK: finish/close named blockers and rerun. |
| `base-branch`; base disagrees with hierarchy | D | NEXT is correct and wrapped; **R5:** WHAT also issues a bare `gh` command. |
| `dependabot-issue`; non-exempt Dependabot closes non-Chore | D | OK: close an open Chore instead. |
| `branch-name`; head is not `issue/N` | D | OK: replacement from exact branch. |
| `fork-head`; foreign head repository | D | OK: same-repository replacement. |
| `pr-title`; malformed/closing keyword/Epic closing/type mismatch | D | OK: four exact title/body repairs. |
| `evidence`; missing section/column/criterion evidence | D | OK: three specific table repairs. |
| `state-section`; missing/placeholders/missing fields/unevidenced Proven | D | OK: template, input and wrapped checkpoint command exist; evidence alternative is correct. |
| `spike-files`; not exactly one decision record | D | OK: make named record sole change and push. |
| `sync-unread`; merge not measured | D | OK: rerun. |
| `sync-conflict`; non-conflicted edit or declaration error | D | OK: WHAT contains exact edit; push or edit PR accordingly. |
| `sync-limit`; conflict resolutions over cap | D | OK: reduce/split Epic and push. |
| `landing-unread`; merged children unread | D | OK: rerun. |
| `landing-plan`; plan file absent at head | D | **R4:** NEXT omits mandatory plan owner approval. |
| `landing-title`; title rank/breaking marker wrong | D | OK: WHAT supplies corrected title; edit it. |
| `child-title`; merged child title malformed | D | OK: fix child and landing title, rerun. |
| `landing-message`; notes/repetition/override/closing-keyword errors | D | OK: offending text is quoted; edit title/body. |
| `pair-base`; pair targets wrong base | D | NEXT correct; **R5:** legacy WHAT has bare `gh`. |
| `pair-closing`; pair body closes Epic | D | OK: remove keyword, retain `Epic: #E`. |
| `pair-body`; Epic line missing/ambiguous | D | OK: exactly one visible line. |
| `plan-files`; plan changes another path | D | OK: make exact plan path sole change and push. |
| `epic-missing`; branch names no Epic | D | OK: replacement naming existing Epic. |
| `epic-closed`; child or pair Epic closed | D | OK: owner reopens correct Epic and rerun. |
| `epic-type`; referenced issue not Epic | D | OK: exact wrapped type edit and rerun. |
| `epic-author`; untrusted Epic author | D | OK: trusted recreation and corrected pair head. |
| `epic-acceptance`; Epic lacks valid owner `accepted` | D | OK: owner applies label and rerun. |
| `epic-body`; Epic body invalid | D | OK: repair quoted error and rerun. |
| `epic-plan`; no approved merged plan or another plan open | D | OK: owner approval/merge or finish named plan, rerun. |
| `open-epic-prs`; no open landing/plan PR | D | OK: open required draft and rerun. |
| `owner-exceptions`; legacy issue/L landing lacks size/integrity records | D | **R1:** exact values may not occur anywhere else in the result. |
| `grouping-issue`; task issue has sub-issues | D | OK: close PR and claim leaf. |

## One voice

Majority form: refusal sentences start with a capital and WHY/NEXT end with a full stop; WHAT normally omits its final full stop. Use `PR`, lower-case `head`/`current head`, `Re-run` at the start of a repair, backticks for literal commands/configuration, and `Ask the owner to ...` for owner actions. `RERUN_STEP` itself is consistent; its lowercase `re-run` begins a second clause, not a new sentence.

Deviations and replacement text:

1. **S1 — `scripts/gate/landing.mjs:29`:** replace WHY with `A landing rule cannot pass on a fact that was not read.`
2. **S1 — `landing.mjs:65`:** replace WHY with `The main branch must never hold half of Epic #${epic}.`
3. **S1 — `landing.mjs:71`:** replace WHY with `A reader does not see the reason ${quote(hidden)} in ## Decisions of #${epic}.`
4. **S1 — `landing.mjs:68-73,125`:** end every NEXT with a full stop; R3 also appends `RERUN_STEP` to the three issue-only task repairs.
5. **S2 — `scripts/gate/main.mjs:25-26` and drafted `gate.yml` mode step:** replace WHAT/NEXT with `` `GATE_MODE` holds the unknown value ... `` and `Ask the owner to set the repository variable \`GATE_MODE\` to \`shadow\` or \`active\`, or delete it to turn Gate off.`
6. **S3 — `scripts/gate/requirements.mjs:53,80`:** replace each bare command with `Run \`node scripts/agent/token.mjs exec -- gh pr edit ${prUrl} --base main\`.`
7. **S4 — `scripts/gate/approvals.mjs:31`:** replace `Owner: open` with `Ask the owner to open`; at `:54`, replace `Owner: set` with `Ask the owner to set`; at `scripts/gate/limits.mjs:43`, replace `Or owner: approve` with `Or ask the owner to approve`.
8. **S5 — `scripts/gate/limits.mjs:14`:** replace `The pull request event` with `The PR event`; `scripts/gate/landing.mjs:136`: use `the PR template`; `scripts/ci/pr-metadata.mjs:898`: use `The event carries no PR`; `scripts/gate/metadata.mjs:70-71`: use `PR facts` and backtick `pull_request`.
9. **S6 — `scripts/gate/checks.mjs:74`:** replace NEXT with `Name the project checks in \`checks.required\` of \`.github/groundwork/config.json\` through a PR.`; `approvals.mjs:54`: backtick both account keys and the config path.
10. **S7 — bare repair inside WHAT:** `scripts/ci/pr-metadata.mjs:587,618,620,842` and `scripts/gate/metadata.mjs:279` say `retarget with gh pr edit ...`. Remove that sentence from WHAT; the adapter's NEXT already gives the correct wrapped command.

No deviations found in `head` terminology or the shared `Re-run` repair.
