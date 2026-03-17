---
name: Flashcards throughline app spec patterns
description: Observations from the Flashcards learning-spec.json — a Module 1 no-persistence, no-API throughline app that evolves across three modules
type: reference
---

The Flashcards app is the FITA course's primary throughline app. It appears across Modules 1–3 with a single learning-spec.json that covers all phases.

**Spec location:** `/Users/brendanmichaelbrown/Desktop/app-automator/apps/flashcards/learning-spec.json`
**PRD location:** `/Users/brendanmichaelbrown/Desktop/app-automator/apps/flashcards/prd.md`

**Module 1 constraints (PRD scope):**
- Persistence: none (forbidden in M1 — "persistence not introduced until Module 2")
- APIs: none (forbidden in M1 — "APIs not introduced until Module 3")
- Pure browser HTML/CSS/JS, no frameworks

**Phase evolution pattern:**
- Phase 2 adds: localStorage + JSON file export/import
- Phase 3 adds: Supabase database + LLM API for auto-generating cards

**Recurring forbidden features (reusable plain-English rewrites):**
- User accounts → "requires authentication infrastructure beyond course scope"
- Sharing decks → "requires user identity and a multi-user database"
- Real-time sync → "requires a backend server"
- Payment processing → "explicitly beyond course ceiling"
- Spaced repetition → "complex stateful logic that obscures core concepts"
- Images/audio on cards → "requires file hosting infrastructure not covered"
- Leaderboards → "requires user identity and persistent score database"
