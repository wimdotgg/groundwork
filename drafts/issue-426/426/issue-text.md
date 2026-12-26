# Text for issue #426 (and #389, #613)

Live bodies read on 2026-12-26: #426 last changed 15:41:58Z, #389 21:19:25Z. For the overseer to post; then `plan-lint 334` once.

## #426

**1. AC7:** replace its last sentence, "The release PR stays unmerged until #427 merges.", by:

The release PR stays unmerged until #427 merges. Before the approval the owner reads that both variables are absent; after the merge the log of the first `gate` run on `main` says "Gate is off.", and the owner reads `GATE_SWEEP_LANES` again at the start of #389.

**2. AC8:** new text of the whole criterion:

- [ ] AC8 Before the owner approves this landing, the owner reads back the real keeper, the release App widened in #401, on its permission page and on its installation, as Contents, Issues, Pull requests and Checks read/write plus Actions and Metadata read, and groundwork's `main`-only environment with `KEEPER_APP_CLIENT_ID` and `KEEPER_APP_KEY`, created in the first visit of #401; read-back matches every grant, name and branch restriction without exposing the key. `GATE_MODE` and `GATE_SWEEP_LANES` remain absent as AC7 requires.

**3. Verification plan, AC7:** new text of the whole line:

AC7: Before the approval, have the owner read back `GATE_MODE` under **Settings → Secrets and variables → Actions → Variables** and `GATE_SWEEP_LANES` under **Settings → Environments → main** and require both absent. After the merge, link the first `gate` run on `main`, whose job `mode` prints "Gate is off." and whose jobs `judge` and `post` are skipped, and one skipped `gate-sweep` run. Read all five live rulesets through the wrapper before and after and require no difference. Inspect the release PR and confirm it remains unmerged.

**4. Context, line "Owner":** new text of the whole line:

- Owner: read back the real keeper's grants (widened in #401), its installation and groundwork's `main` environment (created in #401), confirm that both Gate controls are absent, then read the owner view, set the two labels and approve. Then follow #389's activation sitting, and leave the release PR unmerged until #427 merges.

**5. `## Risk`, back-out:** replace its last sentence, "Stop syncing a revert into `epic/334` until the re-land is planned.", by:

Never sync a revert of the landing into `epic/334`; it would remove the product there. Landing again takes a revert of the revert on `main`.

**6. Note at the end of `## Context`:**

**Amended 2026-12-26, the readings around the landing** (coordinating session, under the owner's delegation)
- Why: the log of `gate` shows without a visit that `GATE_MODE` is unset. It says nothing about `GATE_SWEEP_LANES`, but no lane can run while `GATE_MODE` is unset, so that reading waits for #389.
- The environment moved to the first visit of #401, because the same key file is open there.
- Old last sentence of AC7: "The release PR stays unmerged until #427 merges."
- Old AC8: "Before the owner approves this landing, the owner reads back the real keeper, the release App widened in #401, as Contents, Issues, Pull requests and Checks read/write plus Actions and Metadata read, and creates groundwork's `main`-only environment with `KEEPER_APP_CLIENT_ID` and `KEEPER_APP_KEY`; read-back matches every grant, name and branch restriction without exposing the key. `GATE_MODE` and `GATE_SWEEP_LANES` remain absent as AC7 requires."
- Old AC7 of the verification plan: "Before and after merge, have the owner read back `GATE_MODE` under **Settings → Secrets and variables → Actions → Variables** and `GATE_SWEEP_LANES` under **Settings → Environments → main** and require both absent; read the live rulesets through the wrapper and require no difference. Inspect the release PR and confirm it remains unmerged."
- Old owner line: "first read back the real keeper's grants (widened in #401), create/read back groundwork's `main` environment, then read the owner view and approve; leave both Gate controls absent. Then follow #389's activation sitting, and leave the release PR unmerged until #427 merges."
- The labels start no run of `ci`: an agent reruns its failed jobs.
- Title of the landing PR: `feat(gate)!: add Gate and its sweep, Epic branches, Look and the additive install`. It is the whole entry of the release.
- The revert of the landing is never synced into `epic/334`: it would remove the product there. Old last sentence of the back-out: "Stop syncing a revert into `epic/334` until the re-land is planned."

## #389, note at the end of `## Context`

**Added 2026-12-26, the first visit** (coordinating session, under the owner's delegation)
- The owner first reads that `GATE_SWEEP_LANES` is absent (moved here from #426, AC7), approves #613 and sets `GATE_MODE` to `shadow`, in one visit. This may come before this task is claimed. For AC2 only a sweep counts that ran after #613 is merged and synced and this task is claimed.
- The `check` run before the apply needs an approval of the owner too, because it runs in the environment `admin`. It changes nothing.

## #613, note at the end of `## Context`

- The owner approves this PR in the same visit in which `GATE_MODE` becomes `shadow` for #389. Shadow blocks nothing; the old three checks decide. After the merge, `main` is synced into `epic/334` before #389 is claimed.
