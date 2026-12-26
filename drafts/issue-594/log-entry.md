## Log entry

#594 (S5-3a), PR #<PR>, squash `<SHA>`. Every hourly sweep names the one PR to `main` that it would merge now, and gives each other open PR its reason. It judges the PR afresh first and writes nothing: the job `choose` has no keeper key. The lane is off until `GATE_SWEEP_LANES` names `merge` and `GATE_MODE` is set. It names nobody while `main` has a merge queue, does not ask for an up-to-date branch, or does not require `Gate` from an App. A PR with workflow changes waits for the answer of #401. Split from #404 for size. Nothing is switched on; #408 drills it.
