---
name: Recurring autonomous addition patterns across FITA builds
description: Types of autonomous additions the AI builder commonly adds beyond the PRD spec, and how to handle them in test plans
type: reference
---

These autonomous additions recur across FITA app builds. When reviewing build logs, watch for these patterns:

1. **Async loading/saving states** — Submit or Delete buttons that show "Saving…" / "Deleting…" and become disabled during in-flight network requests. These prevent duplicate submissions. Almost always appropriate to keep. Flag as a teaching moment about async UX.

2. **Configuration/credential banners** — A visible notice shown when an app requires external setup (e.g., Supabase credentials, API keys) that the user hasn't yet provided. Prevents silent failures for non-developer users. Always keep; always flag as a teaching moment about configuration UX.

3. **Pre-filling today's date** — Date input auto-filled with today's date on page load. Minor UX convenience. Build logs classify this as "not an unrequested feature." Keep; not worth a teaching moment.

4. **Error recovery / graceful degradation** — App renders an empty usable state instead of crashing when the backend is unreachable. Almost always appropriate. Keep.

5. **Navigation affordances added without being asked** — When a selection/list screen is added, builders often add a back link ("← Choose a different passage") even when the PRD doesn't mention one. These are near-always appropriate. Flag as a teaching moment about implied navigation needs.

6. **"All" / "Show everything" option added to filter systems** — When a PRD specifies named filters (e.g., "Short, Medium, Long"), builders typically add an "All" option and make it the default. Sensible UX default. Recommend keeping; note as a teaching moment about implicit defaults vs. explicit spec.

7. **Extra metadata on selection cards** — PRDs often ask only for a text preview on selection cards. Builders frequently add supplementary metadata (character count, word count, category label). Minor extension. Keep; can be a teaching moment about scope creep at the micro level.

**Critical note: Build logs do not always flag their own autonomous additions.** The ⚠️ AUTONOMOUS ADDITION flag is not reliably present for all unspecced features. Always cross-reference the PRD directly rather than relying solely on the build log for autonomous addition review.

**Decision framework for autonomous additions:**
- If it prevents data loss or confusion → Keep, possibly flag as teaching moment.
- If it adds a visible feature the PRD explicitly excluded → Flag for removal or explicit learner decision.
- If it is invisible infrastructure (e.g., unique ID generation strategy) → Keep, no flag needed.
- If it is a navigation affordance for a new screen → Almost always keep; flag as teaching moment about implied vs. explicit specs.
