> **#401 has merged on 2026-12-28 at 12:08Z as 2e2e7e17 (PR #616). This folder is history.** The records are `docs/overhaul/probes/stage-5.md` and `stage-6.md` on `epic/334`; the copies here are older. All three visits are done: never repeat one.

# #401: the keeper probes in the practice repository, with those of the former #420

State 2026-12-28: claimed, PR #616; visits 1 and 2 are done, visit 3 is next. **Start with `handover.md`.** The branch `issue/401` and the PR win over this folder. `stage-5.md`, `stage-6.md`, `sitting.md` and `drill/texts.mjs` are the newest copies; the rest is from before the visits.

- **Done:** visit 1 on 2026-12-27: two permissions of the release App, the environments `main` and `release` in the practice repository and `main` in `groundwork`, and one key in all three. An agent did A and B in the browser the owner had signed in to, C was done together; no agent saw the text of the key (D-154). Part D, three approvals in the practice repository, was done by an agent after the owner's "A" (D-155). What was read back stands in `stage-5.md`, 0.1 and 0.2.
- **Visit 2, done** on 2026-12-27, 20:41Z to 20:48Z, by an agent in the owner's signed-in browser after their "A" (D-155). **Left for the owner:** visit 3 (6 clicks), only after a new yes.
- **Results:** A8, A15, A18 and 10.1 to 10.6 are answered, all as planned but one: GitHub refuses the forged tag of 10.5 without naming a rule. A18 found eight merge settings more that a read-only token cannot see. Raw: `evidence/`.
- **Review:** Kimi passed `setup.diff`, the whole page and every changed place on 2026-12-27, in the second round. The opening of part C and the results in 0.1 and 0.2 came after it.
- **One way for the rulesets (D-153):** GitHub refuses to import a name that exists. So in visit 2 the owner renames the two old rulesets, imports the four files, and deletes the old two after the agent has read the new ones back.
- The setup PR (112) merged in the practice repository at 19:16Z as c678179d, and the release App posts Gate there. **Merge nothing into its `main` before PR 146 is through:** the head would move and the approval be lost.
- Why the practice PRs 103 and 116 stayed `BLOCKED` is known (D-156): `../shared/blocked-prs.md`. Steps 8.17 and 8.18 ran on 2026-12-27, every result as planned; that condition of #389 is met.
- Never tell the owner to delete `GROUNDWORK_READY` in `groundwork`: its release job uses it. Never delete the older key of the App: `groundwork` releases with it.
- `drill/setup.diff` and `drill/visit/` are the real ones now, on the practice repository's `main` 6453653. If that has moved, `drill/rebuild.mjs` makes them again.

| File | For |
|---|---|
| `claim-401.md` | what to read again at the claim, how to rebuild, what the review covered |
| `sitting.md`, `clicks.md` | the owner's page, and every click sorted |
| `stage-5.md`, `stage-6.md` | runbooks and records, become `docs/overhaul/probes/stage-5.md` and `stage-6.md` |
| `issue-401-note.md` | the note, written into #401 on 2026-12-27 |
| `extra-questions.md` | the four extra questions and their answers (D-110) |
| `drill/rebuild.mjs`, `drill/test.sh`, `drill/integrity.mjs` | make and test the setup PR |
| `drill/.github/`, `drill/rulesets/`, `drill/texts.mjs` | its new files, the rule files to import, the issue and PR texts |
| `a15/` | two workflows for the probe A15 |
| `check.mjs` | offline checks of these files; put your own session id in |
| `evidence/` | `results.md`: every step after visit 2 with run numbers; `a18.log` and `a15.log`: the public run logs of A18 and A15 |
