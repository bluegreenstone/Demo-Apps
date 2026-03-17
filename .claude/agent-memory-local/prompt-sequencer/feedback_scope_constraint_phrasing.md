---
name: scope_constraint_phrasing
description: How to phrase scope boundaries in learner prompts so the AI does not over-build and learners do not skip them
type: feedback
---

Include an explicit scope boundary in the first prompt of every phase. The most effective form is a short sentence that names what NOT to build. Example: "Do not add any features beyond what I described — no charts, no averages, no login screens."

For library/dependency constraints, name the constraint in the feature prompt itself, not in a separate prompt. Example: "Please build this chart directly without using any outside chart package or library."

**Why:** Learners who omit scope constraints get back over-built first drafts that include features from later phases, which breaks phase integrity and confuses the learner about what was supposed to be built in that session.

**How to apply:** Every Phase 1 Prompt 1.1 needs an explicit "do not build" line. Any prompt touching a feature with a known scope trap (charts, databases, authentication) needs the constraint inline.
