---
name: Trivia Game App — prompt sequence generation record
description: Context and decisions from generating prompts-learner.md and prompts-annotated.md for the Module 3 trivia demo app
type: project
---

Prompt sequences generated on 2026-03-16 for the Trivia Game App (Module 3 demo).

**Phase structure chosen:** 2 phases (max allowed by learning-spec). Phase 1 = MVP (5 prompts), Phase 2 = Persistence and Challenge (6 prompts).

**Key scoping decisions:**
- localStorage introduced in Phase 2 only (high score in 2.1, leaderboard list in 2.3), matching the spec's placement of persistence as a secondary concept
- API error handling placed in Phase 1 (Prompt 1.3) because the spec's primary concept is "consuming a free external API" and failure modes are a core part of that concept (Video 3.3)
- No user accounts, no paid APIs, no LLM features — all forbidden per spec; leaderboard prompt explicitly says "no player names" to preempt scope creep toward user identity

**Debugging prompts:** 1.4 (score not updating), 2.4 (timer continues after answer click)
**Versioning prompts:** 1.5 (MVP checkpoint with 5-item acceptance list), 2.6 (final checkpoint with 6-item regression list)

**Why:** The timer-keeps-running bug (2.4) is a predictable interaction bug when combining a countdown with event-driven answer handling. It was placed in Phase 2 rather than Phase 1 because the timer itself is a Phase 2 feature.
