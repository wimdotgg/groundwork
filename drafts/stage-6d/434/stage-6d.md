# Stage 6D gate record

Written for [#434](https://github.com/wimdotgg/groundwork/issues/434) on [GAP 434-1: date and time in UTC], against `epic/334` [GAP 434-2: SHA]; `main` is [GAP 434-3: SHA]. It opens the removal of the admin runner and deletes nothing. Its criteria are AC13 to AC19 of #434. A row without evidence stops the task: `needs-decision`, and nothing of the runner is deleted.

## Evidence

| Criterion | Condition | Evidence |
|---|---|---|
| AC13 | [#345](https://github.com/wimdotgg/groundwork/issues/345) closed as completed after [#431](https://github.com/wimdotgg/groundwork/issues/431); suite on the merged base | [GAP 434-4: times, commit, test count] |
| AC14 | `plan-lint 334` passes; the landing of [#426](https://github.com/wimdotgg/groundwork/issues/426) is on `main`; last admin apply recorded by [#389](https://github.com/wimdotgg/groundwork/issues/389) | [GAP 434-5: result and time, landing SHA, run of the last apply]. No later apply: [GAP 434-6: newest run of `admin-run.yml` with its operation] |
| AC15 | No project needs the admin runner, "Gate in a project" included | Table below |
| AC16 | The fresh public repository of [#419](https://github.com/wimdotgg/groundwork/issues/419) passes Look, On and the drill without the admin App | [GAP 434-7: repository, head SHA, the three outputs, run links, list of installed Apps, date of the drill] |
| AC17 | One release, one Epic and one dependency update in `wianvdm/winzelle-projects`, without the runner | Table below |
| AC18 | Untouched issues unchanged, assets as the owner decided, no owner login in an agent session, no approval of environment `admin` | [GAP 434-8: export compared with that of #429, differences by number, workflow actors, environments] |

## Projects

| Project | How its settings arrive | Needs the runner | "Gate in a project" |
|---|---|---|---|
| `wimdotgg/groundwork` | [GAP 434-9: owner import, since when] | [GAP 434-9] | Not a project |
| `wianvdm/winzelle-projects` | Owner import (#431) | [GAP 434-10] | Never had the old checks of ours |
| The repository of #419 | Owner import | [GAP 434-7] | [GAP 434-7] |
| [GAP 434-11: every other repository that the agent App or the release App is installed in, or "none"] | | | |

## `winzelle-projects` without the runner

| Operation | Issue and pull requests | Result | Checks |
|---|---|---|---|
| Release | [GAP 434-12: release PR, approval] | [GAP 434-12: tag, release link] | [GAP 434-12] |
| Epic | [GAP 434-13: Epic, `plan/E`, children, landing] | [GAP 434-13: one squash on `main`, SHA] | [GAP 434-13] |
| Dependency update | [GAP 434-14: issue, PR, review] | [GAP 434-14: merge SHA] | [GAP 434-14] |

## Stage 6D tasks, read again

[#397](https://github.com/wimdotgg/groundwork/issues/397) ran before stage 6C and is closed: [GAP 434-15: PR, SHA].

| Task | Touches, estimate and criteria still right | Waits for | Owner, on the final head of its PR |
|---|---|---|---|
| #434 | [GAP 434-16: `434.mjs` ran, lines and files] | this record | approval of the protected paths, with the size line and integrity lines for 8 files |
| [#436](https://github.com/wimdotgg/groundwork/issues/436) | [GAP 434-16] | #434 | approval of the protected paths, with the size line and integrity lines for 10 files |
| [#438](https://github.com/wimdotgg/groundwork/issues/438) | [GAP 434-16] | #436 | size line in an approval; its `AGENTS.md` is read again at #440 |
| [#440](https://github.com/wimdotgg/groundwork/issues/440) | [GAP 434-16] | #438 | approval of the landing with all protected paths, size line and integrity lines; then closing the Epic |

From here on no task runs an admin apply (`B31`).
