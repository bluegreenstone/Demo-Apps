---
name: Language Learning App prompt-sequence patterns
description: Patterns and decisions from generating the Language Learning App prompt sequence — Module 3 capstone, LLM API + localStorage + deployment
type: project
---

## App profile

Module 3 capstone. All three course skills converge: LLM API integration, API key security, localStorage persistence, cost awareness, and deployment. This is the first app in memory that requires deployment as a required phase (tech_constraints.deployment_required: true).

## Phase-to-feature mapping used

- Phase 1 (MVP): Language selector, LLM API call (5 words), word cards (word + translation + sentence), mark-as-learned toggle, localStorage persistence, progress counter. 6 prompts.
- Phase 2 (Richer Learning Tools): Difficulty filter, custom word lookup, quiz mode. 5 prompts.
- Phase 3 (Deployment): Pre-deployment checks, spending limit setup, deployment, production debugging, final checkpoint. 5 prompts.

## Key structural decisions

**Security bundled with API connection (Prompt 1.2):** API key security was attached to the API connection prompt, not as a separate later step. This prevents learners from connecting the API first and "adding security later," which is the primary scope warning in the spec.

**Deployment gets its own phase (Phase 3):** Because tech_constraints.deployment_required is true and because the spec explicitly calls out environment variable setup on the hosting platform as a required step, a full deployment phase with 5 prompts is justified. Phase 3 is not just "ship it" — it includes spending limits, pre-deployment checks, and a production-specific debugging prompt.

**Spending limit before deployment (Prompt 3.2):** Placed as a required step before the deploy prompt, not after. The course spec warns about runaway API costs; making the spending limit a gate before going live enforces the lesson rather than mentioning it after the fact.

**Quiz mode isolation (Prompt 2.3):** Explicitly required that quiz mode not reset learned/not-learned status. This is the most common cross-feature regression in toggle-state apps. Stating it in the prompt prevents the bug rather than debugging it later.

## Effective phrasings discovered

- "The browser's built-in storage" works for localStorage; the parenthetical "(the kind that keeps data between sessions)" is useful for first introduction but can be shortened in later prompts.
- "Surprise bill" is more motivating than "unexpected charges" for the cost-awareness prompt.
- "Walk me through exactly how to do this in the OpenAI dashboard — I want to see the steps, not just a description" prevents the agent from giving a vague summary instead of actionable steps.
- "Works locally but fails on the deployed site" is the canonical phrasing for the most common deployment failure — missing environment variable on hosting platform. Include this explicitly in the Phase 3 debugging prompt.
- "Not in the code" used twice (Prompt 3.1 and 3.3) for API key security — once for pre-deployment check, once for the deploy step itself. Repetition is intentional.

## Debugging prompt patterns for LLM + deployment apps

- Phase 1 debugging: three-symptom list (button does nothing, refresh resets progress, counter wrong). Each symptom paired with its likely location (not cause — just enough to orient the agent's diagnosis).
- Phase 2 debugging: cross-feature regression risk. Difficulty filter sending incorrect value to AI; custom lookup silent failure; quiz mode overwriting learned state. These are the three highest-probability regressions in this app type.
- Phase 3 debugging: "works locally, fails in production" is the entire framing. The production-specific failure pattern (missing hosting-platform environment variable) must be named explicitly — learners will assume it's a code bug and chase the wrong thing.

## Common learner mistakes specific to this app type

- Hard-coding the API key directly in visible code: framed as "anywhere a visitor could see" to make the risk concrete, not just a rule.
- Setting a spending limit after deployment: the sequence gates deployment on spending limit setup to prevent this.
- Deploying without setting the environment variable on the hosting platform: the most common production failure. Named in both Prompt 3.1 (pre-deployment check) and Prompt 3.4 (production debugging).
- Adding audio pronunciation: tempting scope creep that introduces a second paid API. Not addressed in prompts, but documented in spec scope_warnings.
- Asking for a spaced-repetition algorithm: explicitly warned in scope_warnings. Prompt 1.3 uses only a simple toggle to prevent this.

## Prompt counts per phase

- Phase 1: 6 prompts (mini-PRD + layout, API + security, learned toggle + progress, persistence, debugging, versioning)
- Phase 2: 5 prompts (difficulty filter, custom lookup, quiz mode, debugging, versioning)
- Phase 3: 5 prompts (pre-deployment checks, spending limit, deploy, production debugging, final checkpoint)
- All phases within 4–6 rule.

## Module 3 capstone notes

This app is unique in that the LLM is both the build tool (used to write the code) and a live feature inside the running app (called on every "Get New Words" click). The course spec calls this distinction out explicitly (instructor_talking_points[1]). The annotation for Prompt 1.2 addresses this distinction.

The deployment phase here is longer and more instruction-heavy than for other apps because API key security in production is a first-principles lesson, not just a deployment convenience.
