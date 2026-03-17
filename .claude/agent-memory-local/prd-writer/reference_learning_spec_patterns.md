---
name: Learning spec patterns and constraint combinations
description: Common patterns found in FITA course learning-spec.json files — persistence types, API types, forbidden features, and PRD structure observations
type: reference
---

## Persistence layer patterns observed

The `allowed_persistence` field in tech_constraints drives the Tech Notes section and phase structure. Patterns so far:

- **Multi-phase persistence progression**: Some specs allow multiple persistence types (e.g., localStorage + json-file + supabase), which maps cleanly to Phase 1 / Phase 2 / Phase 3 feature sections. Each phase migrates to the next storage tier.
- **localStorage only**: Single-phase or simple apps. Tech Notes stays simple — just "saved in the browser's built-in memory."
- **json-file**: Used as a middle tier between localStorage and a database. Good for "works anywhere the app runs, not browser-bound."
- **supabase**: Introduced as a hosted database. Always frame as "more power = more setup and more breaking points."

## API patterns

- `"allowed_apis": ["none"]` — no external calls at all. All logic (calculations, aggregations) must happen inside the app. Do NOT reference REST APIs, fetch(), or any external service in Tech Notes or features.
- When APIs are none, explicitly call this out in Tech Notes: "No external APIs are used."

## Forbidden features — plain-English rewrites that work well

- "Any external API call" → "Calling external APIs (such as weather services or health platforms)"
- "LLM integration" → "AI or 'smart' tips powered by a language model"
- "User authentication or multi-user accounts" → "User accounts or login — only one person uses this app"
- "Push notifications or reminders" → "Push notifications or bedtime reminders — the app does not send alerts of any kind"
- "Syncing data across devices without an explicit database phase" → "Automatic syncing across devices — even in Phase 3, not set up as a multi-user sync service"

## PRD structure observations

- When `max_phases` is 3, use Core Features (MVP), Phase 2 Features, and Phase 3 Features sections.
- When `max_phases` is 1 or 2, collapse into Core Features + Phase 2 Features (or just Core Features).
- Testing Checklist must have exactly one check per Core Feature — count carefully before writing.
- The spec's `mvp_features` list maps almost 1:1 to Core Features. Rewrite them as verb-first sentences starting with "Display", "Calculate", "Save", "Allow", etc.
- `stretch_features` with "(Phase 2)" and "(Phase 3)" labels map directly to Phase 2 and Phase 3 feature sections.
- `scope_warnings` are not features — they inform the Out of Scope section. Cross-reference with `forbidden_features` to make sure everything is covered.

## Sleep Tracker app (Module 2, demo)

- Primary concept: data persistence (localStorage → JSON file → Supabase)
- No APIs at any phase
- Single user, single device
- Natural data shape: date + bedtime + wake time → hours slept (good for showing structured data mapping to DB rows)
- Phase 3 includes a simple chart — built without third-party chart libraries (scope warning in spec)
- PRD written to /Users/brendanmichaelbrown/Desktop/app-automator/apps/sleep-tracker/prd.md
