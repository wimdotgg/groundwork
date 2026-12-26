> **Worked into the owner's page on 2026-12-26:** `../issue-401/sitting.md`, parts B3 and C, which wins. The step numbers below are those of the older page.

# Block for p401-1: the place and the key in `groundwork`, in visit 1 of #401

Decided by the overseer on 2026-12-26. One key file then serves both repositories, and #426 needs no computer. About 14 clicks and 3 minutes more in visit 1. It is safe before the landing: no workflow on `main` of groundwork uses an environment `main`, and only branch `main` may use it.

## Steps for the owner's page

Put 1.3b after 1.3, and 1.4b inside 1.4 **before** "Close Notepad and delete the downloaded file".

---

**1.3b The same place in `groundwork`.** This one is in the real repository. [New environment in groundwork](https://github.com/wimdotgg/groundwork/settings/environments/new) → name `main` → **Configure environment** → under "Deployment branches and tags" choose **Selected branches and tags** → **Add deployment branch or tag rule** → `main` → **Add rule**.
You see: the address says **groundwork**, not groundwork-drill. One rule, `main`. No reviewers. Leave the page open.
Undo: [Environments of groundwork](https://github.com/wimdotgg/groundwork/settings/environments) → **Delete** at `main`. Leave `admin` and `release` alone.

**1.4b** On the page of 1.3b: **Add environment secret** → name `KEEPER_APP_KEY` → paste the same text → **Add secret**. Then **Add environment variable** → name `KEEPER_APP_CLIENT_ID` → value `Iv23liaJleQs0W1ikljd` (not secret) → **Add variable**.
You see: one secret and one variable, with exactly these names. No `GATE_MODE`, no `GATE_SWEEP_LANES`. Tell the agent both names.
Undo: the undo of 1.3b removes both.

---

## Other lines of that page that this makes wrong

- Top: "Everything happens in **groundwork-drill**. Only steps 1.1 and 1.2 touch the App itself": 1.3b and 1.4b are in `groundwork`. They switch nothing on.
- 1.4: "It goes into two fields": three. "both copies are then dead": all three.
- Undo of visit 1 and "Taking everything back", number 4: add 1.3b. "both environments, both secrets": the one in `groundwork` stays too.
- Last sentence: "The environment and the key for `groundwork` are part of #426": now part of this visit.
- If the newest key is ever deleted ("anybody saw the key"), the secret in `groundwork` is dead too. Tell the session of #426 or #389.

The client ID was read live from the App on 2026-12-26 and is the same as on the page.

## What the agent reads back

In visit 1: `node scripts/agent/token.mjs exec -- gh api repos/wimdotgg/groundwork/environments` names `main`, and the same with `/main/deployment-branch-policies` at the end gives exactly one policy, `main`, type `branch`. Both reads work with the agent App (tried on `admin`). The two names go into the PR of #401 in the owner's words; the agent cannot read them.

At the landing (#426) the agent repeats both reads, and the owner looks at the names once more. Neither proves that the key is the right one: the first shadow sweep of #389 does.
