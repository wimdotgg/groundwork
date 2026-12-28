> Since 2026-12-28 #437 is not planned: it moved into #436 with all its criteria (D-163). Where a file here says #437, read "the commits of #436 after the first".

# Sizes, exceptions and order

Counted with `git diff --numstat` in the scratch clone, on `epic/334` db512a5 with the drafts; in brackets on db512a5 alone. Limits: 400 lines, 20 files. "Exception" is what Gate's own rules refuse (`tools/exceptions.mjs`).

| Task, step | Lines | Files | Size exception | Integrity exception |
|---|---|---|---|---|
| #397 part A, jobs and files | 1,652 (1,578) | 17 | yes | 6 files |
| #397 part B, policy, command lines, `no-issue` | 563 (562) | 11 | yes | 3 files |
| #397 together | **2,215** | **28** | yes, both limits | 9 files |
| #434 commit 1 | 2,888 (2,888) | 7 | | |
| #434 commit 2 | 3,693 (3,693) | 12 | | |
| #434 together | **6,581** | 19 | yes, lines | 8 files |
| #436 | **6,183** (6,196) | **22** | yes, both limits | 8 files |
| #437 parts A and B | 388 | 15 | no | **2 files, new** |
| #440, its own part | **681** | **34** | yes, both limits | 8 files |

Not in these numbers: the texts, the gate record and `plan-lint --close` of #397 (D-59), which is a change and no deletion. Estimates from the counted lines: #397 about 200 more, #440 about 60, #438 about 900 in 6 files (setup 350, adopt 135, spec 400, the rest 30).

## Order

#397, #434, #436, #437, #438, #440, as the links stand. No link changes. Each script refuses, or its suite fails, when the one before is missing: #434 and #436 refuse before #397; #437 part B needs #436 and #416; #440 removes a function that #436 leaves without a caller.

## Could a cut avoid an exception?

#346 has 12 sub-issues, its limit, so a cut has no place there.

- **#397:** no. The fixture of `protected-labels` alone has 770 lines. A cut into part A and part B would need two exceptions instead of one.
- **#434, #436:** no. Whole files, and halves of a removed system help nobody.
- **#437:** the size stays under the limit. The integrity exception is only for part B. Without part B the task needs it still, for one test of `scripts/owner/` that goes.
- **#438:** only by three PRs: `setup.md` with README, the spec, the rest. Without a place for new tasks: one exception.
- **#440:** no. The landing needs both exceptions anyway.

So the owner gives an exception in five PRs into `epic/334` and the landing: #397, #434, #436, #437 (tests only), #438 (size only), #440.

## The full suite after each step

Node 24, every `scripts/**/*.test.mjs`, two halves side by side, no test skipped. Logs in the worktree of the thread: `logs/<tag>-{1,2}.log`.

| After | On db512a5 with the drafts: files, tests, red | On db512a5 alone |
|---|---|---|
| nothing | 93 files, 3,365 tests, 1 | |
| #397 part A | 92, 3,308, 1 | |
| #397 part B | 92, 3,233, 1 | |
| #434 commit 1 | 89, 3,139, 1 | |
| #434 commit 2 | 84, 2,987, 1 | |
| #436 | 76, 2,685, 1 | 70 files, 2,547 tests, **0** |
| #437 part A | 76, 2,684, 1 | 70, 2,546, **0** |
| #437 part B | 76, 2,674, 1 | needs #416 |
| #440 | 76, 2,644, 1 | needs #437 part B |

**The one red test is the same everywhere, also before the first step:** "#409: Gate's own jobs are no deploy". The older draft of #409 and that of #594 do not fit together (`map.md`, "Found in the drafts"); the rebuilt #409 does. Nothing here causes it, and it is gone on db512a5 alone.

Red in between, now repaired in the scripts: #434 without the word in `look-files.test.mjs` (1 test), #440 without `look-lists.test.mjs` and two lines in `lib/settings.test.mjs` (4 tests).
