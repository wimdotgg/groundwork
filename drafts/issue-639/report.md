> The report is about the patches in commit 01ba68d9 of this branch. The patches here are newer: built and reviewed on 2026-12-29 on `main` 9fde843e with #613, #650 and #599 (`claim-notes.md`, `../trees.md`). `checkout.mjs` and the two helpers came to #638.

> Report of the draft of #639, 2026-12-29. `logs/`, `work/` and `bug184/` exist only in the worktree of `p409-1`. "The first Bug" is #638; `#NNN` is #639.

# #639: a project's own files are taken for groundwork's

Base: e6ae535f with #613, #636 and the first Bug, tree 9cc2db875536. `tests.diff`, then `change.diff` and one docs patch, all with `git apply --index`: `docs.diff`, or `docs-after-427.diff` when #427 is in the tree. Sections 1 to 5 are by the writer, before the reviews; section 6 holds what changed after them, and `checks.md` the final trees and runs. Placeholder `#NNN` stands in test titles and one comment.

## 1. Faults and proofs

| Item | Fault? | Proof |
|---|---|---|
| 1 Gate reads only `.github/CODEOWNERS` | Yes, reachable | `installCollisions` offers `keep` and `add-beside` for `.github/CODEOWNERS` when the project has `CODEOWNERS` or `docs/CODEOWNERS`, and the decision file starts with `keep`. The guard installs exactly that. Look reports the collision, the install PR warns about foreign owners, `gw on` does not look. Gate then throws ENOENT on every PR (`logs/tests-only-unit.txt`). |
| 1b `inbox` and `gw status` | Yes, same cause | the same read in `inbox.mjs`; both commands stop on ENOENT |
| 1c `kit-update` names the wrong file | Yes, same cause | it tells such a project to add lines to `.github/CODEOWNERS`. GitHub would then read that file and ignore the project's own. |
| 2 Look takes a project's `release-sweep.yml` for ours | Yes | a scripts copy with its own lane that deploys: base says "does not look like a deploy", it must block |
| 3 text in `kit-update.mjs:452` | Yes, outdated | the guard of the first Bug runs all 2666 tests in a project whose `CODEOWNERS` is only `* @mona` (`bug184/out/checks.md`). `docs/setup.md` said the same. True effect (`requirements.mjs`, `protectedNeeds`): Gate asks for the owner only on its fixed paths, on `protected` and on paths a line covers. |
| 4 tests | Yes | the extended guard lists the failures on the base (`logs/tests-only-guard.txt`) |
| new: own questions in our PR template | Yes, one test | `docs/adopt.md` tells a project to edit `.github/groundwork/templates/pull-request.md` and list it as kept; one `templates.test.mjs` test then failed (`logs/project-own-pr-template.txt`) |

## 2. Design

- `readCodeowners(root)` takes the first place that exists and reads only that one. Only "does not exist" goes on to the next. A folder, a broken link or a refused read throws, so Gate refuses. Without any file it throws with the next step. The commit does not change: Gate reads its checkout of the default branch, as before.
- `kit-update.mjs` has its own copy of the three places, with the reason beside it: a project's first update can run the script without the new module. Without any file it names `.github/CODEOWNERS`, as today.
- Look: a `kept-files.json` that is broken or not a list means "not ours", so the file is judged like any other.
- `isProject(t)` and `isNotOurs(t, file)` print a diagnostic each time a test checks nothing (D-187). In `gate/workflows.test.mjs` a wrapper named `test` does it for all tests, because they check three files together.
- Guard: its project now keeps nine workflows, five forms and the reviewer skill of its own, edits our PR template, has `docs/CODEOWNERS` and no `.github/CODEOWNERS`, and has a folder `scripts/groundwork/`. A kept `.github/CODEOWNERS` is covered by the Gate test, which goes through all three places, and by the fixtures.

## 3. Files

