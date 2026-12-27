# #401: the keeper probes in the practice repository, with those of the former #420

State 2026-12-27T15:01Z: papers for three visits of the owner. No probe has run and nothing was written to the practice repository. **Start with `handover.md`, at the claim with `claim-401.md`.** The claim comes after #396.

- **One way for the rulesets (D-153):** GitHub refuses to import a name that exists. So in visit 2 the owner renames the two old rulesets, imports the four files, and deletes the old two after the agent has read the new ones back. 115 clicks, 118 if repositories have to be picked.
- Kimi read the papers four times. The fourth reading failed on two points; both are repaired and not read again, and neither is what changed on 2026-12-27. `claim-401.md` lists the places that are read at the claim, together with the rebuilt `setup.diff`; `review-brief-7.md` is the brief. **Until that has passed, the owner gets no page of this sitting.**
- Visit 1 has four parts that can lie on different days, and also prepares the environment `main` of `groundwork` (D-146).
- The setup PR merges, and visit 2 begins, only after the drill run of #399 is recorded (D-150).
- All owner steps stay with the owner. The visit of #396 that an agent did was a one-off and has ended (D-152).
- Never tell the owner to delete `GROUNDWORK_READY` in `groundwork`: its release job uses it.
- `drill/setup.diff` and `drill/visit/` are a rehearsal and out of date on purpose. `drill/rebuild.mjs` makes the real ones at the claim.

| File | For |
|---|---|
| `claim-401.md`, `review-brief-7.md` | what to read again at the claim, how to rebuild, and the brief of the one review |
| `sitting.md`, `clicks.md` | the owner's page, and every click sorted |
| `stage-5.md`, `stage-6.md` | runbooks and records, become `docs/overhaul/probes/stage-5.md` and `stage-6.md`; 385 lines together |
| `issue-401-note.md` | the note, written into #401 on 2026-12-27 |
| `extra-questions.md` | the four extra questions and their answers (D-110) |
| `drill/rebuild.mjs`, `drill/test.sh`, `drill/integrity.mjs` | make and test the setup PR |
| `drill/.github/`, `drill/rulesets/`, `drill/texts.mjs` | its new files, the rule files to import, the issue and PR texts |
| `a15/` | two workflows for the probe A15 |
| `check.mjs` | offline checks of these files; put your own session id in |
