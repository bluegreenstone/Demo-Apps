---
name: PRD features frequently undertested in FITA apps
description: Features from learner prompts that are easy to overlook when writing test plans
type: reference
---

Features from FITA PRDs that are easy to miss in an initial test draft:

1. **Sort order** — PRDs often specify "newest at top." Test that submitting a second entry pushes the first one down, not up.

2. **Hours calculation for overnight sleep** — Sleep tracker apps must handle bedtime before midnight / wake time after midnight. Always include a specific test with 11 PM bedtime and 7:30 AM wake time expecting 8.5 hrs.

3. **Average caps at N entries** — When a "last N entries" average is specified, test the boundary: add N+1 entries and confirm the count in the banner stays at N.

4. **File/DB persistence survives app restart** — Not just browser refresh, but full server restart (v2) or browser close-and-reopen (v3). These are different from simple page refresh.

5. **Cross-browser data sharing (cloud versions)** — v3-type apps store data in the cloud; opening in a second browser should show the same data. This is a key teaching moment about cloud vs. local storage.

6. **Chart respects max entry count** — When a chart shows "last N entries," adding entry N+1 should drop the oldest bar, not expand to N+1 bars.

7. **Date display format** — PRDs may specify a human-readable date format ("March 15, 2026"). Test that the stored YYYY-MM-DD format is displayed correctly, not in raw ISO form.

8. **12-hour vs 24-hour time display** — Apps that store in 24-hour format but display in 12-hour AM/PM should be tested with times like 1:00 PM (13:00) and 12:00 AM (midnight) to catch formatting bugs.