| File | + | - | What |
|---|---|---|---|
| `docs/setup.md` | 1 | 1 | what a missing line really means |
| `docs/spec.md` | 2 | 2 | `inbox` and the place of the file (9.4, script table) |
| `scripts/agent/plan-lint.test.mjs` | 3 | 1 | same |
| `scripts/agent/review-queue.test.mjs` | 5 | 2 | own reviewer skill |
| `scripts/ci/deploy-record.test.mjs` | 21 | 11 | same |
| `scripts/gate/judge.mjs` | 2 | 1 | uses it |
| `scripts/gate/judge.test.mjs` | 21 | 1 | tests.diff |
| `scripts/gate/workflows.test.mjs` | 8 | 3 | own workflows |
| `scripts/groundwork/foreign-project.test.mjs` | 19 | 7 | tests.diff: guard extension |
| `scripts/human/inbox.mjs` | 2 | 3 | uses it, also for `gw status` |
| `scripts/human/inbox.test.mjs` | 17 | 0 | tests.diff |
| `scripts/kit-update.mjs` | 13 | 2 | names the file GitHub reads; true text |
| `scripts/kit-update.test.mjs` | 9 | 6 | tests.diff: the #399 test runs for all three places and checks the whole text |
| `scripts/lib/codeowners.mjs` | 25 | 0 | new reader |
| `scripts/lib/config.test.mjs` | 21 | 23 | `kit-version.txt` tells a project |
| `scripts/lib/fixtures/checkout.mjs` | 14 | 0 | `isProject`, `isNotOurs`: both say why nothing is checked |
| `scripts/lib/settings.test.mjs` | 3 | 5 | same |
| `scripts/lib/templates.test.mjs` | 19 | 14 | own forms and own PR template |
| `scripts/look-files.mjs` | 16 | 2 | a kept lane is not ours |
| `scripts/look-files.test.mjs` | 19 | 3 | tests.diff |

327 changed lines (240 added, 87 removed), 20 files. Trees: `checks.md`. `test-integrity` (`work/integrity.mjs`): pass.

## 4. Runs

| Run | Result | Log |
|---|---|---|
| `tests.diff` alone: the new and changed tests | exit 1, 5 of 5 fail | `logs/tests-only-unit.txt` |
| `tests.diff` alone: guard | exit 1 | `logs/tests-only-guard.txt` |
| both: guard, without `CI` | exit 0, 2582 tests in the project, 107 s beside another run | `logs/final-guard-plain.txt` |
| both: the 12 changed or affected test files and `own-files` | exit 0, 568 of 568 | `logs/final-files.txt` |

After these runs only one sentence in `docs/spec.md` changed. Not run here: the full suite, the guard with `CI=1`, Linux.

## 5. Left and risks

- A project with no `CODEOWNERS` in any place: `gate/main` 1, `gw` 1 and `human/status` tests fail there, because they use the project's checkout. Gate refuses every PR of such a project anyway. Two or three more files would break the limit of 20.
- A broken link at `.github/CODEOWNERS` is refused by design (`lstat`) and has no test: links need rights on Windows. A folder in its place is tested.
- The first Bug gets its own `t.diagnostic` lines at its claim (D-187), in `checkout.mjs` neighbours and in `look-files.test.mjs`. `isNotOurs` belongs there then, and this patch needs a small port.
- `gw on` does not check for a `CODEOWNERS`; not changed.

## 6. Changes after the first review

- R1 (Kimi, blocker): Look compared the paths in `kept-files.json` with their letter case, while `kit-update` ignores it. A list with `RELEASE-SWEEP.yml` hid a deploying workflow. Look ignores case now, with a test case that failed first (`logs/r1-red.tap`, `logs/r1-green.tap`).
- The test helper `isKitFile` of the first Bug still compares with letter case. The install writes our exact paths, so only a list edited by hand differs, and then a test fails rather than passes. Not changed.
- The docs left `change.diff`: #427 rewrites the same sentences in `docs/setup.md` and `docs/spec.md`.
