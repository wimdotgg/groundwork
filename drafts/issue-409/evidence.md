# Evidence table for #409, drafted on e933c4f, checked against 623aad4

Code at `epic/334` 623aad4, which holds #415 (PR #589); its install code is byte-identical to the head 0a6001e that was read. "Read" = checked in the code, no test names it. Numbers behind `:` are lines at e933c4f, for `install-write.test` at 623aad4.

## Look (spec 14.5, adopt.md "Look")

| Statement | Code | Test or status |
|---|---|---|
| Only GET, one frozen reader | `scripts/look-read.mjs` readOnly | look-read.test:12 |
| Two runs, same bytes | `scripts/look.mjs` look | look.test:83; two live runs, `target/look.txt` = `target/look2.txt` |
| All pages, printed whole | look-read `list`, look-lists `section` | look-lists.test:54; look-read.test:105 |
| Exit 0 complete, exit 1 without a report | look.mjs run | look.test:83, 172, 190 |
| Facts, merge settings, dependency graph, App, types | look.mjs factRows; look-rules | look.test:90, 140; look-rules.test:102 to 157 |
| Rulesets: name, target, enforcement, source only | look-lists `section('rulesets')` | look-lists.test:54 |
| Not read: ruleset rules and bypass, classic protection, environments | no such request in `scripts/look*.mjs` | Read (searched for `branches/`, `protection`, `bypass`, `environments`) |
| 403, 404, truncated, unknown: `unreadable`, never `none` | look-read, look-report assertGapsListed | look-read.test:83; look-rules.test:128; look-tree.test:176; look-report.test:44 |
| Secret names only; each blocks | look.mjs inspectCore | Read; look.test:83 (expected GETs) |
| Verdicts | look-report verdict | look-report.test:9, 37 |
| `NOT PROVEN` is the best today | look-rules releaseAppRule always adds one | look-rules.test:102 |
| Blocker list | look-rules, look-lists collisionRows, look-files, look-tree | look-rules.test:102 to 157; look-lists.test:139; look-files.test:38, 95; look-tree.test:103, 124 |
| `--type-label` must exist on the target | look.mjs requireLabels | look.test:206 |

## Install (spec 14.5, adopt.md "Install", setup.md 1 and 2)

| Statement | Code | Test or status |
|---|---|---|
| Checkout clean and at one release tag; clean clone of the target | install-preview readKit, openClone | install-preview.test:106, 126 |
| First run writes the decision file once, all `keep`; moved head or tag refuses | newDecisions, writeDecisions, requireSamePin | install-preview.test:134 |
| `files`, `leaveOut`, `typeLabels`; one label per type | install-tree labelProblems, leaveOutProblem | install-tree.test:59, 237 |
| Preview writes nothing | previewInstall | install-preview.test:175 |
| `--write`: one commit, one PR, no other write, never forces or merges | install-write writeInstall | install-write.test:290 (one commit, one PR, no other write), 317, 344, 354, 384 |
| `keep` + kept-files.json, obeyed by updates | install-tree planInstall; kit-update | install-tree.test:75, 247; kit-update.test:947 |
| No word possible for `config.json`, `kit-version.txt` | install-tree allowedDecisions, REQUIRED_PATHS | install-tree.test:86 |
| `merge` only for four files, both ways | install-merge MERGERS | install-merge.test:12, 23, 38; install-tree.test:102, 122 |
| `add-beside` in `.groundwork/groundwork/`, refuses a taken place | install-tree placeBeside | install-tree.test:92 |
| Never added: LICENSE, .gitattributes, second readme, retired, release files | leftOutReasons | install-tree.test:150, 162, 184, 192 |
| Labels and rulesets listed as untouched, no decision row | prBody "Labels and rulesets"; DECISION_KEYS | install-preview.test:243 |
| CODEOWNERS: `merge` stops, `keep` warns | foreignLines | install-preview.test:266 |
| Setup issue and label rules; the PR closes it | requireSetupIssue, requireLabels, prBody | install-preview.test:243, 278 |
| Refuses unread collisions, issues, labels, workflow files; the rest is in the PR | NEEDED_BY_PLAN; prBody "Look: unreadable" | install-preview.test:106, 243 |
| Blockers stop On, not the install | prBody text; no check of the verdict | Read |

## Baseline and pick-up

| Statement | Code | Test or status |
|---|---|---|
| File format, all issues, no PRs, no setup issue | newDecisions, baselineText | install-preview.test:154, 168; adoption.test:32 |
| Created no later than `adoptedAt` | adoption.mjs adoptionStateOf | adoption.test:32; next.test:774 |
| `next`, `claim`, `issue-format`, Gate | next.mjs, claim.mjs:373, issue-format.mjs:64, gate/metadata.mjs:307 | next.test:722, 754; claim.test:860; issue-format.test:162; gate/metadata.test:371 |
| Default branch, or trusted base in CI | loadAdoption, readAdoption | adoption.test:64, 76 |
| Marker, headings above, original unchanged and last | issue-model wrapOriginalBody; pick-up wrap | pick-up.test:74; adoption.test:84; example made with the real function (`ex.mjs`) |
| Parent unchanged, standalone without an Epic, baselined Epic approves nothing | pick-up findEpic; issue-model loadIssueFacts | issue-model.test:1055, 1081; pick-up writes only body, type, labels: pick-up.test:74 |
| Native type wins; one exact label | issue-model resolveIssueType | look-lists.test:86, 95, 104 |

## On: contract, nothing here is built

| Statement | Status |
|---|---|
| Rules, import, drill, link of open PRs | not built yet: #416 |
| Gate workflows in projects, environment `main` for every repository | not built yet: #399 |
| Gate before rules | not built yet: #564, #578; decided in D-90, D-92 |
| Gate judges every open PR once `GATE_MODE` is set | built: `gate/sweep.mjs` plan, sweep.test:64 |
| Gate refuses a branch other than `issue/N` | built: `ci/pr-metadata.mjs` branchErrors, `gate/metadata.mjs:110` |
| Two `v*` rulesets need a bypass in both | GitHub behaviour, from the report of #411; not tested |

## setup.md

The Apps of Part 1 are "Only on this account": `docs/setup.md`, `app-agent` and `app-release`; spec 2.1.

| Statement | Status |
|---|---|
| `apply-settings` deletes undeclared labels and rulesets | `scripts/groundwork/apply-settings.mjs:300`; spec 14.4 |
| A private App installs only on its own account | GitHub documentation only (#334, open question 3; `docs/overhaul/probes/stage-4-apps.md:181`); #419 is to show it live |
| Environment before key, `GATE_MODE` last | same order as "Gate sweep: owner only"; projects need #399 |
