# Let the release go

One visit in the browser, phone or computer, about 5 minutes, 9 clicks. Start when the agent writes "release may go", and do both steps in one go. The agent has read then that Gate misses only your approval on this release PR.
Before that message, leave the release PR alone.

**1** [Environments](https://github.com/wimdotgg/groundwork/settings/environments) → **main** → pencil at `GATE_SWEEP_LANES` → add `,release` at the end, change nothing else → **Update variable**.
If there is no `GATE_SWEEP_LANES`: **Add environment variable** → name `GATE_SWEEP_LANES` → value `release` → **Add variable**.
You see: `merge,update,sync,dependency,release`, or a shorter list that ends in `release`.
**Starts by itself:** from now on the App merges a release PR that you have approved. Without your approval no release goes out.
Undo: take `release` and the comma before it out again. If it stands alone, delete the variable.
**If you stop here:** nothing is released; tell the agent, because the release PR may change overnight.

**2** `<LINK RELEASE PR>` → read version and entries.
You see: written by **wimdotgg-release**; version `<VERSION, expected 0.12.0>`; the entry with the title of the landing, and perhaps small ones.
Then `<LINK RELEASE PR/files>` → **Submit review** (top right) → **Approve** → **Submit review**. **This approval is the release.**
**Starts by itself:** Gate turns green, the App merges, makes the tag and publishes the version, within about 15 minutes. You press no merge button.
You see then, on [Releases](https://github.com/wimdotgg/groundwork/releases): the new version, marked "Latest".
Undo before the merge: **Submit review** → **Request changes**. **No undo after it:** a released version number cannot be taken back. Projects change only when they update, so a mistake is repaired by the next release.

If the PR says that it changed after your approval, approve again. If nothing has happened after 15 minutes, leave it to the agent.

**Only if the agent writes "the release helper stays off":** skip step 1, or undo it. Do step 2, wait for the green **Gate**, then on the PR `<NAME OF THE MERGE BUTTON>` → confirm. That is 7 clicks: 5 for step 2 and 2 for the merge.
