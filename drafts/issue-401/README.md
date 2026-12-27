# #401: the keeper probes in the practice repository, with those of the former #420

State 2026-12-27T20:01Z: claimed, PR #616. **Start with `handover.md`, then `claim-401.md`.** `stage-5.md` and `sitting.md` are copied again, the other files are from 19:05Z. The worktree of the thread holds the newest copy; the PR wins over both.

- **Done:** visit 1 on 2026-12-27: two permissions of the release App, the environments `main` and `release` in the practice repository and `main` in `groundwork`, and one key in all three. An agent did A and B in the browser the owner had signed in to, C was done together; no agent saw the text of the key (D-154). Part D, three approvals in the practice repository, was done by an agent after the owner's "A" (D-155). What was read back stands in `stage-5.md`, 0.1 and 0.2.
- **Left for the owner:** visit 2 (43 clicks) and visit 3 (6). The coordinating session asks before each part who does it (D-155).
- **Review:** Kimi passed `setup.diff`, the whole page and every changed place on 2026-12-27, in the second round. The opening of part C and the results in 0.1 and 0.2 came after it.
- **One way for the rulesets (D-153):** GitHub refuses to import a name that exists. So in visit 2 the owner renames the two old rulesets, imports the four files, and deletes the old two after the agent has read the new ones back.
- The setup PR (112) merged in the practice repository at 19:16Z as c678179d, and the release App posts Gate there. Nothing merges there until visit 2 is done.
- Why the practice PRs 103 and 116 stayed `BLOCKED` is known (D-156): `../shared/blocked-prs.md`. Phase 2 of that experiment is steps 8.17 and 8.18 in `stage-5.md`, after visit 2, and a condition for #389. Where `stage-5.md` reads every unexpected `BLOCKED` as proof against the App, the rules in `../shared/blocked-prs.md` win: look for another reason, push one new commit without another change, and call it unclear when it stays blocked. #389 does not switch either way.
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
