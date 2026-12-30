# Questions about `winzelle-projects`

> **Answered by the owner on 2026-12-30: 1A, 2A, 3A, 4A,** each as recommended. 1: practise on the copy now, the real project stays untouched until the 21 parts are done. 2: agents merge once all checks pass; the owner still approves protected files, plans, every release and each large merge. 3: groundwork's release App. 4: 400 lines and 20 files. The rest of this file is the record of what was asked.

For the coordinating session: it asks them, in one sitting, nobody else does. Read live on 2026-12-30. "The page" below is what the owner reads. The rest is for you.

---

## The page

Four questions. The first one decides when we start; the other three decide how the project works afterwards. Each answer can be changed later.

### 1. Your home page work has 21 open parts. What do we do until it is done?

You said on 22 December that this work comes first. All 21 parts are still open. The last change to them was on 30 November, and there is no branch or pull request for them.

- **A. Practise now, convert later (recommended).** We try everything on a throwaway copy now. The real project is not touched until the 21 parts are done.
- **B. Wait with everything.** Nothing starts until the 21 parts are done.
- **C. Practise, then convert at once.** The 21 parts stay as they are. Agents then take them on one by one, under the new rules.

Why A: your order stays, and the waiting time is used. If the practice finds a fault, we repair it before it matters. The price: three short visits of yours now, about 142 clicks. If the practice finds a fault, two more, about 47 clicks. For most of them you can let an agent click. And if the project's checks or rules change in the meantime, we practise those parts again.
C is the fastest way to the end, and the project is quiet now. Its price: 21 old issues have to be put into the new form, and the new size limit (question 4) hits this work hardest.

**Waits for it:** with A the real conversion and the last clean-up of groundwork, with B the practice too. If you choose A or B, please also say roughly when the home page work goes on.

### 2. Who merges finished work in this project?

Today you merge, or you allow it for one session.

- **A. Agents merge what passes all checks (recommended).** You still approve protected files, plans, every release, and each large merge that brings several finished pieces together.
- **B. Agents ask you before every merge.** The checks run all the same. Each finished piece then waits for you. The practice alone has 8 such waits, or 16 if it has to run twice.

Why A: this is what groundwork is for, and groundwork itself has worked this way since 29 December. The price: your own pull requests go through the same check. You cannot approve your own, so when you want to change a protected file, an agent opens the pull request.

**Waits for it:** one sentence in the project's rules for agents. We need it before the practice.

### 3. Who makes the releases of this project?

Today your own release app does. The new check does not know that app and will refuse its release pull requests.

- **A. The release app of groundwork (recommended).** We change three lines, and you add the app to one list. Your own app stays installed and unused. You still approve every release.
- **B. Your own app.** We first teach groundwork to trust a second app. That is a new task and a new release of groundwork before we can start.

Why A: groundwork made its own release with this app on 30 December. In your project it is proven only with your next real release.

**Waits for it:** the practice, because it tries the way you choose.

### 4. How large may one pull request be?

groundwork allows 400 changed lines and 20 files. Of the last 16 changes to your project, releases not counted, 15 were larger, and 11 had more than 1,000 lines.

- **A. Keep 400 lines and 20 files (recommended).** Agents cut the work into smaller pieces. If a piece cannot be cut, you allow it with one line in your approval.
- **B. 1,500 lines and 30 files, in this project only.** Fewer pieces and fewer questions to you, but each review has more to read and finds less. 7 of those 16 would still be too large.

Why A: small changes are easier to check and to take back. If you chose C in question 1, B is worth a thought, because the 21 parts are of this kind.

**Waits for it:** two numbers in the project's settings, set with the install. We need them before the practice.

---

## For the coordinating session

**When:** D-164 says only when this stage is next and nothing else is left. That is so since 2026-12-30, 13:57Z: `v0.12.1` is out, and `main` is synced into `epic/334` (PR #670).

**What each answer starts**

| Answer | Then |
|---|---|
| 1A | AC1 of #428 changes: its claim no longer waits for `wianvdm/winzelle-projects#129`; the gate moves to #429. The decision of 2026-12-22 gets a dated line with the owner's words. Texts ready in `issue-corrections-2026-12-30.md` |
| 1B | Nothing. #428 stays unclaimed (AC1) |
| 1C | The same change, for the whole stage. AC1 of #428, AC9 of #431 and E8 name #129 as closed first: all three need the owner's words |
| 2A | `project-commit.mjs` as it is, or with `--merge gate`: the same |
| 2B | `project-commit.mjs` with `--merge ask`. The agent asks you, the coordinating session, before each merge, and merges on the owner's yes: 8 times per run on the copy (install, first task, release pull request, two of the drill, old issue, two reverts), 5 times on the real project after visit 8. No click of the owner more |
| 3B | A new task in groundwork (Gate trusts a second App for release pull requests only), a release, then #428. Visits 2.3, 2.4, 3.2, 4.2, 4.3, 9.2 and 9.3 fall away, and in 5.1 and B3 the entry on the bypass list |
| 4A | `project-commit.mjs` without `--limits` |
| 4B | `project-commit.mjs` with `--limits 1500/30`: both numbers in the project's `config.json`, and one sentence in its `CLAUDE.md`, because groundwork's block names 400 and 20 |

**Old numbers:** question 1 was Q8, 2 was Q1, 3 was Q2. Question 4 is new. You may decide 4 yourself under D-5, because it can be undone; it is on the page because it settles how often the owner is asked.

**Struck, and why**

| Old | Settled by |
|---|---|
| Q3, does a push to `main` deploy? | **Last seen: no.** Not a question, but one look of the owner is still needed (visit 6.2, before the install). The hosting account builds at each push to `main`, but only uploads a version: "a merge to `main` moves no traffic" (`docs/development.md` there, read by the owner on 2026-11-14 and again on 2026-11-15). Live on 2026-12-30: its check ran on the merge before the last release, and the 11 deployments on GitHub are all releases or runs by the owner, none after 2026-11-18. GitHub's list does not show what the hosting account does by itself, and the setting can have changed since November. So AC5 of #429 stays open until visit 6.2 |
| Q4, secrets at repository level? | **None is needed.** Every secret that a workflow there names is used in a job with the environment `production` or `release`. Only the owner sees the list, so visit 6.3 stays as one look. If one exists, no workflow uses it: it stays untouched and the owner is asked about that one |
| Q5, merge settings | Reversible, yours (D-5). Two of the three were already right on 2026-11-14 (title from the pull request with empty text, auto-merge). Left: **Allow merge commits**, 2 clicks |
| Q6, #154 and #155 | Reversible, yours (D-5): leave both. #154 is green. **#155 is red:** one test of the project fails with the new versions, so it needs a small code change there, whoever makes it. Not an ordinary update, as the paper said |
| Q7, which old issue first? | Yours (D-5, note in #431). With 1A or 1B an agent proposes one from what the home page work leaves over; the owner puts it in before the install. With 1C one of the 21 parts |
| Q9, #90 | Yours (D-5): convert around it. Its only open part is a checklist by hand, so it may stay open for a long time |
| Dependabot and the project's own text check (found in #419) | Not a problem here: that check lets Dependabot through and is green on #154 and #155 |
