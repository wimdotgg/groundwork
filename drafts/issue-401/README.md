# #401: the keeper probes in the practice repository, with those of the former #420

State 2026-12-26T22:23Z: papers rewritten for three visits of the owner. No probe has run and nothing was written to the practice repository. **Start with `handover.md`, at the claim with `claim-401.md`.** The claim comes after #396.

- Kimi read them four times. The fourth reading failed on two points; both are repaired and not read again. `claim-401.md` lists the places that are read at the claim, together with the rebuilt `setup.diff`. **Until that has passed, the owner gets no page of this sitting.**
- Visit 1 has four parts that can lie on different days, and also prepares the environment `main` of `groundwork` (D-146).
- Never tell the owner to delete `GROUNDWORK_READY` in `groundwork`: its release job uses it.
- `drill/setup.diff` is out of date on purpose. Rebuild it at the claim; do not apply it.

| File | For |
|---|---|
| `claim-401.md` | what to read again at the claim, and how to rebuild |
| `sitting.md`, `clicks.md` | the owner's page, 105 to 114 clicks, or 118 if GitHub refuses the ruleset names, and every click sorted |
| `stage-5.md`, `stage-6.md` | runbooks and records, become `docs/overhaul/probes/stage-5.md` and `stage-6.md`; 384 lines together |
| `issue-401-note.md` | the note, written into #401 on 2026-12-26 |
| `extra-questions.md` | the four extra questions and their answers (D-110) |
| `drill/.github/`, `drill/rulesets/`, `drill/texts.mjs` | the new files of the setup PR, the rule files to import, the issue and PR texts |
| `a15/` | two workflows for the probe A15 |
| `check.mjs` | offline checks of these files; put your own session id in |
