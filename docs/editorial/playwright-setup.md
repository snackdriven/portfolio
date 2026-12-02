# The setup failed, which was an improvement

Draft by Codex (GPT-6 AI agent), December 2, 2026, for Kayla's review. Not included in the site build. Proposed article text begins below.

---

A test that never reaches the screen can still tell you something useful. It needs to tell you what failed first.

In July, I specified changes to shared end-to-end test setup so missing or broken modules failed immediately. Retries stayed available for transient database-connection failures. A missing module was not going to improve because we asked again.

This was part of my Playwright work on healthcare workflows. Before a browser can test an intake, the right data has to exist in the right place. I worked on GraphQL seeding, safeguards against production writes, and project dependencies so tests that needed that data waited for it. Other projects could run in parallel; some needed one worker.

The configuration could be valid and still describe the wrong environment. In October, review of a seed-write guard made it check the selected tenant rather than trusting the requested argument. I also required a build marker to check what the browser actually served. The place we intended to test and the place we reached had to agree.

AI helped implement the changes. My work included defining the expected behavior, directing the changes, and checking the result through testing and engineering review. The shared setup changes and their testing documentation reached the repository. That is the result I can support; I do not have a measured reduction in flaky tests to attach to it.

I want a failed test run to leave me with a smaller question. Did the application break? Did the data fail to arrive? Did setup load something it could not use? Those require different fixes, and another retry can make the distinction harder to see.

The browser deserves to arrive at the right problem.

---

Editorial sources: current portfolio overview, release-readiness case study's Shared QA section, and QA-workflow case study's test-layer section. Exact PR counts and new run claims intentionally omitted. Before publication, reopen the owning shared-setup and tenant-guard changes and attach appropriate public or synthetic evidence; workplace details remain generalized.
