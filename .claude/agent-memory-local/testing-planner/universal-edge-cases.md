---
name: universal-edge-cases
description: Edge cases that apply across all FITA app types regardless of domain
type: reference
---

# Universal Edge Cases — FITA Apps

These edge cases recur across virtually every app type tested in the FITA course. Always include them.

## Button Spam / Double Submit
Clicking a button multiple times rapidly before a response returns. Expect: button disables after first click so only one request fires.

## Page Refresh Mid-Task
Refreshing the browser while in the middle of an action (e.g., after marking progress but before a new fetch). Tests persistence of state. Any feature that saves to localStorage must have a refresh test.

## Empty Input Submission
Submitting a form or clicking a lookup/search button with an empty text field. Expect: an inline error message — not a crash, blank screen, or silent failure.

## Very Long Input
Pasting a paragraph or 150+ characters into any text input. Expect: either a graceful result or a user-visible error. Never a crash or layout break.

## Special Characters in Input
Typing `<script>alert(1)</script>` or similar HTML/script strings into any text input. Expect: text displays literally — no popups, no DOM injection, no layout disruption.

## Rapid Language / Setting Changes
Switching a dropdown and clicking the primary action button repeatedly before the first response returns. Expect: only one request fires at a time due to button disabling.

## Two Browser Tabs Open
Opening the app in two tabs simultaneously and making changes in one. Expect: changes persist to shared browser storage and are visible in the second tab after refresh.

## Full Browser Close and Reopen
Closing the browser entirely (not just refreshing) and then returning to the app. Tests that localStorage survives beyond a browser session. This is distinct from a simple page refresh.

## Mobile Viewport Resize
Resizing to below 400px width (phone). Buttons should not overflow, cards should stack, no horizontal scrolling should appear.

## Portrait/Landscape Rotation (v3+ only)
Rotating a phone between orientations while the app is in use. Layout should adapt — content should not be cut off.

## Network Failure Mid-Request
Simulating a lost connection after clicking a fetch button (e.g., airplane mode on mobile). Expect: a visible error message, not a permanent spinner or frozen UI.
