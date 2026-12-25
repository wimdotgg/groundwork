# Gate probes and keeper setup (two openings; the agent keeps one)

Chat means the chat in which you got this page.

## Version 1: directly after part B
1. Approve the practice Epic landing. Do not wait for its queue.
2. While it merges, do step 1 below. Start step 2 only after the agent says **you can add the key now**. The agent says it after reading an Active ruleset `main`, at the start of the sitting or right after `App created`. Without it, stop after step 1. Steps 1 and 2 change no branch or rule.
3. When the agent writes **close the practice Epic now**, close https://github.com/wimdotgg/groundwork-drill/issues/43.
4. Wait for the agent to say **you can change the rules now**. This means the landing merged, its final rules and evidence were saved, and the Epic is closed. Then do steps 3 and 4.
The landing should take about 3 to 5 minutes. Steps 1 and 2 take 8 minutes, so there should be little or no waiting. Closing the Epic needs a short report from the agent first.

## Version 2: as its own sitting, including after a break of hours
Part B is over and the practice Epic should already be closed. If https://github.com/wimdotgg/groundwork-drill/issues/43 is still open, the agent asks you to close it first. Before starting, write **ready** in chat; the agent answers **you can change the rules now** when that is already true. Do step 1, then start step 2 only after the agent says **you can add the key now**. The agent says it after reading an Active ruleset `main`, at the start of the sitting or right after `App created`. Without it, stop after step 1. Then do steps 3 and 4 in order. You do not need a new landing or Epic close. The agent prepares the rules file while you do step 2 and says **you can change the rules now** as soon as step 3 is safe. After the first approval in step 4, the first Gate result should take about 1 to 2 minutes. This is an estimate, with a limit of 5 minutes.

## Stop and break rules for both versions
Version 1: when steps 1 and 2 are done and the agent has not said **you can change the rules now** within 5 minutes after the end of step 2, leave. Steps 3 and 4 wait.
Version 2: if there is no Gate result 5 minutes after your first approval, leave. The agent reports later.
You can stop safely after step 1, after step 2, or after step 3. After a break, tell the agent which step you finished. Ask again and wait for a fresh **you can add the key now** before step 2, or **you can change the rules now** before steps 3 and 4; an old one no longer counts. Never stop between downloading the key in step 2b and deleting it in step 2c. Never stop inside step 3 between **Disabled** and **Create**.

## 1. Create and install the test keeper (3 minutes)
**Link:** https://github.com/organizations/wimdotgg/settings/apps/new?name=wimdotgg-test-keeper&url=https%3A%2F%2Fgithub.com%2Fwimdotgg%2Fgroundwork-drill&public=false&webhook_active=false&contents=write&issues=write&pull_requests=write&checks=write&actions=read

a. Check the name `wimdotgg-test-keeper`, **Only on this account**, and webhook **Active** unticked. Check Contents, Issues, Pull requests and Checks as **Read and write**, Actions and Metadata as **Read-only**, and no other permission. Use the create button on the form.
b. On https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-test-keeper note the numeric **App ID** and the **Client ID**. The Client ID starts with `Iv`. Neither ID is a secret. With another App name, open the App from https://github.com/organizations/wimdotgg/settings/apps instead, and tell the agent the name.
c. Open **Install App**, click **Install** beside `wimdotgg`, choose **Only select repositories**, select only `groundwork-drill`, and click **Install**.
d. Post `App created` in chat with the App ID and Client ID. Wait for **you can add the key now** before step 2. If it does not come, stop after step 1.
**You see:** the App installed only on `groundwork-drill`, and its Client ID on the App page.
**If not:** if the name is taken, choose another name and tell the agent. If a permission is wrong, stop before creating the App. If the agent's permission read fails, your check in a is the record.

## 2. Create the protected environment (5 minutes)
**Link:** https://github.com/wimdotgg/groundwork-drill/settings/environments

