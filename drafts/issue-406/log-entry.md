## Log entry

#406 (S5-5), PR #<PR>, squash `<SHA>`. The first push of a branch now has every commit reachable from the pushed one scanned by gitleaks, not only the tip (defect C12). `release-sweep.yml` is new: after each finished run of `gate` or `release-please`, hourly, or by hand on `main`, the release App updates a release PR that is behind, or merges one that is approved and green, armed for auto-merge or not; today's path then makes the tag and the release. It is off until `GATE_MODE` is `active` and `GATE_SWEEP_LANES` holds `release`, and its red runs say `WHAT`, `WHY` and `NEXT`. `KIT_PATHS` brings the file to existing projects. Known limits: a release-please run dispatched by hand between the last read and the merge can leave a stray release PR, and `failure-alert` does not watch this workflow. #408 drills it live.

### If A10 failed, instead

#406 (S5-5), PR #<PR>, squash `<SHA>`. The first push of a branch now has every commit reachable from the pushed one scanned by gitleaks, not only the tip (defect C12). The release lane was dropped after probe A10 (#401): the owner approves release PRs and publishes releases.
