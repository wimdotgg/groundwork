# Let the release go

One visit, about 3 minutes, phone, and one minute more when the new version is out. Start when the agent writes "release may go". Before that, leave the release PR alone.

**1** `<LINK RELEASE PR>` → read the version and the entry.
You see: written by **wimdotgg-release**; version `<VERSION, expected 0.12.0>`; one entry with the title of the landing, and perhaps later small ones.

**2** `<LINK RELEASE PR/files>` → **Submit review** (top right) → **Approve** → **Submit review**.
You see: **Gate** is green. **Starts by itself:** nothing; you merge in step 3.
Undo: **Submit review** → **Request changes**.

**3** Back on the PR: the green merge button `<NAME OF THE BUTTON>` → confirm.
**Starts by itself:** the release App makes the tag and publishes the version.
You see, after some minutes, on [Releases](https://github.com/wimdotgg/groundwork/releases): the new version, marked "Latest".
**No undo:** a released version number cannot be taken back. Projects change only when they update, so a mistake is repaired by the next release.

If the PR says that it changed after your approval, approve again. If no new release appears within 15 minutes, tell the agent; do not create one by hand.

## After the release (phone, one minute): let the App merge later releases

Start only when the agent writes "release lane may go on". It has checked that the new version is out and that the rules fit. If it writes that a test of this helper failed, skip this part: you go on merging releases by hand.

**4** [Environments](https://github.com/wimdotgg/groundwork/settings/environments) → **main** → pencil at `GATE_SWEEP_LANES` → add `,release` at the end, change nothing else → **Update variable**.
If there is no `GATE_SWEEP_LANES`: **Add environment variable** → name `GATE_SWEEP_LANES` → value `release` → **Add variable**.
You see: `merge,update,sync,dependency,release`, a shorter list that ends in `release` when helpers were left out, or `release` alone.
From then on you only approve a release PR. The App merges it at the next run, minute 47 of each hour. Without your approval no release goes out.
Undo: take `release` and the comma before it out again. If it stands alone, delete the variable. A release that is already out stays.
