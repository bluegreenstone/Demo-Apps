---
name: Sleep Tracker app — project context
description: Key facts about the Sleep Tracker FITA app, its three versions, and what each version tests
type: project
---

The Sleep Tracker app spans 3 versions, each saved as a self-contained folder under `apps/sleep-tracker/`.

- v1: Single `index.html`, uses `localStorage` for persistence. Pure client-side. No server needed.
- v2: `index.html` + `server.js` (Node.js, zero npm dependencies). Data stored in `sleep-data.json` on disk. Run with `node server.js`, open `http://localhost:3000`.
- v3: Single `index.html`, uses Supabase JS client loaded from CDN. Requires user to paste their Supabase URL and anon key into the file before use. No server needed. Has a bar chart and weekly average.

**Why:** Each version represents a course phase teaching a different data persistence model (browser storage → file storage → cloud database).

**How to apply:** When writing tests for any Sleep Tracker version, use the appropriate setup instructions for that version's architecture. v1 is one step (open file), v2 requires a terminal command, v3 requires credential configuration before opening.
