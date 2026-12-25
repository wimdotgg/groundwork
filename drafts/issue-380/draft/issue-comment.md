Goal: prove the drill signal/judge Gate, keeper App permissions and main-only environment. GitHub documentation answers the repository-secret boundary; no live secret probe is needed.

The sitting has 4 steps and takes 13 minutes. Conditional fallback step 5 adds 3 minutes. Reply `ready` in chat. The agent keeps #380 claimed and checkpoints after each probe.

Checklist:
- [ ] 1. Create and install only the test keeper on the drill; send its numeric App ID and Client ID.
- [ ] 2. After the agent says `you can add the key now`: create the `main` environment, restricted to branch `main`, with a new key, the Client ID and `GATE_MODE=shadow`; delete the downloaded key file.
- [ ] 3. After `you can change the rules now` and `rules file ready`: check PR 53, disable the old `main` rules, merge the fixture and import the prepared rules file without pausing.
- [ ] 4. Approve the three prepared PRs; do not merge them.
- [ ] 5. Only if asked, allow the one narrow fallback policy and merge its prepared PR.

Cleanup: the agent closes every unmerged fixture PR and issue. The keeper App, protected environment and probe ruleset remain for later probe tasks. Nothing changes in the real groundwork repository.
