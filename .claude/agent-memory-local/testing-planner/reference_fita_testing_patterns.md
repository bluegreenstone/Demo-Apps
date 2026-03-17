---
name: FITA Testing Patterns — Accumulated Institutional Knowledge
description: Reusable testing patterns, edge cases, and app-type-specific checks discovered across FITA course apps
type: reference
---

## Universal Edge Cases (apply to every FITA app)

- **Rapid button clicks:** Click a primary action button (Start Game, Save, Submit) 2+ times rapidly. Expected: only one action fires.
- **Page refresh mid-task:** Refresh the browser mid-game/mid-form. Expected: app returns to initial state gracefully. If the app promises persistence, verify saved data survives the refresh.
- **Empty / default state on first visit:** Open the app with no prior saved data. Expected: placeholder text (e.g., "—") not a blank space, 0, or error.
- **Special characters in API/dynamic content:** Look for apostrophes, quotes, ampersands in question or content text. Expected: actual characters rendered, not HTML entities like `&#039;` or `&amp;`.
- **Mobile viewport:** Resize browser to ~375px wide. Expected: no overlapping UI elements, all interactive controls remain usable.
- **Extreme scores (all correct / all wrong):** Complete tasks at both extremes. Expected: no edge-case display bugs (e.g., 10/10 or 0/10 renders correctly).

## Trivia / Quiz App Specific Patterns

- **Timer stops on answer click:** After clicking any answer, the timer must freeze immediately — test at low seconds remaining (1–2s left) to confirm it does not reach 0 and mis-score the question.
- **Timer color transitions:** Verify each color threshold triggers at the correct second (not one second off).
- **Timer expiry flow:** Let timer reach 0 without clicking. Verify: correct answer shown, score not incremented, game advances after 1.5s.
- **Answer lock after selection:** After clicking any answer, immediately try clicking another. Expected: ignored.
- **Progress bar / label increments:** Verify the label and bar fill update in sync with each question.
- **API error screen:** Disconnect from internet before starting. Expected: friendly error screen, not a blank/broken screen.
- **Retry after error returns to start screen:** "Try Again" on the error screen must not re-fetch immediately — it returns to start so the user can change settings.
- **Score persists across "Play Again" → new game:** After Play Again, verify score badge resets to 0 and question counter resets to 1 of 10.

## Persistence (localStorage) App Patterns

- **First-visit placeholder:** Best score or leaderboard shows a dash "—" or "No scores yet" message, not blank or 0.
- **Best score updates only when beaten:** Play a game with a lower score than the record. Verify the record does not decrease.
- **Best score survives tab close:** Close the browser tab fully (not just refresh), reopen the file. Verify saved data is still displayed.
- **Recent scores list cap:** Play more games than the cap (e.g., 6+ games with a 5-score cap). Verify the list never exceeds the cap.
- **Recent scores order:** Newest game always appears at the top of the list.
- **No player names stored:** Verify the scores list shows only scores and dates, never a name field.

## Autonomous Addition Patterns to Watch For

- "New best score!" celebration messages — builders often add these as implied by persistence features. Check if the PRD explicitly asks for it or if the build log classifies it.
- Timer color transitions (indigo → amber → red) when only a visible countdown was requested.
- Explanation/hint boxes added speculatively to wrong-answer feedback.
- Curated/hardcoded option lists (e.g., category dropdowns) instead of dynamic API fetches — these are usually deliberate decisions, not autonomous additions.

## Typing App Specific Patterns (e.g., Touch Typing)

- **Modifier keys ignored:** Shift, Ctrl, Alt, arrow keys must not advance the cursor or color any character.
- **Space key does not scroll:** Pressing spacebar during typing must be intercepted (e.g., `e.preventDefault()`) so the page does not scroll.
- **No-skip-ahead enforcement:** Pressing the same correct key rapidly should only advance the cursor once per character — rapid taps cannot jump ahead.
- **Timer starts on first keystroke:** WPM result must reflect time from first keypress to last, not from page load. Test by comparing a fast and slow second attempt — WPM should differ.
- **Try Again fully resets:** After clicking Try Again, all character colors must be gone, cursor must be on character 1, timer must be zeroed (confirmed by WPM difference between attempts).
- **Keypress on non-typing screen ignored:** Pressing a key while on the results screen must produce no visible effect.
- **Live WPM counter resets between passages:** Navigate away from a mid-session passage and select a new one — counter must be blank, not showing a stale value.
- **Correct passage loads on card click:** Confirm the passage text on the typing screen matches the card that was clicked, not the default/first passage.
- **Difficulty filter removes non-matching cards:** When filtering, both confirm matching cards appear AND confirm non-matching cards disappear.
- **Animation plays exactly once:** Confetti or celebration effects must self-terminate and not restart or loop.
- **UI clickable during animation:** `pointer-events: none` on animation canvas means buttons behind it must still respond to clicks.

## PRD Features That Are Frequently Undertested

- The specific wording of error messages (test the exact message text, not just "some error appears").
- Progress bar fill percentage accuracy (10% per question in a 10-question game).
- The "Play Again" button resetting all state (score, question index, timer).
- Persistence surviving a full tab close (not just a page refresh — these are different browser behaviors).
- Timer logic in typing apps — a test that only checks "a WPM number appears" doesn't verify the timer actually started from the first keystroke.
- Non-default passages in multi-passage apps — tests that only exercise the first passage miss bugs that only appear on other passages (especially shortest and longest).
- "Only plays once" for animations — must be tested as a functional check (watch it stop), not just a cosmetic mention.
