---
name: Touch Typing App — Project Overview
description: Key facts about the Touch Typing app structure, versions, and PRD features for testing reference
type: project
---

Two-version app built as a FITA course demo. Single HTML file per version, no server required — opens via double-click in browser.

**Why:** Teaches learners the full cycle from idea to working app with visible iteration.

**How to apply:** When generating tests for future versions, remember the app is entirely self-contained in one HTML file with no build step. Setup instructions are always "double-click index.html".

## v1 — Phase 1 MVP
PRD features: single fixed passage, character-by-character green/red highlighting, blinking cursor at current position, no-skip-ahead enforcement, results screen (WPM + accuracy), Try Again button that fully resets.

## v2 — Phase 2 Enhancements
PRD features added: passage selection screen (6 passages), difficulty filter (Short/Medium/Long + All), live WPM counter during typing, confetti animation on results, bug fix for WPM counter carrying over between passages.

## Autonomous additions in v2 (not flagged in build log, noted in tests.md)
- Back link on typing screen (logical necessity for selection screen, not explicitly spec'd)
- Character count on passage cards (minor extension beyond PRD preview requirement)
- "All" as a fourth filter option (PRD only specified Short/Medium/Long)
