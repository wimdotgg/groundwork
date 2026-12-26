# LIM Report — Known Limits of Gate Admitted in Stage 4A

Role: `RECON` (`LIM`). No scripts needed per `.artifacts/issue-390/briefs/LIM.md`.
Full 30-row table with every source, code line verification at `epic/334` (`a133103`), and task/decision tracking: `.artifacts/issue-390/LIM/limits.md`.

## Summary of Limits & Current Code State

1. **SHA-bound check runs (L1)** (`contract.md:72-73, 88`, PR #526): `Gate` vs `Gate (epic)` in `post.mjs:62-68` closes `main`/`epic/*` retargeting; two same-base PRs on one SHA still share a green check until Gate re-runs (`main.mjs:62-70`). Rulesets in `#395`/`#389`; same-base accepted (D-64).
2. **Force-cancelled judge / failed check write (L2)** (`contract.md:59, 74, 86`, PR #526): Still true (`post.mjs:141-148`). Closed by `#393` sweep.
3. **Epic child edits own workflows (L3)** (`contract.md:75`, PR #536): Still true (`read-pr.mjs:109-120`, `requirements.mjs:136`). Accepted; owner reviews `.github/` at landing (`#426`/`#440`).
4. **Missing `gate-signal` posts nothing (L4)** (`contract.md:76`, `388-now.md`): Still true (`07-issue-388.diff`). Closed by `#393` sweep.
5. **External fact changes fire no trigger (L5)** (`contract.md:78`): Still true (`07-issue-388.diff`, `guidance.mjs:10`). Mitigated by `#393` sweep + rerun guidance.
6. **Self-declared sessions under one agent App (L6)** (`contract.md:77`, PR #554): Still true (`review.mjs:89-105, 130-137`). Accepted (`contract.md:77`).
7. **Probe-dependent switches off (A7, A9, hidden-edit `commit_id`, carried exceptions)** (`contract.md:62-68, 85`, `390.md` AC7, PRs #512/#519/#523/#535/#554, `approvals.mjs:7-10`, `checks.mjs:5-6`, `review.mjs:9-10`): Still true (all `false`; `requirements.mjs:182` requires `commitId === headSha`). Closed/checked by `#380`, `#381`, `#390` AC7.
8. **[NO TASK / NO DECISION] Undeclared live `GATE_MODE` invisible to settings drift** (`contract.md:83`): Still true (`settings.mjs:406-417` checks declared keys only; `settings.json:69-72` omits `GATE_MODE`).
9. **Pre-cutover inertness & unexecuted live paths** (`contract.md:62-68, 107`, `388-now.md`, PRs #512–#560): `scripts/gate/` is already in `KIT_PATHS` (`kit-update.mjs:31`), but workflows (`#388`), shadow/live GitHub runs incl. NUL-byte diff & HTTPS clean-update fetch (`#392`), rulesets (`#395`), keeper `Checks` permission (`#401`), kit update test (`#399`), and cutover (`#389`) remain pending.
10. **Push-away and force-push-back race across reads** (PR #556, `judge.mjs:66`): Still true (`judge.mjs:62-73`). Accepted; push-back starts a new run.
11. **[NO TASK / NO DECISION] Module load failure in `main.mjs` emits no `::error` annotation** (PR #560): Still true (`main.mjs:160-166`); `post` still fails closed with `no-verdict` (`post.mjs:72-77`).
12. **[NO TASK / NO DECISION] Mid-fetch size kill & non-Windows helper tree kill untested** (PR #544): Still true (`clean-update.mjs:45-49, 70, 102`).
13. **[NO TASK / NO DECISION] Closed sibling PR on same branch voids older check runs** (PR #536): Still true (`read-pr.mjs:99-118`).
14. **Blob comparison capped at 100 patchless files** (PRs #536/#556, `read-pr.mjs:9, 141-155`, `judge.mjs:24-25`): Still true; >100 pure test renames fail `limits.mjs:60-64`. Accepted (`judge.mjs:24`).
15. **[NO TASK / NO DECISION] Unreadable patchless added guarded file (`integrity-unread`) cannot be lifted by owner exception** (PR #556): Still true (`judge.mjs:91-95, 107`).
16. **[NO TASK / NO DECISION] NUL byte in unguarded file hides added suppressions** (PR #528): Still true (`limits.mjs:60-64`, `test-integrity.mjs:266-270`).
17. **Lexical `test-integrity` limits** (`docs/spec.md` 8.2, `log.md` stage 3, PR #528): Still true (`limits.mjs:67` -> `test-integrity.mjs`). Accepted (`log.md` stage 3).
18. **[NO TASK / NO DECISION] Unrecordable `integrity-exception` paths (`` ` ``, `$`, `|`, `<`)** (PR #554): Still true (`limits.mjs:41-45`).
19. **[NO TASK / NO DECISION] Exception line inside multi-line code span or strikethrough counts** (PR #554): Still true (`requirements.mjs:161-169`, `visibility.mjs:121-139`).
20. **250+ commits on non-landing `main` PR refused** (`contract.md:27`, PR #554): Still true (`requirements.mjs:16, 128-140`). Accepted (`contract.md:27`).
21. **`visibility.mjs` / `landing.mjs` allow link URLs & pre-section attrs/folds, refuse odd visible Markdown** (PRs #520/#530, `visibility.mjs:4-5`, `landing.mjs:2`): Still true (`visibility.mjs:27, 80`, `landing.mjs:37, 103-113`). Accepted.
22. **`plan-text.mjs` pins items with unindented continuation lines; tabs skew `planSequence`** (PR #529): Still true (`plan-text.mjs:7, 11, 36`). Accepted (PR #529).
23. **Same-second `plan/E` merge tie picks approved PR with identical text** (PR #548): Still true (`epic-plan.mjs:41`). Accepted (D-80).
24. **Adoption baseline limits (baselined Epic children, title/commit closes, 1 MB API cap, broken base manifest, legacy `pr-metadata`)** (PR #557): Still true (`issue-model.mjs:620`, `adoption.mjs:84`, `metadata.mjs:328`). Addressed across `#414`, `#389`/`#397`, and owner base repair.
25. **Footer without `---` above it (#480 leftover 1)** (`390.md` AC6, PR #482): **Closed in Gate** (`FOOTER_LOOKALIKE` in `read-pr.mjs:59-65` -> `unreadable`), **still true in `issue-model.mjs:214-228` / `claim.mjs:106`**. Decision in `#390` AC6.
26. **Lone `\r` and quoted `<!--` in `checkpoint.mjs` State fields (#480 leftover 2)** (`390.md` AC6, PR #482): Still true (`checkpoint.mjs:30, 50`). `\r` decision in `#390` AC6; quoted `<!--` has **no task/decision**.
27. **Case-sensitive repo check in `resolve-thread.mjs` (#480 leftover 3)** (`390.md` AC6, `log.md` finding 20, PR #482): Still true (`resolve-thread.mjs:74`). Accepted in stage 3; re-recorded in `#390` AC6.
28. **`markdown.mjs` wrapped code-span break on `2.` / `|` and HTML/table edge limits** (`log.md` D-46, PR #482): Still true (`markdown.mjs:13, 135-141`). Wrapped span in `#390` (D-46); others have **no task/decision**.
29. **Bare `gh pr edit` in `pr-metadata.mjs` `WHAT` & `sync/E` `-s ours` history gap** (`spec.md` 7.1, `log.md` finding 10, PR #482): `NEXT` wrapped in `metadata.mjs:55`, `WHAT` retires in `#397`; `sync/E` `-s ours` (`pr-metadata.mjs:339-341`) has **no task** (documented gap).
30. **[NO TASK / NO DECISION for >=5] `pull-several` refusal after all PRs move** (PRs #526/#560): Closed for 2–4 PRs (`post.mjs:99-103`), still posts when `>= 5` PRs clipped at `MAX_COMMENTS`.

Outcome: done, time used: ~7m.
