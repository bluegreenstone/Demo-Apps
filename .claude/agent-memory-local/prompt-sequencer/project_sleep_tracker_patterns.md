---
name: sleep_tracker_prompt_sequence_patterns
description: Patterns and decisions made during the Sleep Tracker prompt sequence generation for Module 2 (data persistence)
type: project
---

The Sleep Tracker is a Module 2 demo app. Its three-phase storage progression (localStorage -> JSON file -> Supabase) is the defining teaching arc. Every phase transition is also a storage migration, so checkpoint/versioning prompts are especially load-bearing here.

Key decisions made during generation:

1. Prompt 1.4 targets the overnight sleep edge case (11 PM to 7:30 AM) using the exact numbers from the PRD testing checklist. This pattern — borrowing test cases from the PRD as concrete examples in debugging prompts — produces more precise fix instructions than vague complaints.

2. The localStorage persistence prompt (1.2) uses "browser's built-in memory" as the plain-language stand-in for localStorage, following the module's recommended framing of "show the pain before the fix."

3. The JSON file migration prompt (2.1) uses "plain text file on the same computer" rather than "JSON file" or "server-side storage." This keeps the prompt non-technical while matching the tech constraint in learning-spec.json.

4. The chart prompt (3.3) embeds the no-third-party-library constraint inline, not as a separate guardrail prompt. This is because the scope trap (reaching for a chart library) is immediate — if the constraint is in a separate prompt, learners often forget to include it.

5. Supabase credentials are left as placeholders in Prompt 3.1 ([Supabase URL] and [Supabase anon key]) — this is intentional and copy-paste ready for learners who have already set up their project. It models the "configure before you build" habit.

**Why:** Phase integrity is the highest-risk failure mode for this app because each phase involves a storage migration. A learner who skips a checkpoint prompt and migrates storage with an existing bug will not be able to tell which broke the app.

**How to apply:** For any app with a storage migration phase, always include a versioning checkpoint immediately before the migration prompt, and frame the debugging prompt in that phase around the write path specifically (not general "it's broken" language).
