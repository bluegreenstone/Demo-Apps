---
name: Trivia Game App — Project Context
description: Key facts about the Trivia Game app structure, versions, and testing decisions
type: project
---

Two-version trivia game app at `/apps/trivia-game/`. Each version is a single self-contained `index.html` file.

**v1 features (Phase 1 — MVP):** Start screen with category/difficulty dropdowns, live question fetch from opentdb.com (10 questions), 4-answer multiple choice, green/red answer feedback with 1.5s delay before advancing, live score badge, results screen with final score, API error screen with "Try Again" button.

**v2 features (Phase 2 — Persistence and Challenge):** All v1 features plus: 15-second countdown timer per question (color: indigo > 10s, amber 10–5s, red ≤ 5s), timer stops immediately on answer click (bug fixed in Prompt 2.4), localStorage persistence for all-time best score (shown on start and results screens), localStorage persistence for last 5 recent scores (shown on results screen, newest first), "New all-time best score!" message on results when score beats prior best, wrong-answer explanation box (silently skipped — OTDB API does not provide explanation fields).

**No autonomous additions in either version.** The "New all-time best score!" message was logged by the builder as a display decision implied by the PRD, not flagged as autonomous.

**Why:** Useful for understanding scope boundaries when writing future tests or reviewing the app.
**How to apply:** When generating tests for this app, reference this summary to confirm PRD feature coverage without re-reading all source files.
