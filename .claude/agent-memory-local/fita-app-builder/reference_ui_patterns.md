---
name: fita_ui_patterns
description: CSS and UI patterns that work well for polished FITA course apps targeting non-developers
type: reference
---

## Color scheme that works well
Indigo primary (#4f46e5), green for success/learned (#16a34a), amber for quiz/warning (#d97706), warm gray background (#f5f4f0). Consistent and professional without being generic.

## Typography
--font-sans: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
Use clamp() for headings: clamp(1.5rem, 4vw, 2rem)

## Mobile gotchas (critical for non-developer users on phones)
1. All interactive elements need min-height: 44px (Apple HIG touch target minimum)
2. All select and input elements need font-size: 1rem (16px) — iOS Safari auto-zooms on focus if font-size < 16px, breaking the layout
3. Buttons should be width: 100% on screens < 400px, then auto
4. Status/action rows should stack vertically on mobile, go side-by-side at 500px+
5. Use flex-wrap: wrap on control rows so they don't overflow on narrow screens

## State persistence pattern (localStorage)
Store words as JSON.stringify(array), learned state as JSON.stringify([...Set]).
Always have an init() function that reads localStorage and renders on page load.
Use stable string constants for localStorage keys (never inline strings).

## CSS class toggle pattern for quiz/filter modes
Prefer adding a class to the container element and using descendant CSS selectors over re-rendering DOM. This prevents any risk of accidentally resetting state held in other elements.

## Error handling for non-developers
All errors must surface as visible in-page messages, never requiring DevTools.
Use role="alert" aria-live="assertive" on error elements.
Keep error messages user-friendly — never show stack traces or internal error codes.

## Loading states
Always disable the triggering button and show a spinner during async operations.
Dim existing content (opacity: 0.4) during reload rather than hiding it — keeps the page from jumping.

## Empty state
Always include an empty state message before any data loads. Without it, a blank page makes non-developers think the app is broken.
