---
name: touch-typing-build
description: Build patterns, decisions, and gotchas from the Touch Typing app (Phase 1 & 2)
type: project
---

## Touch Typing App — key decisions

**Why:** Recorded so future conversations can understand the implementation choices and avoid repeating debugging cycles.

**How to apply:** Reference when extending the touch typing app or when building similar character-level typing interaction apps.

### Reset pattern (Prompt 1.4 / 2.5)
Rebuilding all `<span>` elements via `innerHTML = ''` + DOM creation is the safest reset. Trying to walk existing spans and remove classes risks missing state. Always null `startTime`, reset `currentIndex`, and clear any `setInterval` handles when resetting a typing session.

### Live WPM interval management
The `setInterval` handle must be stored in a variable and cleared in every code path that exits the typing session: completion, Try Again, and Back to selection. A single `clearLiveWpmInterval()` helper called from all three paths prevents stale intervals.

### Keyboard capture strategy
Listen on `document` keydown (not an `<input>`) for desktop. Keep a hidden `<input>` for mobile focus/soft keyboard. Guard `key.length !== 1` to ignore modifier keys. Guard `currentIndex >= text.length` to prevent over-typing.

### Canvas confetti
- `pointer-events: none` on the canvas so UI below stays clickable
- `requestAnimationFrame` loop stops itself when all particles fade to 0 opacity
- Cancel any previous animation before launching a new one (e.g., Try Again scenario)
- Resize canvas on `window.resize` to stay full-viewport

### Passage difficulty assignment (Prompt 2.3)
Short < 100 chars, Medium 100–200 chars, Long > 200 chars. The four original passages are all 134–160 chars (medium). Added passages 5 (42 chars, short) and 6 (237 chars, long) to satisfy the "at least one per difficulty" requirement.

### Non-breaking space for spaces
Render passage spaces as `\u00A0` inside spans so whitespace characters are visible and styleable (otherwise they collapse in inline elements).
