---
name: Module 1 tech constraints pattern
description: Module 1 specs use no persistence and no APIs — all app state lives only in the browser during a single session
type: reference
---

Module 1 apps have `allowed_persistence: ["none"]` and `allowed_apis: ["none"]`.

This means:
- No localStorage, no files, no databases
- No fetch calls, no external APIs, no LLM calls
- All data lives only in browser memory during the active session
- Closing the tab destroys all state — this is intentional and is the module's defining constraint

**How to apply:** Every Core Feature and Phase 2 Feature must be achievable with in-memory, in-browser logic only. Any feature that implies saving or fetching goes to Out of Scope.

Plain-English phrasing that works well for Tech Notes:
- "No data is saved anywhere. Every session starts completely fresh."
- "The app makes no API calls. All [content] is hardcoded directly in the app's files."
- "All logic runs in the browser on the user's machine. Nothing is sent to a server."
