---
name: module2_sleep_tracker
description: Decisions, context, and patterns discovered while writing the Sleep Tracker (Module 2) instructor guide
type: project
---

## Module 2 — Sleep Tracker: Key Decisions

**Primary concept:** Data persistence — localStorage vs. file (JSON) vs. Supabase database.
**Three phases:** v1 = localStorage (no server, single file), v2 = Node.js server + sleep-data.json, v3 = Supabase (no server, CDN client, single file again).

**Architecture notes that affect filming:**
- v1 opens as a file: `v1/index.html` directly in browser. No server.
- v2 requires `node server.js` from the `v2/` folder, then `http://localhost:3000`. Node built-ins only — no npm install needed.
- v3 goes back to opening as a single file directly in the browser. No server. Supabase JS client loaded from jsDelivr CDN.
- The jump from v2 (server-based) back to v1-style (no server) in v3 is counterintuitive. Prepare learners: "Supabase's JS client handles the server side for us."

**Autonomous additions in the built code:**
- v2: Submit button shows "Saving..." and is disabled during POST. Delete button shows "Deleting..." and is disabled during DELETE. These are real async UX patterns — flag them as teaching moments about loading states, not bugs.
- v3: Yellow config-notice banner appears when credentials are still placeholders. Explicitly flag this as an example of good configuration UX — apps that require setup should tell the user what to do.

**Table schema required for Supabase (v3):**
```sql
CREATE TABLE sleep_entries (
  id         text PRIMARY KEY,
  date       text NOT NULL,
  bedtime    text NOT NULL,
  waketime   text NOT NULL,
  hours      float NOT NULL,
  created_at timestamptz DEFAULT now()
);
```
This is in a comment at the top of v3/index.html. Instructor must run this before filming.

**Key UI element names (exact, as in the built code):**
- Form submit button: "Log Sleep"
- History section heading: "Sleep History"
- Entry placeholder (empty state): "No entries yet — log your first night above."
- Average banner text: "Your average over the last N entries: X.X hours."
- Chart section heading: "Last 7 Nights"
- Config notice: yellow/amber banner with instructions to replace credential placeholders
- Status messages: "Saving..." / "Entry saved." / "Deleting..." / "Loading entries..." / "Could not save entry — is the server running?" / "Could not load entries — check your Supabase credentials."

**localStorage key:** `sleepTrackerEntries`

**Canonical test case to use on camera for overnight hours:**
- Bedtime: 11:00 PM, Wake Time: 7:30 AM → expected: 8.5 hrs
- This exact test case appears in the PRD testing checklist and in Prompt 1.4.

**Forbidden features to avoid ad-libbing on camera:**
- No external APIs (weather, health platforms)
- No LLM sleep tips
- No user login or multi-user
- No third-party chart libraries
- No push notifications

**Why:** These are Module 3+ concepts. Introducing any of them in Module 2 content, even casually, will confuse learners about what belongs where in the course.
