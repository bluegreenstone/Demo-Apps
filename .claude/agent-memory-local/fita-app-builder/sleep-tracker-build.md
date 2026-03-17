---
name: sleep-tracker-build
description: Build patterns and decisions from the Sleep Tracker app (all three phases)
type: project
---

## Sleep Tracker App Build Notes

**App path:** `/Users/brendanmichaelbrown/Desktop/app-automator/apps/sleep-tracker/`
**Versions built:** v1 (localStorage MVP), v2 (Node file server + weekly average), v3 (Supabase + bar chart)

### Phase architecture across versions

- v1: Single `index.html`, localStorage persistence
- v2: Node.js HTTP server (`server.js`) with `sleep-data.json` on disk; front-end uses `fetch()`. Zero npm dependencies — uses only Node built-ins (`http`, `fs`, `path`). Start with `node server.js`, visit `http://localhost:3000`.
- v3: Back to single `index.html`; Supabase JS client via CDN (no npm/build). Supabase handles all CRUD.

### Overnight time-range calculation

Standard sleeper goes to bed at e.g. 23:00, wakes at 07:30 the next morning. Naive subtraction gives a negative result.

Fix: convert both times to minutes-since-midnight. If `wakeMins <= bedMins`, add 1440 (24h) to wakeMins before subtracting.
Round to one decimal: `Math.round((wakeMins - bedMins) / 6) / 10`

This pattern is reusable in any app that tracks overnight durations.

### Supabase loading fix pattern (Prompt 3.2 type)

Supabase returns a maximum of 1000 rows by default. A personal-use app with < 1000 rows will never hit this, but the robust fix is pagination:
- Use `.select('*', { count: 'exact' })` to get total count
- Loop with `.range(from, from + PAGE_SIZE - 1)` until `allRows.length >= count`

Order by `created_at DESC` (server-assigned timestamp) not by user-supplied date, to ensure stable ordering when two entries share the same date.

### Bar chart without a library (Prompt 3.3 type)

A pure-HTML/CSS bar chart:
- Container: `display: flex; align-items: flex-end; gap: 6px; height: 100px`
- Each bar column: `flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: flex-end`
- Bar div: `height: Xpx` set via inline style, computed as `(entry.hours / maxHours) * BAR_AREA_PX`
- Minimum bar height of 3px so zero or near-zero values remain visible
- Date label below bar, hours label above bar
- Bars rendered in chronological order (oldest left) by reversing the newest-first slice

### Design decisions

- Dark navy/indigo color scheme (`#0f1117` bg, `#7c6af7` accent) — cohesive and polished
- Config-notice banner in v3 when Supabase credentials are placeholder values; prevents silent failure for non-developers
- Supabase table schema documented in a code comment inside index.html with the exact `CREATE TABLE` SQL
- Weekly average uses the top 7 items from the newest-first array (no date sorting needed)

### "Debug prompt" design approach

Prompts 1.3 (delete not working), 1.4 (overnight hours bug), 2.3 (file not saving), 3.2 (entries missing from Supabase) all describe bugs. The right approach is to build the correct implementation upfront so these bugs never exist — then the debug prompt is a verification pass with no code change needed. When a bug fix is genuinely needed, document the root cause clearly in the build log.
