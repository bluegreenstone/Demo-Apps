---
name: Trivia Game App module knowledge
description: Patterns, decisions, and teaching scenarios from the Trivia Game App (Module 3, Videos 3.1-3.3) instructor guide
type: project
---

## Module Overview

- App: Trivia Game App (single-player, browser-based)
- Module: 3, Videos 3.1–3.3
- Primary concept: Consuming a free external API (opentdb.com) to populate app content dynamically
- Secondary concepts: localStorage persistence, API failure modes, scope discipline (no user accounts, no paid APIs)
- Phases: 2 (Phase 1 = MVP, Phase 2 = Persistence and Challenge)
- Tech: Single HTML file, no server, no API key required

## Key Teaching Moments That Worked

**"API is just a URL"** (after Prompt 1.1): Open the opentdb.com API docs in a pre-loaded browser tab. Point at the URL with query parameters. Say: "This is all an API call is — a URL that returns structured data. No special software. No credentials. Just a URL." Fastest demystification available for non-technical learners.

**Graceful degradation on missing fields** (after Prompt 2.5): The Open Trivia Database does not return explanation fields. The correct on-camera outcome is silence — no blank box, no error, no "undefined." Point at the absence of content and say: "No text appeared, and that is exactly right. The app handled a missing field gracefully." Silence should be highlighted as correct behavior, not apologized for.

**localStorage persistence visceral proof** (after Prompt 2.1): Close the browser tab on camera. Reopen the app. Point at the "All-Time Best" banner on the start screen showing the saved score. The tab-close-and-reopen sequence is the most concrete possible proof that localStorage works.

## Predictable Bugs and Recovery

**Timer not stopping on answer click** (Prompt 2.4 context): This bug is near-certain any time a timer is combined with an event-driven answer. The v2 build log confirms it was intentionally introduced. If the AI happens to write it correctly on first try, send the debugging prompt anyway as a preventive check. Say: "The AI wrote this correctly on the first try. We're still sending the debugging prompt because this pattern is common."

**API down during filming**: Check `https://opentdb.com/api.php?amount=10&category=9&difficulty=medium&type=multiple` before every recording session. If the service is down, do not attempt to film through it — use the finished v2/index.html for narration. Say: "The trivia service seems to be having a moment right now. This is exactly what our error screen was built for." Never apologize; frame it as a live demo of the error handling.

**Answer feedback colors faint on compressed recording**: Increase browser zoom to 125–150% before retaking. Say: "On your screen this will be very clear."

**localStorage pre-populated from prior take**: Clear it via DevTools > Application > Local Storage before filming Phase 2. If it happens on camera, open DevTools and clear it live — this models the DevTools workflow as a bonus teaching moment.

## Scope Discipline Patterns

The forbidden features list in learning-spec.json maps directly to learner temptations:
- "Add player names to the leaderboard" → requires user accounts → ruled out by "Do not show player names" in Prompt 2.3
- "Switch to a richer paid API" → requires API key security and env vars → out of scope; address if learner asks
- "Add AI-generated hints" → LLM API integration introduced in Video 3.4, not here
- Narrate the rule before the prompt that enforces it: "I have a specific constraint here, and I'm going to put it right in the prompt."

## Pre-filming Checklist Items Specific to This Module

- Clear localStorage (DevTools > Application > Local Storage) before filming Phase 2 high score demo
- Test-visit the opentdb API URL before every session (10-second check prevents a ruined take)
- Pre-load the opentdb.com API config page (`https://opentdb.com/api_config.php`) in a browser tab — used for the teaching moment after Prompt 1.1; open it only at that moment
- Show v2/index.html (finished app) at the very start before any prompts — learners need to see the destination
- No API key needed — explicitly state this; prevents time lost looking for configuration steps that don't exist

## Learner Handoff Reference

Assessment app named in handoff: Weather Dashboard (fetches from Open-Meteo API, saves last searched city in localStorage). The handoff script explicitly names it and maps it to the two Module 3 concepts the learner just demonstrated.
