---
description: Phase 2 (task 2 of 3) - difficulty tiers, practice generators, exams and on-device progress tracking
---
Goal: beginner / intermediate / advanced practice, timed exams, and progress tracking without accounts.

Requirements:
1. Problem generators in core (pure, seedable): beginner = one formula, one unknown; intermediate = unit conversion or rearranging; advanced = multi-step combining two equations. Answers are checked with a stated tolerance and accept expressions via the core engine.
2. Exam engine in core: choose N questions across chosen subjects/tiers, per-question marks, timer, scoring, review data. Pure functions with tests.
3. Progress store in the web app: IndexedDB with localStorage fallback, wrapped in try/catch, plus export/import of a versioned JSON file with validation of imported data.
4. Tests for every generator (property test: 500 seeds each yield finite answers within declared ranges) and for the exam scoring.
5. Run `npm run verify` and show the real output.
