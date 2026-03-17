---
name: trivia-game-build
description: Build patterns, decisions, and gotchas from the Trivia Game app (Phase 1 & 2)
type: project
---

## Trivia Game — Key build notes

### App identity
Single-file HTML trivia game using the Open Trivia Database (OTDB) free public API at opentdb.com. Phase 1 = MVP; Phase 2 = localStorage persistence + countdown timer + leaderboard.

### OTDB API notes
- Endpoint: `https://opentdb.com/api.php?amount=10&category={id}&difficulty={easy|medium|hard}&type=multiple`
- `response_code: 0` = success; any other value = error (most common: code 1 = no results for that category/difficulty combo)
- All text fields are HTML-entity encoded — must decode with a textarea trick: `el.innerHTML = str; return el.value`
- The API does NOT include an `explanation` field on question objects. Prompt 2.5 asks to show OTDB explanations — the correct behavior is to silently skip the explanation for every question, which is what the spec says to do when explanations are absent.
- Answer options: `correct_answer` (string) + `incorrect_answers` (array of 3). Must merge and shuffle before rendering.

### Deliberate bugs
- **Prompt 1.4** (score not updating): The bug was a variable naming mismatch — `handleAnswer` incremented a wrong/undefined variable instead of `playerScore`. Fix: increment `playerScore` and immediately update `scoreDisplay.textContent`.
- **Prompt 2.4** (timer keeps running after answer): `handleAnswer` did not call `clearTimer()`. Fix: call `clearTimer()` as the very first line of `handleAnswer`.

### LocalStorage schema
- `trivia_best_score`: plain integer string
- `trivia_recent_scores`: JSON array of `{ score: number, date: string (ISO 8601) }`, capped at 5 entries

### Dark theme pattern used
Background `#0f172a`, surface `#1e293b`, surface-alt `#334155`, accent `#6366f1` (indigo). This is a solid game-appropriate dark theme. Works well for quiz/game apps.

### Timer implementation pattern
- Store interval ID in module-level `timerInterval` variable (not inside the timer function)
- `clearTimer()` utility function checks for null before calling `clearInterval` — safe to call multiple times
- Call `clearTimer()` at: top of `handleAnswer`, top of `startTimer` (to clear any leftover), and in `showResults`
- Color-code timer: accent color > 10s, amber 6-10s, red 0-5s — creates urgency without sound

### Answer button 2-column grid
`display: grid; grid-template-columns: 1fr 1fr; gap: 12px` — compact and works well for 4 answers. Falls back gracefully on narrow screens since each cell still gets 50% width.
