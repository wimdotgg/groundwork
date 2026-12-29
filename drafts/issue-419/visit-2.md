> **Done on 2026-12-29, a record.** An agent did part 1 at 12:33Z and part 2 at 12:54Z, on the owner's words, and the clean-up after the merge of #419 at about 14:40Z: the key made here and `GATE_MODE` are deleted. Where the page says that a step is still to be done or needs a yes, it speaks of the time before that. The key in step 3 was a one-time exception; for #434 the text of the key is the owner's again.

# Visit 2 of the small test project: merge, key, rules

Everything happens in **wianvdm/gw-fresh-419**, the test repository from visit 1. No real project is touched, and nothing is deployed. On the page of the release App one new key is made; the older keys keep working.

## Where it stands

**Part 1 is done** (steps 1 to 4, 2026-12-29). An agent did all of it, the key included, on your word. The key works: Gate has passed its first pull request here. **Part 2, steps 5 to 7, needs a yes of its own:** 35 clicks, about 15 minutes. In answer A an agent does them all; you only enter a password if GitHub asks.

## What you confirmed with that yes

1. **The install:** [pull request 8](https://github.com/wianvdm/gw-fresh-419/pull/8). No file of the project is replaced: `.gitignore` and `AGENTS.md` keep their text and get ours beside it, `SECURITY.md` stays and ours goes into a folder of its own, `README.md`, `docs/README.md` and the template for pull requests stay as they are. The agent's comment there explains its second commit.
2. **Three things that groundwork cannot judge by itself.**
   - `ci.yml` calls two workflows of `wimdotgg/groundwork` at one fixed commit, e6ae535f, the reviewed head of #419. They run checks; they do not deploy or release.
   - `scripts/gate/` in the install is the same folder, byte for byte, as at that commit.
   - `gate-sweep.yml` does not deploy or release. `release-please.yml` is switched off here. Switched on, it releases only after its own release pull request has merged, and it does not deploy.
3. **"Nothing changed"** in gw-fresh-419 since visit 1. If you change the bypass list of `project-main` or a merge setting later, say so: the agent cannot see those two.

## Part 1, about 10 minutes, you are needed for 3

| | Step | Clicks | Undo |
|---|---|---|---|
| 1, done | [The install](https://github.com/wianvdm/gw-fresh-419/pull/8), head `7f28e726`: **Merge pull request** → confirm. Before it: **test** is green. Other checks are red and decide nothing; the comment there says why | 3 | **Revert** on the same page, and merge that |
| 2, done | [New environment](https://github.com/wianvdm/gw-fresh-419/settings/environments/new): name `main`, only the branch `main` may use it, variable `KEEPER_APP_CLIENT_ID` = `Iv23liaJleQs0W1ikljd` (not secret) | 9 | [Environments](https://github.com/wianvdm/gw-fresh-419/settings/environments) → the bin beside `main` |
| 3, done | The key, below. In the end an agent did it, on your word for this one key | 9, of them yours 5 | Delete the newest key on the App's page; the copy here is then dead |
| 4, done | [New variable](https://github.com/wianvdm/gw-fresh-419/settings/variables/actions/new): `GATE_MODE` = `active`. Then the tab **Secrets**: no repository secret, and `KEEPER_APP_KEY` as the only one of the environment | 4 | Delete the variable |

### Step 3 as it was planned for you, kept for a next time

The agent has opened both pages, in the browser panel of its thread: the key list of the release App ("GitHub Apps - wimdotgg-release"), and the form for the secret ("Configure environment main"), with the name `KEEPER_APP_KEY` filled in and the field **Value** empty.

1. On the first page: **New key**, top right. A file downloads. Leave the two older keys alone.
2. Open the file with Notepad and copy everything.
3. On the second page: paste into **Value**.
4. **Add secret**.
5. Close Notepad and delete the file with Shift+Delete.

**It is saved when** the second page lists `KEEPER_APP_KEY` under "Environment secrets". GitHub never shows the value again; that is right. Then say **"key done"**. Whether the key works, the agent's small pull request shows; if it does not, the agent asks before any other click of yours.

**You cannot find the file, or closed a page:** do it in your own browser: [key list](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release/key_pairs) and [environment](https://github.com/wianvdm/gw-fresh-419/settings/environments/32515327470/edit) → **Add environment secret** → name `KEEPER_APP_KEY`. If a key's file is lost, **Delete** the newest key in the list and press **New key** again.

**Never paste the key into a chat, a comment or any field but Value.** If GitHub shows an error, stop and tell the agent only the text of the error. If the key went anywhere else, or anybody may have seen it: delete the newest key on the App's page at once, say so without the key, and start again with a new one. Until you say "key done" the agent reads neither page, and it never looks at the file. Afterwards it writes down the fingerprint of the new key for the clean-up.

## Part 2, about 15 minutes, you are needed only for a password

| | Step | Clicks | Undo |
|---|---|---|---|
| 5 | [Rules](https://github.com/wianvdm/gw-fresh-419/settings/rules) → **New ruleset** → **Import a ruleset** → file (Downloads, folder `gw-fresh-419`) → **Create**, five times: `epic-branches`, `issue-branches`, `release-tag-creation`, `release-tag-immutability`, `main` | 25 | Each of the five: open it → **Disabled** → **Save changes**. **project-main** stays Active |
| 6 | **groundwork-main** → **Disabled** → **Save changes**; the agent reads that `project-main` still holds; → **Active** → **Save changes** | 6 | It ends as it began |
| 7 | Your approval of [the plan](https://github.com/wianvdm/gw-fresh-419/pull/14/files), head `1b33cef9`: **Submit review** → **Approve** → **Submit review**. One file, `docs/plans/10.md`, 11 lines | 4 | Before its merge: **Request changes** |

Before each **Create** the bypass list is read: empty in four files, only **wimdotgg-release** in `release-tag-creation`. Anything else: no **Create**, and the agent asks.
In step 7 groundwork waits for the approval of *your account*. In answer A it does not show that you have read the plan.

**After step 5** each rule holds at once; nothing merges by itself. **After step 7** the agent runs the test, about three hours, without you. If it fails, the agent asks again before any click.

## How long this holds, and what starts by itself

- Part 2 may come hours or a day after part 1. Until step 5 groundwork's checks block nothing.
- Dependabot has opened [pull request 9](https://github.com/wianvdm/gw-fresh-419/pull/9) by itself. Leave it alone; so does the agent.
- Once `GATE_MODE` is active, Gate posts its results on pull requests, and a sweep about once an hour may open or update one issue, **Settings drift**. The sweep merges and updates no pull request here: none of its lanes is on.
