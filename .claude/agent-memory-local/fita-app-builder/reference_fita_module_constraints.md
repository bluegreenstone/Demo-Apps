---
name: fita_module_constraints
description: Technology constraints by FITA course module — determines whether a single HTML file or Node.js server is required
type: reference
---

Module 1: Single self-contained HTML file only. No external API calls. No backend. All state in localStorage or in-memory.

Module 2: HTML file + optional companion JSON data file. No external API calls. May use fetch() to load local JSON.

Module 3: May use fetch() to external APIs. If an API key is required, a Node.js/Express server proxy is MANDATORY — the key must never appear in browser-accessible code. Start command: `node server.js` after `npm install`.

**How to apply:** When reading a prompts-learner.md, check for any mention of API keys, external service calls, or secrets. If present, the app is Module 3 and requires a server. Build server.js + public/index.html from the start, not a single HTML file.

Constraint violation trigger: A prompt requiring an API key in a single HTML file = ❌ CONSTRAINT VIOLATION. Stop and flag for human review.
