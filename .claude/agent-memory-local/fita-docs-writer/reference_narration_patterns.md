---
name: Narration patterns and recovery lines that work on camera
description: Proven narration techniques, recovery lines, and pacing notes for FITA instructor guides
type: reference
---

## Recovery Lines (calm and instructive)

These read naturally on camera and model good debugging behavior:

- API down during filming: "You know what — [service] seems to be having a moment right now. This is actually a perfect demonstration of exactly what [prompt] fixed. Our error screen is doing its job."
- AI built wrong feature: "Interesting — the AI added [feature] here, which is a natural instinct. But remember our scope rule from the PRD: [constraint]. Let me give it a more specific instruction."
- Bug not reproducible: "Actually — the AI wrote this correctly on the first try. That's great news for us. We're still going to send [debugging prompt], because this is a bug that commonly appears in this type of feature and it's worth knowing how to debug it."
- Long silent wait: "The AI is generating [description] right now — [description of what's being built]. I'll give it a moment." / "This is the largest prompt in our build, so it takes a little longer to process."
- localStorage already populated: "Let me clear the saved data — because I've been testing this app, there's already [data] in there. In your case, starting fresh, you'll see [expected state]."

## Pacing Notes by Prompt Type

- Initial build prompt (full app from scratch): 30–60 seconds generation. Long narration justified.
- Single-feature iteration prompt: 15–30 seconds. Medium narration.
- Debugging prompt: 10–20 seconds. Short narration — the fix is usually targeted.
- Checkpoint/review prompt: 20–60 seconds depending on complexity. Use the wait to walk through acceptance criteria manually.
- Final review checkpoint: 30–60 seconds. Use the full time to demo each item live.

## Highlight Specificity Pattern

Always name the exact UI element and the exact action:
- GOOD: "Click the 'Start Game' button — point at the 'Loading questions...' message briefly flashing"
- BAD: "Show that the API is being called"
- GOOD: "Point at the score badge in the top-right corner incrementing from 0 to 1"
- BAD: "Show that scoring works"

## Teaching Moment Structure

Best format for FITA teaching moments:
1. Trigger: name which prompt just completed
2. Concept name (from learning-spec.json)
3. Say: 2–4 short sentences. Lead with the plain-English insight, not the technical term. Name the technical term mid-sentence or after the concept is clear.

## Pre-filming Checklist Items Commonly Missed

- Clear localStorage before Phase 2 filming (otherwise "All-Time Best" shows stale data)
- Check the external API is live before recording (10-second test visit)
- Have finished app version open before filming starts (show destination first)
- Set browser zoom for color visibility (answer feedback colors wash out at small sizes in compressed recordings)
- Prepare "wait lines" for long generation pauses — dead air is the most common on-camera mistake
- For server-based phases: verify the target port (e.g., 3000) is free before filming
- For database phases: create the table schema and verify it exists before filming — never do database setup live on camera
- When filming with credentials: keep a "finished" version with real credentials AND a separate copy with placeholder values for the on-camera demo

## Recovery Lines by Scenario (additional patterns from Module 2)

- AI adds unrequested features: "Interesting — the AI added something I didn't ask for. That's actually a great teaching moment. When an AI adds features you didn't request, you have two choices: accept it if it genuinely helps, or correct it if it doesn't."
- Checkpoint prompt causes code change: "I specifically asked it not to change anything, and it made changes anyway. This happens. The recovery is simple — I'll just tell it again, more explicitly."
- Server environment failure (port conflict, missing Node): "This is a common thing you'll run into — [describe problem]. This is a real-world problem, not a mistake we made. Let me show you how to handle it."
- Bug appears on camera before the fix prompt: Stay calm, name it. "There it is — the bug I mentioned. This is actually the ideal moment to show why [technique] matters so much." Then proceed to the fix prompt — do not stop the take.
- Config banner persists after credentials entered: Check for accidental whitespace/quotes around the credential values. Fix on camera — models careful configuration behavior.

## Persistence-Layer Demo Techniques (Module 2 patterns)

