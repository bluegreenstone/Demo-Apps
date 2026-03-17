---
name: flashcards-build
description: Build patterns and decisions from the Flashcards app (all three phases)
type: project
---

## Flashcards App Build Notes

**App path:** `/Users/brendanmichaelbrown/Desktop/app-automator/apps/flashcards/`
**Versions built:** v1 (MVP), v2 (persistence), v3 (AI generation)

### Architecture pattern: single render() function

All three phases use a single `render()` function as the sole source of truth for the display. Every mutation (add, delete, import, AI generate) ends with `saveDeck(); render();`. This pattern:
- Eliminates counter-sync bugs (Prompt 1.4 was designed away, not patched)
- Makes debugging straightforward — only one code path updates the DOM

### CSS 3D flip technique

Flip animation uses: `transform-style: preserve-3d` on `.card-inner`, `backface-visibility: hidden` on each face, back face pre-rotated `rotateY(180deg)`, toggle `.is-flipped` class applying `rotateY(180deg)` to inner. Duration: 0.42s with `cubic-bezier(0.4, 0, 0.2, 1)` easing. Both a button click and a click on the card scene trigger the flip.

### localStorage persistence pattern

- `saveDeck()` — `localStorage.setItem(key, JSON.stringify(deck))` — called after every mutation
- `loadDeck()` — wrapped in try/catch, validates array structure before returning
- Init: `deck = loadDeck(); render();` as the last two lines of the script

### Export/Import format

Wrapped the cards array in a container object `{ app, version, exportedAt, cards }` for format validation on import. Import uses `FileReader.readAsText()`, `JSON.parse()`, structural validation, then replaces deck + `saveDeck() + render()`. File input value is reset before each import click so re-importing the same file works.

### AI generation pattern (Module 3)

- Model: `gpt-4o-mini` (fast, cheap, good at structured output)
- System prompt instructs "return only a raw JSON array, no markdown, no extra text"
- Defensive code-fence stripper before `JSON.parse()` handles models that add backticks
- Hard cap `MAX_CARDS = 10` enforced at: input `change` event (snap + show hint), in the prompt string, and via `.slice(0, MAX_CARDS)` on the returned array
- API key stored in `localStorage` under `flashcards_openai_key`; setup box auto-hides once key is present
- Button shows spinner + "Generating…" during fetch; re-enables in `finally` block

### Why: design over patches

Prompts 1.4 (counter bug), 2.4 (localStorage not working), 3.3 (cards not appearing) are all "debug" prompts that describe bugs that a naive implementation would have. The correct approach is to design the architecture so these bugs cannot occur — then the debug prompt becomes a no-op with a brief explanation. This is the right teaching moment in the FITA course.
