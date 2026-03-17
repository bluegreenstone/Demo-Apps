---
name: single-file-html-patterns
description: Effective patterns for building polished self-contained single-file HTML apps for FITA courses
type: reference
---

## Polished single-file HTML app patterns

**How to apply:** Use these as defaults when building any Module 1 or Module 2 FITA app.

### Layout
- `body` as flex container with `align-items: center; justify-content: center` handles centering for simple apps
- `max-width: 720px` on the main container works well for reading/typing apps
- Use CSS Grid for card layouts, Flexbox for linear arrangements

### Typography
- Georgia (serif) for passage/content text — feels intentional, not default
- `system-ui, -apple-system, sans-serif` for UI chrome — clean and native-feeling
- `1.5rem` passage font size with `2.2rem` line height gives comfortable reading/typing rhythm

### Color scheme (neutral + accent)
- Background: `#ffffff`, text: `#1a1a1a`, muted: `#888888`
- Correct: `#22a05a` (green), Wrong: `#e63946` (red)
- Cursor highlight: `#d0e8ff` bg + `#2277cc` border — readable without being garish
- Buttons: `#1a1a1a` bg — clean, high-contrast

### Screen-switching pattern
Use inline `style.display` toggling (not CSS classes) when switching between major screens so each screen's display value is explicit and inspectable. Keep CSS class toggles (like `.visible`) for secondary state within a single screen.

### CSS custom properties
Always define colors and spacing as `--color-*` and `--spacing-*` variables at `:root`. Makes the app easy to retheme and demonstrates good practice to learners.

### Hint text
Show a "Start typing" or "Click to begin" hint before interaction starts; hide it via `visibility: hidden` (not `display: none`) once the user acts, to avoid layout shift.

### Accessibility
- `role="region"` + `aria-label` on major content areas
- Hidden inputs for mobile keyboard capture
- Semantic button elements for all interactive items
