---
name: language_learning_app_build
description: Build notes and architecture decisions for the Language Learning (Vocab Builder) app in the FITA course
type: project
---

App built at: /Users/brendanmichaelbrown/Desktop/app-automator/apps/language-learning/

**Why:** Demonstrates Phase 1–3 FITA course progression: layout → AI wiring → richer tools → deployment.

Architecture: Node.js/Express server + static public/index.html. This is required because the API key must never appear in browser-accessible code (explicitly stated as a hard constraint in both the PRD and Prompt 1.2).

**How to apply:** Any FITA app that uses an external API key must use this server-proxy pattern, not a plain HTML file. Classify these as "Module 3" apps requiring a simple Node.js start command.

Versioned checkpoints:
- v1/ — MVP: language picker, AI word fetch, mark-as-learned toggle, localStorage persistence
- v2/ — Richer tools: difficulty filter, custom word lookup (/api/lookup endpoint), quiz mode
- v3/ — Production-ready: mobile touch targets (44px min), iOS zoom fix (1rem font-size on inputs), CORS headers, /health endpoint, input length limits, deployment guide (Railway recommended)

Key implementation patterns used:
- Quiz mode via CSS class toggle on container (.quiz-active), not DOM re-render — preserves learned state safely
- Learned state in a Set of indices, serialized to localStorage as JSON array
- AI prompt instructs model to return bare JSON array/object (no markdown fences) for reliable parsing
- gpt-4o-mini model — fast, cheap, accurate for vocabulary generation
- Level descriptions injected into prompt (not just "Beginner" label) for consistent difficulty output
