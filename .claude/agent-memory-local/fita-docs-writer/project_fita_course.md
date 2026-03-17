---
name: FITA course structure and pipeline
description: Overview of the From Idea to App (FITA) DeepLearning.AI course pipeline and artifact structure
type: project
---

The FITA course pipeline produces these artifacts per app module, in order:
1. learning-spec.json — module number, primary/secondary concepts, tech constraints, forbidden features, scope warnings
2. prd.md — product requirements, features by phase, out-of-scope rules, tech notes, testing checklist
3. prompts-learner.md — verbatim learner prompts, organized Phase 1 / Phase 2 / Phase 3
4. prompts-annotated.md — same prompts with rationale, concept tags, common learner mistakes, failure recovery follow-ups
5. v1/, v2/, and optionally v3/ — each contain the built app file(s), build-log.md (per-prompt decisions), tests.md (L1 cosmetic / L2 functional / L3 edge cases). Three phases appear in three-persistence-layer modules (Module 2).
6. instructor-guide.md — this agent's output; bridges all prior artifacts into a filming-ready guide

**Why:** The docs writer agent must read all prior artifacts before writing — the guide synthesizes all of them. Missing any input produces gaps.

**How to apply:** Always read all six artifact types before drafting. Note any missing files at the top of the output explicitly.
