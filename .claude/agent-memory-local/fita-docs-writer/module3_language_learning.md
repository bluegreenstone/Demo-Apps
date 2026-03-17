---
name: module3_language_learning
description: Context, decisions, and patterns from the Vocab Builder / Language Learning App (Module 3) instructor guide
type: project
---

## Module overview

Module 3 is the capstone. Videos 3.1–3.5. The app is called "Vocab Builder" (Language Learning App). It is a Node.js/Express app with a server-side OpenAI proxy and a single-file front-end (public/index.html). Three-phase build: Phase 1 (MVP), Phase 2 (richer features), Phase 3 (deployment).

**Why:** Combines every skill from the full course into one shipped project — LLM API integration, API key security, localStorage persistence, iterative feature building, and deployment.

**How to apply:** In future conversations about Module 3 content, reference these decisions. If a new module also uses an LLM API as a live feature (not just a build tool), the security and cost patterns here are directly reusable.

## Key architectural decisions in the built app

- **Server-side proxy pattern:** The OpenAI API key lives in `process.env` on the server (Express + dotenv). The browser calls `/api/words` and `/api/lookup` — never `api.openai.com` directly. This is the security architecture the entire module teaches.
- **Model used:** `gpt-4o-mini` — fast, cheap, accurate enough for vocabulary generation. Relevant if discussing cost in future modules.
- **Persistence:** localStorage with three keys (`vocabBuilder_words`, `vocabBuilder_learned`, `vocabBuilder_language`). Full word objects stored (not just IDs) so cards reconstruct on reload without a second API call.
- **Quiz mode implementation:** CSS class toggle (`.quiz-active` on the container, `.revealed` per card) with no DOM rebuild — preserves learned state because no re-render happens.
- **Difficulty filter:** The level label and a concrete description are injected into the AI prompt on the server (not just the bare word "Beginner") because LLMs respond more consistently to explicit criteria than vague qualifiers.
- **Health endpoint:** `/health` returns `{"status":"ok","apiKeySet":true}`. Used as a deployment verification tool in Phase 3 — learners can confirm their env var is set without reading logs.
- **Deployment target:** Railway.app (recommended over Vercel/Netlify for this app because Railway handles Node.js/Express natively; Vercel would require converting endpoints to serverless functions).

## Teaching moments that landed well

1. **API security demo:** Show the Network tab — request goes to `/api/words`, not `api.openai.com`. Then show View Page Source, search for the key string, find nothing. Two-step visual proof.
2. **LLM as live feature distinction:** Named explicitly after Prompt 2.1. The app uses AI to BUILD and also ships AI as a running FEATURE — two different things most tutorials show only one of.
3. **Environment variable "set it twice":** Local `.env` + hosting platform Variables panel. This is the #1 deployment failure mode in the module.
4. **Cost math on camera:** 200–400 tokens per fetch → ~$0.0001 → $5 hard limit = thousands of calls. Makes the spending limit feel protective, not restrictive.

## Scope warnings used in this module (for reference)

- Login system → requires database + session management → out of scope
- Text-to-speech for pronunciation → second paid API → introduces new cost surface
- Spaced-repetition algorithm → too much functional complexity for one session
- Two external APIs chained → multiplies failure points

## Autonomous additions the agent made

- Empty-state message with book emoji (v1) — keep, purely cosmetic
- Enter key shortcut in lookup input (v2) — keep, universal UX convention
- `/health` GET endpoint (v3) — keep and use as a teaching tool in Phase 3

## Debugging patterns specific to this module

- **Button spins but no cards:** Server not running OR API key not in `.env`. Check terminal first, then `.env`.
- **Progress resets on refresh:** localStorage write or read step broken. Open DevTools > Application > Local Storage to diagnose which one.
- **Works locally, fails deployed:** Environment variable not set on hosting platform. Check Variables panel, not the code.
- **Quiz mode clears checkmarks:** Quiz mode and learned state are entangled. Fix: quiz mode should only toggle CSS classes, never touch `learnedSet`.
- **Difficulty not changing words:** Difficulty not reaching the server prompt. Ask agent to show what text it sends to the AI, then add difficulty to that text.
