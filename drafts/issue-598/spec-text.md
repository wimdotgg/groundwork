# Spec text for #408 from #598: how a sweep starts

Goes into the PR of #598 under `Spec text for #408`, beside the lane `update` from `../issue-408/spec-text-sweep.md`. It wins over that file where the two differ.

7.2, in "Lanes", the last sentence "Two sweeps of one repository never overlap, and a running one is not cancelled." becomes:

> **Starts.** The schedule and a start by hand run the full sweep: judge every head again, then choose and act. Every finished run of `gate`, whatever its result, starts a light sweep, which only chooses and acts and posts no Gate result. An approval, finished checks and a push to `main` all end in such a run, so an approved PR does not wait for the schedule. Full and light sweeps have a concurrency group each and `act` has one for both: no running sweep is cancelled, no light one pushes out a full one, and no two write at the same time. Nothing of the run that started a sweep is read.
>
> No event starts a sweep when the last review thread is resolved, or when a required check outside `ci` finishes last. A session then runs `node scripts/agent/token.mjs exec -- gh workflow run gate-sweep.yml --ref main`; without one the schedule finds the PR.

8.5, row `gate-sweep.yml`, if the table has one by then: triggers `schedule` (hourly, minute 17), `workflow_dispatch`, `workflow_run` completed for `gate`.

Leave out: every sentence of `spec-text-sweep.md` marked **(Workflows)**. #401 has proven the case without the skip.
