---
description: Phase 1 (task 1 of 2) - migrate the v1 equations to schema v2 with explanations, dimensions, sources and an independent cross-check
---
Goal: migrate the 65 equations in `legacy/v1-databricks/data` into `packages/core/src/equations/` (one file per subject) using the v2 schema.

Requirements:
1. Follow `.github/instructions/equations.instructions.md` and `packages/core/src/equations/pilot.ts` as the quality bar.
2. Every equation: definitions for all variables, explanation, assumptions, difficulty tier, SI units and dimensions, real sources. List any equation where you are not certain of a source or value instead of guessing.
3. v1 used g = 9.81; v2 uses `CONSTANTS.g0`. Re-derive worked examples; do not copy v1 values.
4. Create `tools/crosscheck.py` that independently recomputes every worked example and writes `packages/core/tests/expected.json`; add a test comparing `compute(example)` to it (relative tolerance 1e-9) and a test that every equation passes `validateEquation`.
5. Export `EQUATIONS` and `equationsFor(subject)` from core.
6. Run `npm run verify` and show me the real output. List every discrepancy found between v1 and the independent check.
