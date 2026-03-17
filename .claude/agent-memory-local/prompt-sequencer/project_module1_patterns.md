---
name: Module 1 Prompt Sequencing Patterns
description: Reusable patterns for generating prompt sequences for Module 1 apps (no persistence, no APIs, max 2 phases).
type: project
---

**Core Module 1 constraint:** No data persistence of any kind (no localStorage, no database, no API calls). Every session starts fresh. This is the defining rule and should be stated explicitly in Prompt 1.1.

**Phase 1 structure that works well:**
1. Mini-PRD prompt with goal + interaction + layout + hardcoded content + explicit "no saving" statement
2. Refine the single most complex behavior (for typing apps: character highlighting)
3. Specify the output screen with exact formulas for any calculated values (WPM, accuracy, scores)
4. Debugging prompt describing a reset/state-clearing issue (the most common failure point in simple interactive apps)
5. Versioning checkpoint before Phase 2

**Phase 2 structure that works well:**
1. Add a selection/choice screen (the first new surface)
2. Add a live/secondary display element that co-exists with existing elements
3. Add a filter or modifier to an existing screen
4. Add a cosmetic animation with behavioral guardrails (plays once, doesn't obscure content)
5. Combined debugging + versioning prompt to close the phase

**Prompt phrasing patterns that remove jargon:**
- "saves anything" instead of "persistence" or "localStorage"
- "the moment I press the matching key" instead of "on keydown event"
- "every second or so" instead of "polling interval" or "setInterval"
- "clears all character colors" instead of "resets component state"
- "as if the page had just loaded for the first time" — reliable reset description non-technical learners understand immediately
- "mark this as a stable version" instead of "commit" or "checkpoint" when the tool context is ambiguous

**Common learner mistakes to annotate in every phase:**
- Bundling multiple features in one prompt (causes partial builds)
- Skipping versioning between phases (no fallback when Phase 2 breaks Phase 1)
- Specifying a suspected code cause in a debugging prompt rather than describing symptoms
- Omitting formulas for calculated outputs (AI picks arbitrary conventions)

**Forbidden feature handling for Module 1:**
- If a PRD mentions saving scores or history: explicitly state "no saving" in Prompt 1.1 and omit it from all prompts
- If a PRD mentions selecting from a large library: defer to Phase 2 and hardcode content in Phase 1
- Never mention localStorage, database, API, or any framework name in any learner-facing prompt

**Debugging prompt trigger pattern:**
The most reliable Phase 1 debugging target is the reset/restart behavior. State machines that govern "typing in progress" vs "completed" are frequently buggy after restart in first-build AI apps. Describe: what the user sees after clicking restart, what they expected to see, and note that results still reflect old data.

**Why:** Generated during Touch Typing app sequence (2026-03-16). Module 1 is the simplest module and sets learner expectations for all future modules. Patterns here should be consistent across all Module 1 apps.

**How to apply:** Use as a checklist when drafting any Module 1 prompt sequence. Cross-check every prompt against the "no persistence" constraint before writing the file.
