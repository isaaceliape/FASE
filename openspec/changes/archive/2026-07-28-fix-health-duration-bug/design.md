---
type: note
title: Design
---

## Context

Health endpoint catch block computes `Date.now() - Date.now()` which is always 0, instead of the actual duration.

## Decisions

### Decision 1: Move startTime before try block
- Declare `startTime` at function scope so it's accessible in both try and catch blocks.
- Use `startTime` in the catch computation instead of a second `Date.now()`.
