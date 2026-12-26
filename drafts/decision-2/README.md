# Decision 2: an approval that outlives a sync

Decided on 2026-12-26 (D-109). The task is #588; `conclusion.md` was written before that and still names #572 as its place.

- `conclusion.md`: the rule, why it is safe, the limits, every attack and its result.
- `sync-approval.patch`: source and tests, applies to ff438840. Written by Claude.
- `review.md`: Kimi's attack on it: pass, no findings.

Left out: scratch clones, logs and the scripts `demo.mjs`, `prove.mjs`, `drill-check.mjs` and Kimi's own, which the texts mention.
The builder of #588 has added a test and one sentence each in the spec and in `AGENTS.md`; those lines are not in this patch.
