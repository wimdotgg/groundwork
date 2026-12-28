# Why drill PRs stayed blocked although Gate had passed them (D-156)

Read from the practice repository on 2026-12-27; the reader was the agent App, no write for the table. Kimi read data and question without the conclusion and reached the same cause. PR numbers are those of `wimdotgg/groundwork-drill`.

## Cause
1. A check posted with the workflow token cannot choose its suite. On all 14 heads read it landed in the oldest Actions suite, so in the run of some other workflow: the "host".
2. GitHub, [Troubleshooting required status checks](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks), section "Check runs created with GITHUB_TOKEN stay Expected": "required status checks only evaluate the latest check suite for each workflow. If the check run is attached to an older workflow run, and the same workflow has a newer run on the commit, the check run doesn't count toward the requirement. It can still appear as successful when you list check runs for the commit with the REST API."
3. A later pass or a rerun of Gate goes into the same old suite. A new commit freed both heads; no other way out was found.

| PR, head | Result | Host, event | Host again, same event | Host again, other event |
|---|---|---|---|---|
| 103, 30575729 | BLOCKED | protected-labels, pull_request_target | 12:30:45Z (reopen) | no |
| 116, 0b0cd062 | BLOCKED | gate-signal, pull_request | 17:50:03Z (title edit), 18:18:03Z (reopen) | 18:06:43Z (review) |
| 115, 6ac29b20 | merged | signal, pull_request | no | 18:06:28Z (review) |
| 122, 04e17f85 | merged | gate-signal, pull_request | no | no |
| 103, 9df63359; 116, 35dc09f0 | merged | protected-labels, pull_request_target | no | no |
| 93, 95, 104, 106, 111, 119 | merged | codeql, dynamic | no | no |
| 112, 0b3cbfc0 | CLEAN at 18:35Z, merged later | codeql, dynamic | no | no |

The second run may come before the pass: 116 was lost by its title edit 18 minutes before Gate passed it. Which workflow becomes the host is a race at the push.

## Certain and inferred
- Documented: point 2. Observed: "the oldest suite".
- Inferred: that only a newer run of the same event counts. Read word for word, GitHub's rule would have blocked 115, because `signal` ran again there for the review.
- GitHub's own rule evaluations could not be read: 403 for the agent App.
- A late refresh at GitHub cannot be excluded by itself, but it explains neither 115 nor the split in the table.

## Excluded as the cause
- A check that was once unfinished, or was closed by a PATCH: 9df63359 had one and merged; 116 was refused before its first one existed.
- An older red `Gate` or `Gate (epic)`: 115 and 106 merged with them. Cancelled runs: 93, 104 and 106 merged.
- The approval: 115 and 116 had the same one; 103 and 122 merged without one.
- Rules, a moved base, open threads, commit statuses: no difference.

**The claim of #396** that GitHub blocks a PR on an unfinished check beside a newer pass rests on head 30575729 alone, which was blocked by the cause above anyway. It is unproven, not refuted. The repair does no harm and stays.

## Phase 1: the cause on purpose, with the stand-in
Drill PR 135 (issue 131) into `epic/109`, one new file, never merged. The expected result was written down before each step. `UNSTABLE` here means not blocked: the old `PR metadata` is red there and not required.

| Step | Host, repeated? | Expected | Seen on 2026-12-27 |
|---|---|---|---|
| 1. PR open, pass | gate-signal, no | not blocked | `UNSTABLE`, 18:54Z |
| 2. Comment review | again, but for another event | not blocked | `UNSTABLE`, 18:57Z |
| 3. Title edit | again, same event | blocked beside a green pass | `BLOCKED`, 19:00Z |
| 4. Close and reopen | again | still blocked | `BLOCKED`, 19:05Z |
| 5. New commit | protected-labels, no | not blocked | `UNSTABLE`, 19:09Z |
| 6. The same title edit | gate-signal again, but it is not the host | not blocked | `UNSTABLE`, 19:12Z |

Raw notes: `blocked-prs-phase-1.log`.

## Phase 2: results of the release App keep counting
Done on 2026-12-27, 20:51Z to 21:11Z, on drill [PR 135](https://github.com/wimdotgg/groundwork-drill/pull/135) into `epic/109`, after visit 2 of #401 (step 8.17 there). Before it: both rulesets asked for Gate from App 5796650 alone, `epic/109` stood at 930d0f20, no thread was open. The expected result was written down first; each state was read twice, 2 minutes apart. `UNSTABLE` means not blocked, as in phase 1.

| Step | Ran again | Gate (epic), from the App, always in its one suite | State, both readings | As planned |
|---|---|---|---|---|
| 1. New commit | nothing | [pass](https://github.com/wimdotgg/groundwork-drill/runs/161321841087) 20:51Z | `UNSTABLE` | yes |
| 2. Comment review | signal, gate-signal, for the review | [pass](https://github.com/wimdotgg/groundwork-drill/runs/161323288312) 20:55Z | `UNSTABLE` | yes |
| 3a. A title that Gate refuses | gate-signal, pr-metadata | [refusal](https://github.com/wimdotgg/groundwork-drill/runs/161324666788) for the title, 20:59Z | `BLOCKED` | yes |
| 3b. The right title again | the same two | [pass](https://github.com/wimdotgg/groundwork-drill/runs/161326321003) 21:03Z | `UNSTABLE` | yes |
| 4. Close and reopen | all five workflows | [pass](https://github.com/wimdotgg/groundwork-drill/runs/161328133615) 21:08Z | `UNSTABLE` | yes |

At 3a the refusal was the only required check; rules, base and threads had not changed.

**The same on `main`** (step 8.18): the title of drill [PR 138](https://github.com/wimdotgg/groundwork-drill/pull/138) was edited at 20:51:36Z after its pass. `gate-signal` ran again, the App posted a new [pass](https://github.com/wimdotgg/groundwork-drill/runs/161322226647) in the same suite at 20:52:50Z, and the PR read `CLEAN` at 20:53:15Z and 20:55:02Z. It then merged.

So each new result of the App counted, also after a repeat of the workflows. Raw notes: `blocked-prs-phase-2.log`. No second vendor has read these results yet.

**Not shown:** a merge queue with results of the App.

## What follows
- Once Gate decides in `groundwork`, only the release App posts it. The App had exactly one suite on each of the four heads read since it got one, also across an edit, a review and a reopen.
- #389: a clean phase 2 was a condition, and it is met. The way back is safe: the old checks are job checks, which GitHub puts into the right suite.
- #400 has corrected `cutover-gate.md`, #408 adds the sentence to spec 7.2, #598 and #609 do not build on the unproven claim.
- Until then, and wherever the stand-in posts with the workflow token: no label, no title edit and no reopening on a PR that Gate has passed. Each can start the host again, and then only a new commit helped.
