# AC3 of #419: which repository proves the install

> History. The decision stands (D-142). Counts of visits and clicks here are of 2026-12-26; `README.md` has the ones of today.

Checked on 2026-12-26 on `epic/334` db512a5. Script: `scratch/proof.mjs`; it answers every GitHub request from local git trees and sends nothing. Outputs: `scratch/out-live` (epic as it is) and `scratch/out-later` (epic with the drafts of #409, #416, #604 and #605, the queue-free `main.json` of #598 and the `release-sweep.yml` of #406).

## What was proven

| Case | Look, twice | `gw install` | `gw on` (drafts) |
|---|---|---|---|
| Copy of `epic/334`, as AC3 says | equal bytes, only GET; `NOT PROVEN` with the drafts | refused: "`.github/groundwork/config.json`: groundwork is already installed here" | refused: "groundwork is not installed on the default branch", because a copy has no `adoption.json` |
| Small project without groundwork | equal bytes, only GET; `NOT PROVEN` with the drafts | decision file, then the preview: 205 files, one `merge` each for `.gitignore` and `AGENTS.md`, `add-beside` for `SECURITY.md`, `keep` for `LICENSE`, `README.md` and `docs/README.md` | refused until `checks.required` names a check, then all five ruleset files |

- **AC3 cannot be met as written.** The copy can neither be installed into nor switched On. No click of the owner changes that.
- On the epic as it is, both cases are `BLOCKED`: the merge queue in `main.json` (goes with #598), and `gate.yml` read as a deploy once it is there (goes with #409).
- **`admin-run.yml` is not a blocker by itself.** It appears only when a workflow of the repository starts others without naming them (`scratch/out-later/3-copy-with-unnamed-dispatch.txt`); neither the epic nor the drafts above have one. An installed project never gets the file (`CONTROL_PATHS`), so with option B the point is gone.
- **`GITHUB_REPOSITORY`:** with a local `origin` the wrapper stops: "origin is not a github.com repository URL". The preview does not set the variable itself, only `--write` does. Way without a variable: a scratch checkout of groundwork whose `origin` is the URL of the target. Then every wrapper call there takes the target's own installation. Shown against a repository without the App: the refusal names the target.
- A local tag is enough for the release-tag check. The installed `ci.yml` points at `reusable-*.yml@<commit of the tag>`, so that commit has to exist on GitHub: tag the recorded HEAD of `X` locally, normally the head of `epic/334`, in the fallback the pushed `issue/419` commit. Never push that tag.

Not shown by a fixture: the push and the pull request of `--write`, GitHub's answers on a personal account, the import, Gate live.

## Options

| | Repository | Proves | Does not prove | Owner clicks against B |
|---|---|---|---|---|
| A | Copy of `epic/334` (today's text) | Look twice | Install, On, drill, AC9: all refused | not usable |
| **B** | **One small public project without groundwork, made with the README tick; the agent adds a few files of its own first** | Look, install with all three decisions, baseline, On, drill, AC9, the old job `Check` present and not required (`pr-metadata.yml` with `pr-size` is retired and not installed) | Look on a repository that holds groundwork's own control files, such as `admin-run.yml` | 0; 91 in all |
| C | B and the copy side by side | B, and Look on the copy | nothing that a project needs | about 15 more: create, both Apps, dependency graph, merge settings |
| D | Nothing here, wait for #428 | nothing before the release | #428 rehearses after #427 has published the installer, so a fault there costs another release | 91 fewer now, the same work later |

## Decision: B, taken by the coordinating session on 2026-12-26

It meets AC3 with one repository and the fewest clicks; C would meet it too, with a second repository. It also takes the terminal step away from the owner: no clone, no push.

What B does not show, Look on a repository with groundwork's own control files, the agent shows with two runs on `wimdotgg/groundwork-drill` (`runbook.md` 0.4). The text for the issue is in `issue-text.md`.

## With the fallback of separate personal Apps

`gw on` compares `apps.agent`, `apps.release` and `accounts.owner` of the project with the groundwork checkout, and the rulesets hold the number of the keeper App. So "set the names only in the fresh repository's own `config.json`" (Owner step 2 of the issue) is not enough: the checkout needs them too, and its commit has to be on GitHub for the workflow references. `sitting.md` and `runbook.md` say how.