Start only after the agent says **you can add the key now**.
a. Click **New environment**, enter `main`, and click **Configure environment**. Under **Deployment branches**, choose **Selected branches and tags**. Click **Add deployment branch or tag rule**, choose Ref type **Branch**, enter `main`, and click **Add rule**. Add no reviewers.
b. In a second tab open the App page from step 1b, then **Key pairs**, then **New key**. A `.pem` file downloads. Back in the first tab, under **Environment secrets**, click **Add environment secret** and enter `KEEPER_APP_KEY`. Right-click the `.pem` file, choose **Open with**, then **Notepad**. Select all and copy. Paste only into GitHub's secret value field, then click **Add secret**.
c. Close the Notepad tab. Delete the downloaded file with Shift+Delete. Copy any other word. If clipboard history opens with Windows key + V, choose **Clear all**. If it says history is off, close it and do not turn it on. Never paste the key in chat or a repository-level secret.
d. Under **Environment variables**, add `KEEPER_APP_CLIENT_ID` with the Client ID, then `GATE_MODE` with value `shadow`.
**You see:** the `main` branch rule and the three names `KEEPER_APP_KEY`, `KEEPER_APP_CLIENT_ID` and `GATE_MODE`; the key value stays hidden.
**If not:** if the key went into another field of GitHub, delete that variable or secret too. Then delete that key under **Key pairs** and repeat b to d. Tell the agent about any other difference.

## 3. Replace the drill rules and merge the fixture (3 minutes)
**Link:** https://github.com/wimdotgg/groundwork-drill/settings/rules

Start only after the agent says **you can change the rules now** and **rules file ready**.
a. Open https://github.com/wimdotgg/groundwork-drill/pull/53. Check that only **security / zizmor** and **Check** are red. They are expected because the probe's judge uses a trigger the scanner always reports. If any other check is red, stop and tell the agent; nothing has changed yet. Grey cancelled entries do not count. The page also says that merging is blocked; the old rules cause that, and it ends with b.
b. Open the existing ruleset `main`. Set **Enforcement status** to **Disabled** and click **Save changes**. Leave `epic-branches` alone. If the list has no `main`, stop and tell the agent.
c. Back on PR 53, reload the page. Click the arrow beside the green button, choose **Squash and merge**, then click the green button and confirm. If GitHub refuses the merge, skip it, do d at once, and tell the agent.
d. Back on the rules page, choose **New ruleset**, then **Import a ruleset**. In the file window paste `<worktree>\.artifacts\s4a-prep\rulesets\probe-main.json` into **File name** and click **Open**. Review it and click **Create**. Its name is `main` on purpose. Do not delete either ruleset.
**You see:** an Active ruleset named `main`. A second, Disabled `main` below or above it is normal.
**If not:** if GitHub refuses the name, rename the imported one `main-probe` and say so. If it refuses the required check source, immediately import `<worktree>\.artifacts\s4a-prep\rulesets\probe-main-no-source.json` instead, click **Create**, tell the agent, then leave.

## 4. Approve three prepared PRs (2 minutes)
**Link:** https://github.com/wimdotgg/groundwork-drill/pull/55

Also open https://github.com/wimdotgg/groundwork-drill/pull/57 and https://github.com/wimdotgg/groundwork-drill/pull/58.
a. On each PR, open **Files changed**, then **Review changes**. The button may say **Submit review**. Choose **Approve**, then submit.
b. Do not merge any of these PRs. You may use a phone for one approval.
**You see:** your approval on all three PRs. Gate should appear on the first PR within about 1 to 2 minutes.
**If not:** tell the agent and do not merge. Do step 5 only if the agent asks after the first Gate run failed. If the agent says the key or Client ID is wrong, delete the old key under **Key pairs**, then repeat step 2b to d. If `KEEPER_APP_KEY` is already listed, click the pencil beside it and paste the new key. Change `KEEPER_APP_CLIENT_ID` the same way only if the agent says it is wrong.

## 5. Conditional: allow the fallback signal and merge it (3 minutes)
**Link:** https://github.com/wimdotgg/groundwork-drill/settings/actions

a. Under **Policies**, create policy `signal-target`, status **Active**. Include only `.github/workflows/signal.yml`. Restrict events to `pull_request_target`, `pull_request_review` and `merge_group`. Add no actors, then save.
b. Set the active probe `main` ruleset to **Disabled**, merge the link the agent sends you, then set it back to **Active**. This is the normal path because without a signal there is no Gate. Do not pause between these actions.
**You see:** policy `signal-target` is Active, the fallback PR is merged, and the probe `main` is Active again.
**If not:** stop and send the exact result. A second failure ends this probe; there is no third try.

## Reply with this block
```text
Steps finished: 1 2 3 4 (5)
Environment allows only branch main, and the three names are saved: yes/no
Rules list shows one or two entries named main:
Anything unexpected:
```
