---
name: Open Trivia Database API reference
description: Key facts about opentdb.com used in the Trivia Game App prompt sequence
type: reference
---

The Open Trivia Database (opentdb.com) is a free public API used in the Module 3 trivia demo app. Key behavioral facts relevant to prompt authoring:

- Questions are fetched via URL parameters (category, difficulty, amount)
- Does not require an API key for basic use — fits the "free external API" module constraint
- Does not reliably include explanation text for all questions — prompts must handle missing fields gracefully
- Can hit rate limits and has maintenance windows — error handling prompts should reference "the trivia service may be temporarily unavailable" rather than blaming the app
- Returns JSON with a results array; the coding agent reads the shape automatically when given the URL
