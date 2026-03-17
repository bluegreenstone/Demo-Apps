---
name: flashcard-app-patterns
description: Testing patterns, recurring edge cases, and structural notes for the Flashcards app (v1/v2/v3) — reference when testing any deck-style or card-flip app
type: project
---

## App-Type Testing Patterns: Flashcard / Card-Flip Apps

### Flip Animation
Always include a cosmetic check that the flip animation is smooth (no instant text-swap) and completes in under half a second. Check both trigger paths: the "Flip Card" button AND clicking the card itself. Verify that navigating to a new card resets the flip state to front-face.

### Counter Accuracy
The counter ("Card X of Y") is a historically buggy feature in this app (Prompt 1.4 was a counter bug fix). Always include explicit tests that:
- The total (Y) updates immediately after add and delete.
- The current position (X) is correct after deletion when the deleted card is not the last in the deck.
- The counter disappears entirely (not shows "0 of 0") when the deck is empty.

### Empty State
Test the empty state as a first-class feature:
- Shown on first load.
- Shown after deleting the last card.
- All card controls (Flip, Delete, Previous, Next, counter) must be hidden in empty state.
- Adding a new card from empty state must clear the empty message and show the card.

### Jump-to-New-Card
After adding a card, the app should jump to display the new card. Test this explicitly — it is easy for a render function to default back to index 0.

### Single-Card Navigation
Test that Previous and Next are no-ops when the deck has exactly one card. This is a required edge case from the PRD.

### Persistence (v2+)
Round-trip persistence tests are essential:
1. Add → Refresh → Verify cards survive.
2. Add → Delete one → Refresh → Verify only remaining cards survive.
3. Close tab entirely (not just refresh) → Reopen → Verify cards survive.
4. Do NOT test localStorage directly via dev tools — reframe as observable UI behavior.

### Export/Import Round-Trip (v2+)
Always include a full round-trip test: add cards → export → delete all → import → verify cards are restored exactly.
Also test: importing replaces (not merges) the deck. This surprises users.
Error cases to always test: empty deck export, wrong file format, valid JSON but wrong schema.

### AI Generation (v3+)
- Test the loading/spinner state visually (button changes text and is disabled).
- Test that generation APPENDS to the deck, not replaces it.
- Test that the view jumps to the first newly generated card.
- Test the 10-card cap from two angles: (1) UI snaps the quantity field and shows hint text, (2) server-side enforcement (harder to test without dev tools — omit or note it as an implementation guarantee).
- Test the API key flow: key setup box shown on first load, hidden after saving, survives refresh.
- Key validation: keys not starting with "sk-" are rejected with a visible error.
- Always test the no-topic error (click Generate with empty topic field).
- Test behavior with no API key saved — Generate Cards should show an error and re-show the key setup box.

## PRD Features Frequently at Risk of Being Undertested
- The "jump to newly added card" behavior (easy to miss if tester only adds one card)
- The counter updating after deletion (historically buggy — always test mid-deck deletions, not just last-card)
- Import replacing vs. merging with existing deck
- The quantity cap snapping the field value (not just showing a warning)
- Flip state resetting when navigating to a different card

## Autonomous Addition Patterns (Flashcards)
- No autonomous additions were found in v1, v2, or v3 of this app.
- The build log noted a defensive code-fence stripper in v3 AI parsing — this is a good implementation detail, not an autonomous addition (it serves the PRD feature of reliable AI card generation).
