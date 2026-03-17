---
name: Frequently Missed PRD Features in Test Drafts
description: PRD features that are easy to overlook when writing tests — built from experience across FITA apps
type: reference
---

## Lessons from Touch Typing v1 and v2

### Timer behavior is undertested
- The PRD specifies timer starts on the FIRST keystroke and ends on the LAST. Tests must verify both:
  1. WPM is plausible (not 0, not impossibly large)
  2. Try Again truly resets the timer (test by comparing WPM from a fast vs. slow second attempt)
- Easy to forget: a test that only checks "a WPM number appears" doesn't verify the timer logic.

### "Only plays once" for animations needs an explicit test
- The PRD for confetti said "plays once and stops." This is easy to mention cosmetically but must be a functional test: watch it play, confirm it stops, confirm it doesn't restart on its own.

### Passage selection must verify the RIGHT passage loads
- Testing "clicking a card goes to the typing screen" is insufficient. Must also test that the passage loaded is the one that was selected (not always the default first passage).

### Difficulty filter must verify cards DISAPPEAR, not just that the right ones appear
- Saying "Short filter shows short passages" is incomplete. The test must also confirm medium and long passages are no longer visible.

### Live WPM counter reset is a cross-session bug, not just a UI state
- The bug from Prompt 2.5 was that the counter showed a stale value from the prior session. The test must navigate BETWEEN passages and confirm the counter is blank on arrival at the new one — not just that it starts at 0 when you type the first character.

### Completeness check: does the app handle ALL passages, not just the default?
- Tests often only exercise the first/default passage. For apps with multiple passages, include at least one test that exercises a non-default passage (especially the shortest and longest).
