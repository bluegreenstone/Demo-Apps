---
name: vocab-app-patterns
description: Testing patterns, critical checks, and autonomous addition notes for vocabulary/language learning apps in the FITA course
type: reference
---

# Vocabulary / Language Learning App — Testing Patterns

## App Summary
The Language Learning (Vocab Builder) app has three versions:
- v1: Language dropdown, AI word fetch (5 cards), mark as learned, persist to localStorage
- v2: Adds difficulty filter (Beginner/Intermediate/Advanced), custom word lookup, quiz mode
- v3: Production hardening — mobile polish (44px touch targets, iOS zoom fix), friendly error messages, /health endpoint, CORS headers

## Critical Feature Coverage Checklist

For any vocab app version, always verify:
- [ ] Language dropdown has all 5 expected languages (Spanish, French, Japanese, German, Portuguese)
- [ ] Fetching produces exactly 5 cards, each with: word, translation, example sentence
- [ ] "Mark as Learned" toggle: green background + checkmark badge + button label change on click; full reversal on second click
- [ ] Progress counter ("X / 5 learned") updates immediately on every toggle — no reload required
- [ ] localStorage persistence: learned state AND selected language survive a page refresh
- [ ] Error banner appears (red, visible on page) when API call fails — no console check needed

For v2 and v3 additionally:
- [ ] Difficulty dropdown defaults to Beginner; persists on refresh
- [ ] Difficulty actually affects word content (beginner = common words, advanced = complex/idiomatic)
- [ ] Lookup: empty input shows inline error, not silent failure
- [ ] Lookup: result shows word, translation, pronunciation tip, and 2 example sentences
- [ ] Lookup: Enter key in text field triggers lookup (autonomous addition, keep)
- [ ] Lookup: changing language affects lookup result language
- [ ] Quiz mode: translations hidden until Reveal clicked
- [ ] Quiz mode: Reveal is per-card (other cards stay hidden)
- [ ] Quiz mode: learned state is completely unaffected by toggling quiz mode
- [ ] Quiz mode: resets when "Get New Words" fetches a fresh batch
- [ ] Quiz mode: re-entering quiz mode after exiting hides all cards again (revealed state clears on exit)

For v3 additionally:
- [ ] All buttons meet 44px minimum height on mobile
- [ ] No iOS auto-zoom on input focus (font-size ≥ 1rem on all inputs and selects)
- [ ] Status row (progress pill + Quiz Mode button) stacks vertically at narrow widths
- [ ] /health endpoint returns `{"status":"ok","apiKeySet":true}` when key is present
- [ ] API key does NOT appear in page source (right-click → View Page Source check)
- [ ] User-friendly error message when API key is missing (no technical details exposed)

## Autonomous Additions in This App

### v1: Empty-state message
Decision: Keep. Purely cosmetic, prevents blank page. No teaching moment needed.

### v2: Enter key for lookup
Decision: Keep. Universal UX convention for text input + submit. Consider flagging as a teaching moment only if the course discusses keyboard accessibility.

### v3: /health GET endpoint
Decision: Keep and flag as teaching moment. It is a concrete, learner-accessible example of production readiness. Learners can visit /health in their browser to verify deployment. Use it in Phase 3 lesson material.

## PRD Features Most Likely to Be Undertested
- The difficulty level actually producing appropriately-leveled vocabulary (not just sending the value to the server, but verifying the output changes)
- Quiz mode resetting revealed-state when re-entered (commonly missed — cards should start hidden again on each quiz session)
- Persistence of the difficulty dropdown selection across refreshes (not just language)
- The lookup result reflecting the currently-selected language, not a hardcoded default

## Server Architecture Note
This app requires a running Node.js server (not just opening an HTML file). Always remind testers to run `node server.js` before testing. The API key lives only on the server — never verify it by looking at page source or network requests to OpenAI directly.
