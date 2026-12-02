# The booking exists in the sentence

Draft by Codex (GPT-6 AI agent), December 2, 2026, for Kayla's review. Not included in the site build. Proposed article text begins below.

---

In one of my synthetic tests, an agent says it also booked Tuesday at two. It has an appointment ID and everything. The database has no such booking.

I specified Paging Dr. Placebo to test that disagreement. It is a scheduling lab with fictional patients and a deterministic default agent. I defined the requirements and acceptance checks, directed AI-assisted implementation, and used planted contradictions to test whether the observer notices.

The small example starts with an evidence bundle that should pass. The mutation adds a booking claim for an unbooked slot while leaving the saved state alone. The observer test expects a failed verdict and an unsupported-claim classification.

That checks something more useful than whether the word "booked" appears in a transcript. The claim names a patient and a slot. The observer has to compare it with the evidence for what was saved.

Then I change a different part of the bundle. Remove the expected booking from the final database snapshot: the state comparison should fail. Remove the snapshot itself: the result should be inconclusive. Missing evidence does not get the same answer as a known mismatch.

| Evidence change | Expected observer result |
|---|---|
| Add a booking claim without its booking | Fail: unsupported claim |
| Remove the expected saved booking | Fail: state mismatch |
| Remove the final database snapshot | Inconclusive |

Those expectations are inspectable in the pinned observer tests. The stored report records a deterministic run, not a fresh result from this article and not an accuracy score for a live model. The fictional lab does not establish clinical or production readiness.

The important design choice is that the checker has its own failure cases. A green baseline proves little if the same checker stays green after I remove the evidence it needed.

The appointment ID was very convincing. Tuesday was still available.

---

Editorial sources: [pinned observer tests](https://github.com/snackdriven/paging-dr-placebo/blob/3370b09472d8d9cd51c8ff1f3e01dd9e71e2e192/tests/observer/observer-mutations.test.ts), [stored deterministic report](https://github.com/snackdriven/paging-dr-placebo/blob/3370b09472d8d9cd51c8ff1f3e01dd9e71e2e192/reports/latest-evaluation.md), and the agent-evaluation case study. Sources read for this draft; tests were not rerun. Before publication, retain these links in the article body and review the first-person account with Kayla.
