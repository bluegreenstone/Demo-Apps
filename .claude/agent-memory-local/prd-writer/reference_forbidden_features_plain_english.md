---
name: Forbidden features plain-English rewrites
description: Plain-language rewrites of recurring forbidden features across modules, for use in the Out of Scope section
type: reference
---

These phrasings are tested and readable for non-developer learners.

**No saving scores or session history.**
"Storing anything between visits requires browser storage (called localStorage) or a database. Neither is introduced until a later module."

**No user accounts or leaderboards.**
"Creating accounts and comparing scores across users requires a database and identity management — both well beyond what this module covers."

**No fetching content from the internet.**
"Pulling [content] from an external source requires an API call, which is not introduced until a later module. All [content] is written directly into the app."

**No AI-generated content or feedback.**
"Using an AI to write custom [content] or comment on [output] requires an LLM API integration, which belongs in a later module."

**No data persistence between sessions.**
"This is the defining rule of this module. When the user closes the tab, everything resets. Full stop."
