---
name: Effective prompt patterns for non-technical learners
description: Reusable prompt phrasings and structural patterns that work well for FITA course prompt sequences
type: feedback
---

**Pattern: Name external services by URL, not by technical concept**
Instead of "call the REST API," write "pull questions live from opentdb.com." Naming the concrete URL grounds the learner in what is actually happening and gives the coding agent an unambiguous target.

**Why:** Non-technical learners do not know what REST means. The URL is something they can look up and understand. Coding agents also resolve ambiguity better with a named service than with a category.

**How to apply:** Any time an external API is referenced, include the domain name in the prompt (e.g., "from opentdb.com," "from the Open Trivia Database at opentdb.com").

---

**Pattern: Describe persistence by behavior, not mechanism**
Instead of "use localStorage," write "using the browser's built-in storage (the kind that keeps data between sessions without needing a server)."

**Why:** Learners do not know the term localStorage. The parenthetical definition teaches the concept while steering the agent to the right mechanism.

**How to apply:** Use this phrasing on the first prompt that introduces localStorage. Subsequent prompts in the same phase can shorten it to "the browser's built-in storage" after the concept has been established.

---

**Pattern: Preempt scope creep by stating exclusions in the prompt**
When a feature could tempt a learner to ask for something out of scope (e.g., leaderboard → player names → user accounts), state the exclusion explicitly: "Do not show player names — just the scores."

**Why:** Coding agents will sometimes offer "helpful" expansions that cross forbidden feature lines. Stating the exclusion closes that door before the agent opens it.

**How to apply:** Scan each prompt for features that border on forbidden territory (user identity, paid APIs, databases) and add a one-sentence exclusion.

---

**Pattern: Debugging prompts describe symptoms, never causes**
Write "the score stays at zero no matter what I answer" not "fix the increment logic in the score counter."

**Why:** Learners do not know the code-level cause. Describing symptoms lets the agent diagnose, which models the correct troubleshooting behavior and avoids sending the agent to the wrong location in the code.

**How to apply:** Every debugging prompt should read like a user bug report: what the player observes, when it happens, what the expected behavior is.

---

**Pattern: Versioning prompts use numbered acceptance checklists**
End each phase with a checkpoint prompt that lists every feature as a numbered item. Ask the agent to verify each one and fix anything broken before proceeding.

**Why:** This models regression testing (verifying old features were not broken by new ones) and gives learners a concrete definition of done for each phase.

**How to apply:** Include all Phase 1 items in the Phase 1 checkpoint. Include both Phase 1 and Phase 2 items in the Phase 2 checkpoint (full regression).

---

**Pattern: Graceful degradation phrasing for optional API data**
"If the API does not include [field] for a question, just skip it — do not show a blank or error."

**Why:** External API data is never guaranteed to be complete. This phrasing teaches defensive handling without requiring the learner to know what null-checking or optional chaining means.

**How to apply:** Any prompt that displays data from an external API field that may not always be present should include this phrasing.
