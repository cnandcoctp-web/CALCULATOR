---
description: Phase 2 (task 1 of 3) - build the web UI on top of core
---
Goal: build the real UI in `apps/web` using only `@scihub/core` for logic.

Requirements:
1. Calculator screen: scientific keypad, angle modes, memory, history, plus modes for complex numbers, matrices, vectors and statistics (using the Phase 1 core functions). Reuse the v1 behaviour described in `legacy/` where helpful.
2. Equation archive: filter by subject, difficulty and search; each equation shows summary, explanation, variables with definitions and units, assumptions, sources, a worked example and a "try it" solver (solve for any variable, show the dimension check).
3. Mobile first: 44px touch targets, no horizontal scroll at 360px, light and dark mode, keyboard accessible, visible focus.
4. Add component tests for the calculator and the archive. Run `npm run verify` and show the real output, then run the app and report what you checked in a browser.
