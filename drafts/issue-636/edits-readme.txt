Exact edits for #636, the same as in the PR of #389 (../issue-426/389/edits-for-389.txt), word for word. 6 changed lines; each old text stands exactly once on main 9fde843e.
@@ README.md [line 3 of the base]
A template and rules kit for GitHub. AI agents plan, build, review and merge work. Deterministic gates (CI checks, rulesets, a merge queue) decide what lands. One human owner sets the goals and approves the risky steps. Status: `0.x`.
====
A template and rules kit for GitHub. AI agents plan, build, review and merge work. Deterministic gates (CI checks, rulesets) decide what lands. One human owner sets the goals and approves the risky steps. Status: `0.x`.
@@end
@@ README.md [line 9 of the base]
- You work in a free GitHub organization with public repositories. Rulesets, the merge queue and CodeQL are free only there.
====
- You work in a free GitHub organization with public repositories. Rulesets and CodeQL are free only there.
@@end
@@ README.md [line 17 of the base]
A new project starts with the CI workflows, rulesets, labels and agent scripts already in place. Agents work through a fixed loop (`next`, `claim`, build, `checkpoint`, ready, merge). Epic children merge into `epic/E` on green checks; PRs to `main` use its merge queue. You step in to accept epics, answer `needs-decision` questions, approve admin runs, protected-path PRs and production deploys, and merge releases.
====
A new project starts with the CI workflows, rulesets, labels and agent scripts already in place. Agents work through a fixed loop (`next`, `claim`, build, `checkpoint`, ready, merge). Epic children merge into `epic/E` on green checks; PRs to `main` merge on a green Gate, also without an open session where the sweep is on. You step in to approve Epic plans, answer `needs-decision` questions, approve admin runs, protected-path PRs and production deploys, and merge releases.
@@end
