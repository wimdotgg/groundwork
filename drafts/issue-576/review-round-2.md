# RW2 review: #576 (part 1) and #415 (part 2)

R1. **blocking — part 1, AC2 — `scripts/groundwork/install-write.mjs:83-95`.** Input: a registered `.git/groundwork-install` worktree is on `other`, not `issue/N`, and contains uncommitted `person-work`. `usedIn` checks only `issue/N`; membership in `known` then lets `drop()` recursively delete that worktree. Running `probe-worktree.mjs` confirmed `personFileSurvives:false`. Smallest fix: before `drop()`, refuse a registered worktree unless it is the interrupted install on the expected branch and clean; never recursively remove another branch's worktree.

R2. **blocking — part 2, AC3 and round-1 R3 — `scripts/groundwork/install-write.mjs:163-167,180-186`.** Input: after a stopped run, the owner edits the install PR body, or the held decision/plan differs from the App-authored head. Exact reading: acceptance checks only one parent, a generic title regex and identities; it never checks the pinned parent, exact tree, full commit title or PR text, then can add labels. Thus a changed PR is accepted instead of refused and its head need not pass R2. Smallest fix: reconstruct the expected commit from the recorded pin/plan without requiring the live default head, require full `isInstall`, and refuse changed PR title/body/base before labels.

R3. **blocking — part 2, AC3 — `scripts/groundwork/install-write.mjs:194-198`.** Input: the remote read returns no `issue/N`, then another actor creates it at the pinned head before the plain push. The install commit is a fast-forward, so the push changes that person's branch although a branch at the pinned head must refuse. A bare-repository probe confirmed `remote-after == install`. Smallest fix: use an atomic create-if-absent ref operation (or a lease expecting absence) and revalidate any creation conflict; do not use an unconditional force.

Part 1 AC1: **pass** — exact parent/tree/modes/title/author/committer are checked; hooks, filters, attributes, autocrlf, signing and templates were exercised by the tests.
Part 1 AC2: **fail (R1)** — the main checkout stays unchanged, but a person's registered linked worktree can be erased.
Part 1 AC3: **pass** — `commitPlan` receives the tool worktree as `root`; its rollback head is read there, and failed/mismatched commits restored it in tests.
Part 1 AC4: **pass** — exact local commits and pinned-head branches resume; foreign content and unregistered leftover folders refuse without deletion.
Part 1 AC5: **pass** — `requireDecided` rejects replacement of an existing path unless its table decision is `merge`; the targeted test passes.

Part 2 AC1: **pass** — `--write` alone reaches writes; a fresh preview and moved-head/missing-decision refusals precede the first write on a new install.
Part 2 AC2: **pass on the normal path** — direct github.com URL, rewrite refusal, App wrapper, exact commit, previewed PR text and labels were tested; `gw.mjs:268-276` also refuses non-`ghs_` direct tokens and retargets the wrapper.
Part 2 AC3: **fail (R2, R3)** — ordinary stop/resume, closed/foreign/imitated PRs and foreign remote branches are covered, but changed install PRs and the creation race are not safe.
Part 2 AC4: **pass apart from R3's race** — stops after branch, commit, push, PR and labels resumed to one commit and one PR in tests.
Part 2 AC5: **pass** — recordings contain only PR creation and its label call; default-branch refs stayed fixed and no merge/settings/ruleset/deploy write occurs.
Part 2 AC6: **pass** — the three legacy test files completed 133/133 unchanged.

Main-question inputs: the completed runs passed 20/20 install-write and 13/13 `gw` tests, including dirty/foreign branches, checked-out `issue/N`, hooks/filters/LFS-like attributes, CRLF, signing, templates, tags, interruptions, rewrites and moved heads. Additional local-only probes covered linked-worktree reuse, credential-helper precedence and the remote race; R2 is exact reading. No real token or GitHub write was attempted, and the checkout remains clean.
VERDICT part 1 fail
VERDICT part 2 fail
