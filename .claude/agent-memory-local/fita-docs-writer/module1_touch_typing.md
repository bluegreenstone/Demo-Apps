---
name: module1_touch_typing
description: Context and decisions from the Touch Typing Practice app (Module 1) instructor guide
type: project
---

# Touch Typing Practice — Module 1 Instructor Guide

**Status:** instructor-guide.md written and saved at `/Users/brendanmichaelbrown/Desktop/app-automator/apps/touch-typing/instructor-guide.md`

**App role:** demo (instructor builds on camera; learner builds the same app as their assessment)

**Why:** Module 1's primary concept is MVP scoping — deciding what belongs in Phase 1 vs. what gets cut, writing a structured plan before prompting, and understanding why no-persistence is the defining constraint of the module.

**How to apply:** The Touch Typing guide is the canonical Module 1 template. Its two-phase structure, context-rot transition narration, and checkpoint framing should be replicated in other Module 1 demo guides.

---

## Key artifact facts

- **v1:** Single `index.html`. Document keydown listener, character spans, blinking cursor class, `resetApp()` rebuilds all spans from scratch (safest reset strategy). No persistence.
- **v2:** Single `index.html`. Adds `PASSAGES` array, selection screen, difficulty filter buttons (All/Short/Medium/Long), live WPM via `setInterval`, canvas confetti with `pointer-events: none`, `resetTypingState()` fixes carry-over bug.
- **No API keys, no external services, no localStorage.** The pre-filming checklist is shorter than any later module.
- **Tests.md Level 1 cosmetic checks** are the best source for exact UI element names to use in Highlight callouts.

## Prompt structure decisions

- Prompt 1.1 is the "mini-PRD in natural language" — the episode's biggest teaching moment. Narration should unpack each section of the prompt structure (goal, input, output, layout, constraint).
- Prompt 1.4 is the canonical symptom-description debugging demo. Narration should explicitly contrast "I didn't write 'fix the resetApp function'" with the behavioral description actually used.
- Prompts 1.5 and 2.5 both include checkpointing. Both require "protection before risk" framing (not ritual framing).
- Prompt 2.5 intentionally combines debugging + checkpointing in one prompt — narrate that this is deliberate, not bundling.

## Phase transition narration

Between Phase 1 and Phase 2, open a new chat session on camera. Narrate context rot explicitly: stale history from Phase 1 corrections can misread Phase 2 instructions. The term "context rot" is used in the learning-spec.json secondary concepts — use it by name.

## Autonomous additions from build (worth noting on camera)

- Back link on typing screen (added by AI during Prompt 2.1, not explicitly in PRD) — natural affordance, good teaching moment about AI making reasonable UX decisions.
- Character count on passage cards — minor extension beyond PRD spec.
- "All" filter button as fourth option alongside Short/Medium/Long — sensible default, but worth verifying this is acceptable in the final product.
