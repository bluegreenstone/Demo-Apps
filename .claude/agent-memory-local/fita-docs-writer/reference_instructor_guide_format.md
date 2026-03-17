---
name: Instructor guide format and section rules
description: Canonical structure and writing rules for FITA instructor-guide.md files
type: reference
---

## Required Sections (in order)

1. Episode Brief — app name, module, videos, one-paragraph summary, ONE thing to walk away with
2. Pre-filming Checklist — exhaustive technical setup, which version to show first, API/key setup
3. Prompt-by-Prompt Narration Guide — one entry per prompt from prompts-learner.md
4. Key Teaching Moments — 2–4 moments mapped to learning-spec.json concepts
5. Common On-Camera Mistakes — failure scenarios with recovery lines
6. Learner Handoff Script — exact words, names the assessment app, references module concept

## Prompt Entry Format (section 3)

Each entry must have:
- **Say:** — what to say before typing (often includes a live demo of the broken state the prompt will fix)
- **Type:** — verbatim prompt from prompts-learner.md, in a fenced code block
- **While waiting:** — estimated duration + narration to fill the wait
- **Highlight:** — specific UI element + action to demonstrate ("click X to show Y" not "show that it works")
- **If it breaks:** — recovery line + follow-up prompt (often sourced from prompts-annotated.md)

## Quality Checks

- Every prompt from prompts-learner.md has a narration entry (count them)
- Episode Brief ONE thing aligns with primary_concept in learning-spec.json
- Pre-filming Checklist covers all external services in prd.md (especially APIs)
- At least 2 teaching moments map to concepts in learning-spec.json secondary_concepts
- Learner Handoff Script names the assessment app by name and references a module concept
- All recovery lines are calm and curious — never flustered, never "let me start over"
- No prompt text modified from source

## Writing Style Rules

- Short sentences in Say: lines — they will be read aloud
- Bold key warnings so they catch the eye mid-scan
- Use exact UI element names from the built app (from tests.md Level 1 cosmetic checks — these name elements precisely)
- Bullet points aggressively; no prose walls
- Handoff Script should be specific to the assessment app, not generic
