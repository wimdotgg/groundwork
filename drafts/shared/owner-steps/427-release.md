# Let the release go

> **2026-12-30, not ready to use: `p426-1` is revising this page.** Between step 1 and step 2 comes a wait: after `release` is added, the lane may first have to bring the release PR up to date, and that gives it a new head. Approve only when the agent has written that Gate on that head lacks only you. The page that comes with the question counts.

One visit in the browser, phone or computer, about 5 minutes, 8 clicks. Start when the agent writes "release may go", and do both steps in one go. The agent has read then that Gate misses only your approval on this release PR.
Before that message, leave the release PR alone. Finish both steps before the next 02:00 at night (South African time): after that the release PR can change, and then it needs a new approval.
GitHub may ask you to confirm who you are. If an agent does the clicks for you, do that in the browser inside T3 Code: a confirmation in your own Chrome or Edge does not count there.

**1** [Environment main](https://github.com/wimdotgg/groundwork/settings/environments/32310914723/edit) → pencil at `GATE_SWEEP_LANES` → add `,release` at the end, change nothing else → **Update variable**.
If there is no `GATE_SWEEP_LANES`: **Add environment variable** → name `GATE_SWEEP_LANES` → value `release` → **Add variable**.
You see: `merge,update,sync,dependency,release`, or a shorter list that ends in `release`.
**Starts by itself:** from now on the App merges a release PR that you have approved. Without your approval no release goes out.
Undo: take `release` and the comma before it out again. If it stands alone, delete the variable.
**If you stop here:** nothing is released; tell the agent, because the release PR may change overnight.

**2** `<LINK RELEASE PR>` → read version and entries.
You see: written by **wimdotgg-release**; version `<VERSION, expected 0.12.0>`; the entry with the title of the landing, and perhaps small ones.
Then `<LINK RELEASE PR/files>` → **Submit review** (top right) → **Approve** → **Submit review**. **This approval is the release.**
**Starts by itself:** Gate turns green, the App merges, makes the tag and publishes the version, within about 15 minutes (8 in the practice repository). You press no merge button.
You see then, on [Releases](https://github.com/wimdotgg/groundwork/releases): the new version, marked "Latest".
Undo before the merge: **Submit review** → **Request changes**. **No undo after it:** a released version number cannot be taken back. Projects change only when they update, so a mistake is repaired by the next release.

If the PR says that it changed after your approval, approve again. If nothing has happened after 15 minutes, leave it to the agent.

**Only if the agent writes "the release helper stays off":** skip step 1, or undo it. Do step 2, wait for the green **Gate**, then on the PR `<NAME OF THE MERGE BUTTON>` → confirm. That is 7 clicks: 5 for step 2 and 2 for the merge.
