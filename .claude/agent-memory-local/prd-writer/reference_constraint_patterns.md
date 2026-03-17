---
name: Tech Constraint Patterns Across Modules
description: Common persistence and API type combinations seen in FITA learning specs, and how to handle them in PRDs
type: reference
---

## Observed Patterns

### Multi-phase persistence progression (Module 2 — Sleep Tracker)
- Persistence tiers: localStorage → JSON file → Supabase (3 phases, `max_phases: 3`)
- `allowed_apis`: none. All calculations happen inside the app. No fetch(), no external services.
- Phase structure: Core Features (MVP) + Phase 2 Features + Phase 3 Features sections in the PRD.
- Each phase migrates to the next storage tier — frame Phase 3 (Supabase) as "more power = more setup and more breaking points."
- JSON file plain-language phrasing: "a plain text file that stores structured data — not tied to the browser."
- Supabase plain-language phrasing: "a hosted, cloud database service — the most durable option but requires creating a free project and adding connection credentials."
- When `allowed_apis` is `none`, add an explicit line in Tech Notes: "No external APIs are used."
- The spec's `mvp_features` list maps 1:1 to Core Features; `stretch_features` labeled "(Phase 2)" and "(Phase 3)" map to those sections.
- `scope_warnings` in the spec inform the Out of Scope section — cross-reference with `forbidden_features`.

### localStorage + free-external API (Module 3 — Trivia Game)
- Persistence: browser's local storage only. No files, no databases.
- API: free public REST API (e.g., opentdb.com). No API keys, no billing.
- Plain-language phrasing for localStorage: "the browser's built-in memory"
- Plain-language phrasing for REST API: "the app sends a URL request and gets structured data back in JSON format"
- Key forbidden features in this pattern: user accounts, paid APIs, LLM generation, multiplayer, file/database persistence, payment processing.

### localStorage + LLM API (Module 3 — Language Learning App, capstone)
- Persistence: browser's local storage only. Progress is device/browser specific.
- API: LLM API (e.g., OpenAI). Requires API key, has per-call cost.
- Key additional constraints unique to this pattern:
  - API key must NEVER appear in front-end code — must use env variable + server-side proxy before deployment.
  - Cost awareness required: spending limit on API key, call only on demand (never automatic background calls).
  - Deployment is required (deployment_required: true) — env var setup on host platform is part of Tech Notes.
- Plain-language phrasing for LLM API: "The app calls an AI API (like OpenAI) to generate content on demand."
- Plain-language phrasing for API key security: "The API key must be stored as an environment variable, not written directly into the app's code where anyone can see it."
- Forbidden features unique to this pattern: custom-trained AI models, scheduled server-side jobs (cron), audio TTS as add-on API.
- Testing Checklist note: include an explicit test that the API key does NOT appear in viewable page source — this mirrors the security lesson.

## Plain-English Rewrites for Common Forbidden Features (expanded)
- "User accounts or login" → "No user accounts or login. Creating accounts requires a database, which this app does not use."
- "Paid API" → "No paid APIs. Would require billing setup and secret API keys."
- "LLM-generated content" → "No AI-generated content. Using a large language model is a more advanced integration not covered in this version."
- "File or database persistence" → "No saving to a file or database. Would require backend infrastructure this app does not have."
- "Multiplayer / shared scoreboards" → "No multiplayer or shared scoreboards. Requires user identity and a shared server."
- "Payment processing" → "No payment processing or premium content. Requires payment infrastructure beyond this module's scope."
- "Storing API key in front-end code" → "No API keys written directly into the app's code. Must use an environment variable so the key is never visible to anyone inspecting the page source."
- "Scheduled server-side jobs / cron" → "No automatic scheduled delivery of content. Requires server infrastructure (like cron jobs) not covered in this course."
- "Custom-trained or fine-tuned AI model" → "No custom AI model. The app uses an existing LLM API — it does not build or train its own model."

## API Error Handling Note
When a free external API is in use, always add a note in Tech Notes that the app should show a friendly message if the API is unreachable — this mirrors the instructor talking point about spotting whether a bug is in the app or the external service.
