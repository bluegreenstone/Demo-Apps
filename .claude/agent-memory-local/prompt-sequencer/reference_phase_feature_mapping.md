---
name: phase_feature_mapping_module2
description: How MVP and stretch features from learning-spec.json map to prompt phases for Module 2 (data persistence) app types
type: reference
---

For Module 2 apps, the phase structure follows the storage tier progression defined in tech_constraints.allowed_persistence.

Standard mapping pattern:
- Phase 1: All mvp_features from learning-spec.json, plus localStorage persistence. Scope boundary prompt required in Prompt 1.1. Debugging prompt targets delete behavior or calculation edge cases. Versioning checkpoint at end.
- Phase 2: stretch_features flagged "(Phase 2)" — typically a storage migration (localStorage -> JSON file) plus one display feature (average, summary, filter). Debugging prompt targets the write path of the new storage layer. Versioning checkpoint at end.
- Phase 3: stretch_features flagged "(Phase 3)" — typically a database migration (Supabase) plus one visualization feature (chart, graph). Debugging prompt targets async data loading. Final checkpoint at end.

Learner mistake pattern that recurs: skipping the Phase 2 JSON file tier and jumping to a database. The plain-language framing "plain text file on the same computer" reliably prevents this — "database" is the trigger word that causes the jump.

Chart features (Phase 3) always need an inline no-library constraint because charting is the most common place learners or AIs reach for a third-party dependency before Module 3 has introduced that concept.
