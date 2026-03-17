---
name: Edge Cases by App Type — FITA Testing Patterns
description: Reusable edge case patterns organized by app category, built from apps tested so far
type: reference
---

## Universal Edge Cases (apply to all FITA apps)
- Refresh mid-task: confirm no progress is saved (FITA apps are stateless by design in v1)
- Rapid button clicks: clicking a button multiple times fast should not cause double-actions or broken state
- Very narrow browser window (mobile viewport): layout should reflow without overlap or cutoff
- Keys/inputs that produce no action should be silently ignored (no error, no crash)

## Typing / Keyboard Apps (e.g., Touch Typing)
- Modifier keys (Shift, Ctrl, Alt, arrows) pressed during typing session: must be ignored
- Rapid repeated correct key: only one character should advance per keypress, not multiple
- Space key: must not scroll the page — requires e.preventDefault() on spacebar
- Typing wrong key for every character: 0% accuracy, results still appear
- Typing correct key for every character: 100% accuracy confirmed
- Pause mid-session (stop typing for several seconds): app remains functional, timer reflects total elapsed time
- Keypress on a non-typing screen (results screen): must be silently ignored

## Multi-Screen Apps with Navigation (e.g., v2 Touch Typing)
- Navigate away mid-session: returning to a new session should show clean state, no carry-over
- Trigger the same screen transition rapidly twice: app should not double-reset or show broken UI
- Filter/selection state: switching filters should immediately update the visible list with no delay

## Animation / Visual Effects (e.g., confetti)
- Animation plays exactly once and self-terminates (no looping)
- UI elements remain fully clickable during animation (pointer-events: none on canvas)
- Triggering animation a second time (complete passage again) should not stack or glitch

## Timer-Based Features (e.g., live WPM counter)
- Counter is blank before first keystroke — does not show stale data from a prior session
- Counter updates at the specified interval (approximately every second)
- Counter clears when navigating away and resets for the new session
