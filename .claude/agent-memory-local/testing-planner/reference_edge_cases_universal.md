---
name: Universal edge cases for FITA apps
description: Edge cases that apply across nearly all FITA course apps, regardless of app type
type: reference
---

These edge cases are worth checking in nearly every FITA app test plan:

1. **Empty form submission** — Click submit with no fields filled in. Expect a visible error message, not a silent failure or crash.
2. **Partial form submission** — Fill some fields but not all. Same expectation.
3. **Double-click / rapid submit** — Click the submit button twice very quickly. Only one action should fire. Async apps should disable the button during the in-flight request.
4. **Page refresh with data** — Add entries, refresh the page. Data should survive if persistence is implemented.
5. **Delete then refresh** — Delete an entry, then refresh. Deleted entry should not reappear.
6. **Empty state after deleting all** — Delete all items one by one. The empty-state placeholder should reappear.
7. **Mobile/narrow viewport** — Resize browser to phone width. No content should overflow or be cut off.
8. **Same-data submission twice** — Submit the same values a second time. Should create a second entry (or, depending on PRD, show an error — check which behavior is intended).
9. **Midnight/boundary times** — For time-based apps, test inputs at boundary values (midnight, 12:00 PM) to catch off-by-one errors in calculations.
10. **Server/network disconnected (async apps only)** — Stop the server or disable internet. App should show a clear error message, not crash or silently fail.
