---
name: Flashcards app prompt-sequence patterns
description: Patterns and decisions discovered while generating the Flashcards prompt sequence — useful for future app sequences in the same course
type: reference
---

## Phase-to-module mapping confirmed for Flashcards

- Phase 1 (Module 1): No persistence, no APIs. All 5 MVP features in one mini-PRD prompt, then single-feature refinements, one edge-case prompt, one debugging prompt, one versioning prompt.
- Phase 2 (Module 2): localStorage first (Prompt 2.1), then export (2.2), then import (2.3). Persistence debugging prompt (2.4) covers both save path and load path separately. Versioning prompt (2.5) names both mechanisms explicitly.
- Phase 3 (Module 3): LLM generation (3.1) → guardrail (3.2) → debugging silent failure (3.3) → final versioning summary (3.4). 4 prompts is the right count for Phase 3; 5 would require scope creep.

## Effective prompt phrasings discovered

- Opening a persistence prompt with the painful behavior ("all my cards disappear") before stating the goal matches the instructor talking point about making the problem visceral.
- "Silently in the background" is the right phrase for automatic persistence — prevents the agent from adding an unnecessary Save button.
- Describing file output as "readable as plain text if I open it in a text editor" gives a non-technical learner a concrete acceptance test.
- Using concrete topic examples ("the water cycle," "Spanish vocabulary for food") anchors LLM feature prompts and prevents vague behavior.
- Asking the agent to "prompt me for where to put it" for API keys models the learner-as-operator relationship without requiring the learner to know what an API key is.

## Debugging prompt patterns

- Functional debugging prompt (Phase 1): describe the incorrect observed value with a concrete example ("still says Card 3 of 5 when it should be 3 of 4"), name the triggering action (delete), ask agent to diagnose before fixing.
- Persistence debugging prompt (Phase 2): frame as a two-sided check (save path AND load path), ask agent to "walk me through what you find" to model collaborative diagnosis.
- LLM silent failure prompt (Phase 3): describe the visible partial success (spinner fired) AND the missing outcome (no cards appeared) — this localizes the failure between the AI response and the deck update step.

## Common learner mistakes worth emphasizing in annotations

- Vague initial prompt ("make me a flashcard app") — leads to scope drift and unnecessary correction rounds.
- Bundling multiple visual changes in one prompt — makes regression isolation impossible.
- Asking to "fix the localStorage" or "fix the API" when the actual bug is downstream (parse or render step) — agent chases the wrong layer.
- Skipping versioning checkpoints between phases — makes it impossible to attribute regressions correctly after Phase 3 changes.
- Not specifying automatic vs. manual save for persistence — agent defaults to a manual Save button when automatic is intended.
- Not specifying replace-vs-append behavior on import — agent appends imported cards, creating duplicates.

## Prompt counts per phase

- Phase 1: 5 prompts (mini-PRD, flip polish, edge cases, debugging, versioning)
- Phase 2: 5 prompts (localStorage, export, import, debugging, versioning)
- Phase 3: 4 prompts (LLM generation, guardrail, debugging, final versioning)
- All phases within the 4–6 range specified in rules.

## Forbidden feature reminders for Flashcards

- No spaced repetition in any phase (complex state, obscures persistence/API concepts)
- No user accounts or sharing in any phase
- No images/audio on cards
- No score tracking across sessions before Phase 2 (requires persistence)
- No external APIs before Phase 3
