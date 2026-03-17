---
name: Flashcards module — instructor guide decisions and patterns
description: Key decisions and reusable patterns discovered while writing the Flashcards instructor guide (Module 1 throughline, also covers Modules 2 and 3)
type: project
---

## App facts

- Single HTML file app (no framework, no server). All three phases live in v1/, v2/, v3/.
- Three phases: MVP (no persistence), Persistence (localStorage + JSON file), AI generation (OpenAI gpt-4o-mini).
- The Flashcards app is a **throughline** — it spans all three modules (M1V1–M3V4). The instructor guide must cover all 11 prompts across all three phases.
- v3/index.html is the only version that requires an API key (OpenAI sk-*). v1 and v2 need no internet.

## Pre-filming setup specifics for this app

- localStorage pre-population is the most common filming problem. Clear `flashcards_deck` key in DevTools > Application > Local Storage before Phase 2 demo.
- Export Deck can fail silently in some browsers when the file is opened directly from the filesystem (not via a server). Note this as a known edge case in Section 5.
- The API key setup box auto-hides once a key is saved. Pre-save the key before filming Phase 3 to avoid the setup flow eating camera time — or deliberately show the setup flow as a teaching moment.

## Narration patterns that worked well for this module

- **"Feel the problem before fixing it"** (Prompt 2.1): Add cards live, then refresh the page in front of the camera to show them disappearing. Makes the persistence need visceral before the fix lands.
- **"Two distinct LLM relationships" framing** (Prompt 3.1): Explicitly distinguishing "LLM as tool that builds the app" vs. "LLM as feature inside the app" is the core Module 3 teaching moment. Say it before sending the prompt, not after — the learner needs the frame before seeing the result.
- **Checkpoint prompts as verbal regression tests**: For Prompts 1.5, 2.5, and 3.4, narrate that the agent's response is a confirmation checklist. If the agent misdescribes a feature, that's a live bug catch.

## Recovery line discoveries

- OpenAI API timeout during Generate Cards demo: "Network calls can fail — notice what the app does: shows a clear error and re-enables the button. The deck is untouched. Let me try once more." Retry once. If it fails again, switch to pre-loaded v3 tab.
- LocalStorage pre-populated on page load: "There are already some cards in here from testing — localStorage is doing its job. Let me clear these out." Open DevTools, clear key, reload. Models the behavior naturally.

## Prompt complexity / wait time calibration (Flashcards-specific)

- Prompt 1.1 (full MVP): 15–30s. Long narration about PRD vs. vague prompts.
- Prompt 1.2 (CSS animation): 10–20s. Medium narration about one-feature-per-prompt.
- Prompt 1.3 (edge cases): 10–20s. Short narration about numbered list structure.
- Prompt 1.4 (debugging counter): 15–30s. Medium narration about behavioral description vs. guessing.
- Prompt 1.5 (checkpoint): 5–15s. Walk through acceptance criteria live.
- Prompt 2.1 (localStorage): 15–25s. Use wait for persistence trade-off explanation.
- Prompt 2.2 (export): 15–25s. Use wait to explain "readable as plain text" acceptance test framing.
- Prompt 2.3 (import): 15–25s. Use wait to explain replace-not-append and silent failure prevention.
- Prompt 2.4 (debugging persistence): 20–40s. Longest debugging prompt — explain save-path / load-path diagnostic split.
- Prompt 3.1 (AI generation): 30–60s. Longest wait in the module. Use for LLM-as-feature teaching moment.
- Prompt 3.2 (guardrails): 10–20s. Short — use for cost framing.
- Prompt 3.3 (debugging cards not appearing): 20–40s. Catastrophic failure pattern explanation.
- Prompt 3.4 (final checkpoint): 5–15s. Read summary aloud as a portfolio moment.

**Why:** Calibrated wait times prevent dead air (most common on-camera mistake) and prevent over-narration that runs past the result appearing.
**How to apply:** Use these ranges in future guides for similar prompt types across any module.
