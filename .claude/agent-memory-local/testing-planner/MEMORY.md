# Testing Planner Memory Index

## Pattern Libraries
- [flashcard-app-patterns.md](flashcard-app-patterns.md) — Testing patterns, edge cases, and autonomous addition notes specific to flashcard-type apps
- [vocab-app-patterns.md](vocab-app-patterns.md) — Testing patterns, critical checklist, and autonomous addition notes for the Language Learning (Vocab Builder) app (v1/v2/v3)
- [universal-edge-cases.md](universal-edge-cases.md) — Edge cases that apply across all FITA app types (expanded with vocab-app findings)
- [reference_fita_testing_patterns.md](reference_fita_testing_patterns.md) — Consolidated patterns: trivia/quiz-specific checks, localStorage persistence patterns, common autonomous addition types, frequently undertested PRD features

## App-Specific Project Context
- [project_trivia_game.md](project_trivia_game.md) — Trivia Game v1/v2 feature scope, no autonomous additions in either version; localStorage keys for persistence
- [project_sleep_tracker.md](project_sleep_tracker.md) — Sleep Tracker v1/v2/v3 architecture (localStorage → file server → Supabase), setup requirements per version
- [project_touch-typing.md](project_touch-typing.md) — Touch Typing v1/v2 feature scope; unspecced additions include back link, character count on cards, "All" filter option; no ⚠️ flags in build log but additions exist

## Sleep Tracker — Testing Reference
- [reference_autonomous_addition_patterns.md](reference_autonomous_addition_patterns.md) — Recurring autonomous additions (loading states, config banners, graceful degradation) and decision framework
- [reference_prd_features_undertested.md](reference_prd_features_undertested.md) — PRD features easy to miss: sort order, overnight hours math, average caps, chart limits, date/time display, cross-restart persistence
- [reference_edge_cases_universal.md](reference_edge_cases_universal.md) — Universal edge cases: empty forms, double-clicks, refresh, mobile viewport, server disconnect
