---
name: Autonomous Addition Patterns — Recurring FITA Builder Behaviors
description: Features the AI builder adds beyond the PRD spec, observed across FITA app builds — useful for faster autonomous addition review
type: reference
---

## Patterns observed so far

### Navigation affordances added without being asked
- **Back links / "choose different X" buttons** when a selection/list screen is added. Builder treats these as logical necessities for navigation. PRDs often don't specify them explicitly.
- Decision framework: If the PRD adds a selection screen, a back link is almost always justified. Flag for instructor awareness but recommend keeping.

### "All" or "None" filter options added alongside specified filters
- PRD specified "Short, Medium, Long" filters — builder added "All" as a fourth option and made it the default.
- This pattern likely recurs any time a filter/category system is built. The builder defaults to showing everything before any filter is applied.
- Decision framework: Usually sensible UX — recommend keeping but flagging for instructor as a teaching moment about implicit vs. explicit specs.

### Metadata displayed on selection cards beyond the preview text
- PRD asked for "first few words as preview" — builder added character count alongside the difficulty label.
- Small harmless extension, but illustrates scope creep at the micro level.

### Build log does not always flag its own autonomous additions
- In v2, the back link and character count were not flagged as autonomous additions in the build log. They appeared without the ⚠️ flag.
- Testing planners must cross-reference the PRD directly rather than relying solely on build log flags.