- **localStorage**: Open DevTools > Application > Local Storage after adding data. Show the raw JSON key and value. Closes the loop between "browser's built-in memory" and the actual mechanism.
- **File storage**: Open the JSON file in a text editor while the server is running. Human-readable text makes "file" concrete.
- **Database**: Switch to the database dashboard's Table Editor after adding a row. Show the row appearing in real time. Makes "cloud database" concrete and verifiable.

## Learner Handoff Script Structure That Works

1. Anchor to the specific app name.
2. Name the module's primary concept explicitly.
3. Give one or two specific gotchas to watch for when running the prompts themselves (concrete, actionable).
4. End with a forward reference to the next module to create continuity.

## Module 1 (No Persistence / Touch Typing) — Additional Patterns Discovered

- **No API keys, no localStorage, no external services:** The pre-filming checklist is substantially shorter than Modules 2–3. Explicitly state this in the guide so the instructor doesn't spend time looking for configuration steps that don't exist. The single sentence "This app has no persistence" is the defining constraint of Module 1 — name it explicitly in narration.
- **Two-phase context rot transition:** Always include a narrated transition between Phase 1 and Phase 2 that explains opening a new chat. The term "context rot" appears in the learning-spec.json secondary concepts — use it by name. This is the most concrete, observable example of context rot prevention in the course.
- **Checkpoint framing:** "Save before you change" is the six-word version. Narrate the risk being mitigated, not just the action. "If Phase 2 breaks something, I want to be able to come back to this exact working state — not rebuild from scratch."
- **Canonical Module 1 bugs:** (1) State not resetting on Try Again — caused by not fully rebuilding DOM elements; rebuild-from-scratch is safer than clearing classes in a loop. (2) Live counter carrying over between sessions — caused by startTime and setInterval not being cleared when a new passage loads. Both are described symptomatically in the prompts, never as code hypotheses.
- **Animation prompts:** Give AI creative latitude on aesthetics but be precise on behavioral constraints (plays once, stops automatically, results remain readable, doesn't block button clicks with pointer-events). Natural "behavior not implementation" teaching moment — the prompt specifies what the user experiences, not how the code achieves it.
- **Single-file HTML apps:** If the AI generates multiple files, recovery is: "Can you consolidate this into a single self-contained HTML file? All CSS and JavaScript should be inside the HTML file itself."
- **Accidentally advancing cursor before the camera is ready:** Click Try Again or refresh. Say "Let me reset to show this from the beginning." No apology needed — do not stop the take.

**Recovery lines from Touch Typing specifically:**
- Confetti blocking UI: "The animation is covering the button and blocking clicks — that's a layering issue. This is exactly what the prompt was supposed to prevent." Follow-up: "Can you add pointer-events: none to the canvas element?"
- App frozen after final keystroke: "The typing area froze instead of showing results — a functional bug. Let me describe the symptom." Follow-up: "I typed the final character. The results screen did not appear. Can you check what triggers the results screen to show?"
- Passage card loading wrong passage: "Cards 2 and 3 are loading the same passage." Follow-up: "When I click the second card, the typing screen shows the first passage text. Can you check how the card click maps to the passage data?"

## Flashcards Module — Additional Patterns Discovered

- **File download silently blocked**: browsers may block downloads when an HTML file is opened directly from the filesystem (not via a server). Note as a known on-camera edge case, not a bug. Mention Live Server as the fix.
- **OpenAI timeout during demo**: Retry once calmly. If second attempt fails, switch to the pre-loaded finished version tab. Never apologize — treat API errors as expected behavior the learner should see.
- **"Feel the problem before fixing it" (persistence)**: For localStorage prompts, add cards live on camera and then deliberately refresh to show them disappearing. The emotional beat of losing work makes the fix meaningful.
- **LLM-as-feature vs. LLM-as-tool framing**: Always say this BEFORE sending the AI generation prompt (Prompt 3.1), not after. The learner needs the frame to interpret the result correctly.
- **Checkpoint prompts as verbal regression tests**: narrate that the agent's response to a checkpoint prompt is a live checklist — if the agent describes something wrong, that's a bug catch, not a formality.
- **Catastrophic failure debugging pattern**: When spinner fires but outcome silently fails (no cards added), the bug is downstream of where things appeared to work. Narrate: "The API call likely succeeded — the problem is in what the app does with the response."
