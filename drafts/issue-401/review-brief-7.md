# Review R401: setup.diff and the changed places of the papers of #401

You are an independent reviewer from another vendor than the writer (Claude). Read only: change no file, write nothing to GitHub or to `groundwork-drill`, start no subagents, never call bare `gh` (reads, if needed: `node scripts/agent/token.mjs exec -- gh ...` in full). Work in this checkout; papers are under `.artifacts/out/`. Aim for 15 minutes, stop at 30.

Base of S: drill `main` FILL-MAIN. `BEFORE` (main before F4): FILL-BEFORE. Clone with S staged on branch `s401`: `.artifacts/scratch/FILL-CLONE`. Test logs: `.artifacts/scratch/FILL-LOGS`.

## Read
1. `drill/setup.diff`, every line, and `drill/rebuild.mjs` that makes it. S switches the practice repository from its stand-in (Gate posted by GitHub Actions, 15368) to the real keeper App (5796650) and adds three probe workflows. Compare with `git show origin/epic/334:PATH`. Intended differences to `epic/334`: `GATE_MODE: active` and the public client ID stand in the files.
2. `sitting.md` 3.1: what the owner does when `GROUNDWORK_READY` was typed in `groundwork`.
3. `sitting.md` "Taking everything back": all of it, with the warning about A, B and C after #426.
4. `stage-5.md` 10.8, the line "Skipped".
   Reason for 2 and 4: the owner must not delete `GROUNDWORK_READY` in `groundwork`. The release job of `release-please.yml` on its `main` runs only while that variable is `true`, and it ran on 2026-12-02 (run 46989718862). Deleting it stops the real releases.
5. New since 2026-12-27: `sitting.md` 2.1 and 2.3; `stage-5.md` preparation 2 and 6, "Owner, visit 2", 0.4, "Names", "0.4 fails"; `clicks.md`, the result table.
   Also the rule "Probe PRs start from fresh commits" in `stage-5.md`, and that S leaves the repair of #396 alone (`post.mjs`, `post.test.mjs`, `gate-result.mjs`, `observe.mjs`; in `sweep.test.mjs` only the stand-in edits go).
   Fact behind it, read in the drill that day: GitHub refuses the import of a ruleset whose name exists ("Name must be unique") and creates nothing. A renamed ruleset stays active. The import form shows the bypass list.

## Try to break
- S: can any job but `post` reach the key; can a PR branch reach it; does a job name an environment before the owner made it; does a probe write to anything but its target; does `bootstrap-sha` give a first release with F4 alone?
- Visit 2: stop after every single click, mix up the two old rulesets, delete the wrong pair, import before renaming. Is `main` or `epic/*` ever without a rule, and can anything merge that should not? Is the owner ever stuck without a line that helps?
- "back" at each moment: before visit 2, between 2.1 and 2.3, after 2.3, after 3.1, after #426.
- Sums: visits 66 or 69, 43, 6; together 115 or 118; taking back 46.
- Both records together under 400 lines. Contradictions between the files.
Run `node .artifacts/out/check.mjs`.

## Answer (at most 40 lines)
`Verdict: pass` or `Verdict: fail`. Numbered findings, each MUST or SHOULD, with file, line, reason and the exact wording of the smallest repair. Then what you did not check. A pass means no MUST is left. If input is missing answer BLOCKED with the question.
